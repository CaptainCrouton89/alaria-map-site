import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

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
    <main className="flex min-h-screen w-full items-center justify-center bg-parchment px-4 text-ink">
      <div className="w-full max-w-md rounded-xl border border-border bg-[var(--parchment-light)] px-7 py-8 text-center shadow-md">
        <h1 className="font-display text-2xl font-semibold leading-tight">{copy.title}</h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{copy.body}</p>
        {key === 'ready' && (
          <Button asChild variant="accent" className="mt-6 w-full justify-center">
            <a href="/api/auth/google?next=/invite%3Fstatus%3Daccepted">Sign in with Google</a>
          </Button>
        )}
        {key === 'accepted' && (
          <Button asChild variant="accent" className="mt-6 w-full justify-center">
            <Link href="/codex">Open the codex</Link>
          </Button>
        )}
        {key === 'invalid' && (
          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-1.5 text-sm text-gold transition-colors hover:text-[#f3dd8a]"
          >
            <ArrowLeft className="h-4 w-4" /> Back to the map
          </Link>
        )}
      </div>
    </main>
  );
}
