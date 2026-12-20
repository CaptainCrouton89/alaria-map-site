import * as fs from 'fs';
import * as path from 'path';
import { unstable_cache } from 'next/cache';
import type { CodexEntry } from '@/types/codex';
import { d1ConfigFromEnv, d1Query } from '@/lib/codex-compile/d1';
import type { CodexOutputName } from '@/lib/codex-compile/store';

/**
 * Server-only access to the compiled codex.
 *
 * With the database configured (CLOUDFLARE_ACCOUNT_ID, CODEX_D1_DATABASE_ID, CODEX_D1_TOKEN) it
 * reads compiled rows from Cloudflare D1 through Next's data cache. /api/codex/revalidate drops
 * that cache after an import; a site save drops the entries it changed. Without it (local development) it
 * reads the files scripts/build-codex.mts writes.
 *
 * The codex navigates by relation, so this is a flat id index — there is no category tree.
 */
export const CODEX_CACHE_TAG = 'codex';

interface Compiled {
  byId: Record<string, CodexEntry>;
}

let fileCache: Compiled | null = null;
let fileCacheMtimeMs = 0;

function loadFile(): Compiled {
  const file = path.join(process.cwd(), 'data/codex/compiled.json');
  // Re-read when the file's mtime has advanced so the page reflects the latest `build-codex`
  // output without a server restart (Next.js doesn't watch JSON data files).
  const mtimeMs = fs.statSync(file).mtimeMs;
  if (!fileCache || mtimeMs !== fileCacheMtimeMs) {
    fileCache = JSON.parse(fs.readFileSync(file, 'utf8')) as Compiled;
    fileCacheMtimeMs = mtimeMs;
  }
  return fileCache;
}

export const entryCacheTag = (id: string) => `codex-entry:${id}`;
export const outputCacheTag = (name: CodexOutputName) => `codex-output:${name}`;

// Each cached value carries CODEX_CACHE_TAG (dropped after an import) and its own tag (dropped
// after a site save that changed it).
function dbEntry(id: string): Promise<CodexEntry | null> {
  return unstable_cache(
    async (): Promise<CodexEntry | null> => {
      const rows = await d1Query<{ json: string }>(d1ConfigFromEnv()!, 'SELECT json FROM entity_compiled WHERE id = ?', [id]);
      return rows[0] ? (JSON.parse(rows[0].json) as CodexEntry) : null;
    },
    ['codex-entry', id],
    { tags: [CODEX_CACHE_TAG, entryCacheTag(id)] },
  )();
}

// Not cached: a common tag returns more than the 2 MB a cached value may hold.
async function dbEntriesByTag(needle: string): Promise<CodexEntry[]> {
  const rows = await d1Query<{ json: string }>(
    d1ConfigFromEnv()!,
    `SELECT DISTINCT c.json FROM entity_compiled c, json_each(c.json, '$.tags') t WHERE lower(t.value) = ?`,
    [needle],
  );
  return rows.map((r) => JSON.parse(r.json) as CodexEntry);
}

function dbOutput(name: CodexOutputName): Promise<string | null> {
  return unstable_cache(
    async (): Promise<string | null> => {
      const rows = await d1Query<{ json: string }>(d1ConfigFromEnv()!, 'SELECT json FROM codex_output WHERE name = ?', [name]);
      return rows[0]?.json ?? null;
    },
    ['codex-output', name],
    { tags: [CODEX_CACHE_TAG, outputCacheTag(name)] },
  )();
}

export async function getEntryById(id: string): Promise<CodexEntry | undefined> {
  if (d1ConfigFromEnv()) return (await dbEntry(id)) ?? undefined;
  return loadFile().byId[id];
}

/** Several entries at once, in the order asked; ids that no longer exist are dropped. */
export async function getEntriesByIds(ids: string[]): Promise<CodexEntry[]> {
  const found = await Promise.all(ids.map((id) => getEntryById(id)));
  return found.filter((e): e is CodexEntry => Boolean(e));
}

/**
 * Every entry carrying `tag`, matched case-insensitively. Case folding also
 * merges the data's accidental casing duplicates (e.g. "yolus breach" vs
 * "Yolus breach") into one list. Unsorted — callers order for display.
 */
export async function getEntriesByTag(tag: string): Promise<CodexEntry[]> {
  const needle = tag.toLowerCase();
  if (d1ConfigFromEnv()) return dbEntriesByTag(needle);
  return Object.values(loadFile().byId).filter((e) =>
    e.tags?.some((t) => t.toLowerCase() === needle)
  );
}

const OUTPUT_FILES: Record<CodexOutputName, string> = {
  search: 'public/codex-search.json',
  locations: 'public/locations.json',
  edges: 'public/codex-edges.json',
};

/** One whole-codex output (search index, map locations, map edges) as JSON text. */
export async function getCodexOutput(name: CodexOutputName): Promise<string | null> {
  if (d1ConfigFromEnv()) return dbOutput(name);
  const file = path.join(process.cwd(), OUTPUT_FILES[name]);
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
}
