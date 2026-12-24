import Link from 'next/link';
import type { Adventure, AdventureChapter } from '@/types/adventure';
import type { AtmosphereVisual } from '@/lib/atmosphere';

/** What a campaign is, then its chapters in reading order, each linking to its own page. */
export function ChapterList({
  campaign,
  chapters,
  visual,
}: {
  campaign: Adventure;
  chapters: AdventureChapter[];
  visual: AtmosphereVisual;
}) {
  return (
    <section aria-labelledby="chapters" className="mx-auto max-w-6xl px-6 pt-10">
      <p className="max-w-[42rem] font-serif text-lg leading-relaxed text-ink">{campaign.summary}</p>
      <h2 id="chapters" className="mb-4 mt-8 font-display text-2xl font-semibold text-ink">Chapters</h2>
      <ol className="grid gap-3 md:grid-cols-2">
        {chapters.map((c) => (
          <li key={c.slug} className="flex">
            <Link
              href={`/adventures/${campaign.slug}/${c.slug}`}
              className="entity-card group w-full"
              style={{ '--ec-accent': visual.rgb.join(', ') } as React.CSSProperties}
            >
              <span className="entity-card__accent" aria-hidden />
              <div className="entity-card__body">
                <h3 className="font-display text-[1.05rem] leading-tight text-ink transition-colors group-hover:text-gold">{c.title}</h3>
                {c.playtime && <p className="mt-1.5 text-xs uppercase tracking-[0.14em] text-ink-muted">{c.playtime}</p>}
                <p className="mt-2 text-sm leading-snug text-ink-muted">{c.summary}</p>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
