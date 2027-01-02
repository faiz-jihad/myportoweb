import { callGemini } from './gemini.js';
import { callOpenRouter } from './openrouter.js';
import {
  AiProviderError,
  type AiGenerateRequest,
  type AiGenerateResult,
  type AiProviderName,
} from './provider.js';

export interface ProviderLogEvent {
  at: string;
  provider: AiProviderName;
  model: string;
  fallbackUsed: boolean;
  ok: boolean;
  latencyMs?: number;
  errorKind?: string;
  estTokens?: number;
}

const PROVIDER_COOLDOWN_SEC = 60; // Circuit breaker cooldown after 429/5xx

export function isRedisConfigured(): boolean {
  return Boolean(
    process.env.UPSTASH_REDIS_REST_URL?.trim() && process.env.UPSTASH_REDIS_REST_TOKEN?.trim(),
  );
}

/**
 * Sends a single command to Upstash Redis REST API.
 * Throws when throwOnError=true so security rate-limiters can fail CLOSED.
 */
export async function redisCmd(
  command: (string | number)[],
  options: { throwOnError?: boolean } = {},
): Promise<any | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(command),
      signal: controller.signal,
    });
    if (!res.ok) {
      if (options.throwOnError) throw new Error(`Redis HTTP ${res.status}`);
      return null;
    }
    const data: any = await res.json();
    return data?.result ?? null;
  } catch (err) {
    if (options.throwOnError) throw err;
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export function estimateTokens(text: string): number {
  return Math.max(1, Math.ceil(text.length / 4));
}

export async function recordProviderEvent(event: ProviderLogEvent): Promise<void> {
  await redisCmd(['INCR', `ai:stats:${event.ok ? 'ok' : 'error'}`]);
  await redisCmd(['INCR', `ai:stats:provider:${event.provider}:${event.ok ? 'ok' : 'error'}`]);
  if (event.fallbackUsed) {
    await redisCmd(['INCR', 'ai:stats:fallback']);
  }
  if (event.errorKind === 'rate_limit') {
    await redisCmd(['INCR', 'ai:stats:rate_limit']);
  }
  if (event.estTokens && event.estTokens > 0) {
    await redisCmd(['INCRBY', 'ai:stats:est_tokens', Math.round(event.estTokens)]);
  }
  // Never store prompts, user messages, or API keys in logs
  await redisCmd(['LPUSH', 'ai:logs:recent', JSON.stringify(event)]);
  await redisCmd(['LTRIM', 'ai:logs:recent', 0, 19]);
}

async function isInCooldown(provider: AiProviderName): Promise<boolean> {
  const val = await redisCmd(['GET', `ai:cb:${provider}`]);
  return Boolean(val);
}

async function tripCircuitBreaker(provider: AiProviderName, kind: string): Promise<void> {
  if (kind === 'rate_limit' || kind === 'server' || kind === 'quota' || kind === 'timeout') {
    await redisCmd(['SET', `ai:cb:${provider}`, '1', 'EX', PROVIDER_COOLDOWN_SEC]);
  }
}

function invoke(provider: AiProviderName, req: AiGenerateRequest): Promise<AiGenerateResult> {
  return provider === 'openrouter' ? callOpenRouter(req) : callGemini(req);
}

/**
 * Sequential Primary -> Fallback with circuit breaker & zero infinite retry.
 * - Stops immediately on 401/403 (auth) or config errors (never hides bad API keys).
 * - Trips 60s circuit breaker on 429/5xx/quota/timeout.
 * - Never invokes both providers in parallel.
 */
export async function generateWithFallback(
  req: AiGenerateRequest,
): Promise<AiGenerateResult & { fallbackUsed: boolean; estTokens: number }> {
  const primaryEnv = (process.env.AI_PRIMARY_PROVIDER || 'openrouter').trim().toLowerCase();
  const primary: AiProviderName = primaryEnv === 'gemini' ? 'gemini' : 'openrouter';
  const secondary: AiProviderName = primary === 'openrouter' ? 'gemini' : 'openrouter';
  const fallbackEnabled = process.env.AI_FALLBACK_ENABLED !== 'false';

  const inputTokens =
    estimateTokens(req.systemPrompt) +
    estimateTokens(req.message) +
    req.history.reduce((sum, h) => sum + estimateTokens(h.content), 0);

  const primaryCooling = await isInCooldown(primary);
  let primaryErr: AiProviderError | null = null;

  if (!primaryCooling) {
    try {
      const res = await invoke(primary, req);
      const estTokens = inputTokens + estimateTokens(res.text);
      await recordProviderEvent({
        at: new Date().toISOString(),
        provider: res.provider,
        model: res.model,
        fallbackUsed: false,
        ok: true,
        latencyMs: res.latencyMs,
        estTokens,
      });
      return { ...res, fallbackUsed: false, estTokens };
    } catch (err) {
      primaryErr =
        err instanceof AiProviderError
          ? err
          : new AiProviderError(primary, 'server', err instanceof Error ? err.message : 'Error');

      await tripCircuitBreaker(primary, primaryErr.kind);
      await recordProviderEvent({
        at: new Date().toISOString(),
        provider: primary,
        model: primary,
        fallbackUsed: false,
        ok: false,
        errorKind: primaryErr.kind,
      });

      // Do not mask invalid credentials by calling fallback
      if (primaryErr.kind === 'auth') {
        throw primaryErr;
      }
    }
  } else {
    primaryErr = new AiProviderError(primary, 'rate_limit', `${primary} in cooldown`, 429);
  }

  if (!fallbackEnabled) {
    throw primaryErr;
  }

  const secondaryCooling = await isInCooldown(secondary);
  if (secondaryCooling) {
    throw new AiProviderError(secondary, 'quota', 'All providers in cooldown', 503);
  }

  try {
    const fb = await invoke(secondary, req);
    const estTokens = inputTokens + estimateTokens(fb.text);
    await recordProviderEvent({
      at: new Date().toISOString(),
      provider: fb.provider,
      model: fb.model,
      fallbackUsed: true,
      ok: true,
      latencyMs: fb.latencyMs,
      estTokens,
    });
    return { ...fb, fallbackUsed: true, estTokens };
  } catch (err2) {
    const secondaryErr =
      err2 instanceof AiProviderError
        ? err2
        : new AiProviderError(secondary, 'server', err2 instanceof Error ? err2.message : 'Error');

    await tripCircuitBreaker(secondary, secondaryErr.kind);
    await recordProviderEvent({
      at: new Date().toISOString(),
      provider: secondary,
      model: secondary,
      fallbackUsed: true,
      ok: false,
      errorKind: secondaryErr.kind,
    });
    throw secondaryErr;
  }
}
