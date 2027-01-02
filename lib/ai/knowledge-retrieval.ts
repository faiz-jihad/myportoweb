export interface KnowledgeEntry {
  id: string;
  title: string;
  category: string;
  content: string;
  is_active: boolean;
}

const MAX_CONTEXT_CHARS = 2800;

/**
 * Verified baseline knowledge used when Supabase `ai_knowledge` is empty or unreachable.
 * As soon as Supabase returns active rows (managed from #/admin), those rows take priority.
 */
export const DEFAULT_PORTFOLIO_KNOWLEDGE: KnowledgeEntry[] = [
  {
    id: 'def-profil',
    title: 'Profil Singkat Faiz',
    category: 'Profil',
    content:
      'Faiz Jihad Al Baihaqi adalah mahasiswa Teknik Informatika di Politeknik Negeri Indramayu (Polindra) yang fokus pada Backend API (FastAPI, Laravel), aplikasi Web (React, TypeScript), Mobile (Flutter), dan tools AI/RAG. Berbasis di Indramayu, Indonesia.',
    is_active: true,
  },
  {
    id: 'def-edu',
    title: 'Pendidikan',
    category: 'Pendidikan',
    content:
      'Mahasiswa Teknik Informatika di Politeknik Negeri Indramayu (Polindra), angkatan 2024–2026.',
    is_active: true,
  },
  {
    id: 'def-skills',
    title: 'Tech Stack Utama',
    category: 'Skills',
    content:
      'Backend: FastAPI (Python), Laravel (PHP), REST API, PostgreSQL, Supabase. Frontend: React, TypeScript, Vite, Tailwind CSS. Mobile: Flutter (Android/iOS). DevOps: Docker, Git, GitHub (47+ repo publik), Vercel. AI: RAG workflows, chatbot dokumen, integrasi LLM, computer vision.',
    is_active: true,
  },
  {
    id: 'def-exp',
    title: 'Pengalaman Magang & Kampus (Internship & Experience)',
    category: 'Experience',
    content:
      'Magang 6 bulan (01 Juli – 12 Desember 2026) sebagai Backend / Full-Stack Developer di IT Solution Yogyakarta: mengerjakan REST API, database, Docker, SIMPAD, Casablanca Lilrijal, Tobacco Factory ERP, dan Rute Kita. Aktif sebagai Google Student Ambassador 2026 dan anggota GDG Polindra. Sebelumnya Head of Media Branding di Forum OSIS Jawa Barat.',
    is_active: true,
  },
  {
    id: 'def-proj-web',
    title: 'Proyek Web & Klien (GitHub)',
    category: 'Projects',
    content:
      'Kost H Royani (Indramayu, React 19 + Tailwind v4, SEO/GEO/AEO), BSQ ALL-FIVE (portal tim basket Cirebon dengan 3D & ticketing), DVDs Zone UK (toko online klien Inggris, Supabase & Stripe), SIMPAD (sistem sekolah Laravel + Filament v3), BUMDES & CPO Sport (marketplace & booking lapangan), Campus Expo 2026.',
    is_active: true,
  },
  {
    id: 'def-proj-ai',
    title: 'Proyek AI & Hackathon (GitHub)',
    category: 'Projects',
    content:
      'AURA-JKN (deteksi anti-fraud berbasis graph Hetero R-GCN/GraphSAGE + LLM), MAGMA API Hack ESDM (aplikasi IMAS, Nuxt & MAGMA API), Seed AI ITB (deteksi penyakit tanaman), P.A.D.I. KMIPN VIII 2026 (smart farming, Juara 2 Poster), RETIVA UGM JOINTS (peringkat 11), TEMAN DAFTAR (Sinarmas x Meta).',
    is_active: true,
  },
  {
    id: 'def-ach',
    title: 'Pencapaian & 10 Sertifikasi LinkedIn',
    category: 'Achievements',
    content:
      '10 sertifikat LinkedIn: MAGMA Indonesia API Hack 2026 Youth Innovator (ESDM RI), Industrial Internship Full-Stack Dev (IT Solution Yogyakarta), 2nd Place KMIPN VIII 2026 (PNUP), Google Student Ambassador Programme, IBM AI Ethics, IBM Intro to Generative AI, CODEPOLITAN Generatif AI, UGM JOINTS Hackathon 11th standings, Kolokium PSDMBP 2026, Hafiz Certificate 15 Juz.',
    is_active: true,
  },
  {
    id: 'def-order',
    title: 'Cara Order Jasa & Estimasi Budget',
    category: 'FAQ',
    content:
      'Klik tombol "Mulai Proyek" / "Start Project", lalu isi 5 pertanyaan singkat (kontak, kebutuhan, fitur, waktu, kisaran biaya). Faiz membalas dalam 1x24 jam lewat email untuk diskusi akhir. Kisaran umum: di bawah Rp5 jt (sederhana), Rp5–15 jt (web dinamis/v1), Rp15–30 jt (web app/AI), di atas Rp30 jt (sistem besar), atau diskusi dulu.',
    is_active: true,
  },
  {
    id: 'def-contact',
    title: 'Kontak',
    category: 'Contact',
    content:
      'Email: faizalba74@gmail.com. GitHub: https://github.com/faiz-jihad. LinkedIn: https://www.linkedin.com/in/faiz-jihad-al-baihaqi-08a947321/.',
    is_active: true,
  },
];

const SYNONYM_MAP: Record<string, string[]> = {
  siapa: ['profil', 'faiz'],
  who: ['profil', 'faiz'],
  about: ['profil', 'faiz'],
  kamu: ['profil', 'faiz'],
  dia: ['profil', 'faiz'],
  projek: ['projects', 'proyek', 'github'],
  project: ['projects', 'proyek', 'github'],
  projects: ['projects', 'proyek', 'github'],
  karya: ['projects', 'proyek'],
  web: ['projects', 'proyek', 'react', 'laravel'],
  website: ['projects', 'proyek', 'react', 'laravel'],
  app: ['projects', 'aplikasi', 'flutter'],
  aplikasi: ['projects', 'proyek', 'flutter'],
  bikin: ['faq', 'order', 'projects'],
  buat: ['faq', 'order', 'projects'],
  build: ['faq', 'order', 'projects'],
  order: ['faq', 'order', 'alur', 'contact'],
  pesan: ['faq', 'order', 'alur'],
  hire: ['faq', 'order', 'contact'],
  jasa: ['faq', 'order', 'budget'],
  harga: ['faq', 'budget', 'estimasi'],
  biaya: ['faq', 'budget', 'estimasi'],
  price: ['faq', 'budget', 'estimasi'],
  pricing: ['faq', 'budget', 'estimasi'],
  cost: ['faq', 'budget', 'estimasi'],
  budget: ['faq', 'budget', 'estimasi'],
  berapa: ['faq', 'budget', 'estimasi'],
  skill: ['skills', 'stack', 'fastapi', 'laravel', 'flutter'],
  skills: ['skills', 'stack', 'fastapi', 'laravel', 'flutter'],
  stack: ['skills', 'tech', 'fastapi', 'laravel'],
  tech: ['skills', 'stack', 'fastapi'],
  bisa: ['skills', 'faq'],
  magang: ['experience', 'magang', 'yogya', 'internship'],
  intern: ['experience', 'magang', 'yogya', 'internship'],
  internship: ['experience', 'magang', 'yogya', 'internship'],
  kerja: ['experience', 'magang', 'internship'],
  experience: ['experience', 'magang', 'internship'],
  career: ['experience', 'magang'],
  pengalaman: ['experience', 'magang'],
  kuliah: ['pendidikan', 'polindra'],
  kampus: ['pendidikan', 'polindra'],
  education: ['pendidikan', 'polindra'],
  school: ['pendidikan', 'polindra'],
  study: ['pendidikan', 'polindra'],
  pendidikan: ['pendidikan', 'polindra'],
  juara: ['achievements', 'sertifikasi', 'kmipn'],
  lomba: ['achievements', 'hackathon', 'kmipn'],
  prestasi: ['achievements', 'sertifikasi'],
  achievement: ['achievements', 'sertifikasi'],
  achievements: ['achievements', 'sertifikasi'],
  certificate: ['achievements', 'sertifikasi', 'linkedin'],
  certificates: ['achievements', 'sertifikasi', 'linkedin'],
  serti: ['achievements', 'sertifikasi', 'linkedin'],
  sertifikat: ['achievements', 'sertifikasi', 'linkedin'],
  kontak: ['contact', 'email', 'github', 'linkedin'],
  contact: ['contact', 'email', 'github', 'linkedin'],
  hubungi: ['contact', 'email'],
  email: ['contact', 'faizalba74'],
};

function expandTokens(query: string): string[] {
  const base = query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2);

  const out = new Set<string>();
  for (const tok of base) {
    out.add(tok);
    for (const [k, vals] of Object.entries(SYNONYM_MAP)) {
      if (tok === k || (tok.length >= 4 && (tok.startsWith(k) || k.startsWith(tok)))) {
        for (const v of vals) out.add(v);
      }
    }
  }
  return Array.from(out);
}

/**
 * Lightweight selective retrieval with ID/EN synonym + prefix matching.
 * Falls back to core overview items so the AI always has grounded facts.
 */
export function selectRelevantKnowledge(
  query: string,
  rows: KnowledgeEntry[],
  maxItems = 4,
): KnowledgeEntry[] {
  const active = rows.filter((r) => r.is_active);
  if (active.length === 0) return [];

  const tokens = expandTokens(query);

  const scored = active.map((row) => {
    const title = row.title.toLowerCase();
    const category = row.category.toLowerCase();
    const content = row.content.toLowerCase();
    let score = 0;

    for (const tok of tokens) {
      if (title.includes(tok)) score += 4;
      if (category.includes(tok)) score += 3;
      if (content.includes(tok)) score += 2;
    }
    return { row, score };
  });

  const hits = scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score);

  const ordered =
    hits.length > 0
      ? hits.map((h) => h.row)
      : [
          ...active.filter((r) =>
            ['profil', 'profile', 'skills', 'experience', 'faq', 'contact'].includes(
              r.category.toLowerCase(),
            ),
          ),
          ...active,
        ].filter((v, i, arr) => arr.findIndex((x) => x.id === v.id) === i);

  const chosen: KnowledgeEntry[] = [];
  let usedChars = 0;
  for (const row of ordered) {
    if (chosen.length >= maxItems) break;
    const chunkLen = row.title.length + row.category.length + row.content.length + 16;
    if (usedChars + chunkLen > MAX_CONTEXT_CHARS && chosen.length > 0) break;
    chosen.push(row);
    usedChars += chunkLen;
  }

  return chosen;
}
