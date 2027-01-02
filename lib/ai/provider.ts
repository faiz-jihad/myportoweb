export type AiProviderName = 'openrouter' | 'gemini';

export type AiErrorKind =
  | 'config'
  | 'auth'
  | 'quota'
  | 'rate_limit'
  | 'timeout'
  | 'server'
  | 'invalid';

export interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

export interface AiGenerateRequest {
  systemPrompt: string;
  history: ChatTurn[];
  message: string;
  maxTokens: number;
  temperature: number;
  timeoutMs: number;
}

export interface AiGenerateResult {
  provider: AiProviderName;
  model: string;
  text: string;
  latencyMs: number;
}

export class AiProviderError extends Error {
  public readonly provider: AiProviderName;
  public readonly kind: AiErrorKind;
  public readonly status?: number;

  constructor(provider: AiProviderName, kind: AiErrorKind, message: string, status?: number) {
    super(message);
    this.name = 'AiProviderError';
    this.provider = provider;
    this.kind = kind;
    this.status = status;
  }
}

export function classifyHttpError(status: number, rawMessage = ''): AiErrorKind {
  const lower = rawMessage.toLowerCase();
  if (status === 401 || status === 403) return 'auth';
  if (status === 429) {
    return lower.includes('quota') || lower.includes('billing') ? 'quota' : 'rate_limit';
  }
  if (status === 402 || lower.includes('insufficient') || lower.includes('credit')) return 'quota';
  if (status === 408 || status === 504) return 'timeout';
  if (status >= 500) return 'server';
  return 'invalid';
}

export function isFreeOpenRouterModel(model: string): boolean {
  const m = model.trim().toLowerCase();
  return m === 'openrouter/free' || m.endsWith(':free');
}

export async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number,
  provider: AiProviderName,
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new AiProviderError(provider, 'timeout', `${provider} request timed out after ${timeoutMs}ms`, 504);
    }
    throw new AiProviderError(provider, 'server', err instanceof Error ? err.message : 'Network error');
  } finally {
    clearTimeout(timer);
  }
}

