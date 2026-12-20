import * as fs from 'fs';
import * as path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';
import matter from 'gray-matter';
import { after } from 'next/server';
import { revalidateTag } from 'next/cache';
import { d1ConfigFromEnv } from '@/lib/codex-compile/d1';
import { readEntitySource, saveEntity, StaleSaveError } from '@/lib/codex-compile/store';
import { exportUnexported, gitHubTargetFromEnv } from '@/lib/codex-compile/export';
import { entryCacheTag, outputCacheTag } from '@/lib/codex-data';

// Reads and writes a codex entity's source (frontmatter + markdown).
// - With the database configured: the row in the database is the source. A save writes it,
//   recompiles, drops the cached pages it changed, and after responding commits the markdown
//   file to the repo so the files stay an up-to-date export.
// - Without it (local development): write the file in the checkout and re-run the codex build.

const ENTITIES_DIR = path.resolve(process.cwd(), 'content/codex/entities');
const run = promisify(execFile);

export function safeEntityFile(file: string): string | null {
  return /^[a-z0-9][a-z0-9._-]*\.md$/i.test(file) && !file.includes('..') ? file : null;
}

export interface SourceFile {
  file: string;
  text: string;
  /** Database mode: the version this text is — sent back on save to reject a stale overwrite. */
  sha?: string;
}

export async function readSource(file: string): Promise<SourceFile | null> {
  const db = d1ConfigFromEnv();
  if (db) return readEntitySource(db, { file });
  const full = path.join(ENTITIES_DIR, file);
  if (!fs.existsSync(full)) return null;
  return { file, text: fs.readFileSync(full, 'utf8') };
}

export class StaleEditError extends Error {}

export async function writeSource(
  file: string,
  text: string,
  opts: { sha?: string; author: { name: string; email: string } },
): Promise<{ mode: 'database' | 'local' }> {
  // Refuse text the compile cannot parse, so one bad save cannot break the codex.
  const parsed = matter(text);
  if (parsed.data?.id == null) throw new Error('Frontmatter must keep its `id` field');

  const db = d1ConfigFromEnv();
  if (db) {
    const quiet = { info: () => {}, warn: () => {}, error: () => {} };
    let change;
    try {
      change = await saveEntity(db, { file, text, expectedSha: opts.sha, author: opts.author.email, log: quiet });
    } catch (e) {
      if (e instanceof StaleSaveError) throw new StaleEditError(e.message);
      throw e;
    }
    for (const id of change.ids) revalidateTag(entryCacheTag(id), { expire: 0 });
    for (const name of change.outputs) revalidateTag(outputCacheTag(name), { expire: 0 });

    const gh = gitHubTargetFromEnv();
    if (gh) {
      // A failed commit does not fail the save: the row stays marked as not exported and the
      // next save or import commits it.
      after(() => exportUnexported(db, gh).catch((e) => console.error('[codex] export to GitHub failed:', e)));
    }
    return { mode: 'database' };
  }

  fs.writeFileSync(path.join(ENTITIES_DIR, file), text);
  await run(process.execPath, ['scripts/build-codex.mts'], { cwd: process.cwd() });
  return { mode: 'local' };
}
