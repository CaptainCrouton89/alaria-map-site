import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata = { title: 'Page not found — Alaria' };

export default function NotFound() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-parchment px-4 text-ink">
      <div className="w-full max-w-md rounded-xl border border-border bg-[var(--parchment-light)] px-7 py-8 text-center shadow-md">
        <h1 className="font-display text-2xl font-semibold leading-tight">Page not found</h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          Nothing lives at this address. It may have been renamed or removed.
        </p>
        <div className="mt-6 flex flex-col items-center gap-3">
          <Button asChild variant="accent" className="w-full justify-center">
            <Link href="/codex">Open the codex</Link>
          </Button>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-gold transition-colors hover:text-[#f3dd8a]"
          >
            <ArrowLeft className="h-4 w-4" /> Back to the map
          </Link>
        </div>
      </div>
    </main>
  );
}
