import { NextRequest, NextResponse } from 'next/server';
import { randomBytes } from 'crypto';

// GET /api/auth/google?next=/codex/123 — start Google sign-in.
export async function GET(request: NextRequest) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) return NextResponse.json({ error: 'Google sign-in is not configured' }, { status: 500 });

  const origin = request.nextUrl.origin;
  const next = request.nextUrl.searchParams.get('next') ?? '/codex';
  const state = randomBytes(16).toString('base64url');

  const url = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  url.searchParams.set('client_id', clientId);
  url.searchParams.set('redirect_uri', `${origin}/api/auth/callback/google`);
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('scope', 'openid email profile');
  url.searchParams.set('state', state);
  url.searchParams.set('prompt', 'select_account');

  const res = NextResponse.redirect(url);
  const opts = { httpOnly: true, sameSite: 'lax' as const, secure: origin.startsWith('https'), path: '/', maxAge: 600 };
  res.cookies.set('alaria_oauth_state', state, opts);
  res.cookies.set('alaria_oauth_next', next.startsWith('/') && !next.startsWith('//') ? next : '/codex', opts);
  return res;
}
