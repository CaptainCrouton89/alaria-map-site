import type { CodexEntry } from '@/types/codex';
import { getCodexOutput } from '@/lib/codex-data';

/** One row of the compiled search index (public/codex-search.json). */
export interface SearchRow {
  id: string;
  name: string;
  entityType?: string;
  blurb?: string;
  weight?: string;
  tags?: string[];
  thin?: boolean;
}

/** Every real codex entry, from the search index; drops blank rows the build emits. */
export async function getIndexRows(): Promise<SearchRow[]> {
  const output = await getCodexOutput('search');
  if (!output) return [];
  return (JSON.parse(output.json) as SearchRow[]).filter((r) => r.id && r.id !== 'undefined' && r.name);
}

/** Plain text from codex Markdown, for meta descriptions. */
export function plainText(md: string): string {
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[\[([^\]|]*\|)?([^\]]*)\]\]/g, '$2')
    .replace(/^#+\s.*$/gm, '')
    .replace(/[*_`>|]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** A search-snippet description: the blurb, else the opening of the body, cut at ~160 chars. */
export function entryDescription(entry: CodexEntry, typeLabel: string): string {
  const text = plainText(entry.blurb || entry.content || '');
  const base = text || `${entry.name}, a ${typeLabel.toLowerCase()} in the fantasy world of Alaria.`;
  if (base.length <= 160) return base;
  const cut = base.slice(0, 157);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}
