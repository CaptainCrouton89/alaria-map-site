import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { CodexEntry } from '@/types/codex';
import type { Adventure } from '@/types/adventure';
import type { AtmosphereVisual } from '@/lib/atmosphere';
import { atmosRgba } from '@/lib/atmosphere';
import { EntityHero } from '@/components/codex/EntityHero';
import { AdventureSigil } from './AdventureSigil';

const LENGTH_LABEL: Record<Adventure['length'], string> = {
  'one-shot': 'One-shot',
  short: 'Short',
  campaign: 'Campaign',
};

/**
 * Adventure page hero. With a banner it is the codex hero (artwork behind the title). Without
 * one it is a typographic title page: kicker, large display title, the blurb as an epigraph
 * and a large compass-ring seal on the right, all in the atmosphere colour.
 */
export function AdventureHero({
  adventure,
  heroEntry,
  visual,
}: {
  adventure: Adventure;
  heroEntry: CodexEntry;
  visual: AtmosphereVisual;
}) {
  if (adventure.banner) {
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
  const tags = adventure.tags ?? [];
  return (
    <header
      className="relative overflow-hidden border-b border-border"
      style={{
        background: `radial-gradient(ellipse 60% 120% at 82% 40%, ${atmosRgba(visual, 0.16)}, transparent 70%), linear-gradient(180deg, ${atmosRgba(visual, 0.08)}, rgba(15,13,10,0.6))`,
      }}
    >
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-6 pb-12 pt-24 md:grid-cols-[minmax(0,1fr)_240px] md:pt-24 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className="mb-8 hidden items-center gap-1 text-xs uppercase tracking-[0.12em] text-ink-muted sm:flex">
            <Link href="/adventures" className="transition-colors hover:text-gold">Adventures</Link>
            <ChevronRight className="h-3 w-3 opacity-60" />
            <span className="max-w-[14rem] truncate text-ink/80">{adventure.title}</span>
          </nav>

          <div className="mb-4 flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-ink-muted font-display">
            <span aria-hidden className="inline-block h-1.5 w-1.5 rotate-45" style={{ background: accent }} />
            <span style={{ color: accent }}>Adventure</span>
            <span aria-hidden>·</span>
            <span>{LENGTH_LABEL[adventure.length]}</span>
            {visual.label && (
              <>
                <span aria-hidden>·</span>
                <span>{visual.label}</span>
              </>
            )}
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
            {adventure.title}
          </h1>

          {adventure.blurb && (
            <p
              className="mt-6 max-w-[38rem] border-l-2 pl-4 font-serif text-lg italic leading-relaxed text-ink sm:text-xl"
              style={{ borderColor: atmosRgba(visual, 0.7) }}
            >
              {adventure.blurb}
            </p>
          )}

          {tags.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {tags.slice(0, 10).map((tag) => (
                <Link
                  key={tag}
                  href={`/codex/tag/${encodeURIComponent(tag)}`}
                  title={`See all entries tagged "${tag}"`}
                  className="rounded-sm border px-2.5 py-1 text-xs tracking-wide text-ink-muted transition-colors hover:text-gold"
                  style={{ borderColor: atmosRgba(visual, 0.45), background: 'rgba(15,13,10,0.5)' }}
                >
                  {tag}
                </Link>
              ))}
            </div>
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
