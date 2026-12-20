/**
 * The Alaria Codex in the database: source rows (entity markdown, statblock YAML), their
 * revisions, and the compiled rows the site serves. `importSources` makes the database match a
 * full set of source files and recompiles; it writes only the rows that changed.
 *
 * No `@/` imports here: scripts/codex-db.mts runs this file under Node type-stripping.
 */
import { createHash } from 'crypto';
import { compileCodex } from './compile.ts';
import type { CodexCompileInput, CodexCompileLog, CodexSourceFile } from './compile.ts';
import { d1Query, d1Write } from './d1.ts';
import type { D1Config, D1Statement } from './d1.ts';

/** The three whole-codex outputs stored as one row each (the per-entry output is `entity_compiled`). */
export const CODEX_OUTPUTS = ['search', 'locations', 'edges'] as const;
export type CodexOutputName = (typeof CODEX_OUTPUTS)[number];

export const SCHEMA: string[] = [
  `CREATE TABLE IF NOT EXISTS entity (
     file TEXT PRIMARY KEY,
     id TEXT NOT NULL,
     source TEXT NOT NULL,
     git_sha TEXT NOT NULL,
     updated_at TEXT NOT NULL,
     updated_by TEXT NOT NULL
   )`,
  `CREATE INDEX IF NOT EXISTS entity_id ON entity (id)`,
  `CREATE TABLE IF NOT EXISTS entity_revision (
     n INTEGER PRIMARY KEY AUTOINCREMENT,
     file TEXT NOT NULL,
     source TEXT,
     author TEXT NOT NULL,
     origin TEXT NOT NULL,
     created_at TEXT NOT NULL
   )`,
  `CREATE INDEX IF NOT EXISTS entity_revision_file ON entity_revision (file, n)`,
  `CREATE TABLE IF NOT EXISTS statblock (
     file TEXT PRIMARY KEY,
     source TEXT NOT NULL,
     git_sha TEXT NOT NULL,
     updated_at TEXT NOT NULL,
     updated_by TEXT NOT NULL
   )`,
  `CREATE TABLE IF NOT EXISTS entity_compiled (
     id TEXT PRIMARY KEY,
     json TEXT NOT NULL,
     hash TEXT NOT NULL
   )`,
  `CREATE TABLE IF NOT EXISTS codex_output (
     name TEXT PRIMARY KEY,
     json TEXT NOT NULL,
     hash TEXT NOT NULL
   )`,
];

/** The sha git gives a file's contents, so a row can be compared with the repo without reading the file. */
export function gitBlobSha(text: string): string {
  const body = Buffer.from(text, 'utf8');
  return createHash('sha1').update(`blob ${body.length}\0`).update(body).digest('hex');
}
const hashOf = (text: string) => createHash('sha1').update(text).digest('hex');

/** `id:` from an entity file's frontmatter, without a YAML parse (the compile does the real parse). */
function frontmatterId(text: string): string {
  const block = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  const raw = block.match(/^id:\s*(.+?)\s*$/m)?.[1] ?? '';
  return raw.replace(/^(['"])(.*)\1$/, '$2');
}

export interface ImportResult {
  entities: { written: number; deleted: number };
  statblocks: { written: number; deleted: number };
  compiled: { written: number; deleted: number };
  outputs: CodexOutputName[];
}

function diffSources(files: CodexSourceFile[], current: Map<string, string>) {
  const changed = files
    .map((f) => ({ ...f, sha: gitBlobSha(f.text) }))
    .filter((f) => current.get(f.file) !== f.sha);
  const present = new Set(files.map((f) => f.file));
  const deleted = [...current.keys()].filter((file) => !present.has(file));
  return { changed, deleted };
}

/**
 * Make the database match `input` (every entity and statblock file), then recompile and write
 * the compiled rows and outputs that changed. The files win: this is the import from the repo.
 */
export async function importSources(
  cfg: D1Config,
  input: CodexCompileInput,
  opts: { author: string; log?: CodexCompileLog },
): Promise<ImportResult> {
  await d1Write(cfg, SCHEMA.map((sql) => ({ sql })));

  const [entityRows, statRows, compiledRows, outputRows] = await Promise.all([
    d1Query<{ file: string; git_sha: string }>(cfg, 'SELECT file, git_sha FROM entity'),
    d1Query<{ file: string; git_sha: string }>(cfg, 'SELECT file, git_sha FROM statblock'),
    d1Query<{ id: string; hash: string }>(cfg, 'SELECT id, hash FROM entity_compiled'),
    d1Query<{ name: string; hash: string }>(cfg, 'SELECT name, hash FROM codex_output'),
  ]);
  const now = new Date().toISOString();
  const writes: D1Statement[] = [];

  const ent = diffSources(input.entities, new Map(entityRows.map((r) => [r.file, r.git_sha])));
  for (const f of ent.changed) {
    writes.push({
      sql: `INSERT INTO entity (file, id, source, git_sha, updated_at, updated_by) VALUES (?, ?, ?, ?, ?, ?)
            ON CONFLICT (file) DO UPDATE SET id = excluded.id, source = excluded.source,
              git_sha = excluded.git_sha, updated_at = excluded.updated_at, updated_by = excluded.updated_by`,
      params: [f.file, frontmatterId(f.text), f.text, f.sha, now, opts.author],
    });
    writes.push({
      sql: 'INSERT INTO entity_revision (file, source, author, origin, created_at) VALUES (?, ?, ?, ?, ?)',
      params: [f.file, f.text, opts.author, 'file', now],
    });
  }
  for (const file of ent.deleted) {
    writes.push({ sql: 'DELETE FROM entity WHERE file = ?', params: [file] });
    // A revision with no source records the deletion; the earlier revisions keep the text.
    writes.push({
      sql: 'INSERT INTO entity_revision (file, source, author, origin, created_at) VALUES (?, NULL, ?, ?, ?)',
      params: [file, opts.author, 'file', now],
    });
  }

  const stat = diffSources(input.statblocks, new Map(statRows.map((r) => [r.file, r.git_sha])));
  for (const f of stat.changed) {
    writes.push({
      sql: `INSERT INTO statblock (file, source, git_sha, updated_at, updated_by) VALUES (?, ?, ?, ?, ?)
            ON CONFLICT (file) DO UPDATE SET source = excluded.source, git_sha = excluded.git_sha,
              updated_at = excluded.updated_at, updated_by = excluded.updated_by`,
      params: [f.file, f.text, f.sha, now, opts.author],
    });
  }
  for (const file of stat.deleted) writes.push({ sql: 'DELETE FROM statblock WHERE file = ?', params: [file] });

  const out = compileCodex(input, opts.log);

  const compiledHash = new Map(compiledRows.map((r) => [r.id, r.hash]));
  let compiledWritten = 0;
  for (const [id, entry] of Object.entries(out.compiled.byId)) {
    const json = JSON.stringify(entry);
    const hash = hashOf(json);
    if (compiledHash.get(id) === hash) continue;
    compiledWritten++;
    writes.push({
      sql: `INSERT INTO entity_compiled (id, json, hash) VALUES (?, ?, ?)
            ON CONFLICT (id) DO UPDATE SET json = excluded.json, hash = excluded.hash`,
      params: [id, json, hash],
    });
  }
  const compiledDeleted = [...compiledHash.keys()].filter((id) => !(id in out.compiled.byId));
  for (const id of compiledDeleted) writes.push({ sql: 'DELETE FROM entity_compiled WHERE id = ?', params: [id] });

  const outputJson: Record<CodexOutputName, string> = {
    search: JSON.stringify(out.searchIndex),
    locations: JSON.stringify(out.locations),
    edges: JSON.stringify(out.mapEdges),
  };
  const outputHash = new Map(outputRows.map((r) => [r.name, r.hash]));
  const outputsWritten: CodexOutputName[] = [];
  for (const name of CODEX_OUTPUTS) {
    const hash = hashOf(outputJson[name]);
    if (outputHash.get(name) === hash) continue;
    outputsWritten.push(name);
    writes.push({
      sql: `INSERT INTO codex_output (name, json, hash) VALUES (?, ?, ?)
            ON CONFLICT (name) DO UPDATE SET json = excluded.json, hash = excluded.hash`,
      params: [name, outputJson[name], hash],
    });
  }

  await d1Write(cfg, writes);
  return {
    entities: { written: ent.changed.length, deleted: ent.deleted.length },
    statblocks: { written: stat.changed.length, deleted: stat.deleted.length },
    compiled: { written: compiledWritten, deleted: compiledDeleted.length },
    outputs: outputsWritten,
  };
}
