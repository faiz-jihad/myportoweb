// Vercel Serverless Function — POST /api/chat
// Hardened Dual AI Provider Endpoint:
// - Zod input validation + strict Content-Type + body size cap
// - Emergency kill switch (AI_EMERGENCY_STOP / AI_ENABLED)
// - Multi-layer Upstash Redis atomic rate limits (FAIL-CLOSED if Redis fails)
// - Identical-question response cache + selective knowledge cache
// - OpenRouter (free-only) -> Gemini Flash sequential fallback with circuit breaker

import { createHash } from 'node:crypto';
import { z } from 'zod';
import { generateWithFallback, isRedisConfigured, redisCmd } from '../lib/ai/fallback.js';
import {
  DEFAULT_PORTFOLIO_KNOWLEDGE,
  selectRelevantKnowledge,
  type KnowledgeEntry,
} from '../lib/ai/knowledge-retrieval.js';
import { buildPortfolioSystemPrompt } from '../lib/ai/prompts.js';
import { AiProviderError } from '../lib/ai/provider.js';

const MAX_INPUT_CHARS = Math.min(500, Math.max(50, Number(process.env.AI_MAX_INPUT_CHARS || 500)));
const MAX_OUTPUT_STD = Math.min(256, Math.max(64, Number(process.env.AI_MAX_OUTPUT_TOKENS || 256)));
const MAX_OUTPUT_DETAIL = 384;
const DAILY_GLOBAL_LIMIT = Math.max(1, Number(process.env.AI_DAILY_LIMIT || 500));
const IP_DAILY_LIMIT = Math.max(1, Number(process.env.AI_IP_DAILY_LIMIT || 10));
const IP_5MIN_LIMIT = Math.max(1, Number(process.env.AI_IP_5MIN_LIMIT || 3));
const COOLDOWN_SEC = Math.max(1, Number(process.env.AI_COOLDOWN_SECONDS || 5));
const SESSION_LIMIT = Math.max(1, Number(process.env.AI_SESSION_LIMIT || 20));
const TIMEOUT_MS = 12000;
const KNOWLEDGE_CACHE_KEY = 'fa-ai-knowledge-active-v1';
const KNOWLEDGE_CACHE_TTL_SEC = 60;
const ANSWER_CACHE_TTL_SEC = 3600;

const ChatRequestSchema = z.object({
  message: z.string().trim().min(1).max(MAX_INPUT_CHARS),
  lang: z.enum(['id', 'en']).optional().default('id'),
  sessionId: z.string().trim().min(8).max(80).regex(/^[a-zA-Z0-9_-]+$/).optional(),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().trim().min(1).max(MAX_INPUT_CHARS),
      }),
    )
    .max(4)
    .optional()
    .default([]),
});

function hashValue(input: string): string {
  return createHash('sha256').update(input).digest('hex').slice(0, 16);
}

function getTrustedClientIp(req: any): string {
  // Vercel sets x-vercel-forwarded-for / x-real-ip at the edge
  const vercelIp = req.headers?.['x-vercel-forwarded-for'];
  const realIp = req.headers?.['x-real-ip'];
  const forwarded = req.headers?.['x-forwarded-for'];
  const raw =
    (typeof vercelIp === 'string' && vercelIp.split(',')[0].trim()) ||
    (typeof realIp === 'string' && realIp.trim()) ||
    (typeof forwarded === 'string' && forwarded.split(',')[0].trim()) ||
    req.socket?.remoteAddress ||
    'unknown';
  return hashValue(raw); // Store hashed IP only — no raw PII in Redis
}

function isDetailedQuestion(msg: string): boolean {
  const lower = msg.toLowerCase();
  return /\b(detail|lengkap|explain|jelaskan|bagaimana|how|arsitektur|architecture|compare|bandingkan|semua|list)\b/.test(
    lower,
  );
}

async function atomicIncrWithTtl(key: string, ttlSec: number): Promise<number> {
  const count = Number(await redisCmd(['INCR', key], { throwOnError: true }));
  if (!Number.isFinite(count)) {
    throw new Error('Invalid Redis counter');
  }
  if (count === 1) {
    await redisCmd(['EXPIRE', key, ttlSec], { throwOnError: true });
  }
  return count;
}

async function loadActiveKnowledge(): Promise<KnowledgeEntry[]> {
  const cached = await redisCmd(['GET', KNOWLEDGE_CACHE_KEY]);
  if (typeof cached === 'string') {
    try {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      // Ignore corrupt cache entry
    }
  }

  const sbUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const sbKey = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (!sbUrl || !sbKey) return DEFAULT_PORTFOLIO_KNOWLEDGE;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const endpoint = `${sbUrl.replace(/\/$/, '')}/rest/v1/ai_knowledge?is_active=eq.true&select=id,title,category,content,is_active`;
    const res = await fetch(endpoint, {
      headers: { apikey: sbKey, Authorization: `Bearer ${sbKey}` },
      signal: controller.signal,
    });
    if (!res.ok) return DEFAULT_PORTFOLIO_KNOWLEDGE;
    const rows = await res.json();
    if (!Array.isArray(rows) || rows.length === 0) return DEFAULT_PORTFOLIO_KNOWLEDGE;
    await redisCmd(['SET', KNOWLEDGE_CACHE_KEY, JSON.stringify(rows), 'EX', KNOWLEDGE_CACHE_TTL_SEC]);
    return rows;
  } catch {
    return DEFAULT_PORTFOLIO_KNOWLEDGE;
  } finally {
    clearTimeout(timer);
  }
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Akses tidak diizinkan.' });
  }

  // Emergency kill switch & enable flag
  if (process.env.AI_EMERGENCY_STOP === 'true' || process.env.AI_ENABLED === 'false') {
    return res.status(503).json({ ok: false, error: 'AI sedang tidak tersedia.' });
  }

  // Enforce JSON Content-Type
  const contentType = String(req.headers?.['content-type'] || '').toLowerCase();
  if (!contentType.includes('application/json')) {
    return res.status(400).json({ ok: false, error: 'Pertanyaan tidak valid.' });
  }

  // Strict body size guard (max 8 KB)
  const rawBodyStr = typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {});
  if (rawBodyStr.length > 8192) {
    return res.status(400).json({ ok: false, error: 'Pertanyaan tidak valid.' });
  }

  // Zod schema validation
  let parsedJson: unknown;
  try {
    parsedJson = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  } catch {
    return res.status(400).json({ ok: false, error: 'Pertanyaan tidak valid.' });
  }
  const validated = ChatRequestSchema.safeParse(parsedJson);
  if (!validated.success) {
    return res.status(400).json({ ok: false, error: 'Pertanyaan tidak valid.' });
  }

  const { message, lang, history, sessionId } = validated.data;
  const ipHash = getTrustedClientIp(req);
  const sessKey = sessionId ? hashValue(sessionId) : ipHash;
  const dayStamp = new Date().toISOString().slice(0, 10);

  // Strict multi-layer Redis rate limits (FAIL-CLOSED when Redis is configured & fails)
  const lockKey = `ai:lock:${sessKey}`;
  let lockAcquired = false;

  if (isRedisConfigured()) {
    try {
      // 1. Check 5s cooldown
      const cd = await redisCmd(['GET', `ai:cd:${ipHash}`], { throwOnError: true });
      if (cd) {
        await redisCmd(['INCR', 'ai:stats:rate_limit']);
        return res.status(429).json({ ok: false, error: 'Batas pertanyaan tercapai.' });
      }

      // 2. Reject identical immediate duplicate spam
      const msgHash = hashValue(message.toLowerCase());
      const lastMsg = await redisCmd(['GET', `ai:lastmsg:${sessKey}`], { throwOnError: true });
      if (lastMsg === msgHash) {
        await redisCmd(['INCR', 'ai:stats:rate_limit']);
        return res.status(429).json({ ok: false, error: 'Batas pertanyaan tercapai.' });
      }

      // 3. Enforce single active request per session (SET NX EX)
      const lockRes = await redisCmd(['SET', lockKey, '1', 'EX', 20, 'NX'], { throwOnError: true });
      if (lockRes !== 'OK') {
        return res.status(429).json({ ok: false, error: 'Batas pertanyaan tercapai.' });
      }
      lockAcquired = true;

      // 4. Atomic counters: global daily, IP daily, IP 5-min, session max
      const [globalCount, ipDaily, ip5Min, sessCount] = await Promise.all([
        atomicIncrWithTtl(`ai:global:${dayStamp}`, 86400 * 2),
        atomicIncrWithTtl(`ai:ip:1d:${dayStamp}:${ipHash}`, 86400 * 2),
        atomicIncrWithTtl(`ai:ip:5m:${ipHash}`, 300),
        atomicIncrWithTtl(`ai:sess:${sessKey}`, 86400),
      ]);

      if (
        globalCount > DAILY_GLOBAL_LIMIT ||
        ipDaily > IP_DAILY_LIMIT ||
        ip5Min > IP_5MIN_LIMIT ||
        sessCount > SESSION_LIMIT
      ) {
        await redisCmd(['INCR', 'ai:stats:rate_limit']);
        return res.status(429).json({ ok: false, error: 'Batas pertanyaan tercapai.' });
      }

      await redisCmd(['SET', `ai:cd:${ipHash}`, '1', 'EX', COOLDOWN_SEC]);
      await redisCmd(['SET', `ai:lastmsg:${sessKey}`, msgHash, 'EX', 60]);
    } catch {
      // Fail-closed: refuse AI calls when Redis is configured but unreachable
      return res.status(503).json({ ok: false, error: 'AI sedang tidak tersedia.' });
    }
  }

  try {
    // Check identical-question response cache (only when no multi-turn history)
    const activeKnowledge = await loadActiveKnowledge();
    const relevant = selectRelevantKnowledge(message, activeKnowledge, 4);
    const cacheSig =
      history.length === 0
        ? `ai:ans:${lang}:${hashValue(`${message.toLowerCase()}|${relevant.map((r) => `${r.id}:${r.title}`).join(',')}`)}`
        : null;

    if (cacheSig && isRedisConfigured()) {
      const cachedAns = await redisCmd(['GET', cacheSig]);
      if (typeof cachedAns === 'string') {
        await redisCmd(['INCR', 'ai:stats:cache_hit']);
        try {
          const parsed = JSON.parse(cachedAns);
          return res.status(200).json({ ...parsed, cached: true });
        } catch {
          // Proceed normally if cache entry invalid
        }
      } else {
        await redisCmd(['INCR', 'ai:stats:cache_miss']);
      }
    }

    const detailed = isDetailedQuestion(message);
    const systemPrompt = buildPortfolioSystemPrompt(lang, relevant, detailed);
    const result = await generateWithFallback({
      systemPrompt,
      history,
      message,
      maxTokens: detailed ? MAX_OUTPUT_DETAIL : MAX_OUTPUT_STD,
      temperature: 0.35,
      timeoutMs: TIMEOUT_MS,
    });

    const responsePayload = {
      ok: true,
      answer: result.text,
      provider: result.provider,
      fallbackUsed: result.fallbackUsed,
      sources: relevant.map((r) => ({ id: r.id, title: r.title, category: r.category })),
    };

    if (cacheSig && isRedisConfigured()) {
      await redisCmd(['SET', cacheSig, JSON.stringify(responsePayload), 'EX', ANSWER_CACHE_TTL_SEC]);
    }

    return res.status(200).json(responsePayload);
  } catch (err) {
    if (err instanceof AiProviderError) {
      if (err.kind === 'timeout') {
        return res.status(504).json({ ok: false, error: 'AI membutuhkan waktu terlalu lama.' });
      }
      if (err.kind === 'rate_limit' || err.kind === 'quota') {
        return res.status(429).json({ ok: false, error: 'Batas pertanyaan tercapai.' });
      }
    }
    return res.status(503).json({ ok: false, error: 'AI sedang tidak tersedia.' });
  } finally {
    if (lockAcquired) {
      await redisCmd(['DEL', lockKey]);
    }
  }
}
