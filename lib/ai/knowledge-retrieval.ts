export interface KnowledgeEntry {
  id: string;
  title: string;
  category: string;
  content: string;
  is_active: boolean;
}

const MAX_CONTEXT_CHARS = 2500;

const SYNONYM_MAP: Record<string, string[]> = {
  siapa: ['profil', 'faiz', 'tentang'],
  who: ['profil', 'faiz'],
  kamu: ['profil', 'faiz'],
  dia: ['profil', 'faiz'],
  kenal: ['profil', 'faiz'],
  projek: ['projects', 'proyek', 'github'],
  project: ['projects', 'proyek', 'github'],
  karya: ['projects', 'proyek'],
  web: ['projects', 'proyek', 'react', 'laravel'],
  website: ['projects', 'proyek', 'react', 'laravel'],
  app: ['projects', 'aplikasi', 'flutter'],
  aplikasi: ['projects', 'proyek', 'flutter'],
  bikin: ['faq', 'layanan', 'order', 'projects'],
  buat: ['faq', 'layanan', 'order', 'projects'],
  order: ['faq', 'order', 'alur', 'kontak'],
  pesan: ['faq', 'order', 'alur'],
  hire: ['faq', 'order', 'kontak'],
  jasa: ['faq', 'order', 'layanan', 'budget'],
  harga: ['faq', 'budget', 'estimasi'],
  biaya: ['faq', 'budget', 'estimasi'],
  price: ['faq', 'budget', 'estimasi'],
  berapa: ['faq', 'budget', 'estimasi'],
  tarif: ['faq', 'budget', 'estimasi'],
  skill: ['skills', 'stack', 'fastapi', 'laravel', 'flutter'],
  stack: ['skills', 'tech', 'fastapi'],
  bisa: ['skills', 'faq', 'layanan'],
  magang: ['experience', 'magang', 'yogya'],
  kerja: ['experience', 'magang'],
  intern: ['experience', 'magang'],
  pengalaman: ['experience', 'magang'],
  kuliah: ['pendidikan', 'polindra'],
  kampus: ['pendidikan', 'polindra'],
  school: ['pendidikan', 'polindra'],
  pendidikan: ['pendidikan', 'polindra'],
  juara: ['achievements', 'sertifikasi', 'kmipn'],
  lomba: ['achievements', 'hackathon', 'kmipn'],
  prestasi: ['achievements', 'sertifikasi'],
  serti: ['achievements', 'sertifikasi', 'linkedin'],
  sertifikat: ['achievements', 'sertifikasi', 'linkedin'],
  kontak: ['contact', 'email', 'github', 'linkedin'],
  hubungi: ['contact', 'email'],
  email: ['contact', 'faizalba74'],
  wa: ['contact', 'email'],
  ig: ['contact', 'linkedin', 'github'],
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
    const syns = SYNONYM_MAP[tok];
    if (syns) {
      for (const s of syns) out.add(s);
    }
  }
  return Array.from(out);
}

/**
 * Lightweight selective retrieval with Indonesian/English synonym expansion.
 * Falls back to core overview items (Profil, Skills, FAQ) when query is casual/greeting
 * so the AI stays helpful instead of replying "don't know" on normal phrasing.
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

  // If no exact/synonym match, return core overview rows instead of empty NONE
  const ordered =
    hits.length > 0
      ? hits.map((h) => h.row)
      : [
          ...active.filter((r) =>
            ['profil', 'profile', 'skills', 'faq', 'contact'].includes(r.category.toLowerCase()),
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
