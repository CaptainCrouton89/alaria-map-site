import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Adventure, AdventureChapter } from '@/types/adventure';

const LINK = 'group flex flex-col gap-1 rounded-md border border-border bg-parchment-light/40 px-4 py-3 transition-colors hover:border-gold-muted';
const LABEL = 'flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-ink-muted';
const TITLE = 'font-display text-base leading-snug text-ink transition-colors group-hover:text-gold';

/** The foot of a chapter: the previous and next chapters, and the way back to the list. */
export function ChapterNav({
  campaign,
  previous,
  next,
}: {
  campaign: Adventure;
  previous?: AdventureChapter;
  next?: AdventureChapter;
}) {
  const base = `/adventures/${campaign.slug}`;
  return (
    <nav aria-label="Chapters" className="mt-12 max-w-prose border-t border-border pt-6">
      <div className="grid gap-3 sm:grid-cols-2">
        {previous && (
          <Link href={`${base}/${previous.slug}`} rel="prev" className={LINK}>
            <span className={LABEL}><ArrowLeft className="h-3.5 w-3.5" aria-hidden />Previous</span>
            <span className={TITLE}>{previous.title}</span>
          </Link>
        )}
        {next && (
          <Link href={`${base}/${next.slug}`} rel="next" className={`${LINK} sm:col-start-2 sm:items-end sm:text-right`}>
            <span className={LABEL}>Next<ArrowRight className="h-3.5 w-3.5" aria-hidden /></span>
            <span className={TITLE}>{next.title}</span>
          </Link>
        )}
      </div>
      <Link href={`${base}#chapters`} className="mt-5 inline-block text-sm text-gold underline decoration-gold-muted/50 underline-offset-2 hover:decoration-gold">
        All chapters of {campaign.title}
      </Link>
    </nav>
  );
}
