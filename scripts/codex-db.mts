/**
 * Import the codex source files into the database (Cloudflare D1), recompile, and tell the
 * site to drop its cached codex data. Runs on every push to main that touches the codex files
 * (.github/workflows/codex-import.yml) and by hand:
 *
 *   CLOUDFLARE_ACCOUNT_ID=… CODEX_D1_DATABASE_ID=… CODEX_D1_TOKEN=… node scripts/codex-db.mts
 *
 * Only rows whose file changed are written, so a repeat run with no changes writes nothing.
 * With GITHUB_TOKEN set, it then commits site saves that are not in the repo yet.
 */
import * as fs from 'fs';
import * as path from 'path';
import { d1ConfigFromEnv } from '../src/lib/codex-compile/d1.ts';
import { importSources } from '../src/lib/codex-compile/store.ts';
import { exportUnexported, gitHubTargetFromEnv } from '../src/lib/codex-compile/export.ts';
import type { CodexSourceFile } from '../src/lib/codex-compile/compile.ts';

const REPO = path.resolve(import.meta.dirname, '..');

function readSources(dir: string, ext: string): CodexSourceFile[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter((file) => file.endsWith(ext))
    .map((file) => ({ file, text: fs.readFileSync(path.join(dir, file), 'utf8') }));
}

const cfg = d1ConfigFromEnv();
if (!cfg) {
  console.error('Set CLOUDFLARE_ACCOUNT_ID, CODEX_D1_DATABASE_ID and CODEX_D1_TOKEN.');
  process.exit(1);
}

const quiet = { info: () => {}, warn: () => {}, error: console.error };
const result = await importSources(
  cfg,
  {
    entities: readSources(path.join(REPO, 'content/codex/entities'), '.md'),
    statblocks: readSources(path.join(REPO, 'content/codex/stats'), '.yaml'),
  },
  { author: process.env.CODEX_IMPORT_AUTHOR ?? 'file import', fileTime: process.env.CODEX_FILE_TIME, log: quiet },
);
console.log(JSON.stringify(result));

// Commit any site save that is not in the repo yet (a commit that failed earlier, or a site
// version that stood against an older file).
const gh = gitHubTargetFromEnv();
if (gh) console.log(JSON.stringify({ export: await exportUnexported(cfg, gh) }));
