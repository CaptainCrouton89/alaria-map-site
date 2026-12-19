import * as fs from 'fs';
import * as path from 'path';
import { createHmac, randomBytes, timingSafeEqual } from 'crypto';
import { adminEmails } from './session';

// Admins and pending invites. Stored as content/admins.json in the repo.
// - Locally (no GITHUB_TOKEN): read and write the file in the checkout.
// - On Vercel: read and commit it through the GitHub contents API, so a change
//   takes effect at once instead of after a redeploy.
// The owners in the ADMIN_EMAILS env are always admins and cannot be removed here.
//
// An invite is emailed as a link carrying `<id>.<hmac(id)>`. Opening it and signing
// in with Google makes that Google account an admin and deletes the invite, so a
// link works once. Revoking an invite deletes its id, which kills the link.

const FILE = 'content/admins.json';
const REPO = process.env.GITHUB_REPO ?? 'CaptainCrouton89/alaria-map-site';
const BRANCH = process.env.GITHUB_BRANCH ?? 'main';
const CACHE_MS = 30_000;
export const INVITE_TTL_MS = 14 * 24 * 60 * 60 * 1000;
export const INVITE_COOKIE = 'alaria_invite';

export interface AdminRow {
  email: string;
  invitedBy?: string;
  acceptedAt?: string;
}
export interface InviteRow {
  id: string;
  email: string; // where the invite was sent; the accepting Google account may differ
  invitedBy: string;
  sentAt: string;
}
interface Data {
  admins: AdminRow[];
  invites: InviteRow[];
}
interface Stored extends Data {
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

function parse(text: string): Data {
  const j = JSON.parse(text) as Partial<Data> | string[];
  if (Array.isArray(j)) return { admins: j.map((email) => ({ email })), invites: [] };
  return { admins: j.admins ?? [], invites: j.invites ?? [] };
}

async function load(fresh = false): Promise<Stored> {
  if (!fresh && cache && Date.now() - cache.at < CACHE_MS) return cache.value;
  let value: Stored = { admins: [], invites: [] };
  if (process.env.GITHUB_TOKEN) {
    const res = await gh();
    if (res.ok) {
      const j = (await res.json()) as { content: string; sha: string };
      value = { ...parse(Buffer.from(j.content, 'base64').toString('utf8')), sha: j.sha };
    } else if (res.status !== 404) {
      // Keep the last known list rather than locking everyone out on a GitHub hiccup.
      if (cache && !fresh) return cache.value;
      throw new Error(`GitHub read failed: ${res.status}`);
    }
  } else {
    const full = path.resolve(process.cwd(), FILE);
    if (fs.existsSync(full)) value = parse(fs.readFileSync(full, 'utf8'));
  }
  cache = { at: Date.now(), value };
  return value;
}

async function save(prev: Stored, next: Data, message: string) {
  const text = JSON.stringify(next, null, 2) + '\n';
  if (process.env.GITHUB_TOKEN) {
    const res = await gh({
      method: 'PUT',
      body: JSON.stringify({
        message,
        content: Buffer.from(text, 'utf8').toString('base64'),
        sha: prev.sha,
        branch: BRANCH,
      }),
    });
    if (!res.ok) throw new Error(`GitHub write failed: ${res.status} ${await res.text()}`);
    const j = (await res.json()) as { content: { sha: string } };
    cache = { at: Date.now(), value: { ...next, sha: j.content.sha } };
  } else {
    fs.writeFileSync(path.resolve(process.cwd(), FILE), text);
    cache = { at: Date.now(), value: next };
  }
}

const live = (i: InviteRow) => Date.now() - Date.parse(i.sentAt) < INVITE_TTL_MS;

export async function listAdmins(): Promise<Data> {
  const d = await load();
  return { admins: d.admins, invites: d.invites.filter(live) };
}

export async function isAdminEmailAsync(email: string | undefined): Promise<boolean> {
  if (!email) return false;
  const e = email.toLowerCase();
  if (adminEmails().has(e)) return true;
  try {
    return (await load()).admins.some((a) => a.email === e);
  } catch {
    return false;
  }
}

// ── Invite tokens ────────────────────────────────────────────────────────────

function sign(id: string): string {
  const secret = process.env.AUTH_SECRET;
  if (!secret) throw new Error('AUTH_SECRET is not set');
  return createHmac('sha256', secret).update(`invite:${id}`).digest('base64url');
}

export function inviteToken(id: string): string {
  return `${id}.${sign(id)}`;
}

/** The invite id inside a token, or null when the signature is wrong. */
export function inviteIdFromToken(token: string | undefined): string | null {
  const [id, sig] = (token ?? '').split('.');
  if (!id || !sig) return null;
  const a = Buffer.from(sign(id));
  const b = Buffer.from(sig);
  return a.length === b.length && timingSafeEqual(a, b) ? id : null;
}

export async function findInvite(token: string | undefined): Promise<InviteRow | null> {
  const id = inviteIdFromToken(token);
  if (!id) return null;
  return (await load(true)).invites.find((i) => i.id === id && live(i)) ?? null;
}

export async function createInvite(email: string, invitedBy: string): Promise<InviteRow> {
  const d = await load(true);
  const invite: InviteRow = {
    id: randomBytes(12).toString('base64url'),
    email: email.toLowerCase(),
    invitedBy,
    sentAt: new Date().toISOString(),
  };
  // One live invite per address: a new one replaces (and so revokes) the old link.
  const invites = [...d.invites.filter((i) => live(i) && i.email !== invite.email), invite];
  await save(d, { admins: d.admins, invites }, `admins: invite sent (via site, ${invitedBy})`);
  return invite;
}

export async function revokeInvite(id: string, actor: string) {
  const d = await load(true);
  await save(d, { admins: d.admins, invites: d.invites.filter((i) => i.id !== id) }, `admins: invite revoked (via site, ${actor})`);
}

/** Use up the invite in `token` for the Google account `email`. False when the invite is gone. */
export async function acceptInvite(token: string | undefined, email: string): Promise<boolean> {
  const id = inviteIdFromToken(token);
  if (!id) return false;
  const d = await load(true);
  const invite = d.invites.find((i) => i.id === id && live(i));
  if (!invite) return false;
  const e = email.toLowerCase();
  const admins = [
    ...d.admins.filter((a) => a.email !== e),
    { email: e, invitedBy: invite.invitedBy, acceptedAt: new Date().toISOString() },
  ];
  await save(d, { admins, invites: d.invites.filter((i) => i.id !== id) }, 'admins: invite accepted (via site)');
  return true;
}

export async function removeAdmin(email: string, actor: string) {
  const e = email.toLowerCase();
  const d = await load(true);
  await save(d, { admins: d.admins.filter((a) => a.email !== e), invites: d.invites }, `admins: admin removed (via site, ${actor})`);
}
