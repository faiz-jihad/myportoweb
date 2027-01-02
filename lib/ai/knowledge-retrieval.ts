export interface KnowledgeEntry {
  id: string;
  title: string;
  category: string;
  content: string;
  is_active: boolean;
}

const MAX_CONTEXT_CHARS = 2800;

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
 * Pure DB-driven selective retrieval with ID/EN synonym + prefix matching.
 * Zero hardcoded knowledge rows: if Supabase has no active rows, returns [].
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
