export interface KnowledgeEntry {
  id: string;
  title: string;
  category: string;
  content: string;
  is_active: boolean;
}

const MAX_CONTEXT_CHARS = 2500;

/**
 * Lightweight selective retrieval (zero vector DB / zero LangChain).
 * Scores ONLY active entries, returns 3-5 top relevant chunks capped at ~2,500 chars total.
 */
export function selectRelevantKnowledge(
  query: string,
  rows: KnowledgeEntry[],
  maxItems = 4,
): KnowledgeEntry[] {
  const active = rows.filter((r) => r.is_active);
  if (active.length === 0) return [];

  const tokens = query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2);

  const scored =
    tokens.length === 0
      ? active.map((row) => ({ row, score: 1 }))
      : active
          .map((row) => {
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
          })
          .filter((s) => s.score > 0)
          .sort((a, b) => b.score - a.score);

  const chosen: KnowledgeEntry[] = [];
  let usedChars = 0;
  for (const { row } of scored) {
    if (chosen.length >= maxItems) break;
    const chunkLen = row.title.length + row.category.length + row.content.length + 16;
    if (usedChars + chunkLen > MAX_CONTEXT_CHARS && chosen.length > 0) break;
    chosen.push(row);
    usedChars += chunkLen;
  }

  return chosen;
}
