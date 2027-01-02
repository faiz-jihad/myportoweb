import {
  AiProviderError,
  classifyHttpError,
  fetchWithTimeout,
  type AiGenerateRequest,
  type AiGenerateResult,
} from './provider.js';

export function getGeminiConfig() {
  const apiKey = process.env.GEMINI_API_KEY?.trim() || '';
  const model = process.env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash';
  return { apiKey, model };
}

export async function callGemini(req: AiGenerateRequest): Promise<AiGenerateResult> {
  const { apiKey, model } = getGeminiConfig();

  if (!apiKey) {
    throw new AiProviderError('gemini', 'config', 'GEMINI_API_KEY belum diset di server.');
  }

  const started = Date.now();
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model,
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const contents = [
    ...req.history.map((h) => ({
      role: h.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: h.content }],
    })),
    {
      role: 'user',
      parts: [{ text: req.message }],
    },
  ];

  const res = await fetchWithTimeout(
    endpoint,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: req.systemPrompt }],
        },
        contents,
        generationConfig: {
          temperature: req.temperature,
          maxOutputTokens: req.maxTokens,
        },
      }),
    },
    req.timeoutMs,
    'gemini',
  );

  const data: any = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = String(data?.error?.message || `Gemini HTTP ${res.status}`);
    throw new AiProviderError('gemini', classifyHttpError(res.status, msg), msg, res.status);
  }

  const text = String(data?.candidates?.[0]?.content?.parts?.[0]?.text || '').trim();
  if (!text) {
    throw new AiProviderError('gemini', 'server', 'Gemini mengembalikan jawaban kosong.');
  }

  return {
    provider: 'gemini',
    model,
    text,
    latencyMs: Date.now() - started,
  };
}

