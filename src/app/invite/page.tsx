import Link from 'next/link';

export const metadata = { title: 'Invitation — Alaria Codex' };

const COPY: Record<string, { title: string; body: string }> = {
  ready: {
    title: 'You are invited to edit the Alaria Codex',
    body: 'Sign in with Google to accept. The Google account you choose becomes your editor account.',
  },
  accepted: {
    title: 'You are now an editor',
    body: 'Open any codex entry and use the "Edit entry" button to change it.',
  },
  invalid: {
    title: 'This invite link no longer works',
    body: 'It was already used, was revoked, or is more than 14 days old. Ask for a new invite.',
  },
};

export default async function InvitePage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const key = status && COPY[status] ? status : 'invalid';
  const copy = COPY[key];
  return (
    <main className="mx-auto max-w-xl px-6 py-24 text-ink">
      <h1 className="mb-4 text-2xl">{copy.title}</h1>
      <p className="mb-8">{copy.body}</p>
      {key === 'ready' && (
        <a
          href="/api/auth/google?next=/invite%3Fstatus%3Daccepted"
          className="inline-block rounded bg-gold/90 px-4 py-2 text-sm font-semibold text-black"
        >
          Sign in with Google
        </a>
      )}
      {key === 'accepted' && (
        <Link href="/codex" className="inline-block rounded bg-gold/90 px-4 py-2 text-sm font-semibold text-black">
          Open the codex
        </Link>
      )}
    </main>
  );
}
