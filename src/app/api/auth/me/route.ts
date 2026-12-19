import { NextRequest, NextResponse } from 'next/server';
import { getSessionFromRequest, isAdminEmail } from '@/lib/session';
import { isAdmin } from '@/lib/admin';

export async function GET(request: NextRequest) {
  const s = getSessionFromRequest(request);
  return NextResponse.json({
    user: s ? { email: s.email, name: s.name, picture: s.picture } : null,
    isAdmin: isAdmin(request),
    canEdit: isAdminEmail(s?.email) || isAdmin(request),
  });
}
