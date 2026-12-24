import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { CodexEntry } from '@/types/codex';
import type { Adventure, AdventureChapter } from '@/types/adventure';
import type { AtmosphereVisual } from '@/lib/atmosphere';
import { atmosRgba } from '@/lib/atmosphere';
import { EntityHero } from '@/components/codex/EntityHero';
import { AdventureSigil } from './AdventureSigil';

/**
 * Adventure page hero. With a banner it is the codex hero (artwork behind the title). Without
 * one it is a typographic title page: kicker, large display title, the blurb as an epigraph
 * and a large compass-ring seal on the right, all in the atmosphere colour. A campaign chapter
 * always gets the title page, with its campaign in the breadcrumb.
 */
export function AdventureHero({
  adventure,
  heroEntry,
  chapter,
  visual,
}: {
  adventure: Adventure;
  /** The adventure shaped for the codex hero; used when it has a banner. */
  heroEntry?: CodexEntry;
  chapter?: AdventureChapter;
  visual: AtmosphereVisual;
}) {
  if (adventure.banner && heroEntry) {
    return (
      <EntityHero
        entry={heroEntry}
        weight="major"
        visual={visual}
        glanceFacts={[]}
        root={{ href: '/adventures', label: 'Adventures' }}
      />
    );
  }

  const accent = atmosRgba(visual, 1);
  const title = chapter?.title ?? adventure.title;
  const epigraph = chapter?.summary ?? adventure.blurb;
  return (
    <header
      className="relative overflow-hidden border-b border-border"
      style={{
        background: `radial-gradient(ellipse 60% 120% at 82% 40%, ${atmosRgba(visual, 0.16)}, transparent 70%), linear-gradient(180deg, ${atmosRgba(visual, 0.08)}, rgba(15,13,10,0.6))`,
      }}
    >
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-6 pb-12 pt-36 md:grid-cols-[minmax(0,1fr)_180px] md:pt-24 lg:grid-cols-[minmax(0,1fr)_200px]">
        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className={`mb-4 items-center gap-1 text-xs uppercase tracking-[0.12em] text-ink-muted ${chapter ? 'flex flex-wrap' : 'hidden sm:flex'}`}>
            <Link href="/adventures" className="transition-colors hover:text-gold">Adventures</Link>
            <ChevronRight className="h-3 w-3 opacity-60" />
            {chapter && (
              <>
                <Link href={`/adventures/${adventure.slug}`} className="transition-colors hover:text-gold">{adventure.title}</Link>
                <ChevronRight className="h-3 w-3 opacity-60" />
              </>
            )}
            <span className="max-w-[14rem] truncate text-ink/80">{title}</span>
          </nav>

          <h1 className="font-display text-4xl font-semibold leading-[1.08] text-ink sm:text-5xl lg:text-5xl">
            {title}
          </h1>

          {epigraph && (
            <p
              className="mt-4 max-w-[38rem] border-l-2 pl-4 font-serif text-lg italic leading-relaxed text-ink sm:text-xl"
              style={{ borderColor: atmosRgba(visual, 0.7) }}
            >
              {epigraph}
            </p>
          )}

        </div>

        <AdventureSigil
          title={adventure.title}
          accent={accent}
          className="hidden h-auto w-full md:block"
        />
      </div>
    </header>
  );
}
