import * as fs from 'fs';
import * as path from 'path';
import { adminEmails } from './session';

// Admins invited from the site. Stored as content/admins.json in the repo.
// - Locally (no GITHUB_TOKEN): read and write the file in the checkout.
// - On Vercel: read and commit it through the GitHub contents API, so an invite
//   takes effect at once instead of after a redeploy.
// The owners in the ADMIN_EMAILS env are always admins and cannot be removed here.

const FILE = 'content/admins.json';
const REPO = process.env.GITHUB_REPO ?? 'CaptainCrouton89/alaria-map-site';
const BRANCH = process.env.GITHUB_BRANCH ?? 'main';
const CACHE_MS = 30_000;

interface Stored {
  emails: string[];
  sha?: string;
}

let cache: { at: number; value: Stored } | null = null;

function gh(init?: RequestInit) {
  return fetch(`https://api.github.com/repos/${REPO}/contents/${FILE}?ref=${BRANCH}`, {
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

function normalize(list: unknown): string[] {
  if (!Array.isArray(list)) return [];
  return [...new Set(list.filter((e): e is string => typeof e === 'string').map((e) => e.trim().toLowerCase()))]
    .filter(Boolean)
    .sort();
}

async function load(): Promise<Stored> {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.value;
  let value: Stored = { emails: [] };
  if (process.env.GITHUB_TOKEN) {
    const res = await gh();
    if (res.ok) {
      const j = (await res.json()) as { content: string; sha: string };
      value = { emails: normalize(JSON.parse(Buffer.from(j.content, 'base64').toString('utf8'))), sha: j.sha };
    } else if (res.status !== 404) {
      // Keep the last known list rather than locking everyone out on a GitHub hiccup.
      if (cache) return cache.value;
      throw new Error(`GitHub read failed: ${res.status}`);
    }
  } else {
    const full = path.resolve(process.cwd(), FILE);
    if (fs.existsSync(full)) value = { emails: normalize(JSON.parse(fs.readFileSync(full, 'utf8'))) };
  }
  cache = { at: Date.now(), value };
  return value;
}

export async function invitedAdmins(): Promise<string[]> {
  return (await load()).emails;
}

export async function isAdminEmailAsync(email: string | undefined): Promise<boolean> {
  if (!email) return false;
  const e = email.toLowerCase();
  if (adminEmails().has(e)) return true;
  try {
    return (await invitedAdmins()).includes(e);
  } catch {
    return false;
  }
}

async function save(emails: string[], actor: string, message: string) {
  const next = normalize(emails);
  const text = JSON.stringify(next, null, 2) + '\n';
  if (process.env.GITHUB_TOKEN) {
    const { sha } = await load();
    const res = await gh({
      method: 'PUT',
      body: JSON.stringify({
        message: `${message} (via site, ${actor})`,
        content: Buffer.from(text, 'utf8').toString('base64'),
        sha,
        branch: BRANCH,
      }),
    });
    if (!res.ok) throw new Error(`GitHub write failed: ${res.status} ${await res.text()}`);
    const j = (await res.json()) as { content: { sha: string } };
    cache = { at: Date.now(), value: { emails: next, sha: j.content.sha } };
  } else {
    fs.writeFileSync(path.resolve(process.cwd(), FILE), text);
    cache = { at: Date.now(), value: { emails: next } };
  }
}

export async function addAdmin(email: string, actor: string) {
  cache = null;
  const list = await invitedAdmins();
  await save([...list, email], actor, `admins: add ${email}`);
}

export async function removeAdmin(email: string, actor: string) {
  cache = null;
  const e = email.toLowerCase();
  const list = await invitedAdmins();
  await save(list.filter((x) => x !== e), actor, `admins: remove ${e}`);
}
