import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Code2, MessageSquare, Send, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { fetchKnowledge, retrieveRelevantKnowledge } from '../lib/aiKnowledge';

interface ChatMsg {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  sources?: string[];
}

const MAX_LEN = 500;

const CHAT_COPY = {
  id: {
    title: 'Faiz AI',
    subtitle: 'Tanya cepat',
    placeholder: 'Tanya sesuatu...',
    greeting: 'Halo! Mau tanya soal skill, pengalaman, atau proyek Faiz?',
    quick: ['Cara order?', 'Skill utama?', 'Pengalaman magang?', 'Kontak?'],
    fallbackNoServer: 'Info dari data aktif:\n\n',
    notFound: 'Belum ada infonya. Email ke **faizalba74@gmail.com**.',
  },
  en: {
    title: 'Faiz AI',
    subtitle: 'Quick Q&A',
    placeholder: 'Ask anything...',
    greeting: "Hi! Ask about Faiz's skills, experience, or projects.",
    quick: ['How to order?', 'Main stack?', 'Internship?', 'Contact?'],
    fallbackNoServer: 'From active data:\n\n',
    notFound: 'Not available yet. Email **faizalba74@gmail.com**.',
  },
};

/**
 * XSS-safe minimalist Markdown renderer (zero dangerouslySetInnerHTML).
 * Supports **bold**, `inline code`, [label](https://...), and bullet lists.
 */
function renderInline(line: string, keyPrefix: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)\s]+\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;

  while ((m = regex.exec(line)) !== null) {
    if (m.index > last) parts.push(line.slice(last, m.index));
    const token = m[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(<strong key={`${keyPrefix}-b-${i++}`}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={`${keyPrefix}-c-${i++}`}
          className="px-1 py-0.5 rounded bg-black/15 dark:bg-white/15 font-mono text-[11.5px]"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith('[')) {
      const lm = token.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
      if (lm) {
        parts.push(
          <a
            key={`${keyPrefix}-a-${i++}`}
            href={lm[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:opacity-80"
          >
            {lm[1]}
          </a>,
        );
      } else {
        parts.push(token);
      }
    }
    last = m.index + token.length;
  }

  if (last < line.length) parts.push(line.slice(last));
  return parts;
}

const SafeMarkdown: React.FC<{ text: string }> = ({ text }) => {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 text-[13px] leading-relaxed">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-1" />;
        if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
          return (
            <div key={idx} className="flex gap-2">
              <span className="opacity-60">•</span>
              <span className="min-w-0 flex-1">{renderInline(trimmed.slice(2), `${idx}`)}</span>
            </div>
          );
        }
        return <p key={idx} className="m-0">{renderInline(trimmed, `${idx}`)}</p>;
      })}
    </div>
  );
};

const ACTION_TRIGGER_RE =
  /\b(order|pesan|proyek|project|prd|mulai|start|jasa|hire|kerja sama|hubungi|contact|budget|harga|biaya)\b/i;

function shouldShowProjectButton(text: string): boolean {
  return ACTION_TRIGGER_RE.test(text);
}

export const FloatingAiChat: React.FC = () => {
  const { lang, route, navigate, prefersReducedMotion } = usePortfolio();
  const copy = CHAT_COPY[lang];

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    { id: 'greet', role: 'assistant', text: copy.greeting },
  ]);
  const sessionIdRef = useRef<string>(
    (() => {
      try {
        const existing = sessionStorage.getItem('fa-chat-sid');
        if (existing) return existing;
        const next = `sid_${Math.random().toString(36).slice(2, 14)}`;
        sessionStorage.setItem('fa-chat-sid', next);
        return next;
      } catch {
        return `sid_${Math.random().toString(36).slice(2, 14)}`;
      }
    })(),
  );
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === 'greet'
        ? [{ id: 'greet', role: 'assistant', text: copy.greeting }]
        : prev,
    );
  }, [copy.greeting]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }, [messages, busy, open, prefersReducedMotion]);

  if (route === 'admin') return null;

  const sendMessage = async (rawText: string) => {
    const question = rawText.trim().slice(0, MAX_LEN);
    if (!question || busy) return;

    const userMsg: ChatMsg = { id: `u-${Date.now()}`, role: 'user', text: question };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setBusy(true);

    const history = messages
      .filter((m) => m.id !== 'greet')
      .slice(-4)
      .map((m) => ({ role: m.role, content: m.text.slice(0, MAX_LEN) }));

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: question,
          lang,
          history,
          sessionId: sessionIdRef.current,
        }),
      });

      if (res.ok) {
        const data = await res.json().catch(() => ({}));
        if (data?.ok && data?.answer) {
          setMessages((prev) => [
            ...prev,
            {
              id: `a-${Date.now()}`,
              role: 'assistant',
              text: data.answer,
              sources: Array.isArray(data.sources)
                ? data.sources.map((s: any) => s.title).filter(Boolean)
                : undefined,
            },
          ]);
          setBusy(false);
          return;
        }
      }

      // If /api/chat returns 429 rate limit or explicit validation error, show it directly
      if (res.status === 429 || res.status === 400) {
        const errData = await res.json().catch(() => ({}));
        setMessages((prev) => [
          ...prev,
          { id: `a-${Date.now()}`, role: 'assistant', text: errData?.error || copy.notFound },
        ]);
        setBusy(false);
        return;
      }

      // Clean fallback on static localhost without NVIDIA_API_KEY: local selective retrieval
      const { items } = await fetchKnowledge(false);
      const hits = retrieveRelevantKnowledge(question, items, 3);
      if (hits.length > 0) {
        const summary = hits.map((h) => `- **${h.title}**: ${h.content}`).join('\n');
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            text: `${copy.fallbackNoServer}${summary}`,
            sources: hits.map((h) => h.title),
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { id: `a-${Date.now()}`, role: 'assistant', text: copy.notFound },
        ]);
      }
    } catch {
      const { items } = await fetchKnowledge(false);
      const hits = retrieveRelevantKnowledge(question, items, 3);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text:
            hits.length > 0
              ? `${copy.fallbackNoServer}${hits.map((h) => `- **${h.title}**: ${h.content}`).join('\n')}`
              : copy.notFound,
        },
      ]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.aside
            aria-label={copy.title}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-20 right-3 sm:right-5 z-[88] w-[calc(100vw-24px)] max-w-[380px] h-[min(520px,calc(100dvh-120px))] rounded-2xl border border-[var(--line-2)] bg-[var(--bg)]/95 backdrop-blur-md text-[var(--ink)] shadow-[0_24px_70px_rgba(0,0,0,0.45)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-[var(--line)] flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-full bg-[var(--ink)] text-[var(--bg)] grid place-items-center shrink-0">
                  <Code2 className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[13.5px] font-bold truncate">{copy.title}</div>
                  <div className="text-[10.5px] text-[var(--muted)] truncate">{copy.subtitle}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="w-8 h-8 rounded-full border border-[var(--line)] bg-transparent text-[var(--ink)] grid place-items-center cursor-pointer hover:border-[var(--ink)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 ${
                      m.role === 'user'
                        ? 'bg-[var(--ink)] text-[var(--bg)] rounded-br-sm'
                        : 'bg-[var(--surface)] border border-[var(--line)] text-[var(--ink)] rounded-bl-sm'
                    }`}
                  >
                    {m.role === 'user' ? (
                      <p className="m-0 text-[13px] leading-relaxed whitespace-pre-wrap">{m.text}</p>
                    ) : (
                      <SafeMarkdown text={m.text} />
                    )}
                  </div>
                  {m.role === 'assistant' && m.id !== 'greet' && shouldShowProjectButton(m.text) && (
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        navigate('prd');
                      }}
                      className="mt-2 inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full border-0 bg-[var(--ink)] text-[var(--bg)] text-[11.5px] font-semibold cursor-pointer hover:opacity-85 transition-opacity"
                    >
                      <span>{lang === 'id' ? 'Mulai Proyek' : 'Start Project'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                  {m.sources && m.sources.length > 0 && (
                    <div className="mt-1 flex flex-wrap gap-1 max-w-[88%]">
                      {m.sources.map((src) => (
                        <span
                          key={src}
                          className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-[var(--surface)] border border-[var(--line)] text-[var(--muted)]"
                        >
                          {src}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Typing indicator */}
              {busy && (
                <div className="flex items-start">
                  <div className="rounded-2xl rounded-bl-sm px-3.5 py-2.5 bg-[var(--surface)] border border-[var(--line)] inline-flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--muted)] animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--muted)] animate-bounce [animation-delay:0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--muted)] animate-bounce [animation-delay:0.3s]" />
                  </div>
                </div>
              )}

              {/* Quick questions when conversation just started */}
              {messages.length === 1 && !busy && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {copy.quick.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendMessage(q)}
                      className="text-left text-[11.5px] px-2.5 py-1.5 rounded-full border border-[var(--line-2)] bg-transparent text-[var(--ink-2)] hover:text-[var(--ink)] hover:border-[var(--ink)] cursor-pointer transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="p-3 border-t border-[var(--line)] shrink-0"
            >
              <div className="flex items-center gap-2 rounded-xl border border-[var(--line-2)] bg-[var(--surface)] px-3 py-1.5 focus-within:border-[var(--ink)]">
                <input
                  type="text"
                  value={input}
                  maxLength={MAX_LEN}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={copy.placeholder}
                  className="flex-1 bg-transparent border-0 outline-none text-[13px] text-[var(--ink)] placeholder:text-[var(--muted)]"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || busy}
                  aria-label="Send message"
                  className="w-8 h-8 rounded-lg border-0 bg-[var(--ink)] text-[var(--bg)] grid place-items-center cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="mt-1 flex justify-end text-[10px] font-mono text-[var(--muted)]">
                {input.length}/{MAX_LEN}
              </div>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Floating Bubble Button */}
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        aria-expanded={open}
        aria-label={open ? 'Close AI chat' : copy.title}
        className="fixed bottom-4 right-4 sm:right-5 z-[89] w-13 h-13 p-3.5 rounded-full bg-[var(--ink)] text-[var(--bg)] border border-[var(--line-2)] shadow-[0_14px_40px_rgba(0,0,0,0.45)] grid place-items-center cursor-pointer transition-transform hover:scale-105 active:scale-95"
      >
        {open ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
      </button>
    </>
  );
};

