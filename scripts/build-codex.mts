/**
 * Build step: content/codex/entities/*.md  ->  map + codex outputs.
 *
 * Entity files are canonical; this reads them, runs the compile function
 * (src/lib/codex-compile/compile.ts) and writes:
 *   - data/locations.json + public/locations.json   (Location[], entities with coordinates)
 *   - data/codex/compiled.json    (codex: flat byId index, server-read; no category tree)
 *   - public/codex-search.json    (lightweight client search index)
 *
 * Run: node scripts/build-codex.mts   (native ESM + Node type-stripping; no tsx)
 */
import * as fs from 'fs';
import * as path from 'path';
import { compileCodex } from '../src/lib/codex-compile/compile.ts';
import type { CodexSourceFile } from '../src/lib/codex-compile/compile.ts';

const REPO = path.resolve(import.meta.dirname, '..');
const ENTITIES = path.join(REPO, 'content/codex/entities');
const STATS = path.join(REPO, 'content/codex/stats');
const DATA = path.join(REPO, 'data');
const PUBLIC = path.join(REPO, 'public');

// --- Build lock -----------------------------------------------------------
// This build does unguarded writeFileSync to 5 outputs with no transactional
// safety; two concurrent builds corrupt them. With multiple sisyphus sessions
// sharing this working dir, serialize builds with an atomic mkdir lock
// (portable — macOS has no flock). A crashed build leaves a stale lock that
// the next build steals after LOCK_STALE_MS.
const LOCK_DIR = path.join(REPO, '.codex-build.lock');
const LOCK_STALE_MS = 5 * 60 * 1000; // no legitimate build runs this long
const LOCK_WAIT_MS = 10 * 60 * 1000; // max wait for a peer build to finish
function sleepSync(ms: number): void {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}
function acquireBuildLock(): void {
  const start = Date.now();
  for (;;) {
    try {
      fs.mkdirSync(LOCK_DIR);
      fs.writeFileSync(path.join(LOCK_DIR, 'pid'), String(process.pid));
      return;
    } catch (e: any) {
      if (e.code !== 'EEXIST') throw e;
      let ageMs = Infinity;
      try { ageMs = Date.now() - fs.statSync(LOCK_DIR).mtimeMs; } catch {}
      if (ageMs > LOCK_STALE_MS) {
        console.warn(`[build] stealing stale build lock (age ${Math.round(ageMs / 1000)}s)`);
        try { fs.rmSync(LOCK_DIR, { recursive: true, force: true }); } catch {}
        continue;
      }
      if (Date.now() - start > LOCK_WAIT_MS) {
        throw new Error(`[build] timed out waiting for build lock at ${LOCK_DIR}; remove it if no build is running`);
      }
      console.warn('[build] another build holds the lock; waiting…');
      sleepSync(500);
    }
  }
}
function releaseBuildLock(): void {
  try { fs.rmSync(LOCK_DIR, { recursive: true, force: true }); } catch {}
}
process.on('exit', releaseBuildLock);
process.on('SIGINT', () => { releaseBuildLock(); process.exit(130); });
process.on('SIGTERM', () => { releaseBuildLock(); process.exit(143); });
acquireBuildLock();

function readSources(dir: string, ext: string): CodexSourceFile[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter((file) => file.endsWith(ext))
    .map((file) => ({ file, text: fs.readFileSync(path.join(dir, file), 'utf8') }));
}

const { locations, mapEdges, compiled, searchIndex } = compileCodex({
  entities: readSources(ENTITIES, '.md'),
  statblocks: readSources(STATS, '.yaml'),
});

fs.writeFileSync(path.join(DATA, 'locations.json'), JSON.stringify(locations, null, 2));
fs.writeFileSync(path.join(PUBLIC, 'locations.json'), JSON.stringify(locations));
fs.writeFileSync(path.join(PUBLIC, 'codex-edges.json'), JSON.stringify(mapEdges));
fs.mkdirSync(path.join(DATA, 'codex'), { recursive: true });
fs.writeFileSync(path.join(DATA, 'codex', 'compiled.json'), JSON.stringify(compiled, null, 2));
fs.writeFileSync(path.join(PUBLIC, 'codex-search.json'), JSON.stringify(searchIndex));
console.log('Outputs: data/locations.json, public/locations.json, data/codex/compiled.json, public/codex-search.json, public/codex-edges.json');
