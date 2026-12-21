import type { SearchEntry } from '@/types/codex';
import { getCodexOutput } from '@/lib/codex-data';
import { WEIGHT_RANK } from '@/lib/codex-search';

/** The whole search index as the server sees it (D1 in production, the built file locally). */
export async function getSearchIndex(): Promise<SearchEntry[]> {
  const text = await getCodexOutput('search');
  if (!text) return [];
  return (JSON.parse(text) as SearchEntry[]).filter((e) => e.id && e.id !== 'undefined' && e.name);
}

/** Most prominent first, then A–Z: the order search and tag pages use. */
export function byProminence(a: SearchEntry, b: SearchEntry): number {
  return WEIGHT_RANK[a.weight] - WEIGHT_RANK[b.weight] || a.name.localeCompare(b.name);
}
