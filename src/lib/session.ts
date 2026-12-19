import { createHmac, timingSafeEqual } from 'crypto';
import type { NextRequest } from 'next/server';
import { cookies } from 'next/headers';

// Google sign-in session. The cookie holds `base64url(json).signature`, signed with
// AUTH_SECRET, so the server trusts it without a database. httpOnly: the client
// learns who is signed in from /api/auth/me.
export const SESSION_COOKIE = 'alaria_session';
export const SESSION_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

export interface Session {
  email: string;
  name: string;
  picture?: string;
  exp: number; // unix seconds
}

function secret(): string {
  const s = process.env.AUTH_SECRET;
  if (!s) throw new Error('AUTH_SECRET is not set');
  return s;
}

function sign(payload: string): string {
  return createHmac('sha256', secret()).update(payload).digest('base64url');
}

export function encodeSession(s: Session): string {
  const payload = Buffer.from(JSON.stringify(s)).toString('base64url');
  return `${payload}.${sign(payload)}`;
}

export function decodeSession(value: string | undefined): Session | null {
  if (!value) return null;
  const [payload, sig] = value.split('.');
  if (!payload || !sig) return null;
  const expected = Buffer.from(sign(payload));
  const got = Buffer.from(sig);
  if (expected.length !== got.length || !timingSafeEqual(expected, got)) return null;
  const s = JSON.parse(Buffer.from(payload, 'base64url').toString()) as Session;
  if (s.exp * 1000 < Date.now()) return null;
  return s;
}

export function adminEmails(): Set<string> {
  return new Set(
    (process.env.ADMIN_EMAILS ?? '')
      .split(',')
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean),
  );
}

export function isAdminEmail(email: string | undefined): boolean {
  return !!email && adminEmails().has(email.toLowerCase());
}

export function getSessionFromRequest(request: NextRequest): Session | null {
  return decodeSession(request.cookies.get(SESSION_COOKIE)?.value);
}

/** For server components and route handlers without a NextRequest. */
export async function getSession(): Promise<Session | null> {
  return decodeSession((await cookies()).get(SESSION_COOKIE)?.value);
}
