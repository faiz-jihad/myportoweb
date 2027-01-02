import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { DEFAULT_PROJECTS, type ProjectItem } from '../data/projects';
import {
  isSupabaseConfigured,
  projectToRow,
  rowToProject,
  supabase,
  type ProjectRow,
} from '../lib/supabase';

export type ShiftMode = 'night' | 'day';
export type LangCode = 'en' | 'id';
export type RouteName = 'home' | 'work' | 'case' | 'prd' | 'admin';
export type DataSourceMode = 'supabase' | 'local';

const PROJECTS_KEY = 'sa-noir-projects-v6';
const PROJECTS_CACHE_KEY = 'sa-noir-projects-cache-v1';
const SHIFT_KEY = 'sa-noir-shift-v1';
const LANG_KEY = 'sa-noir-lang-v1';
const PASSCODE_KEY = 'sa-noir-admin-passcode-v1';
const DEFAULT_PASSCODE = 'NOIR2026';

export interface ActionResult {
  ok: boolean;
  message?: string;
}

interface PortfolioContextValue {
  projects: ProjectItem[];
  dataSource: DataSourceMode;
  isLoadingProjects: boolean;
  dbError: string | null;
  refreshProjects: () => Promise<void>;
  shift: ShiftMode;
  toggleShift: () => void;
  lang: LangCode;
  setLang: (next: LangCode) => void;
  isFlipping: boolean;
  route: RouteName;
  activeSlug: string | null;
  navigate: (route: RouteName, slug?: string) => void;
  prefersReducedMotion: boolean;
  // Admin auth
  isAdminAuthed: boolean;
  adminEmail: string | null;
  loginAdmin: (code: string) => boolean;
  loginWithSupabase: (email: string, password: string) => Promise<ActionResult>;
  logoutAdmin: () => Promise<void>;
  adminPasscode: string;
  updateAdminPasscode: (next: string) => void;
  // CRUD
  addProject: (project: Omit<ProjectItem, 'id'>) => Promise<ActionResult>;
  updateProject: (id: string, patch: Partial<ProjectItem>) => Promise<ActionResult>;
  deleteProject: (id: string) => Promise<ActionResult>;
  moveProject: (id: string, direction: 'up' | 'down') => Promise<ActionResult>;
  resetProjects: () => Promise<ActionResult>;
  importProjectsJson: (raw: string) => Promise<ActionResult>;
  exportProjectsJson: () => string;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function loadInitialProjects(): ProjectItem[] {
  try {
    const raw = localStorage.getItem(PROJECTS_KEY);
    if (!raw) return DEFAULT_PROJECTS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Fallback cleanly
  }
  return DEFAULT_PROJECTS;
}

function loadInitialShift(): ShiftMode {
  try {
    const saved = sessionStorage.getItem(SHIFT_KEY);
    if (saved === 'day' || saved === 'night') return saved;
  } catch {
    // Ignore
  }
  return 'night';
}

function loadInitialLang(): LangCode {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'id') return saved;
  } catch {
    // Ignore
  }
  return 'en';
}

function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || `case-${Date.now()}`
  );
}

function loadCachedProjects(): ProjectItem[] | null {
  try {
    const raw = localStorage.getItem(PROJECTS_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    // Ignore storage errors
  }
  return null;
}

function saveCachedProjects(list: ProjectItem[]): void {
  try {
    localStorage.setItem(PROJECTS_CACHE_KEY, JSON.stringify(list));
  } catch {
    // Ignore quota errors
  }
}

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const dataSource: DataSourceMode = isSupabaseConfigured && supabase ? 'supabase' : 'local';

  const [projects, setProjects] = useState<ProjectItem[]>(() =>
    dataSource === 'supabase' ? loadCachedProjects() || DEFAULT_PROJECTS : loadInitialProjects(),
  );
  const [isLoadingProjects, setIsLoadingProjects] = useState<boolean>(
    dataSource === 'supabase' && !loadCachedProjects(),
  );
  const [dbError, setDbError] = useState<string | null>(null);
  const [shift, setShift] = useState<ShiftMode>(loadInitialShift);
  const [lang, setLangState] = useState<LangCode>(loadInitialLang);
  const [isFlipping, setIsFlipping] = useState(false);

  const setLang = useCallback((next: LangCode) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      // Ignore
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const [route, setRoute] = useState<RouteName>('home');
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const [localAuthed, setLocalAuthed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('sa-noir-admin-auth') === '1';
    } catch {
      return false;
    }
  });
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [supabaseAuthed, setSupabaseAuthed] = useState<boolean>(false);

  const [adminPasscode, setAdminPasscode] = useState<string>(() => {
    try {
      return localStorage.getItem(PASSCODE_KEY) || DEFAULT_PASSCODE;
    } catch {
      return DEFAULT_PASSCODE;
    }
  });

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const isAdminAuthed = dataSource === 'supabase' ? supabaseAuthed : localAuthed;

  // Fetch projects from Supabase when configured
  const refreshProjects = useCallback(async () => {
    if (dataSource !== 'supabase' || !supabase) {
      setProjects(loadInitialProjects());
      setDbError(null);
      return;
    }
    setIsLoadingProjects(true);
    setDbError(null);
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });

    if (error) {
      setDbError(error.message);
      setIsLoadingProjects(false);
      return;
    }

    if (Array.isArray(data)) {
      const mapped = (data as ProjectRow[]).map(rowToProject);
      setProjects(mapped);
      saveCachedProjects(mapped);
    }
    setIsLoadingProjects(false);
  }, [dataSource]);

  useEffect(() => {
    void refreshProjects();
  }, [refreshProjects]);

  // Listen to Supabase Auth session
  useEffect(() => {
    if (dataSource !== 'supabase' || !supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSupabaseAuthed(Boolean(data.session));
      setAdminEmail(data.session?.user?.email || null);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSupabaseAuthed(Boolean(session));
      setAdminEmail(session?.user?.email || null);
    });
    return () => {
      listener.subscription.unsubscribe();
    };
  }, [dataSource]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Sync shift theme to <html>
  useEffect(() => {
    document.documentElement.dataset.shift = shift;
    try {
      sessionStorage.setItem(SHIFT_KEY, shift);
    } catch {
      // Ignore
    }
  }, [shift]);

  // Persist to localStorage only in local mode
  useEffect(() => {
    if (dataSource !== 'local') return;
    try {
      localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
    } catch {
      // Ignore quota issues
    }
  }, [projects, dataSource]);

  // Hash routing
  const parseHash = useCallback(() => {
    const raw = window.location.hash.replace(/^#\/?/, '');
    if (!raw || raw === 'home') {
      setRoute('home');
      setActiveSlug(null);
    } else if (raw === 'work') {
      setRoute('work');
      setActiveSlug(null);
    } else if (raw === 'prd') {
      setRoute('prd');
      setActiveSlug(null);
    } else if (raw === 'admin') {
      setRoute('admin');
      setActiveSlug(null);
    } else if (raw.startsWith('work/')) {
      setRoute('case');
      setActiveSlug(raw.slice(5));
    } else {
      setRoute('home');
      setActiveSlug(null);
    }
  }, []);

  useEffect(() => {
    parseHash();
    window.addEventListener('hashchange', parseHash);
    return () => window.removeEventListener('hashchange', parseHash);
  }, [parseHash]);

  // Day/Night Lamp Switch
  const toggleShift = useCallback(() => {
    const next: ShiftMode = shift === 'day' ? 'night' : 'day';
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => {
        ready: Promise<void>;
        finished: Promise<void>;
      };
    };

    const apply = () => {
      setShift(next);
      document.documentElement.dataset.shift = next;
    };

    if (doc.startViewTransition && !prefersReducedMotion) {
      document.documentElement.classList.add('flip');
      const vt = doc.startViewTransition(apply);
      const cleanup = () => document.documentElement.classList.remove('flip');
      vt.ready.catch(cleanup);
      vt.finished.then(cleanup, cleanup);
    } else if (!prefersReducedMotion) {
      setIsFlipping(true);
      setTimeout(() => apply(), 280);
      setTimeout(() => setIsFlipping(false), 780);
    } else {
      apply();
    }
  }, [shift, prefersReducedMotion]);

  const navigate = useCallback(
    (nextRoute: RouteName, slug?: string) => {
      const targetHash =
        nextRoute === 'home'
          ? '#/'
          : nextRoute === 'work'
            ? '#/work'
            : nextRoute === 'prd'
              ? '#/prd'
              : nextRoute === 'admin'
                ? '#/admin'
                : `#/work/${slug || ''}`;

      const apply = () => {
        if (window.location.hash !== targetHash) {
          window.location.hash = targetHash;
        }
        setRoute(nextRoute);
        setActiveSlug(slug || null);
        window.scrollTo({ top: 0, behavior: 'auto' });
      };

      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready: Promise<void>;
          finished: Promise<void>;
        };
      };

      if (doc.startViewTransition && !prefersReducedMotion) {
        const vt = doc.startViewTransition(apply);
        vt.ready.catch(() => {});
        vt.finished.catch(() => {});
      } else {
        apply();
      }
    },
    [prefersReducedMotion],
  );

  // Admin Auth (local fallback ONLY when Supabase is NOT configured)
  const loginAdmin = useCallback(
    (code: string) => {
      if (isSupabaseConfigured) {
        return false;
      }
      if (code.trim() === adminPasscode) {
        setLocalAuthed(true);
        try {
          sessionStorage.setItem('sa-noir-admin-auth', '1');
        } catch {
          // Ignore
        }
        return true;
      }
      return false;
    },
    [adminPasscode],
  );

  // Admin Auth (Supabase)
  const loginWithSupabase = useCallback(async (email: string, password: string): Promise<ActionResult> => {
    if (!supabase) return { ok: false, message: 'Supabase client is not configured.' };
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) {
      return { ok: false, message: error.message };
    }
    setSupabaseAuthed(Boolean(data.session));
    setAdminEmail(data.session?.user?.email || null);
    return { ok: true };
  }, []);

  const logoutAdmin = useCallback(async () => {
    if (dataSource === 'supabase' && supabase) {
      await supabase.auth.signOut();
      setSupabaseAuthed(false);
      setAdminEmail(null);
      return;
    }
    setLocalAuthed(false);
    try {
      sessionStorage.removeItem('sa-noir-admin-auth');
    } catch {
      // Ignore
    }
  }, [dataSource]);

  const updateAdminPasscode = useCallback((next: string) => {
    const clean = next.trim();
    if (!clean) return;
    setAdminPasscode(clean);
    try {
      localStorage.setItem(PASSCODE_KEY, clean);
    } catch {
      // Ignore
    }
  }, []);

  // CREATE
  const addProject = useCallback(
    async (data: Omit<ProjectItem, 'id'>): Promise<ActionResult> => {
      const normalized = {
        ...data,
        slug: slugify(data.slug || data.title),
      };

      if (dataSource === 'supabase' && supabase) {
        const nextSortOrder = 0;
        // Shift existing items down cleanly so new project appears first
        const row = projectToRow(normalized, nextSortOrder);
        const { data: inserted, error } = await supabase
          .from('projects')
          .insert(row)
          .select('*')
          .single();

        if (error) return { ok: false, message: error.message };
        const created = rowToProject(inserted as ProjectRow);
        setProjects((prev) => [created, ...prev]);
        return { ok: true, message: `Saved "${created.title}" to Supabase` };
      }

      const created: ProjectItem = { ...normalized, id: `p-${Date.now()}` };
      setProjects((prev) => [created, ...prev]);
      return { ok: true, message: `Added "${created.title}" locally` };
    },
    [dataSource],
  );

  // UPDATE
  const updateProject = useCallback(
    async (id: string, patch: Partial<ProjectItem>): Promise<ActionResult> => {
      const existing = projects.find((p) => p.id === id);
      if (!existing) return { ok: false, message: 'Project not found.' };

      const merged: ProjectItem = {
        ...existing,
        ...patch,
        slug: patch.slug ? slugify(patch.slug) : existing.slug,
      };

      if (dataSource === 'supabase' && supabase) {
        const idx = projects.findIndex((p) => p.id === id);
        const row = projectToRow(merged, idx >= 0 ? idx : 0);
        const { data: updated, error } = await supabase
          .from('projects')
          .update(row)
          .eq('id', id)
          .select('*')
          .single();

        if (error) return { ok: false, message: error.message };
        const mapped = rowToProject(updated as ProjectRow);
        setProjects((prev) => prev.map((item) => (item.id === id ? mapped : item)));
        return { ok: true, message: `Updated "${mapped.title}" in Supabase` };
      }

      setProjects((prev) => prev.map((item) => (item.id === id ? merged : item)));
      return { ok: true, message: `Updated "${merged.title}" locally` };
    },
    [dataSource, projects],
  );

  // DELETE
  const deleteProject = useCallback(
    async (id: string): Promise<ActionResult> => {
      if (dataSource === 'supabase' && supabase) {
        const { error } = await supabase.from('projects').delete().eq('id', id);
        if (error) return { ok: false, message: error.message };
      }
      setProjects((prev) => prev.filter((item) => item.id !== id));
      return { ok: true, message: 'Project deleted' };
    },
    [dataSource],
  );

  // REORDER (Move Up / Down)
  const moveProject = useCallback(
    async (id: string, direction: 'up' | 'down'): Promise<ActionResult> => {
      const idx = projects.findIndex((p) => p.id === id);
      if (idx === -1) return { ok: false, message: 'Project not found.' };
      const target = direction === 'up' ? idx - 1 : idx + 1;
      if (target < 0 || target >= projects.length) return { ok: true };

      const next = [...projects];
      const [item] = next.splice(idx, 1);
      next.splice(target, 0, item);
      setProjects(next);

      if (dataSource === 'supabase' && supabase) {
        const updates = [
          supabase.from('projects').update({ sort_order: target }).eq('id', next[target].id),
          supabase.from('projects').update({ sort_order: idx }).eq('id', next[idx].id),
        ];
        const results = await Promise.all(updates);
        const failed = results.find((r) => r.error);
        if (failed?.error) {
          await refreshProjects();
          return { ok: false, message: failed.error.message };
        }
      }
      return { ok: true };
    },
    [dataSource, projects, refreshProjects],
  );

  // RESET
  const resetProjects = useCallback(async (): Promise<ActionResult> => {
    if (dataSource === 'supabase' && supabase) {
      const rows = DEFAULT_PROJECTS.map((p, i) => {
        const { id: _id, ...rest } = p;
        return projectToRow(rest, i);
      });
      const { error } = await supabase.from('projects').upsert(rows, { onConflict: 'slug' });
      if (error) return { ok: false, message: error.message };
      await refreshProjects();
      return { ok: true, message: 'Default projects synced to Supabase' };
    }
    setProjects(DEFAULT_PROJECTS);
    return { ok: true, message: 'Project list reset to default seed' };
  }, [dataSource, refreshProjects]);

  // EXPORT
  const exportProjectsJson = useCallback(() => JSON.stringify(projects, null, 2), [projects]);

  // IMPORT
  const importProjectsJson = useCallback(
    async (raw: string): Promise<ActionResult> => {
      try {
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) {
          return { ok: false, message: 'JSON must be an array of project objects.' };
        }
        const valid = parsed.every(
          (p) =>
            typeof p === 'object' &&
            p !== null &&
            typeof p.title === 'string' &&
            typeof p.slug === 'string',
        );
        if (!valid) {
          return { ok: false, message: 'Every project must have at least a title and slug.' };
        }

        if (dataSource === 'supabase' && supabase) {
          const rows = (parsed as ProjectItem[]).map((p, i) => {
            const { id: _id, ...rest } = p;
            return projectToRow(
              {
                ...rest,
                slug: slugify(rest.slug || rest.title),
              },
              i,
            );
          });
          const { error } = await supabase.from('projects').upsert(rows, { onConflict: 'slug' });
          if (error) return { ok: false, message: error.message };
          await refreshProjects();
          return { ok: true, message: `Imported ${rows.length} case files into Supabase.` };
        }

        setProjects(parsed);
        return { ok: true, message: `Imported ${parsed.length} case files locally.` };
      } catch {
        return { ok: false, message: 'Invalid JSON syntax. Please verify and try again.' };
      }
    },
    [dataSource, refreshProjects],
  );

  return (
    <PortfolioContext.Provider
      value={{
        projects,
        dataSource,
        isLoadingProjects,
        dbError,
        refreshProjects,
        shift,
        toggleShift,
        lang,
        setLang,
        isFlipping,
        route,
        activeSlug,
        navigate,
        prefersReducedMotion,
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
        importProjectsJson,
        exportProjectsJson,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider');
  return ctx;
}
