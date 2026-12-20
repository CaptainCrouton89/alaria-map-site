/**
 * The Alaria Codex in the database: source rows (entity markdown, statblock YAML), their
 * revisions, and the compiled rows the site serves. The database is the source of truth; the
 * markdown files in the repo are an export of it that can also be imported.
 *
 * An entity row carries two shas of the kind git gives a file's contents:
 *   - `source_sha`: of the row's current source.
 *   - `git_sha`: of the file version the row was last imported from or exported to.
 * They differ while a site save has not been committed to the repo yet (see export.ts).
 *
 * `importSources` loads a full set of source files; `saveEntity` is one save from the site.
 * Both recompile the whole codex and write only the rows that changed.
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
     source_sha TEXT NOT NULL,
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
  // Invited admins and pending invites (src/lib/admins-store.ts).
  `CREATE TABLE IF NOT EXISTS admin (
     email TEXT PRIMARY KEY,
     invited_by TEXT,
     accepted_at TEXT
   )`,
  `CREATE TABLE IF NOT EXISTS invite (
     id TEXT PRIMARY KEY,
     email TEXT NOT NULL,
     invited_by TEXT NOT NULL,
     sent_at TEXT NOT NULL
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

const UPSERT_ENTITY = `INSERT INTO entity (file, id, source, source_sha, git_sha, updated_at, updated_by) VALUES (?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT (file) DO UPDATE SET id = excluded.id, source = excluded.source, source_sha = excluded.source_sha,
    git_sha = excluded.git_sha, updated_at = excluded.updated_at, updated_by = excluded.updated_by`;
const INSERT_REVISION = 'INSERT INTO entity_revision (file, source, author, origin, created_at) VALUES (?, ?, ?, ?, ?)';

export interface CompiledChange {
  /** Entry ids whose compiled row was written or deleted. */
  ids: string[];
  outputs: CodexOutputName[];
}

/** Compile `input` and return the statements that bring the compiled rows and outputs up to date. */
async function compiledWrites(
  cfg: D1Config,
  input: CodexCompileInput,
  log?: CodexCompileLog,
): Promise<{ writes: D1Statement[]; change: CompiledChange; written: number; deleted: number }> {
  const out = compileCodex(input, log);
  const [compiledRows, outputRows] = await Promise.all([
    d1Query<{ id: string; hash: string }>(cfg, 'SELECT id, hash FROM entity_compiled'),
    d1Query<{ name: string; hash: string }>(cfg, 'SELECT name, hash FROM codex_output'),
  ]);
  const writes: D1Statement[] = [];
  const ids: string[] = [];

  const compiledHash = new Map(compiledRows.map((r) => [r.id, r.hash]));
  for (const [id, entry] of Object.entries(out.compiled.byId)) {
    const json = JSON.stringify(entry);
    const hash = hashOf(json);
    if (compiledHash.get(id) === hash) continue;
    ids.push(id);
    writes.push({
      sql: `INSERT INTO entity_compiled (id, json, hash) VALUES (?, ?, ?)
            ON CONFLICT (id) DO UPDATE SET json = excluded.json, hash = excluded.hash`,
      params: [id, json, hash],
    });
  }
  const written = ids.length;
  const gone = [...compiledHash.keys()].filter((id) => !(id in out.compiled.byId));
  for (const id of gone) writes.push({ sql: 'DELETE FROM entity_compiled WHERE id = ?', params: [id] });
  ids.push(...gone);

  const outputJson: Record<CodexOutputName, string> = {
    search: JSON.stringify(out.searchIndex),
    locations: JSON.stringify(out.locations),
    edges: JSON.stringify(out.mapEdges),
  };
  const outputHash = new Map(outputRows.map((r) => [r.name, r.hash]));
  const outputs: CodexOutputName[] = [];
  for (const name of CODEX_OUTPUTS) {
    const hash = hashOf(outputJson[name]);
    if (outputHash.get(name) === hash) continue;
    outputs.push(name);
    writes.push({
      sql: `INSERT INTO codex_output (name, json, hash) VALUES (?, ?, ?)
            ON CONFLICT (name) DO UPDATE SET json = excluded.json, hash = excluded.hash`,
      params: [name, outputJson[name], hash],
    });
  }
  return { writes, change: { ids, outputs }, written, deleted: gone.length };
}

export interface ImportResult {
  entities: { written: number; deleted: number; keptSiteVersion: string[] };
  statblocks: { written: number; deleted: number };
  compiled: { written: number; deleted: number };
  outputs: CodexOutputName[];
  change: CompiledChange;
}

/**
 * Load every entity and statblock file into the database, then recompile.
 *
 * Per entity file: a file the row was already imported from or exported to is skipped; a file
 * that differs replaces the row. When the row also holds a site save that is not in the repo
 * yet, the newer of the two wins (`fileTime` is when the files were committed) and the other
 * version is kept in `entity_revision`.
 */
export async function importSources(
  cfg: D1Config,
  input: CodexCompileInput,
  opts: { author: string; fileTime?: string; log?: CodexCompileLog },
): Promise<ImportResult> {
  await d1Write(cfg, SCHEMA.map((sql) => ({ sql })));

  const [entityRows, statRows, unexported] = await Promise.all([
    d1Query<{ file: string; git_sha: string; source_sha: string; updated_at: string }>(
      cfg, 'SELECT file, git_sha, source_sha, updated_at FROM entity'),
    d1Query<{ file: string; git_sha: string }>(cfg, 'SELECT file, git_sha FROM statblock'),
    d1Query<{ file: string; source: string }>(cfg, 'SELECT file, source FROM entity WHERE source_sha != git_sha'),
  ]);
  const now = new Date().toISOString();
  // Normalised to UTC: a commit timestamp may carry a zone offset, and the comparison below is on text.
  const fileTime = opts.fileTime ? new Date(opts.fileTime).toISOString() : now;
  const writes: D1Statement[] = [];
  const rowByFile = new Map(entityRows.map((r) => [r.file, r]));
  const siteText = new Map(unexported.map((r) => [r.file, r.source]));

  let entitiesWritten = 0;
  const keptSiteVersion: string[] = [];
  // What the compile reads: the files, except where the row's unexported site save stands.
  const effective: CodexSourceFile[] = [];
  for (const f of input.entities) {
    const sha = gitBlobSha(f.text);
    const row = rowByFile.get(f.file);
    const rowHasSiteSave = row !== undefined && row.source_sha !== row.git_sha;
    if (row && sha === row.git_sha) {
      effective.push(rowHasSiteSave ? { file: f.file, text: siteText.get(f.file) ?? f.text } : f);
      continue;
    }
    if (row && sha === row.source_sha) {
      // The file already holds the row's text; only the record of that was missing.
      writes.push({ sql: 'UPDATE entity SET git_sha = ? WHERE file = ?', params: [sha, f.file] });
      effective.push(f);
      continue;
    }
    if (row && rowHasSiteSave && row.updated_at > fileTime) {
      keptSiteVersion.push(f.file);
      writes.push({ sql: INSERT_REVISION, params: [f.file, f.text, opts.author, 'file', now] });
      writes.push({ sql: 'UPDATE entity SET git_sha = ? WHERE file = ?', params: [sha, f.file] });
      effective.push({ file: f.file, text: siteText.get(f.file) ?? f.text });
      continue;
    }
    entitiesWritten++;
    writes.push({ sql: UPSERT_ENTITY, params: [f.file, frontmatterId(f.text), f.text, sha, sha, now, opts.author] });
    writes.push({ sql: INSERT_REVISION, params: [f.file, f.text, opts.author, 'file', now] });
    effective.push(f);
  }
  const present = new Set(input.entities.map((f) => f.file));
  const entitiesDeleted = entityRows.filter((r) => !present.has(r.file)).map((r) => r.file);
  for (const file of entitiesDeleted) {
    writes.push({ sql: 'DELETE FROM entity WHERE file = ?', params: [file] });
    // A revision with no source records the deletion; the earlier revisions keep the text.
    writes.push({ sql: INSERT_REVISION, params: [file, null, opts.author, 'file', now] });
  }

  const statSha = new Map(statRows.map((r) => [r.file, r.git_sha]));
  const statChanged = input.statblocks.map((f) => ({ ...f, sha: gitBlobSha(f.text) })).filter((f) => statSha.get(f.file) !== f.sha);
  for (const f of statChanged) {
    writes.push({
      sql: `INSERT INTO statblock (file, source, git_sha, updated_at, updated_by) VALUES (?, ?, ?, ?, ?)
            ON CONFLICT (file) DO UPDATE SET source = excluded.source, git_sha = excluded.git_sha,
              updated_at = excluded.updated_at, updated_by = excluded.updated_by`,
      params: [f.file, f.text, f.sha, now, opts.author],
    });
  }
  const statPresent = new Set(input.statblocks.map((f) => f.file));
  const statDeleted = statRows.filter((r) => !statPresent.has(r.file)).map((r) => r.file);
  for (const file of statDeleted) writes.push({ sql: 'DELETE FROM statblock WHERE file = ?', params: [file] });

  const compiled = await compiledWrites(cfg, { entities: effective, statblocks: input.statblocks }, opts.log);
  await d1Write(cfg, [...writes, ...compiled.writes]);
  return {
    entities: { written: entitiesWritten, deleted: entitiesDeleted.length, keptSiteVersion },
    statblocks: { written: statChanged.length, deleted: statDeleted.length },
    compiled: { written: compiled.written, deleted: compiled.deleted },
    outputs: compiled.change.outputs,
    change: compiled.change,
  };
}

/** Every source in the database, in file-name order (the order the compile expects). */
export async function loadSources(cfg: D1Config): Promise<CodexCompileInput> {
  const [entities, statblocks] = await Promise.all([
    d1Query<{ file: string; text: string }>(cfg, 'SELECT file, source AS text FROM entity ORDER BY file'),
    d1Query<{ file: string; text: string }>(cfg, 'SELECT file, source AS text FROM statblock ORDER BY file'),
  ]);
  return { entities, statblocks };
}

export interface EntitySource {
  file: string;
  text: string;
  /** `source_sha`: send it back with a save so an edit made from an older version is refused. */
  sha: string;
}

export async function readEntitySource(cfg: D1Config, by: { file: string } | { id: string }): Promise<EntitySource | null> {
  const rows = 'file' in by
    ? await d1Query<EntitySource>(cfg, 'SELECT file, source AS text, source_sha AS sha FROM entity WHERE file = ?', [by.file])
    : await d1Query<EntitySource>(cfg, 'SELECT file, source AS text, source_sha AS sha FROM entity WHERE id = ?', [by.id]);
  return rows[0] ?? null;
}

/** The entry changed in the database after the editor loaded it. */
export class StaleSaveError extends Error {}

/**
 * One save from the site: write the source row and a revision, recompile the whole codex, and
 * write the compiled rows that changed. Throws before writing anything when the text does not
 * compile. The file in the repo is committed afterwards (export.ts).
 */
export async function saveEntity(
  cfg: D1Config,
  save: { file: string; text: string; expectedSha?: string; author: string; log?: CodexCompileLog },
): Promise<CompiledChange> {
  const input = await loadSources(cfg);
  const i = input.entities.findIndex((e) => e.file === save.file);
  if (i < 0) throw new Error(`No entity row for ${save.file}`);
  const current = input.entities[i].text;
  if (save.expectedSha && gitBlobSha(current) !== save.expectedSha) {
    throw new StaleSaveError('The entry changed since you opened it');
  }
  if (current === save.text) return { ids: [], outputs: [] };

  const id = frontmatterId(save.text);
  if (!id) throw new Error('Frontmatter must keep its `id` field');
  input.entities[i] = { file: save.file, text: save.text };
  const compiled = await compiledWrites(cfg, input, save.log);

  const now = new Date().toISOString();
  await d1Write(cfg, [
    {
      sql: 'UPDATE entity SET id = ?, source = ?, source_sha = ?, updated_at = ?, updated_by = ? WHERE file = ?',
      params: [id, save.text, gitBlobSha(save.text), now, save.author, save.file],
    },
    { sql: INSERT_REVISION, params: [save.file, save.text, save.author, 'site', now] },
    ...compiled.writes,
  ]);
  return compiled.change;
}
