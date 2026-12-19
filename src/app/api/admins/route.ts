import { NextRequest, NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin';
import { adminEmails, getSessionFromRequest } from '@/lib/session';
import { addAdmin, invitedAdmins, removeAdmin } from '@/lib/admins-store';

export const runtime = 'nodejs';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// GET — owners (ADMIN_EMAILS env, fixed) and invited admins.
export async function GET(request: NextRequest) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  return NextResponse.json({ owners: [...adminEmails()].sort(), invited: await invitedAdmins() });
}

// POST { email } — invite. DELETE { email } — remove an invited admin.
async function mutate(request: NextRequest, op: 'add' | 'remove') {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const body = (await request.json().catch(() => null)) as { email?: string } | null;
  const email = body?.email?.trim().toLowerCase();
  if (!email || !EMAIL.test(email)) return NextResponse.json({ error: 'Enter a valid email address' }, { status: 400 });
  if (adminEmails().has(email)) {
    return NextResponse.json({ error: 'That address is an owner and is always an admin' }, { status: 400 });
  }
  const actor = getSessionFromRequest(request)?.email ?? 'password admin';
  try {
    if (op === 'add') await addAdmin(email, actor);
    else await removeAdmin(email, actor);
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 502 });
  }
  return NextResponse.json({ ok: true, invited: await invitedAdmins() });
}

export const POST = (r: NextRequest) => mutate(r, 'add');
export const DELETE = (r: NextRequest) => mutate(r, 'remove');
