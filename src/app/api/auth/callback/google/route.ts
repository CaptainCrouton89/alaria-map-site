import { NextRequest, NextResponse } from 'next/server';
import { encodeSession, SESSION_COOKIE, SESSION_MAX_AGE } from '@/lib/session';
import { acceptInvite, INVITE_COOKIE } from '@/lib/admins-store';

export const runtime = 'nodejs';

// Google redirects here with ?code&state. Exchange the code for an ID token over a
// direct TLS call to Google, so the token's claims can be trusted without verifying
// its signature (Google's documented server-side flow).
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const expectedState = request.cookies.get('alaria_oauth_state')?.value;
  const next = request.cookies.get('alaria_oauth_next')?.value ?? '/codex';

  if (!code || !state || state !== expectedState) {
    return NextResponse.redirect(new URL('/codex?login=failed', origin));
  }

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: process.env.GOOGLE_CLIENT_ID!,
      client_secret: process.env.GOOGLE_CLIENT_SECRET!,
      redirect_uri: `${origin}/api/auth/callback/google`,
      grant_type: 'authorization_code',
    }),
  });
  if (!tokenRes.ok) {
    console.error('google token exchange failed', tokenRes.status, await tokenRes.text());
    return NextResponse.redirect(new URL('/codex?login=failed', origin));
  }
  const { id_token } = (await tokenRes.json()) as { id_token: string };
  const claims = JSON.parse(Buffer.from(id_token.split('.')[1], 'base64url').toString()) as {
    email: string;
    email_verified: boolean;
    name?: string;
    picture?: string;
  };
  if (!claims.email_verified) return NextResponse.redirect(new URL('/codex?login=unverified', origin));

  // Arrived from an invite link: this Google account becomes an admin.
  const inviteCookie = request.cookies.get(INVITE_COOKIE)?.value;
  let target = next;
  if (inviteCookie) {
    const ok = await acceptInvite(inviteCookie, claims.email).catch((e) => {
      console.error('invite accept failed', e);
      return false;
    });
    target = ok ? '/invite?status=accepted' : '/invite?status=invalid';
  }

  const res = NextResponse.redirect(new URL(target, origin));
  res.cookies.set(
    SESSION_COOKIE,
    encodeSession({
      email: claims.email,
      name: claims.name ?? claims.email,
      picture: claims.picture,
      exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE,
    }),
    { httpOnly: true, sameSite: 'lax', secure: origin.startsWith('https'), path: '/', maxAge: SESSION_MAX_AGE },
  );
  res.cookies.delete('alaria_oauth_state');
  res.cookies.delete('alaria_oauth_next');
  res.cookies.delete(INVITE_COOKIE);
  return res;
}
