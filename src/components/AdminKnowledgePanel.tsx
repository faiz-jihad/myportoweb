import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Check,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  Loader2,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import {
  KNOWLEDGE_CATEGORIES,
  createKnowledge,
  deleteKnowledge,
  fetchKnowledge,
  updateKnowledge,
  type KnowledgeCategory,
  type KnowledgeDraft,
  type KnowledgeItem,
} from '../lib/aiKnowledge';

const EMPTY_DRAFT: KnowledgeDraft = {
  title: '',
  category: 'Profil',
  content: '',
  isActive: true,
};

export const AdminKnowledgePanel: React.FC = () => {
  const [items, setItems] = useState<KnowledgeItem[]>([]);
  const [source, setSource] = useState<'supabase' | 'local'>('local');
  const [loading, setLoading] = useState(true);
  const [loadErr, setLoadErr] = useState<string | null>(null);

  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState<'all' | KnowledgeCategory>('all');
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<KnowledgeDraft>(EMPTY_DRAFT);
  const [editorTab, setEditorTab] = useState<'write' | 'preview'>('write');
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ text: string; isError?: boolean } | null>(null);

  // Dual AI Provider status (server-side booleans & Redis metrics only — zero keys)
  const [aiStatus, setAiStatus] = useState<any | null>(null);
  const [testingProvider, setTestingProvider] = useState<'openrouter' | 'gemini' | null>(null);
  const [testResult, setTestResult] = useState<string | null>(null);

  const loadAiStatus = async () => {
    try {
      const token = supabase ? (await supabase.auth.getSession()).data.session?.access_token : null;
      if (!token) return;
      const res = await fetch('/api/ai-status', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.ok) setAiStatus(data);
      }
    } catch {
      // Static localhost without serverless /api/ai-status
    }
  };

  const runProviderTest = async (provider: 'openrouter' | 'gemini') => {
    setTestingProvider(provider);
    setTestResult(null);
    try {
      const token = supabase ? (await supabase.auth.getSession()).data.session?.access_token : null;
      if (!token) {
        setTestResult('Login Supabase diperlukan untuk uji server provider.');
        return;
      }
      const res = await fetch('/api/ai-status', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ provider }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.ok) {
        setTestResult(`${provider} OK (${data.model}, ${data.latencyMs}ms)`);
      } else {
        setTestResult(`${provider} gagal (${data?.errorKind || res.status}): ${data?.error || 'Error'}`);
      }
      void loadAiStatus();
    } catch {
      setTestResult('Endpoint /api/ai-status hanya aktif setelah deploy ke Vercel.');
    } finally {
      setTestingProvider(null);
    }
  };

  const showToast = (text: string, isError = false) => {
    setToast({ text, isError });
    window.setTimeout(() => setToast(null), 3200);
  };

  const loadAll = async () => {
    setLoading(true);
    const res = await fetchKnowledge(true);
    setItems(res.items);
    setSource(res.source);
    setLoadErr(res.error || null);
    setLoading(false);
  };

  useEffect(() => {
    loadAll();
    void loadAiStatus();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (catFilter !== 'all' && it.category !== catFilter) return false;
      if (!q) return true;
      return (
        it.title.toLowerCase().includes(q) ||
        it.category.toLowerCase().includes(q) ||
        it.content.toLowerCase().includes(q)
      );
    });
  }, [items, query, catFilter]);

  const openNew = () => {
    setEditingId(null);
    setDraft(EMPTY_DRAFT);
    setEditorTab('write');
    setEditorOpen(true);
  };

  const openEdit = (item: KnowledgeItem) => {
    setEditingId(item.id);
    setDraft({
      title: item.title,
      category: item.category,
      content: item.content,
      isActive: item.isActive,
    });
    setEditorTab('write');
    setEditorOpen(true);
  };

  const invalidateAiCache = async () => {
    try {
      const token = supabase ? (await supabase.auth.getSession()).data.session?.access_token : null;
      if (!token) return;
      await fetch('/api/ai-cache-invalidate', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch {
      // Ignore on static localhost
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.title.trim() || !draft.content.trim()) {
      showToast('Judul dan konten wajib diisi.', true);
      return;
    }
    setSaving(true);
    if (editingId) {
      const res = await updateKnowledge(editingId, draft);
      setSaving(false);
      if (res.error || !res.item) {
        showToast(res.error || 'Gagal menyimpan perubahan.', true);
        return;
      }
      setItems((prev) => prev.map((it) => (it.id === editingId ? res.item! : it)));
      setEditorOpen(false);
      void invalidateAiCache();
      showToast('Knowledge berhasil diperbarui.');
    } else {
      const res = await createKnowledge(draft);
      setSaving(false);
      if (res.error || !res.item) {
        showToast(res.error || 'Gagal menambah knowledge.', true);
        return;
      }
      setItems((prev) => [res.item!, ...prev]);
      setEditorOpen(false);
      void invalidateAiCache();
      showToast('Knowledge baru ditambahkan.');
    }
  };

  const handleToggleActive = async (item: KnowledgeItem) => {
    const res = await updateKnowledge(item.id, { isActive: !item.isActive });
    if (res.error || !res.item) {
      showToast(res.error || 'Gagal mengubah status.', true);
      return;
    }
    setItems((prev) => prev.map((it) => (it.id === item.id ? res.item! : it)));
    void invalidateAiCache();
    showToast(res.item.isActive ? 'Knowledge diaktifkan.' : 'Knowledge dinonaktifkan.');
  };

  const handleDelete = async (id: string) => {
    const res = await deleteKnowledge(id);
    if (!res.ok) {
      showToast(res.error || 'Gagal menghapus knowledge.', true);
      return;
    }
    setItems((prev) => prev.filter((it) => it.id !== id));
    setConfirmDeleteId(null);
    void invalidateAiCache();
    showToast('Knowledge dihapus.');
  };

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('id-ID', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  return (
    <div className="space-y-6">
      {/* Dual AI Provider Status & Test Card (No API keys exposed) */}
      <div className="jr-bento-tile p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#00AA6C]" />
            <h3 className="text-sm font-bold m-0">Dual AI Provider</h3>
            <span className="text-[10.5px] font-mono text-[var(--muted)]">
              Primary: {aiStatus?.primaryProvider || 'openrouter'} → Fallback:{' '}
              {aiStatus?.fallbackProvider || 'gemini'}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={testingProvider !== null}
              onClick={() => void runProviderTest('openrouter')}
              className="h-8 px-3 rounded-lg border border-[var(--line-2)] bg-transparent text-[var(--ink)] text-xs font-semibold cursor-pointer hover:border-[var(--ink)] inline-flex items-center gap-1.5 disabled:opacity-50"
            >
              {testingProvider === 'openrouter' && <Loader2 className="w-3 h-3 animate-spin" />}
              Test OpenRouter
            </button>
            <button
              type="button"
              disabled={testingProvider !== null}
              onClick={() => void runProviderTest('gemini')}
              className="h-8 px-3 rounded-lg border border-[var(--line-2)] bg-transparent text-[var(--ink)] text-xs font-semibold cursor-pointer hover:border-[var(--ink)] inline-flex items-center gap-1.5 disabled:opacity-50"
            >
              {testingProvider === 'gemini' && <Loader2 className="w-3 h-3 animate-spin" />}
              Test Gemini
            </button>
            <button
              type="button"
              onClick={() => void loadAiStatus()}
              title="Refresh provider metrics"
              aria-label="Refresh provider metrics"
              className="w-8 h-8 rounded-lg border border-[var(--line-2)] bg-transparent text-[var(--ink)] grid place-items-center cursor-pointer hover:border-[var(--ink)]"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          <div className="rounded-lg border border-[var(--line)] p-3">
            <div className="text-[10px] font-mono uppercase text-[var(--muted)]">OpenRouter (Free)</div>
            <div className="font-bold mt-1">
              {aiStatus ? (aiStatus.providers.openrouter.configured ? 'Configured' : 'Missing Key') : 'Server Only'}
            </div>
            <div className="text-[10.5px] font-mono text-[var(--muted)] truncate mt-0.5">
              {aiStatus?.providers?.openrouter?.model || 'openrouter/free'}
            </div>
          </div>
          <div className="rounded-lg border border-[var(--line)] p-3">
            <div className="text-[10px] font-mono uppercase text-[var(--muted)]">Gemini Flash</div>
            <div className="font-bold mt-1">
              {aiStatus ? (aiStatus.providers.gemini.configured ? 'Configured' : 'Missing Key') : 'Server Only'}
            </div>
            <div className="text-[10.5px] font-mono text-[var(--muted)] truncate mt-0.5">
              {aiStatus?.providers?.gemini?.model || 'gemini-2.5-flash'}
            </div>
          </div>
          <div className="rounded-lg border border-[var(--line)] p-3">
            <div className="text-[10px] font-mono uppercase text-[var(--muted)]">Fallbacks</div>
            <div className="font-bold text-base mt-0.5">{aiStatus?.stats?.fallback ?? '-'}</div>
            <div className="text-[10px] font-mono text-[var(--muted)]">
              OK: {aiStatus?.stats?.ok ?? '-'}
            </div>
          </div>
          <div className="rounded-lg border border-[var(--line)] p-3">
            <div className="text-[10px] font-mono uppercase text-[var(--muted)]">Errors / 429</div>
            <div className="font-bold text-base mt-0.5">
              {aiStatus ? `${aiStatus.stats.error} / ${aiStatus.stats.rateLimit}` : '-'}
            </div>
            <div className="text-[10px] font-mono text-[var(--muted)]">
              Redis: {aiStatus ? (aiStatus.providers.redis.configured ? 'On' : 'Off') : '-'}
            </div>
          </div>
        </div>

        {testResult && (
          <div className="text-xs font-mono px-3 py-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)]">
            {testResult}
          </div>
        )}
      </div>

      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight m-0">AI Knowledge Base</h2>
          <p className="text-xs text-[var(--muted)] mt-1 m-0">
            Sumber data utama untuk Floating AI Chatbot · Mode:{' '}
            <strong className="text-[var(--ink)]">{source === 'supabase' ? 'Supabase DB' : 'Local Cache'}</strong>
            {' · '}
            {items.filter((i) => i.isActive).length} aktif / {items.length} total
          </p>
        </div>
        <button type="button" onClick={openNew} className="btn-noir">
          <Plus className="w-4 h-4" />
          <span>Tambah Knowledge</span>
        </button>
      </div>

      {loadErr && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-300">
          Tabel <code>ai_knowledge</code> belum tersedia di Supabase ({loadErr}). Sementara memakai
          cache lokal — jalankan <code>supabase/ai_knowledge.sql</code> di SQL Editor untuk sinkronisasi penuh.
        </div>
      )}

      {toast && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-2.5 text-xs font-medium ${
            toast.isError
              ? 'border-red-500/40 bg-red-500/10 text-red-400'
              : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
          }`}
        >
          {toast.text}
        </div>
      )}

      {/* Search + Category Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari judul, kategori, isi..."
            className="w-full h-10 pl-9 pr-3 rounded-lg bg-[var(--surface)] border border-[var(--line-2)] text-[var(--ink)] text-sm outline-none focus:border-[var(--ink)]"
          />
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            type="button"
            onClick={() => setCatFilter('all')}
            className={`h-8 px-3 rounded-full text-[11px] font-semibold border cursor-pointer whitespace-nowrap shrink-0 ${
              catFilter === 'all'
                ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]'
                : 'bg-transparent text-[var(--muted)] border-[var(--line)] hover:border-[var(--ink)]'
            }`}
          >
            Semua
          </button>
          {KNOWLEDGE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCatFilter(cat)}
              className={`h-8 px-3 rounded-full text-[11px] font-semibold border cursor-pointer whitespace-nowrap shrink-0 ${
                catFilter === cat
                  ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]'
                  : 'bg-transparent text-[var(--muted)] border-[var(--line)] hover:border-[var(--ink)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Knowledge List */}
      {loading ? (
        <div className="jr-bento-tile p-10 text-center text-sm text-[var(--muted)]">
          Memuat knowledge base...
        </div>
      ) : filtered.length === 0 ? (
        <div className="jr-bento-tile p-10 text-center">
          <p className="font-semibold text-base m-0">Belum ada knowledge yang cocok.</p>
          <p className="text-xs text-[var(--muted)] mt-1 m-0">Tambah data baru atau ubah kata kunci pencarian.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {filtered.map((item) => (
            <article
              key={item.id}
              className={`jr-bento-tile p-4 sm:p-5 flex flex-col gap-3 transition-opacity ${
                item.isActive ? 'opacity-100' : 'opacity-55'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-[10.5px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border border-[var(--line-2)] text-[var(--ink-2)]">
                      {item.category}
                    </span>
                    <span
                      className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-full ${
                        item.isActive
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : 'bg-zinc-500/20 text-zinc-400'
                      }`}
                    >
                      {item.isActive ? 'Aktif' : 'Nonaktif'}
                    </span>
                  </div>
                  <h3 className="text-base font-bold m-0">{item.title}</h3>
                  <p className="text-xs text-[var(--muted)] mt-1.5 leading-relaxed line-clamp-3 whitespace-pre-wrap m-0">
                    {item.content}
                  </p>
                  <div className="mt-2.5 text-[10.5px] font-mono text-[var(--muted)]">
                    Dibuat: {formatDate(item.createdAt)} · Diperbarui: {formatDate(item.updatedAt)}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleActive(item)}
                    title={item.isActive ? 'Nonaktifkan' : 'Aktifkan'}
                    className="h-8 px-2.5 rounded-lg border border-[var(--line)] bg-transparent text-[var(--ink)] hover:border-[var(--ink)] text-xs cursor-pointer inline-flex items-center gap-1"
                  >
                    {item.isActive ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(item)}
                    title="Edit"
                    className="h-8 px-2.5 rounded-lg border border-[var(--line)] bg-transparent text-[var(--ink)] hover:border-[var(--ink)] text-xs cursor-pointer inline-flex items-center gap-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  {confirmDeleteId === item.id ? (
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="h-8 px-2.5 rounded-lg border-0 bg-red-600 text-white text-xs font-semibold cursor-pointer inline-flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" /> Hapus
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(item.id)}
                      title="Hapus"
                      className="h-8 px-2.5 rounded-lg border border-[var(--line)] bg-transparent text-red-400 hover:border-red-500/60 text-xs cursor-pointer inline-flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Editor Modal with Live Preview */}
      {editorOpen && (
        <div
          className="fixed inset-0 z-[95] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setEditorOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-2xl bg-[var(--bg)] border border-[var(--line-2)] p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-bold m-0">
                {editingId ? 'Edit Knowledge' : 'Tambah Knowledge Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label="Tutup editor"
                className="w-8 h-8 rounded-full border border-[var(--line)] bg-transparent text-[var(--ink)] grid place-items-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="block sm:col-span-2">
                <span className="block text-xs font-semibold mb-1">Judul *</span>
                <input
                  type="text"
                  value={draft.title}
                  onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Contoh: Pengalaman Magang IT Solution"
                  required
                  className="w-full h-10 px-3 rounded-lg bg-[var(--surface)] border border-[var(--line-2)] text-[var(--ink)] text-sm outline-none focus:border-[var(--ink)]"
                />
              </label>

              <label className="block">
                <span className="block text-xs font-semibold mb-1">Kategori *</span>
                <select
                  value={draft.category}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, category: e.target.value as KnowledgeCategory }))
                  }
                  className="w-full h-10 px-3 rounded-lg bg-[var(--surface)] border border-[var(--line-2)] text-[var(--ink)] text-sm outline-none focus:border-[var(--ink)]"
                >
                  {KNOWLEDGE_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {/* Write / Preview Tabs */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold">Konten Detail *</span>
                <div className="inline-flex rounded-lg border border-[var(--line)] p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setEditorTab('write')}
                    className={`px-2.5 py-1 rounded-md border-0 cursor-pointer inline-flex items-center gap-1 ${
                      editorTab === 'write'
                        ? 'bg-[var(--ink)] text-[var(--bg)] font-semibold'
                        : 'bg-transparent text-[var(--muted)]'
                    }`}
                  >
                    <FileText className="w-3 h-3" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditorTab('preview')}
                    className={`px-2.5 py-1 rounded-md border-0 cursor-pointer inline-flex items-center gap-1 ${
                      editorTab === 'preview'
                        ? 'bg-[var(--ink)] text-[var(--bg)] font-semibold'
                        : 'bg-transparent text-[var(--muted)]'
                    }`}
                  >
                    <Eye className="w-3 h-3" /> Preview
                  </button>
                </div>
              </div>

              {editorTab === 'write' ? (
                <textarea
                  rows={8}
                  value={draft.content}
                  onChange={(e) => setDraft((p) => ({ ...p, content: e.target.value }))}
                  placeholder="Tulis fakta lengkap yang boleh digunakan AI untuk menjawab pertanyaan pengunjung..."
                  required
                  className="w-full p-3.5 rounded-lg bg-[var(--surface)] border border-[var(--line-2)] text-[var(--ink)] text-sm leading-relaxed outline-none resize-y focus:border-[var(--ink)]"
                />
              ) : (
                <div className="min-h-[190px] p-4 rounded-lg bg-[var(--surface)] border border-[var(--line)] text-sm leading-relaxed whitespace-pre-wrap">
                  <div className="text-[10.5px] font-mono uppercase tracking-wider text-[var(--muted)] mb-1">
                    {draft.category} · {draft.isActive ? 'Aktif' : 'Nonaktif'}
                  </div>
                  <div className="font-bold text-base mb-2">{draft.title || '(Tanpa judul)'}</div>
                  {draft.content || <span className="text-[var(--muted)]">Belum ada konten.</span>}
                </div>
              )}
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={draft.isActive}
                onChange={(e) => setDraft((p) => ({ ...p, isActive: e.target.checked }))}
                className="w-4 h-4 accent-[#00AA6C]"
              />
              <span>Aktif (dipakai chatbot AI untuk menjawab pengunjung)</span>
            </label>

            <div className="pt-3 border-t border-[var(--line)] flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="btn-noir ghost"
              >
                Batal
              </button>
              <button type="submit" disabled={saving} className="btn-noir">
                {saving ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Simpan Knowledge'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

