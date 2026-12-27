import type { SearchEntry } from '@/types/codex';
import { getCodexOutput } from '@/lib/codex-data';
import { WEIGHT_RANK } from '@/lib/codex-search';

/** The whole search index as the server sees it (D1 in production, the built file locally). */
export async function getSearchIndex(): Promise<SearchEntry[]> {
  const output = await getCodexOutput('search');
  // Every codex listing is built from this index. Without it the pages would render empty yet
  // indexable, so fail the request as a server error instead.
  if (!output) {
    console.error('[codex] search index missing: codex_output has no "search" row');
    throw new Error('Codex search index is missing');
  }
  return (JSON.parse(output.json) as SearchEntry[]).filter((e) => e.id && e.id !== 'undefined' && e.name);
}

/** Most prominent first, then A–Z: the order search and tag pages use. */
export function byProminence(a: SearchEntry, b: SearchEntry): number {
  return WEIGHT_RANK[a.weight] - WEIGHT_RANK[b.weight] || a.name.localeCompare(b.name);
}
