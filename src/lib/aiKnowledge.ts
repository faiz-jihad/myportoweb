import { isSupabaseConfigured, supabase } from './supabase';

export type KnowledgeCategory =
  | 'Profil'
  | 'Pendidikan'
  | 'Skills'
  | 'Projects'
  | 'Experience'
  | 'Achievements'
  | 'Contact'
  | 'FAQ';

export const KNOWLEDGE_CATEGORIES: KnowledgeCategory[] = [
  'Profil',
  'Pendidikan',
  'Skills',
  'Projects',
  'Experience',
  'Achievements',
  'Contact',
  'FAQ',
];

export interface KnowledgeItem {
  id: string;
  title: string;
  category: KnowledgeCategory;
  content: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface KnowledgeDraft {
  title: string;
  category: KnowledgeCategory;
  content: string;
  isActive: boolean;
}

interface KnowledgeRow {
  id: string;
  title: string;
  category: KnowledgeCategory;
  content: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

const LOCAL_KEY = 'fa-ai-knowledge-v2';

const SEED_LOCAL: KnowledgeItem[] = [
  {
    id: 'kb-1',
    title: 'Profil Singkat Faiz',
    category: 'Profil',
    content:
      'Faiz Jihad Al Baihaqi adalah mahasiswa Teknik Informatika di Politeknik Negeri Indramayu yang fokus pada Backend API, Web Full-Stack, aplikasi Mobile (Flutter), dan AI/RAG. Berbasis di Indramayu, Indonesia.',
    isActive: true,
    createdAt: '2026-12-01T00:00:00Z',
    updatedAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'kb-2',
    title: 'Pendidikan',
    category: 'Pendidikan',
    content: 'Mahasiswa Teknik Informatika di Politeknik Negeri Indramayu (Polindra), angkatan 2024–2026.',
    isActive: true,
    createdAt: '2026-12-01T00:00:00Z',
    updatedAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'kb-3',
    title: 'Tech Stack Utama',
    category: 'Skills',
    content:
      'Backend: FastAPI (Python), Laravel (PHP), REST API, PostgreSQL, Supabase. Frontend: React, TypeScript, Vite, Tailwind CSS. Mobile: Flutter. DevOps: Docker, Git, GitHub (47+ repo publik), Vercel. AI: RAG workflows, chatbot dokumen, integrasi LLM, computer vision.',
    isActive: true,
    createdAt: '2026-12-01T00:00:00Z',
    updatedAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'kb-4',
    title: 'Pengalaman Magang & Kampus',
    category: 'Experience',
    content:
      'Magang 6 bulan di IT Solution Yogyakarta (01 Juli – 12 Desember 2026) mengerjakan REST API, database, Docker, SIMPAD, Casablanca Lilrijal, Tobacco Factory ERP, dan Rute Kita. Google Student Ambassador 2026 dan anggota GDG Polindra. Sebelumnya Head of Media Branding di Forum OSIS Jawa Barat.',
    isActive: true,
    createdAt: '2026-12-01T00:00:00Z',
    updatedAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'kb-5',
    title: 'Pencapaian & Sertifikasi',
    category: 'Achievements',
    content:
      '10 sertifikat terverifikasi di LinkedIn: 2nd Place Poster Category KMIPN VIII 2026 (PNUP), MAGMA Indonesia API Hack 2026 Youth Innovator (ESDM RI), Google Student Ambassador Programme, IBM AI Ethics & Intro to Generative AI, CODEPOLITAN Generatif AI, UGM JOINTS Hackathon (11th standings), Kolokium PSDMBP 2026, dan Hafiz Certificate 15 Juz.',
    isActive: true,
    createdAt: '2026-12-01T00:00:00Z',
    updatedAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'kb-6',
    title: 'Kontak & Kerja Sama',
    category: 'Contact',
    content:
      'Email resmi: faizalba74@gmail.com. GitHub: https://github.com/faiz-jihad. LinkedIn: https://www.linkedin.com/in/faiz-jihad-al-baihaqi-08a947321/. Form ringkasan proyek tersedia di halaman #/prd.',
    isActive: true,
    createdAt: '2026-12-01T00:00:00Z',
    updatedAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'kb-7',
    title: 'FAQ Proyek Klien',
    category: 'FAQ',
    content:
      'Layanan: website profil, web app/dashboard, aplikasi mobile Flutter, integrasi AI/chatbot, toko online/POS, dan perbaikan sistem lama. Balasan dalam 1x24 jam via email. Estimasi harga & jadwal dibahas di awal sesuai kebutuhan.',
    isActive: true,
    createdAt: '2026-12-01T00:00:00Z',
    updatedAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'kb-8',
    title: 'Cara Order Jasa & Alur Kerja',
    category: 'FAQ',
    content:
      'Caranya gampang: klik tombol "Mulai Proyek", lalu isi 5 pertanyaan singkat (kontak, kebutuhan, fitur, target waktu, dan kisaran biaya). Setelah dikirim, Faiz balas maksimal 1x24 jam lewat email untuk diskusi santai sampai sepakat, lalu lanjut pengerjaan dan serah terima.',
    isActive: true,
    createdAt: '2026-12-01T00:00:00Z',
    updatedAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'kb-9',
    title: 'Proyek Web & Klien (GitHub)',
    category: 'Projects',
    content:
      'Beberapa proyek web utama di GitHub (github.com/faiz-jihad): (1) Kost H Royani — website properti Indramayu pakai React 19, Vite, Tailwind v4, SEO/GEO/AEO (kost-hroyani.vercel.app). (2) BSQ ALL-FIVE — portal tim basket Cirebon dengan showcase 3D, jadwal, tiket, dan merch (web-basketball-team.vercel.app). (3) DVDs Zone UK — toko online untuk klien Inggris pakai Supabase & Stripe. (4) SIMPAD — sistem informasi manajemen sekolah pakai Laravel & Filament v3. (5) BUMDES & CPO Sport — marketplace dan sistem booking lapangan badminton. (6) Campus Expo 2026 (ILMA Al-Hikmah).',
    isActive: true,
    createdAt: '2026-12-01T00:00:00Z',
    updatedAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'kb-10',
    title: 'Proyek AI & Hackathon (GitHub)',
    category: 'Projects',
    content:
      'Proyek AI & hackathon Faiz: (1) AURA-JKN — sistem deteksi anomali/anti-fraud berbasis graph (Hetero R-GCN / GraphSAGE, XAI, LLM Audit Copilot). (2) MAGMA API Hack (Kementerian ESDM) — aplikasi IMAS pakai Nuxt & MAGMA Indonesia API untuk mitigasi vulkanik/geologi. (3) Seed AI (Hackathon ITB) — deteksi penyakit tanaman pintar. (4) P.A.D.I. (KMIPN VIII 2026) — solusi smart farming, meraih Juara 2 Poster Category. (5) Retiva (UGM JOINTS Hackathon) — peringkat 11 standings. (6) TEMAN DAFTAR (Sinarmas x Meta).',
    isActive: true,
    createdAt: '2026-12-01T00:00:00Z',
    updatedAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'kb-11',
    title: 'Detail Sertifikasi LinkedIn (10 Verified)',
    category: 'Achievements',
    content:
      'Daftar 10 sertifikat di LinkedIn Faiz (linkedin.com/in/faiz-jihad-al-baihaqi-08a947321): 1) MAGMA Indonesia API Hack 2026: Youth Innovator (ESDM RI, ID 10.Stf/GL.06/BGV/2026). 2) Industrial Internship Full-Stack Dev (IT Solution Yogyakarta). 3) 2nd Place | KMIPN VIII 2026 (PNUP). 4) Google Student Ambassador Programme (Google Indonesia). 5) AI Ethics (IBM, ID ALM-COURSE_4058927). 6) Introduction to Generative AI (IBM, ID ALM-COURSE_4058859). 7) Dasar-dasar dan Penggunaan Generatif AI (CODEPOLITAN, ID CPRAI-CR/2026/IV/2251). 8) Hackathon Participation 11th Standings (UGM). 9) Kolokium Kegiatan PSDMBP Tahun 2026 (Kementerian ESDM). 10) Hafiz Certificate 15 Juz (Al-Hikmah Cirebon).',
    isActive: true,
    createdAt: '2026-12-01T00:00:00Z',
    updatedAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'kb-12',
    title: 'Layanan & Kisaran Budget',
    category: 'FAQ',
    content:
      'Estimasi umum di halaman #/prd: Di bawah Rp5 jt (halaman simpel/perbaikan kecil), Rp5–15 jt (website dinamis/versi awal), Rp15–30 jt (web app usaha lengkap/AI), Di atas Rp30 jt (sistem besar/multi-platform), atau Ngobrol dulu sesuai ruang lingkup. Target waktu: Cepat (<1 bulan), Normal (1–3 bulan), Santai (>3 bulan).',
    isActive: true,
    createdAt: '2026-12-01T00:00:00Z',
    updatedAt: '2026-12-01T00:00:00Z',
  },
];

function rowToItem(row: KnowledgeRow): KnowledgeItem {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    content: row.content,
    isActive: row.is_active,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function loadLocal(): KnowledgeItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore
  }
  return SEED_LOCAL;
}

function saveLocal(items: KnowledgeItem[]) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(items));
  } catch {
    // Ignore
  }
}

export async function fetchKnowledge(includeInactive = true): Promise<{
  items: KnowledgeItem[];
  source: 'supabase' | 'local';
  error?: string;
}> {
  if (isSupabaseConfigured && supabase) {
    let query = supabase
      .from('ai_knowledge')
      .select('*')
      .order('updated_at', { ascending: false });
    if (!includeInactive) {
      query = query.eq('is_active', true);
    }
    const { data, error } = await query;
    if (!error && Array.isArray(data)) {
      return {
        items: (data as KnowledgeRow[]).map(rowToItem),
        source: 'supabase',
      };
    }
    return {
      items: loadLocal().filter((i) => includeInactive || i.isActive),
      source: 'local',
      error: error?.message,
    };
  }

  return {
    items: loadLocal().filter((i) => includeInactive || i.isActive),
    source: 'local',
  };
}

export async function createKnowledge(draft: KnowledgeDraft): Promise<{
  item?: KnowledgeItem;
  error?: string;
}> {
  const title = draft.title.trim();
  const content = draft.content.trim();
  if (!title || !content) return { error: 'Judul dan konten wajib diisi.' };

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('ai_knowledge')
      .insert({
        title,
        category: draft.category,
        content,
        is_active: draft.isActive,
      })
      .select('*')
      .single();
    if (error) return { error: error.message };
    return { item: rowToItem(data as KnowledgeRow) };
  }

  const now = new Date().toISOString();
  const item: KnowledgeItem = {
    id: `kb-${Date.now()}`,
    title,
    category: draft.category,
    content,
    isActive: draft.isActive,
    createdAt: now,
    updatedAt: now,
  };
  saveLocal([item, ...loadLocal()]);
  return { item };
}

export async function updateKnowledge(
  id: string,
  patch: Partial<KnowledgeDraft>,
): Promise<{ item?: KnowledgeItem; error?: string }> {
  if (isSupabaseConfigured && supabase) {
    const payload: Record<string, unknown> = {};
    if (patch.title !== undefined) payload.title = patch.title.trim();
    if (patch.category !== undefined) payload.category = patch.category;
    if (patch.content !== undefined) payload.content = patch.content.trim();
    if (patch.isActive !== undefined) payload.is_active = patch.isActive;

    const { data, error } = await supabase
      .from('ai_knowledge')
      .update(payload)
      .eq('id', id)
      .select('*')
      .single();
    if (error) return { error: error.message };
    return { item: rowToItem(data as KnowledgeRow) };
  }

  const now = new Date().toISOString();
  const list = loadLocal();
  const idx = list.findIndex((i) => i.id === id);
  if (idx === -1) return { error: 'Data knowledge tidak ditemukan.' };
  const updated: KnowledgeItem = {
    ...list[idx],
    ...(patch.title !== undefined ? { title: patch.title.trim() } : {}),
    ...(patch.category !== undefined ? { category: patch.category } : {}),
    ...(patch.content !== undefined ? { content: patch.content.trim() } : {}),
    ...(patch.isActive !== undefined ? { isActive: patch.isActive } : {}),
    updatedAt: now,
  };
  list[idx] = updated;
  saveLocal(list);
  return { item: updated };
}

export async function deleteKnowledge(id: string): Promise<{ ok: boolean; error?: string }> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('ai_knowledge').delete().eq('id', id);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  const next = loadLocal().filter((i) => i.id !== id);
  saveLocal(next);
  return { ok: true };
}

const LOCAL_SYNONYMS: Record<string, string[]> = {
  siapa: ['profil', 'faiz'],
  who: ['profil', 'faiz'],
  kamu: ['profil', 'faiz'],
  projek: ['projects', 'proyek'],
  project: ['projects', 'proyek'],
  karya: ['projects', 'proyek'],
  web: ['projects', 'proyek', 'react', 'laravel'],
  website: ['projects', 'proyek'],
  bikin: ['faq', 'order', 'projects'],
  buat: ['faq', 'order', 'projects'],
  order: ['faq', 'order', 'alur'],
  pesan: ['faq', 'order'],
  hire: ['faq', 'order', 'kontak'],
  jasa: ['faq', 'order', 'budget'],
  harga: ['faq', 'budget'],
  biaya: ['faq', 'budget'],
  berapa: ['faq', 'budget'],
  skill: ['skills', 'stack'],
  stack: ['skills', 'tech'],
  bisa: ['skills', 'faq'],
  magang: ['experience', 'magang'],
  kerja: ['experience', 'magang'],
  pengalaman: ['experience', 'magang'],
  kuliah: ['pendidikan', 'polindra'],
  kampus: ['pendidikan', 'polindra'],
  juara: ['achievements', 'sertifikasi'],
  prestasi: ['achievements', 'sertifikasi'],
  serti: ['achievements', 'sertifikasi'],
  sertifikat: ['achievements', 'sertifikasi'],
  kontak: ['contact', 'email'],
  hubungi: ['contact', 'email'],
  email: ['contact', 'faizalba74'],
};

/**
 * Selective retrieval with synonym expansion and core-overview fallback.
 */
export function retrieveRelevantKnowledge(
  query: string,
  items: KnowledgeItem[],
  maxItems = 4,
): KnowledgeItem[] {
  const active = items.filter((i) => i.isActive);
  if (active.length === 0) return [];

  const base = query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2);

  const tokens = new Set<string>();
  for (const w of base) {
    tokens.add(w);
    for (const s of LOCAL_SYNONYMS[w] || []) tokens.add(s);
  }

  const scored = active.map((item) => {
    const hayTitle = item.title.toLowerCase();
    const hayCat = item.category.toLowerCase();
    const hayContent = item.content.toLowerCase();
    let score = 0;

    for (const tok of tokens) {
      if (hayTitle.includes(tok)) score += 4;
      if (hayCat.includes(tok)) score += 3;
      if (hayContent.includes(tok)) score += 2;
    }

    return { item, score };
  });

  const hits = scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score);
  if (hits.length > 0) return hits.slice(0, maxItems).map((s) => s.item);

  return active
    .filter((i) => ['Profil', 'Skills', 'FAQ', 'Contact'].includes(i.category))
    .slice(0, maxItems);
}

