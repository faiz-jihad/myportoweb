import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { ProjectItem, ProjectStatus } from '../data/projects';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('YOUR_PROJECT_REF') &&
    !supabaseAnonKey.includes('YOUR_SUPABASE_ANON_KEY'),
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null;

export interface ProjectRow {
  id: string;
  slug: string;
  title: string;
  category: string;
  location: string;
  year: string;
  status: ProjectStatus;
  featured: boolean;
  url: string;
  summary: string;
  case_file_number: string;
  client: string;
  problem: string;
  fix: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  accent_color: string;
  surface_theme: ProjectItem['surfaceTheme'];
  image_url: string | null;
  sort_order: number;
}

export function rowToProject(row: ProjectRow): ProjectItem {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    location: row.location,
    year: row.year,
    status: row.status,
    featured: row.featured,
    url: row.url || '',
    summary: row.summary || '',
    caseFileNumber: row.case_file_number || 'FILE',
    client: row.client || row.title,
    problem: row.problem || '',
    fix: row.fix || '',
    outcome: row.outcome || '',
    metrics: Array.isArray(row.metrics) ? row.metrics : [],
    tags: Array.isArray(row.tags) ? row.tags : [],
    accentColor: row.accent_color || '#EE5A43',
    surfaceTheme: row.surface_theme || 'noir',
    imageUrl: row.image_url || undefined,
  };
}

export function projectToRow(
  project: Omit<ProjectItem, 'id'>,
  sortOrder?: number,
): Omit<ProjectRow, 'id'> {
  return {
    slug: project.slug,
    title: project.title,
    category: project.category,
    location: project.location,
    year: project.year,
    status: project.status,
    featured: project.featured,
    url: project.url || '',
    summary: project.summary || '',
    case_file_number: project.caseFileNumber || 'FILE',
    client: project.client || project.title,
    problem: project.problem || '',
    fix: project.fix || '',
    outcome: project.outcome || '',
    metrics: project.metrics || [],
    tags: project.tags || [],
    accent_color: project.accentColor || '#EE5A43',
    surface_theme: project.surfaceTheme || 'noir',
    image_url: project.imageUrl || null,
    sort_order: sortOrder ?? 0,
  };
}

const ALLOWED_IMAGE_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

/**
 * Uploads an image file to the public `project-images` Supabase Storage bucket.
 * Enforces MIME type whitelist and max 5 MB size before upload.
 */
export async function uploadProjectImage(file: File): Promise<{ url?: string; error?: string }> {
  if (!supabase) {
    return { error: 'Supabase is not configured.' };
  }
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    return { error: 'Invalid file type. Only PNG, JPG, and WebP images are allowed.' };
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return { error: 'Image is too large. Maximum size is 5 MB.' };
  }
  const ext =
    file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const filePath = `covers/${safeName}`;

  const { error: uploadError } = await supabase.storage
    .from('project-images')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (uploadError) {
    return { error: uploadError.message };
  }

  const { data } = supabase.storage.from('project-images').getPublicUrl(filePath);
  return { url: data.publicUrl };
}

