import {
  AiProviderError,
  classifyHttpError,
  fetchWithTimeout,
  isFreeOpenRouterModel,
  type AiGenerateRequest,
  type AiGenerateResult,
} from './provider.js';

export function getOpenRouterConfig() {
  const apiKey = process.env.OPENROUTER_API_KEY?.trim() || '';
  const model = process.env.OPENROUTER_MODEL?.trim() || 'openrouter/free';
  const baseUrl = (process.env.OPENROUTER_BASE_URL?.trim() || 'https://openrouter.ai/api/v1').replace(/\/$/, '');
  return { apiKey, model, baseUrl };
}

/**
 * Calls OpenRouter using FREE-ONLY models (`openrouter/free` or `*:free`).
 * Never allows paid models or paid fallback routing.
 */
export async function callOpenRouter(req: AiGenerateRequest): Promise<AiGenerateResult> {
  const { apiKey, model, baseUrl } = getOpenRouterConfig();

  if (!apiKey) {
    throw new AiProviderError('openrouter', 'config', 'OPENROUTER_API_KEY belum diset di server.');
  }

  // Hard guard: never allow routing to a paid model
  if (!isFreeOpenRouterModel(model)) {
    throw new AiProviderError(
      'openrouter',
      'config',
      `Model "${model}" ditolak: hanya model gratis (openrouter/free atau *:free) yang diizinkan.`,
    );
  }

  const started = Date.now();
  const messages = [
    { role: 'system', content: req.systemPrompt },
    ...req.history.map((h) => ({ role: h.role, content: h.content })),
    { role: 'user', content: req.message },
  ];

  const res = await fetchWithTimeout(
    `${baseUrl}/chat/completions`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'X-Title': 'Faiz Al Baihaqi Portfolio',
      },
      body: JSON.stringify({
        model,
        messages,
        max_tokens: req.maxTokens,
        temperature: req.temperature,
      }),
    },
    req.timeoutMs,
    'openrouter',
  );

  const data: any = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = String(data?.error?.message || `OpenRouter HTTP ${res.status}`);
    throw new AiProviderError('openrouter', classifyHttpError(res.status, msg), msg, res.status);
  }

  const text = String(data?.choices?.[0]?.message?.content || '').trim();
  if (!text) {
    throw new AiProviderError('openrouter', 'server', 'OpenRouter mengembalikan jawaban kosong.');
  }

  return {
    provider: 'openrouter',
    model: String(data?.model || model),
    text,
    latencyMs: Date.now() - started,
  };
}

