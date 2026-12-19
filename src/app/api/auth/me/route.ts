import { NextRequest, NextResponse } from 'next/server';
import { adminEmails, getSessionFromRequest } from '@/lib/session';
import { isAdmin } from '@/lib/admin';

export async function GET(request: NextRequest) {
  const s = getSessionFromRequest(request);
  const admin = await isAdmin(request);
  return NextResponse.json({
    user: s ? { email: s.email, name: s.name, picture: s.picture } : null,
    isAdmin: admin,
    canEdit: admin,
    isOwner: !!s && adminEmails().has(s.email.toLowerCase()),
  });
}
