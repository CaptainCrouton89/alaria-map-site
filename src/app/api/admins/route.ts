import { NextRequest, NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin';
import { adminEmails, getSessionFromRequest } from '@/lib/session';
import { createInvite, inviteToken, listAdmins, removeAdmin, revokeInvite } from '@/lib/admins-store';
import { sendEmail } from '@/lib/email';

export const runtime = 'nodejs';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const deny = () => NextResponse.json({ error: 'unauthorized' }, { status: 401 });

async function lists() {
  const d = await listAdmins();
  return { owners: [...adminEmails()].sort(), admins: d.admins, invites: d.invites };
}

// GET — owners (ADMIN_EMAILS env, fixed), accepted admins and pending invites.
export async function GET(request: NextRequest) {
  if (!(await isAdmin(request))) return deny();
  return NextResponse.json(await lists());
}

// POST { email } — email an invite link to that address.
export async function POST(request: NextRequest) {
  if (!(await isAdmin(request))) return deny();
  const body = (await request.json().catch(() => null)) as { email?: string } | null;
  const email = body?.email?.trim().toLowerCase();
  if (!email || !EMAIL.test(email)) return NextResponse.json({ error: 'Enter a valid email address' }, { status: 400 });

  const s = getSessionFromRequest(request);
  const inviter = s?.email ?? 'an admin';
  try {
    const invite = await createInvite(email, inviter);
    const link = `${request.nextUrl.origin}/api/invite/accept?token=${encodeURIComponent(inviteToken(invite.id))}`;
    const who = s?.name ?? 'An admin';
    const sent = await sendEmail({
      to: email,
      subject: `${who} invited you to edit the Alaria Codex`,
      text: `${who} invited you to edit the Alaria Codex.\n\nAccept the invite and sign in with Google:\n${link}\n\nThe link works once and expires in 14 days. If you did not expect this, ignore this email.`,
      html: `<p>${who} invited you to edit the Alaria Codex.</p><p><a href="${link}">Accept the invite</a> and sign in with Google.</p><p>The link works once and expires in 14 days. If you did not expect this, ignore this email.</p>`,
    });
    // Without email configured (local dev) hand the link back so it can be copied.
    return NextResponse.json({ ok: true, sent, link: sent ? undefined : link, ...(await lists()) });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 502 });
  }
}

// DELETE { email } — remove an admin. DELETE { inviteId } — revoke a pending invite.
export async function DELETE(request: NextRequest) {
  if (!(await isAdmin(request))) return deny();
  const body = (await request.json().catch(() => null)) as { email?: string; inviteId?: string } | null;
  const actor = getSessionFromRequest(request)?.email ?? 'an admin';
  try {
    if (body?.inviteId) await revokeInvite(body.inviteId, actor);
    else if (body?.email) await removeAdmin(body.email, actor);
    else return NextResponse.json({ error: 'bad request' }, { status: 400 });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 502 });
  }
  return NextResponse.json({ ok: true, ...(await lists()) });
}
