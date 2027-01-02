import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Database,
  Download,
  Edit3,
  KeyRound,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import type { ProjectItem, ProjectStatus } from '../data/projects';
import { uploadProjectImage } from '../lib/supabase';
import { ProjectMockup } from '../components/ProjectMockup';
import { InkWipe } from '../components/NoirMotion';
import { AdminKnowledgePanel } from '../components/AdminKnowledgePanel';

type EditorDraft = Omit<ProjectItem, 'id'> & { id?: string };

const EMPTY_DRAFT: EditorDraft = {
  slug: '',
  title: '',
  category: 'Backend & AI Project',
  location: 'Indonesia',
  year: new Date().getFullYear().toString(),
  status: 'live',
  featured: true,
  url: '',
  summary: '',
  caseFileNumber: 'FILE 08',
  client: '',
  problem: '',
  fix: '',
  outcome: '',
  metrics: [
    { label: 'Scope', value: 'Full Stack' },
    { label: 'Market', value: 'Global' },
    { label: 'Status', value: 'Launched' },
  ],
  tags: ['Website', 'Motion'],
  accentColor: '#EE5A43',
  surfaceTheme: 'noir',
  imageUrl: '',
};

const SURFACE_OPTIONS: { value: ProjectItem['surfaceTheme']; label: string; color: string }[] = [
  { value: 'noir', label: 'Noir Ink', color: '#0E0A09' },
  { value: 'cream', label: 'Warm Paper', color: '#F4EAD5' },
  { value: 'crimson', label: 'Oxblood Red', color: '#7E1311' },
  { value: 'forest', label: 'Hunter Green', color: '#143A2C' },
  { value: 'slate', label: 'Night Slate', color: '#14232E' },
];

const ACCENT_SWATCHES = ['#EE5A43', '#D49854', '#E0A04E', '#B1261A', '#1E513D', '#C9B38C'];

export const AdminPage: React.FC = () => {
  const {
    projects,
    dataSource,
    isLoadingProjects,
    dbError,
    refreshProjects,
    isAdminAuthed,
    adminEmail,
    loginAdmin,
    loginWithSupabase,
    logoutAdmin,
    adminPasscode,
    updateAdminPasscode,
    addProject,
    updateProject,
    deleteProject,
    moveProject,
    resetProjects,
    exportProjectsJson,
    importProjectsJson,
    navigate,
  } = usePortfolio();

  const [passInput, setPassInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ProjectStatus>('all');
  const [adminTab, setAdminTab] = useState<'projects' | 'knowledge'>('knowledge');
  const [editorOpen, setEditorOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [draft, setDraft] = useState<EditorDraft>(EMPTY_DRAFT);
  const [tagText, setTagText] = useState('Website, Motion');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ text: string; isError?: boolean } | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [newPass, setNewPass] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const showToast = (text: string, isError = false) => {
    setToast({ text, isError });
    setTimeout(() => setToast(null), 3500);
  };

  // Lock Screen (Supabase Auth when configured, Passcode in local mode)
  if (!isAdminAuthed) {
    const handleUnlock = async (e: React.FormEvent) => {
      e.preventDefault();
      setAuthError('');

      if (dataSource === 'supabase') {
        setAuthBusy(true);
        const res = await loginWithSupabase(emailInput, passInput);
        setAuthBusy(false);
        if (!res.ok) {
          setAuthError(res.message || 'Sign-in failed.');
        } else {
          setPassInput('');
        }
        return;
      }

      if (loginAdmin(passInput)) {
        setPassInput('');
      } else {
        setAuthError('Wrong key. Try the demo code shown below.');
      }
    };

    return (
      <section className="min-h-screen pt-[68px] flex items-center justify-center py-16 px-5">
        <div className="w-full max-w-md border-2 border-[var(--line-2)] bg-[var(--paper-2)] p-8 sm:p-10 shadow-2xl">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2.5 text-[var(--signal)]">
              <Lock className="w-4 h-4" />
              <span className="font-ui text-xs font-bold uppercase tracking-[0.18em]">
                Restricted Desk
              </span>
            </div>
            <span
              className={`font-ui text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 inline-flex items-center gap-1 ${
                dataSource === 'supabase'
                  ? 'bg-[#143A2C] text-[#F6E4C2]'
                  : 'bg-[#D49854] text-[#0E0A09]'
              }`}
            >
              <Database className="w-3 h-3" />
              {dataSource === 'supabase' ? 'Supabase' : 'Local Mode'}
            </span>
          </div>

          <h1 className="font-display font-black text-4xl leading-none tracking-[-0.03em]">
            Admin Vault
          </h1>
          <p className="text-sm text-[var(--muted)] mt-3">
            {dataSource === 'supabase'
              ? 'Sign in with your Supabase Auth admin account to create, edit, reorder, and delete live database projects.'
              : 'Running in local demo mode. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env to connect Supabase Postgres.'}
          </p>

          <form onSubmit={handleUnlock} className="mt-6 space-y-4">
            {dataSource === 'supabase' && (
              <div>
                <label
                  htmlFor="admin-email"
                  className="block font-ui text-xs font-semibold uppercase tracking-wider mb-2"
                >
                  Admin Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoFocus
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full min-h-[48px] px-4 bg-[var(--paper)] border-2 border-[var(--line-2)] text-[var(--ink)] font-ui focus:border-[var(--cream)] focus:outline-none"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="admin-passcode"
                className="block font-ui text-xs font-semibold uppercase tracking-wider mb-2"
              >
                {dataSource === 'supabase' ? 'Password' : 'Passcode'}
              </label>
              <input
                id="admin-passcode"
                type="password"
                required
                autoFocus={dataSource !== 'supabase'}
                value={passInput}
                onChange={(e) => setPassInput(e.target.value)}
                placeholder={dataSource === 'supabase' ? 'Enter password...' : 'Enter passcode...'}
                className="w-full min-h-[48px] px-4 bg-[var(--paper)] border-2 border-[var(--line-2)] text-[var(--ink)] font-ui focus:border-[var(--cream)] focus:outline-none"
              />
            </div>

            {authError && (
              <p className="text-sm font-ui text-[var(--signal)] font-semibold">{authError}</p>
            )}

            <button type="submit" disabled={authBusy} className="btn-noir w-full disabled:opacity-60">
              <KeyRound className="w-4 h-4" />
              <span>{authBusy ? 'Authenticating...' : dataSource === 'supabase' ? 'Sign In' : 'Unlock Vault'}</span>
            </button>
          </form>

          {dataSource === 'local' && (
            <div className="mt-6 pt-5 border-t border-[var(--line)] flex items-center justify-between gap-3 text-xs text-[var(--muted)]">
              <span>
                Demo code: <strong className="text-[var(--cream)]">{adminPasscode}</strong>
              </span>
              <button
                type="button"
                onClick={() => loginAdmin(adminPasscode)}
                className="bg-transparent border-0 p-0 text-[var(--cream)] underline cursor-pointer font-semibold"
              >
                Quick Unlock
              </button>
            </div>
          )}
        </div>
      </section>
    );
  }

  const openCreate = () => {
    const nextNum = String(projects.length + 1).padStart(2, '0');
    setDraft({
      ...EMPTY_DRAFT,
      caseFileNumber: `FILE ${nextNum}`,
      metrics: [
        { label: 'Scope', value: 'Full Stack' },
        { label: 'Market', value: 'Global' },
        { label: 'Status', value: 'Launched' },
      ],
    });
    setTagText('Website, Motion');
    setEditorOpen(true);
  };

  const openEdit = (p: ProjectItem) => {
    setDraft({
      ...p,
      metrics: p.metrics.length
        ? p.metrics.map((m) => ({ ...m }))
        : [
            { label: 'Scope', value: '' },
            { label: 'Market', value: '' },
            { label: 'Year', value: p.year },
          ],
    });
    setTagText(p.tags.join(', '));
    setEditorOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.title.trim()) return;
    setSaving(true);

    const tags = tagText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const payload: Omit<ProjectItem, 'id'> = {
      slug:
        draft.slug.trim() ||
        draft.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, ''),
      title: draft.title.trim(),
      category: draft.category.trim() || 'Digital Project',
      location: draft.location.trim() || 'Remote',
      year: draft.year.trim() || new Date().getFullYear().toString(),
      status: draft.status,
      featured: draft.featured,
      url: draft.url.trim(),
      summary: draft.summary.trim() || 'Case file summary pending.',
      caseFileNumber: draft.caseFileNumber.trim() || 'FILE',
      client: draft.client.trim() || draft.title.trim(),
      problem: draft.problem.trim() || 'Problem statement pending.',
      fix: draft.fix.trim() || 'Implementation details pending.',
      outcome: draft.outcome.trim() || 'Results pending.',
      metrics: draft.metrics.filter((m) => m.label.trim() || m.value.trim()),
      tags: tags.length ? tags : ['Project'],
      accentColor: draft.accentColor,
      surfaceTheme: draft.surfaceTheme,
      imageUrl: draft.imageUrl?.trim() || undefined,
    };

    const res = draft.id ? await updateProject(draft.id, payload) : await addProject(payload);
    setSaving(false);

    if (!res.ok) {
      showToast(res.message || 'Save failed.', true);
      return;
    }

    showToast(res.message || (draft.id ? `Updated "${payload.title}"` : `Added "${payload.title}"`));
    setEditorOpen(false);
  };

  // Upload to Supabase Storage when configured, or Data URL fallback in local mode
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (dataSource === 'supabase') {
      setUploadingImage(true);
      const res = await uploadProjectImage(file);
      setUploadingImage(false);
      if (res.error || !res.url) {
        showToast(res.error || 'Image upload failed.', true);
        return;
      }
      setDraft((prev) => ({ ...prev, imageUrl: res.url }));
      showToast('Uploaded screenshot to Supabase Storage');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      showToast('Please pick an image under 2 MB in local mode.', true);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraft((prev) => ({ ...prev, imageUrl: reader.result as string }));
        showToast('Image attached locally');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleExport = () => {
    const blob = new Blob([exportProjectsJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `projects-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported JSON backup');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const res = await importProjectsJson(String(reader.result || ''));
      showToast(res.message || 'Import complete', !res.ok);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const filtered = projects.filter((p) => {
    if (statusFilter !== 'all' && p.status !== statusFilter) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.caseFileNumber.toLowerCase().includes(q)
    );
  });

  const liveCount = projects.filter((p) => p.status === 'live').length;
  const soonCount = projects.filter((p) => p.status === 'soon').length;
  const redactedCount = projects.filter((p) => p.status === 'redacted').length;
  const featuredCount = projects.filter((p) => p.featured).length;

  const previewItem: ProjectItem = {
    id: draft.id || 'preview',
    ...draft,
    title: draft.title || 'Untitled Case File',
    summary: draft.summary || 'Your live summary appears inside the desk mockup as you type.',
    tags: tagText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean),
  };

  return (
    <div className="on-ink min-h-screen pb-24">
      {toast && (
        <div
          role="status"
          className={`fixed bottom-20 lg:bottom-6 right-5 z-[110] border-2 border-[#0E0A09] px-5 py-3 shadow-[6px_6px_0_rgba(0,0,0,0.6)] font-ui text-sm font-bold flex items-center gap-2 ${
            toast.isError ? 'bg-[#8A1412] text-[#FFFBF2]' : 'bg-[#F6E4C2] text-[#0E0A09]'
          }`}
        >
          <Check className="w-4 h-4 shrink-0" />
          <span>{toast.text}</span>
        </div>
      )}

      {/* Header */}
      <section className="pt-[108px] pb-12 border-b border-[var(--line)]">
        <div className="wrap flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`font-ui text-[11px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 inline-flex items-center gap-1.5 border border-[#0E0A09] ${
                  dataSource === 'supabase'
                    ? 'bg-[#143A2C] text-[#F6E4C2]'
                    : 'bg-[#D49854] text-[#0E0A09]'
                }`}
              >
                <Database className="w-3.5 h-3.5" />
                {dataSource === 'supabase' ? 'Supabase Postgres Live' : 'Local Storage Mode'}
              </span>
              {adminEmail && (
                <span className="text-xs text-[var(--muted)]">{adminEmail}</span>
              )}
            </div>
            <InkWipe>
              <h1 className="big-title mt-3">Case File Manager.</h1>
            </InkWipe>
            <p className="text-sm sm:text-base mt-3 text-[var(--muted)] max-w-[54ch]">
              {dataSource === 'supabase'
                ? 'Connected to Supabase Postgres & Storage. Every edit updates the live database immediately.'
                : 'Using localStorage fallback. Run supabase/schema.sql and add your keys in .env to switch to Supabase Postgres.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button type="button" onClick={openCreate} className="btn-noir">
              <Plus className="w-4 h-4" />
              <span>New Project</span>
            </button>
            <button
              type="button"
              onClick={() => void refreshProjects()}
              className="btn-noir ghost !px-3"
              title="Refresh from database"
              aria-label="Refresh from database"
            >
              <RefreshCw className={`w-4 h-4 ${isLoadingProjects ? 'animate-spin' : ''}`} />
            </button>
            <button type="button" onClick={() => navigate('home')} className="btn-noir ghost">
              <span>View Site</span>
            </button>
            <button
              type="button"
              onClick={() => void logoutAdmin()}
              className="btn-noir ghost !px-3"
              title="Lock / Sign Out"
              aria-label="Lock / Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Database Error Notice */}
      {dbError && (
        <div className="wrap pt-6">
          <div className="p-4 border-2 border-[#EE5A43] bg-[#8A1412]/25 text-[#F6E4C2] font-ui text-sm">
            <strong>Supabase Error:</strong> {dbError} — verify you ran{' '}
            <code>supabase/schema.sql</code> in your SQL Editor and configured your{' '}
            <code>.env</code> keys.
          </div>
        </div>
      )}

      {/* Stats Strip */}
      <section className="py-6 border-b border-[var(--line)]">
        <div className="wrap grid grid-cols-2 sm:grid-cols-5 gap-4">
          {[
            { label: 'Total Files', value: projects.length },
            { label: 'Live on Rack', value: liveCount },
            { label: 'Coming Soon', value: soonCount },
            { label: 'Redacted', value: redactedCount },
            { label: 'Featured', value: featuredCount },
          ].map((s) => (
            <div key={s.label} className="border-l-2 border-[var(--ink)] pl-3">
              <div className="font-ui text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                {s.label}
              </div>
              <div className="font-display font-black text-3xl leading-none mt-1">{s.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Admin Tab Switcher: AI Knowledge | Projects */}
      <div className="wrap pt-6">
        <div className="inline-flex rounded-xl border border-[var(--line-2)] p-1 gap-1">
          <button
            type="button"
            onClick={() => setAdminTab('knowledge')}
            className={`h-9 px-4 rounded-lg text-xs font-bold border-0 cursor-pointer transition-colors ${
              adminTab === 'knowledge'
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-transparent text-[var(--muted)] hover:text-[var(--ink)]'
            }`}
          >
            AI Knowledge Base
          </button>
          <button
            type="button"
            onClick={() => setAdminTab('projects')}
            className={`h-9 px-4 rounded-lg text-xs font-bold border-0 cursor-pointer transition-colors ${
              adminTab === 'projects'
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-transparent text-[var(--muted)] hover:text-[var(--ink)]'
            }`}
          >
            Projects ({projects.length})
          </button>
        </div>
      </div>

      {adminTab === 'knowledge' ? (
        <div className="wrap pt-6">
          <AdminKnowledgePanel />
        </div>
      ) : (
        <div className="wrap pt-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'live', 'soon', 'redacted'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`min-h-[38px] px-3.5 text-xs font-ui font-bold uppercase tracking-wider border-2 cursor-pointer transition-colors ${
                  statusFilter === st
                    ? 'bg-[var(--cream)] text-[#0E0A09] border-[var(--cream)]'
                    : 'bg-transparent text-[var(--ink)] border-[var(--line-2)] hover:border-[var(--cream)]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:flex-none sm:w-60">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter projects..."
                className="w-full min-h-[38px] pl-9 pr-3 bg-[var(--paper-2)] border-2 border-[var(--line-2)] text-[var(--ink)] font-ui text-sm focus:border-[var(--cream)] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={handleExport}
              className="min-h-[38px] px-3 border-2 border-[var(--line-2)] bg-transparent text-[var(--ink)] font-ui text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--cream)]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="min-h-[38px] px-3 border-2 border-[var(--line-2)] bg-transparent text-[var(--ink)] font-ui text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--cream)]"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Import</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => setSettingsOpen((o) => !o)}
              className="min-h-[38px] px-3 border-2 border-[var(--line-2)] bg-transparent text-[var(--ink)] font-ui text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--cream)]"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Settings</span>
            </button>
          </div>
        </div>

        {settingsOpen && (
          <div className="p-5 bg-[var(--paper-2)] border-2 border-[var(--line-2)] flex flex-col md:flex-row md:items-end justify-between gap-6">
            {dataSource === 'local' ? (
              <div className="flex flex-col sm:flex-row sm:items-end gap-3">
                <div>
                  <label className="block font-ui text-xs uppercase tracking-wider text-[var(--muted)] mb-1.5">
                    Update Local Demo Passcode
                  </label>
                  <input
                    type="text"
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    placeholder={`Current: ${adminPasscode}`}
                    className="min-h-[40px] px-3 bg-[var(--paper)] border-2 border-[var(--line-2)] text-[var(--ink)] font-ui text-sm"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (!newPass.trim()) return;
                    updateAdminPasscode(newPass);
                    setNewPass('');
                    showToast('Admin passcode updated');
                  }}
                  className="btn-noir !min-h-[40px] text-xs"
                >
                  Save Passcode
                </button>
              </div>
            ) : (
              <p className="font-ui text-sm text-[var(--muted)] m-0 max-w-[46ch]">
                Manage admin accounts and passwords directly inside your Supabase Dashboard under{' '}
                <strong>Authentication → Users</strong>.
              </p>
            )}

            <button
              type="button"
              onClick={async () => {
                const res = await resetProjects();
                showToast(res.message || 'Default projects restored', !res.ok);
              }}
              className="min-h-[40px] px-4 border-2 border-[var(--signal)] text-[var(--signal)] bg-transparent font-ui text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer hover:bg-[var(--signal)] hover:text-[#FFFBF2] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{dataSource === 'supabase' ? 'Upsert Default Seed' : 'Reset Default Projects'}</span>
            </button>
          </div>
        )}

        {/* Project Rows */}
        <div className="border-2 border-[var(--line-2)] divide-y divide-[var(--line)] bg-[var(--paper-2)]">
          {filtered.length === 0 ? (
            <div className="p-10 text-center text-[var(--muted)]">
              No projects match this filter.
            </div>
          ) : (
            filtered.map((project) => {
              const globalIdx = projects.findIndex((p) => p.id === project.id);
              const isConfirming = confirmDeleteId === project.id;
              return (
                <div
                  key={project.id}
                  className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[var(--paper-3)]/50 transition-colors"
                >
                  <div className="flex items-start sm:items-center gap-4 min-w-0">
                    <div
                      className="w-10 h-10 shrink-0 rounded-[2px] border-2 border-[#0E0A09] flex items-center justify-center font-display font-black text-xs text-[#FFFBF2]"
                      style={{ background: project.accentColor }}
                    >
                      {String(globalIdx + 1).padStart(2, '0')}
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display font-black text-xl leading-none truncate">
                          {project.title}
                        </h3>
                        <span className="font-ui text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border border-[var(--line-2)] text-[var(--muted)]">
                          {project.caseFileNumber}
                        </span>
                        <span
                          className={`font-ui text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 ${
                            project.status === 'live'
                              ? 'bg-[#143A2C] text-[#F6E4C2]'
                              : project.status === 'soon'
                                ? 'bg-[#D49854] text-[#0E0A09]'
                                : 'bg-[#8A1412] text-[#F6E4C2]'
                          }`}
                        >
                          {project.status}
                        </span>
                      </div>
                      <p className="font-ui text-xs text-[var(--muted)] mt-1 truncate">
                        {project.category} · {project.location} · {project.year}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={async () => {
                        const res = await updateProject(project.id, { featured: !project.featured });
                        if (!res.ok) showToast(res.message || 'Update failed', true);
                      }}
                      title={project.featured ? 'Unfeature' : 'Mark Featured'}
                      className={`min-h-[36px] min-w-[36px] grid place-items-center border cursor-pointer transition-colors ${
                        project.featured
                          ? 'bg-[#D49854] text-[#0E0A09] border-[#D49854]'
                          : 'bg-transparent text-[var(--muted)] border-[var(--line-2)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <Star className="w-3.5 h-3.5" fill={project.featured ? 'currentColor' : 'none'} />
                    </button>

                    <button
                      type="button"
                      onClick={async () => {
                        const res = await moveProject(project.id, 'up');
                        if (!res.ok) showToast(res.message || 'Reorder failed', true);
                      }}
                      disabled={globalIdx <= 0}
                      title="Move Up"
                      className="min-h-[36px] min-w-[36px] grid place-items-center border border-[var(--line-2)] bg-transparent text-[var(--ink)] cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed hover:border-[var(--cream)]"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={async () => {
                        const res = await moveProject(project.id, 'down');
                        if (!res.ok) showToast(res.message || 'Reorder failed', true);
                      }}
                      disabled={globalIdx >= projects.length - 1}
                      title="Move Down"
                      className="min-h-[36px] min-w-[36px] grid place-items-center border border-[var(--line-2)] bg-transparent text-[var(--ink)] cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed hover:border-[var(--cream)]"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => openEdit(project)}
                      className="min-h-[36px] px-3 border border-[var(--cream)] bg-transparent text-[var(--cream)] font-ui text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:bg-[var(--cream)] hover:text-[#0E0A09] transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>

                    {isConfirming ? (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={async () => {
                            const res = await deleteProject(project.id);
                            setConfirmDeleteId(null);
                            showToast(
                              res.ok ? `Deleted "${project.title}"` : res.message || 'Delete failed',
                              !res.ok,
                            );
                          }}
                          className="min-h-[36px] px-2.5 bg-[#8A1412] text-[#FFFBF2] border border-[#8A1412] font-ui text-xs font-bold cursor-pointer"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="min-h-[36px] px-2 border border-[var(--line-2)] bg-transparent text-[var(--ink)] font-ui text-xs cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(project.id)}
                        title="Delete Project"
                        className="min-h-[36px] min-w-[36px] grid place-items-center border border-[var(--line-2)] bg-transparent text-[var(--muted)] cursor-pointer hover:border-[#EE5A43] hover:text-[#EE5A43] transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
      )}

      {/* Add / Edit Modal */}
      {editorOpen && (
        <div
          className="fixed inset-0 z-[90] bg-[#0E0A09]/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="editor-title"
        >
          <div className="w-full max-w-6xl bg-[#14100E] border-2 border-[#F6E4C2]/40 text-[#F6E4C2] shadow-2xl max-h-[92vh] overflow-y-auto">
            <div className="sticky top-0 z-20 bg-[#14100E] border-b border-[#F6E4C2]/20 px-6 py-4 flex items-center justify-between">
              <div>
                <span className="font-ui text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--signal)]">
                  {draft.id ? 'Edit Case File' : 'New Case File'}
                </span>
                <h2 id="editor-title" className="font-display font-black text-2xl sm:text-3xl leading-none mt-0.5">
                  {draft.title || 'Untitled Project'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label="Close editor"
                className="w-10 h-10 grid place-items-center border border-[#F6E4C2]/30 bg-transparent text-[#F6E4C2] cursor-pointer hover:bg-[#F6E4C2] hover:text-[#0E0A09]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6">
              <div className="lg:col-span-7 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-xs font-ui uppercase tracking-wider text-[var(--muted)]">
                      Project Title *
                    </span>
                    <input
                      type="text"
                      required
                      value={draft.title}
                      onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                      className="mt-1 w-full min-h-[42px] px-3 bg-[#0E0A09] border border-[#F6E4C2]/30 text-[#F6E4C2] font-ui text-sm focus:border-[#F6E4C2] focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-ui uppercase tracking-wider text-[var(--muted)]">
                      Slug (URL ID)
                    </span>
                    <input
                      type="text"
                      value={draft.slug}
                      onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
                      placeholder="auto-generated-from-title"
                      className="mt-1 w-full min-h-[42px] px-3 bg-[#0E0A09] border border-[#F6E4C2]/30 text-[#F6E4C2] font-ui text-sm focus:border-[#F6E4C2] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <label className="block">
                    <span className="text-xs font-ui uppercase tracking-wider text-[var(--muted)]">
                      Case File #
                    </span>
                    <input
                      type="text"
                      value={draft.caseFileNumber}
                      onChange={(e) => setDraft({ ...draft, caseFileNumber: e.target.value })}
                      className="mt-1 w-full min-h-[42px] px-3 bg-[#0E0A09] border border-[#F6E4C2]/30 text-[#F6E4C2] font-ui text-sm"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-ui uppercase tracking-wider text-[var(--muted)]">
                      Location
                    </span>
                    <input
                      type="text"
                      value={draft.location}
                      onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                      className="mt-1 w-full min-h-[42px] px-3 bg-[#0E0A09] border border-[#F6E4C2]/30 text-[#F6E4C2] font-ui text-sm"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-ui uppercase tracking-wider text-[var(--muted)]">
                      Year
                    </span>
                    <input
                      type="text"
                      value={draft.year}
                      onChange={(e) => setDraft({ ...draft, year: e.target.value })}
                      className="mt-1 w-full min-h-[42px] px-3 bg-[#0E0A09] border border-[#F6E4C2]/30 text-[#F6E4C2] font-ui text-sm"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-xs font-ui uppercase tracking-wider text-[var(--muted)]">
                      Category / Role
                    </span>
                    <input
                      type="text"
                      value={draft.category}
                      onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                      className="mt-1 w-full min-h-[42px] px-3 bg-[#0E0A09] border border-[#F6E4C2]/30 text-[#F6E4C2] font-ui text-sm"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-ui uppercase tracking-wider text-[var(--muted)]">
                      Client Name
                    </span>
                    <input
                      type="text"
                      value={draft.client}
                      onChange={(e) => setDraft({ ...draft, client: e.target.value })}
                      className="mt-1 w-full min-h-[42px] px-3 bg-[#0E0A09] border border-[#F6E4C2]/30 text-[#F6E4C2] font-ui text-sm"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                  <label className="block">
                    <span className="text-xs font-ui uppercase tracking-wider text-[var(--muted)]">
                      Status
                    </span>
                    <select
                      value={draft.status}
                      onChange={(e) => setDraft({ ...draft, status: e.target.value as ProjectStatus })}
                      className="mt-1 w-full min-h-[42px] px-3 bg-[#0E0A09] border border-[#F6E4C2]/30 text-[#F6E4C2] font-ui text-sm"
                    >
                      <option value="live">Live (Shows on Rack)</option>
                      <option value="soon">Paint Still Wet</option>
                      <option value="redacted">Redacted</option>
                    </select>
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="text-xs font-ui uppercase tracking-wider text-[var(--muted)]">
                      Live Website URL (optional)
                    </span>
                    <input
                      type="url"
                      value={draft.url}
                      onChange={(e) => setDraft({ ...draft, url: e.target.value })}
                      placeholder="https://example.com"
                      className="mt-1 w-full min-h-[42px] px-3 bg-[#0E0A09] border border-[#F6E4C2]/30 text-[#F6E4C2] font-ui text-sm"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs font-ui uppercase tracking-wider text-[var(--muted)]">
                    Short Summary (shown on rack & cards)
                  </span>
                  <textarea
                    rows={2}
                    value={draft.summary}
                    onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                    className="mt-1 w-full p-3 bg-[#0E0A09] border border-[#F6E4C2]/30 text-[#F6E4C2] font-ui text-sm"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <label className="block">
                    <span className="text-xs font-ui uppercase tracking-wider text-[var(--muted)]">
                      Problem
                    </span>
                    <textarea
                      rows={3}
                      value={draft.problem}
                      onChange={(e) => setDraft({ ...draft, problem: e.target.value })}
                      className="mt-1 w-full p-2.5 bg-[#0E0A09] border border-[#F6E4C2]/30 text-[#F6E4C2] font-ui text-xs"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-ui uppercase tracking-wider text-[var(--muted)]">
                      The Fix
                    </span>
                    <textarea
                      rows={3}
                      value={draft.fix}
                      onChange={(e) => setDraft({ ...draft, fix: e.target.value })}
                      className="mt-1 w-full p-2.5 bg-[#0E0A09] border border-[#F6E4C2]/30 text-[#F6E4C2] font-ui text-xs"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-ui uppercase tracking-wider text-[var(--muted)]">
                      Outcome
                    </span>
                    <textarea
                      rows={3}
                      value={draft.outcome}
                      onChange={(e) => setDraft({ ...draft, outcome: e.target.value })}
                      className="mt-1 w-full p-2.5 bg-[#0E0A09] border border-[#F6E4C2]/30 text-[#F6E4C2] font-ui text-xs"
                    />
                  </label>
                </div>

                <div>
                  <span className="text-xs font-ui uppercase tracking-wider text-[var(--muted)] block mb-2">
                    3 Dossier Metrics
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[0, 1, 2].map((i) => {
                      const m = draft.metrics[i] || { label: '', value: '' };
                      return (
                        <div key={i} className="space-y-1.5 p-2.5 border border-[#F6E4C2]/20 bg-[#0E0A09]">
                          <input
                            type="text"
                            placeholder="Label"
                            value={m.label}
                            onChange={(e) => {
                              const next = [...draft.metrics];
                              next[i] = { ...m, label: e.target.value };
                              setDraft({ ...draft, metrics: next });
                            }}
                            className="w-full px-2 py-1 bg-transparent border-b border-[#F6E4C2]/20 text-xs text-[var(--muted)] focus:outline-none"
                          />
                          <input
                            type="text"
                            placeholder="Value"
                            value={m.value}
                            onChange={(e) => {
                              const next = [...draft.metrics];
                              next[i] = { ...m, value: e.target.value };
                              setDraft({ ...draft, metrics: next });
                            }}
                            className="w-full px-2 py-1 bg-transparent text-sm font-bold text-[#F6E4C2] focus:outline-none"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                <label className="block">
                  <span className="text-xs font-ui uppercase tracking-wider text-[var(--muted)]">
                    Tags (comma separated)
                  </span>
                  <input
                    type="text"
                    value={tagText}
                    onChange={(e) => setTagText(e.target.value)}
                    className="mt-1 w-full min-h-[40px] px-3 bg-[#0E0A09] border border-[#F6E4C2]/30 text-[#F6E4C2] font-ui text-sm"
                  />
                </label>

                <label className="inline-flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.featured}
                    onChange={(e) => setDraft({ ...draft, featured: e.target.checked })}
                    className="w-4 h-4 accent-[#EE5A43]"
                  />
                  <span className="font-ui text-sm">Mark as Featured Case File</span>
                </label>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="text-xs font-ui uppercase tracking-wider text-[var(--muted)] block mb-3">
                    Live Desk Preview
                  </span>
                  <ProjectMockup project={previewItem} compact />
                </div>

                <div>
                  <span className="text-xs font-ui uppercase tracking-wider text-[var(--muted)] block mb-2">
                    Screen Surface Theme
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SURFACE_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setDraft({ ...draft, surfaceTheme: opt.value })}
                        className={`px-3 py-1.5 text-xs font-ui font-semibold border cursor-pointer inline-flex items-center gap-2 ${
                          draft.surfaceTheme === opt.value
                            ? 'border-[#F6E4C2] bg-[#F6E4C2]/15 text-[#F6E4C2]'
                            : 'border-[#F6E4C2]/25 text-[var(--muted)]'
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-[#F6E4C2]/40"
                          style={{ background: opt.color }}
                        />
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-ui uppercase tracking-wider text-[var(--muted)] block mb-2">
                    Accent Color
                  </span>
                  <div className="flex items-center gap-2.5">
                    {ACCENT_SWATCHES.map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => setDraft({ ...draft, accentColor: hex })}
                        aria-label={`Select color ${hex}`}
                        className={`w-7 h-7 rounded-full border-2 cursor-pointer transition-transform ${
                          draft.accentColor === hex ? 'border-[#F6E4C2] scale-110' : 'border-transparent'
                        }`}
                        style={{ background: hex }}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-2 border-t border-[#F6E4C2]/20 pt-4">
                  <span className="text-xs font-ui uppercase tracking-wider text-[var(--muted)] block">
                    {dataSource === 'supabase'
                      ? 'Screenshot (Supabase Storage)'
                      : 'Custom Screenshot (optional)'}
                  </span>
                  <input
                    type="url"
                    value={draft.imageUrl || ''}
                    onChange={(e) => setDraft({ ...draft, imageUrl: e.target.value })}
                    placeholder="https://... or upload below"
                    className="w-full min-h-[38px] px-3 bg-[#0E0A09] border border-[#F6E4C2]/30 text-[#F6E4C2] font-ui text-xs"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={uploadingImage}
                      onClick={() => imageInputRef.current?.click()}
                      className="min-h-[36px] px-3 border border-[#F6E4C2]/30 bg-transparent text-[#F6E4C2] font-ui text-xs cursor-pointer hover:bg-[#F6E4C2]/10 disabled:opacity-50"
                    >
                      {uploadingImage
                        ? 'Uploading...'
                        : dataSource === 'supabase'
                          ? 'Upload to Storage'
                          : 'Upload Image (<2MB)'}
                    </button>
                    {draft.imageUrl && (
                      <button
                        type="button"
                        onClick={() => setDraft({ ...draft, imageUrl: '' })}
                        className="min-h-[36px] px-3 border border-transparent text-[#EE5A43] font-ui text-xs cursor-pointer"
                      >
                        Clear Image
                      </button>
                    )}
                    <input
                      ref={imageInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-[#F6E4C2]/20">
                  <button type="submit" disabled={saving} className="btn-noir flex-1 disabled:opacity-60">
                    <Check className="w-4 h-4" />
                    <span>{saving ? 'Saving...' : draft.id ? 'Save Changes' : 'Publish Project'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditorOpen(false)}
                    className="btn-noir ghost"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
