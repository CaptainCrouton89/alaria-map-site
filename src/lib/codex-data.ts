import * as fs from 'fs';
import * as path from 'path';
import type { CodexEntry } from '@/types/codex';
import { d1Query } from '@/lib/codex-compile/d1';
import { codexDb } from '@/lib/cloudflare';
import type { CodexOutputName } from '@/lib/codex-compile/store';

/**
 * Server-only access to the compiled codex.
 *
 * With the database available (see cloudflare.ts) every read queries Cloudflare D1 directly.
 * Without it (local development) it reads the files scripts/build-codex.mts writes.
 *
 * The codex navigates by relation, so this is a flat id index — there is no category tree.
 */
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

export async function getEntryById(id: string): Promise<CodexEntry | undefined> {
  const db = codexDb();
  if (!db) return loadFile().byId[id];
  const rows = await d1Query<{ json: string }>(db, 'SELECT json FROM entity_compiled WHERE id = ?', [id]);
  return rows[0] ? (JSON.parse(rows[0].json) as CodexEntry) : undefined;
}

/** Several entries at once, in the order asked; ids that no longer exist are dropped. */
export async function getEntriesByIds(ids: string[]): Promise<CodexEntry[]> {
  const db = codexDb();
  let byId: Map<string, CodexEntry>;
  if (!db) {
    const all = loadFile().byId;
    byId = new Map(ids.flatMap((id) => (all[id] ? [[id, all[id]] as const] : [])));
  } else if (ids.length === 0) {
    byId = new Map();
  } else {
    // D1 binds at most 100 parameters per statement.
    const unique = [...new Set(ids)];
    const chunks = Array.from({ length: Math.ceil(unique.length / 100) }, (_, i) => unique.slice(i * 100, i * 100 + 100));
    const rows = (
      await Promise.all(
        chunks.map((chunk) =>
          d1Query<{ id: string; json: string }>(
            db,
            `SELECT id, json FROM entity_compiled WHERE id IN (${chunk.map(() => '?').join(', ')})`,
            chunk,
          ),
        ),
      )
    ).flat();
    byId = new Map(rows.map((r) => [r.id, JSON.parse(r.json) as CodexEntry]));
  }
  return ids.flatMap((id) => byId.get(id) ?? []);
}

/**
 * Every entry carrying `tag`, matched case-insensitively. Case folding also
 * merges the data's accidental casing duplicates (e.g. "yolus breach" vs
 * "Yolus breach") into one list. Unsorted — callers order for display.
 */
export async function getEntriesByTag(tag: string): Promise<CodexEntry[]> {
  const needle = tag.toLowerCase();
  const db = codexDb();
  if (!db) {
    return Object.values(loadFile().byId).filter((e) => e.tags?.some((t) => t.toLowerCase() === needle));
  }
  const rows = await d1Query<{ json: string }>(
    db,
    `SELECT DISTINCT c.json FROM entity_compiled c, json_each(c.json, '$.tags') t WHERE lower(t.value) = ?`,
    [needle],
  );
  return rows.map((r) => JSON.parse(r.json) as CodexEntry);
}

/** Those of `tags` that at least one entry carries, so that their tag page exists. Matched like `getEntriesByTag`. */
export async function getTagsInUse(tags: string[]): Promise<string[]> {
  if (tags.length === 0) return [];
  const db = codexDb();
  let used: Set<string>;
  if (!db) {
    used = new Set(Object.values(loadFile().byId).flatMap((e) => (e.tags ?? []).map((t) => t.toLowerCase())));
  } else {
    const rows = await d1Query<{ tag: string }>(
      db,
      `SELECT DISTINCT lower(t.value) AS tag FROM entity_compiled c, json_each(c.json, '$.tags') t WHERE lower(t.value) IN (${tags.map(() => '?').join(', ')})`,
      tags.map((t) => t.toLowerCase()),
    );
    used = new Set(rows.map((r) => r.tag));
  }
  return tags.filter((t) => used.has(t.toLowerCase()));
}

const OUTPUT_FILES: Record<CodexOutputName, string> = {
  search: 'public/codex-search.json',
  locations: 'public/locations.json',
  edges: 'public/codex-edges.json',
};

/** Identifies the current version of a whole-codex output. Null without a database, where nothing is cached. */
export async function getCodexOutputHash(name: CodexOutputName): Promise<string | null> {
  const db = codexDb();
  if (!db) return null;
  const rows = await d1Query<{ hash: string }>(db, 'SELECT hash FROM codex_output WHERE name = ?', [name]);
  return rows[0]?.hash ?? null;
}

/** One whole-codex output (search index, map locations, map edges) as JSON text, with its hash. */
export async function getCodexOutput(name: CodexOutputName): Promise<{ json: string; hash: string | null } | null> {
  const db = codexDb();
  if (db) {
    const rows = await d1Query<{ json: string; hash: string }>(db, 'SELECT json, hash FROM codex_output WHERE name = ?', [name]);
    return rows[0] ?? null;
  }
  const file = path.join(process.cwd(), OUTPUT_FILES[name]);
  return fs.existsSync(file) ? { json: fs.readFileSync(file, 'utf8'), hash: null } : null;
}
