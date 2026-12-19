import { NextRequest, NextResponse } from 'next/server';
import { findInvite, INVITE_COOKIE } from '@/lib/admins-store';

export const runtime = 'nodejs';

// GET ?token= — the link in an invite email. Remember the invite in a cookie and
// start Google sign-in; the sign-in callback makes that Google account an admin.
export async function GET(request: NextRequest) {
  const { origin, searchParams } = request.nextUrl;
  const token = searchParams.get('token') ?? undefined;
  if (!(await findInvite(token))) return NextResponse.redirect(new URL('/invite?status=invalid', origin));
  const res = NextResponse.redirect(new URL('/invite?status=ready', origin));
  res.cookies.set(INVITE_COOKIE, token!, {
    httpOnly: true,
    sameSite: 'lax',
    secure: origin.startsWith('https'),
    path: '/',
    maxAge: 3600,
  });
  return res;
}
