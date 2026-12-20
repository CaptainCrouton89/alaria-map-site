import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = { title: 'Privacy — Alaria Codex' };

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 leading-relaxed text-ink">
      <Link
        href="/"
        className="mb-10 inline-flex items-center gap-1.5 text-sm text-gold hover:text-[#f3dd8a] transition-colors"
      >
        <ArrowLeft className="h-4 w-4" /> Back to the map
      </Link>
      <h1 className="mb-6 font-display text-3xl">Privacy</h1>
      <p className="mb-4">
        The Alaria Codex lets you sign in with Google. When you do, the site receives your name, email address and
        profile picture from Google. It uses them only to show that you are signed in and to decide whether you may edit
        codex entries.
      </p>
      <p className="mb-4">
        This information is kept in a signed cookie in your browser for up to 30 days. The site does not store it in a
        database, share it, or use it for advertising. If you edit an entry, your name and email are recorded as the
        author of that change in the codex&apos;s version history.
      </p>
      <p className="mb-4">
        Map purchases are processed by Stripe under Stripe&apos;s own privacy policy.
      </p>
      <p>
        Questions:{' '}
        <a
          href="mailto:rhyneer.silas@gmail.com"
          className="text-gold underline decoration-gold-muted underline-offset-2 hover:text-[#f3dd8a] transition-colors"
        >
          rhyneer.silas@gmail.com
        </a>
      </p>
    </main>
  );
}
