import * as fs from 'fs';
import * as path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';
import matter from 'gray-matter';

// Reads and writes a codex entity's canonical .md file.
// - Locally (no GITHUB_TOKEN): write the file in the checkout and re-run the codex
//   generator, so the change shows on reload.
// - On Vercel (GITHUB_TOKEN set; the filesystem is read-only): commit the file to
//   the repo's production branch through the GitHub contents API. That push
//   redeploys the site, and the build regenerates the compiled codex.

const ENTITIES_DIR = path.resolve(process.cwd(), 'content/codex/entities');
const REPO = process.env.GITHUB_REPO ?? 'CaptainCrouton89/alaria-map-site';
const BRANCH = process.env.GITHUB_BRANCH ?? 'main';
const run = promisify(execFile);

export function safeEntityFile(file: string): string | null {
  return /^[a-z0-9][a-z0-9._-]*\.md$/i.test(file) && !file.includes('..') ? file : null;
}

async function gh(pathname: string, init?: RequestInit) {
  return fetch(`https://api.github.com/repos/${REPO}/${pathname}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(init?.headers ?? {}),
    },
    cache: 'no-store',
  });
}

export interface SourceFile {
  file: string;
  text: string;
  /** GitHub blob sha (remote mode) — sent back on save to reject a stale overwrite. */
  sha?: string;
}

export async function readSource(file: string): Promise<SourceFile | null> {
  if (process.env.GITHUB_TOKEN) {
    const res = await gh(`contents/content/codex/entities/${encodeURIComponent(file)}?ref=${BRANCH}`);
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`GitHub read failed: ${res.status}`);
    const j = (await res.json()) as { content: string; sha: string };
    return { file, text: Buffer.from(j.content, 'base64').toString('utf8'), sha: j.sha };
  }
  const full = path.join(ENTITIES_DIR, file);
  if (!fs.existsSync(full)) return null;
  return { file, text: fs.readFileSync(full, 'utf8') };
}

export class StaleEditError extends Error {}

export async function writeSource(
  file: string,
  text: string,
  opts: { sha?: string; author: { name: string; email: string }; entryName: string },
): Promise<{ mode: 'github' | 'local'; commitUrl?: string }> {
  // Refuse text the generator cannot parse, so one bad save cannot break the build.
  const parsed = matter(text);
  if (parsed.data?.id == null) throw new Error('Frontmatter must keep its `id` field');

  if (process.env.GITHUB_TOKEN) {
    const res = await gh(`contents/content/codex/entities/${encodeURIComponent(file)}`, {
      method: 'PUT',
      body: JSON.stringify({
        message: `codex: edit ${opts.entryName} (via site, ${opts.author.email})`,
        content: Buffer.from(text, 'utf8').toString('base64'),
        sha: opts.sha,
        branch: BRANCH,
        author: opts.author,
      }),
    });
    if (res.status === 409 || res.status === 422) throw new StaleEditError('The entry changed since you opened it');
    if (!res.ok) throw new Error(`GitHub write failed: ${res.status} ${await res.text()}`);
    const j = (await res.json()) as { commit: { html_url: string } };
    return { mode: 'github', commitUrl: j.commit.html_url };
  }

  fs.writeFileSync(path.join(ENTITIES_DIR, file), text);
  await run(process.execPath, ['scripts/build-codex.mts'], { cwd: process.cwd() });
  return { mode: 'local' };
}
