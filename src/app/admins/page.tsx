import Link from 'next/link';
import { AdminsManager } from '@/components/AdminsManager';

export const metadata = { title: 'Admins — Alaria Codex' };

export default function AdminsPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 pb-16 pt-20 text-ink">
      <Link
        href="/codex"
        className="mb-8 inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
      >
        <span aria-hidden>←</span> Back to the Codex
      </Link>
      <h1 className="font-display text-3xl tracking-wide">Admins</h1>
      <div className="my-4 flex items-center gap-3 text-gold-muted" aria-hidden>
        <span className="h-px w-12" style={{ background: 'linear-gradient(90deg, transparent, var(--gold-muted))' }} />
        <span className="text-gold">❧</span>
      </div>
      <p className="mb-10 max-w-prose text-sm leading-relaxed text-ink-muted">
        Admins can edit codex entries. Send an invite to any email address. The person opens the link in that email and
        signs in with Google; the Google account they choose becomes an admin.
      </p>
      <AdminsManager />
    </main>
  );
}
