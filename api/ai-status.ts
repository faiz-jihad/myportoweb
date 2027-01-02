// Vercel Serverless Function — GET/POST /api/ai-status
// Admin-only endpoint protected by Supabase JWT verification.
// Never returns API key values — only booleans, model names, and non-sensitive usage metrics.

import { redisCmd, type ProviderLogEvent } from '../lib/ai/fallback.js';
import { callGemini, getGeminiConfig } from '../lib/ai/gemini.js';
import { callOpenRouter, getOpenRouterConfig } from '../lib/ai/openrouter.js';
import { AiProviderError, isFreeOpenRouterModel } from '../lib/ai/provider.js';

const ADMIN_EMAIL = 'faizalba74@gmail.com';

async function verifyAdminJwt(req: any): Promise<boolean> {
  const auth = req.headers?.authorization || req.headers?.Authorization;
  if (typeof auth !== 'string' || !auth.startsWith('Bearer ')) return false;
  const token = auth.slice(7).trim();
  const sbUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const sbKey = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (!token || !sbUrl || !sbKey) return false;

  try {
    const res = await fetch(`${sbUrl.replace(/\/$/, '')}/auth/v1/user`, {
      headers: {
        apikey: sbKey,
        Authorization: `Bearer ${token}`,
      },
    });
    if (!res.ok) return false;
    const user: any = await res.json();
    return String(user?.email || '').toLowerCase() === ADMIN_EMAIL;
  } catch {
    return false;
  }
}

export default async function handler(req: any, res: any) {
  const isAdmin = await verifyAdminJwt(req);
  if (!isAdmin) {
    return res.status(401).json({ ok: false, error: 'Unauthorized. Admin sign-in required.' });
  }

  const orCfg = getOpenRouterConfig();
  const gemCfg = getGeminiConfig();
  const primaryProvider =
    (process.env.AI_PRIMARY_PROVIDER || 'openrouter').trim().toLowerCase() === 'gemini'
      ? 'gemini'
      : 'openrouter';
  const fallbackEnabled = process.env.AI_FALLBACK_ENABLED !== 'false';
  const redisConfigured = Boolean(
    process.env.UPSTASH_REDIS_REST_URL?.trim() && process.env.UPSTASH_REDIS_REST_TOKEN?.trim(),
  );

  if (req.method === 'GET') {
    const [okCount, errCount, fbCount, rlCount, rawLogs] = await Promise.all([
      redisCmd(['GET', 'ai:stats:ok']),
      redisCmd(['GET', 'ai:stats:error']),
      redisCmd(['GET', 'ai:stats:fallback']),
      redisCmd(['GET', 'ai:stats:rate_limit']),
      redisCmd(['LRANGE', 'ai:logs:recent', 0, 14]),
    ]);

    const logs: ProviderLogEvent[] = Array.isArray(rawLogs)
      ? rawLogs
          .map((item) => {
            try {
              return JSON.parse(item);
            } catch {
              return null;
            }
          })
          .filter(Boolean)
      : [];

    return res.status(200).json({
      ok: true,
      primaryProvider,
      fallbackProvider: primaryProvider === 'openrouter' ? 'gemini' : 'openrouter',
      fallbackEnabled,
      providers: {
        openrouter: {
          configured: Boolean(orCfg.apiKey),
          model: orCfg.model,
          freeOnlyValid: isFreeOpenRouterModel(orCfg.model),
        },
        gemini: {
          configured: Boolean(gemCfg.apiKey),
          model: gemCfg.model,
        },
        redis: {
          configured: redisConfigured,
        },
      },
      stats: {
        ok: Number(okCount || 0),
        error: Number(errCount || 0),
        fallback: Number(fbCount || 0),
        rateLimit: Number(rlCount || 0),
      },
      logs,
    });
  }

  if (req.method === 'POST') {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const target = body.provider === 'gemini' ? 'gemini' : 'openrouter';

    const testReq = {
      systemPrompt: 'Reply with exactly: OK',
      history: [],
      message: 'ping',
      maxTokens: 16,
      temperature: 0,
      timeoutMs: 10000,
    };

    try {
      const result = target === 'openrouter' ? await callOpenRouter(testReq) : await callGemini(testReq);
      return res.status(200).json({
        ok: true,
        provider: result.provider,
        model: result.model,
        latencyMs: result.latencyMs,
      });
    } catch (err) {
      const kind = err instanceof AiProviderError ? err.kind : 'server';
      return res.status(502).json({
        ok: false,
        provider: target,
        errorKind: kind,
        error: err instanceof Error ? err.message : 'Test connection failed.',
      });
    }
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ ok: false, error: 'Method not allowed.' });
}

