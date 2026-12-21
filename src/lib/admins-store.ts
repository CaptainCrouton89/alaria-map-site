import * as fs from 'fs';
import * as path from 'path';
import { createHmac, randomBytes, timingSafeEqual } from 'crypto';
import { adminEmails } from './session';
import { d1Query, d1Write, type D1Config, type D1Statement } from './codex-compile/d1';
import { codexDb } from './cloudflare';

// Admins and pending invites.
// - With the codex database configured (production): the `admin` and `invite` tables in D1.
// - Without it (local development): content/admins.json in the checkout.
// The owners in the ADMIN_EMAILS env are always admins and cannot be removed here.
//
// An invite is emailed as a link carrying `<id>.<hmac(id)>`. Opening it and signing
// in with Google makes that Google account an admin and deletes the invite, so a
// link works once. Revoking an invite deletes its id, which kills the link.

const FILE = 'content/admins.json';
// Every admin check reads the list, and a database query is a network round trip, so the list
// is held in memory this long. A removed admin can keep access on another server instance
// until its copy expires.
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

let cache: { at: number; value: Data } | null = null;

function parse(text: string): Data {
  const j = JSON.parse(text) as Partial<Data> | string[];
  if (Array.isArray(j)) return { admins: j.map((email) => ({ email })), invites: [] };
  return { admins: j.admins ?? [], invites: j.invites ?? [] };
}

async function loadFromDb(cfg: D1Config): Promise<Data> {
  const [admins, invites] = await Promise.all([
    d1Query<{ email: string; invited_by: string | null; accepted_at: string | null }>(
      cfg, 'SELECT email, invited_by, accepted_at FROM admin ORDER BY accepted_at'),
    d1Query<{ id: string; email: string; invited_by: string; sent_at: string }>(
      cfg, 'SELECT id, email, invited_by, sent_at FROM invite ORDER BY sent_at'),
  ]);
  return {
    admins: admins.map((a) => ({
      email: a.email,
      ...(a.invited_by ? { invitedBy: a.invited_by } : {}),
      ...(a.accepted_at ? { acceptedAt: a.accepted_at } : {}),
    })),
    invites: invites.map((i) => ({ id: i.id, email: i.email, invitedBy: i.invited_by, sentAt: i.sent_at })),
  };
}

async function load(fresh = false): Promise<Data> {
  if (!fresh && cache && Date.now() - cache.at < CACHE_MS) return cache.value;
  const cfg = codexDb();
  let value: Data = { admins: [], invites: [] };
  if (cfg) {
    try {
      value = await loadFromDb(cfg);
    } catch (err) {
      // Keep the last known list rather than locking everyone out on a database hiccup.
      if (cache && !fresh) return cache.value;
      throw err;
    }
  } else {
    const full = path.resolve(process.cwd(), FILE);
    if (fs.existsSync(full)) value = parse(fs.readFileSync(full, 'utf8'));
  }
  cache = { at: Date.now(), value };
  return value;
}

/** Apply a change: `statements` to the database, or the whole `next` list to the local file. */
async function save(next: Data, statements: D1Statement[]) {
  const cfg = codexDb();
  if (cfg) await d1Write(cfg, statements);
  else fs.writeFileSync(path.resolve(process.cwd(), FILE), JSON.stringify(next, null, 2) + '\n');
  cache = { at: Date.now(), value: next };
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
  // Expired invites are dropped at the same time.
  const kept = d.invites.filter((i) => live(i) && i.email !== invite.email);
  const dropped = d.invites.filter((i) => !kept.includes(i));
  await save({ admins: d.admins, invites: [...kept, invite] }, [
    ...dropped.map((i) => ({ sql: 'DELETE FROM invite WHERE id = ?', params: [i.id] })),
    {
      sql: 'INSERT INTO invite (id, email, invited_by, sent_at) VALUES (?, ?, ?, ?)',
      params: [invite.id, invite.email, invite.invitedBy, invite.sentAt],
    },
  ]);
  return invite;
}

export async function revokeInvite(id: string) {
  const d = await load(true);
  await save({ admins: d.admins, invites: d.invites.filter((i) => i.id !== id) }, [
    { sql: 'DELETE FROM invite WHERE id = ?', params: [id] },
  ]);
}

/** Use up the invite in `token` for the Google account `email`. False when the invite is gone. */
export async function acceptInvite(token: string | undefined, email: string): Promise<boolean> {
  const id = inviteIdFromToken(token);
  if (!id) return false;
  const d = await load(true);
  const invite = d.invites.find((i) => i.id === id && live(i));
  if (!invite) return false;
  const e = email.toLowerCase();
  const admin: AdminRow = { email: e, invitedBy: invite.invitedBy, acceptedAt: new Date().toISOString() };
  await save({ admins: [...d.admins.filter((a) => a.email !== e), admin], invites: d.invites.filter((i) => i.id !== id) }, [
    { sql: 'DELETE FROM invite WHERE id = ?', params: [id] },
    {
      sql: `INSERT INTO admin (email, invited_by, accepted_at) VALUES (?, ?, ?)
            ON CONFLICT (email) DO UPDATE SET invited_by = excluded.invited_by, accepted_at = excluded.accepted_at`,
      params: [admin.email, admin.invitedBy, admin.acceptedAt],
    },
  ]);
  return true;
}

export async function removeAdmin(email: string) {
  const e = email.toLowerCase();
  const d = await load(true);
  await save({ admins: d.admins.filter((a) => a.email !== e), invites: d.invites }, [
    { sql: 'DELETE FROM admin WHERE email = ?', params: [e] },
  ]);
}
