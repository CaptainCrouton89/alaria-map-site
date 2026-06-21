import Link from 'next/link';
import type { AtmosphereType } from '@/types/codex';
import type { AdventureSearchEntry } from '@/types/adventure';
import { atmosRgba, getAtmosphereVisual } from '@/lib/atmosphere';
import { EntitySeal } from '@/components/codex/EntitySeal';
import { EntityImage } from '@/components/codex/EntityImage';

const LENGTH_LABEL: Record<AdventureSearchEntry['length'], string> = {
  'one-shot': 'One-shot',
  short: 'Short',
  campaign: 'Campaign',
};

/**
 * The index card for one adventure — the codex `EntityCard` markup (same `.entity-card`
 * chrome: accent bar, banner/sigil, seal, name, blurb) but routed to `/adventures/<slug>`
 * (EntityCard hardcodes `/codex/<id>`) and carrying length + playtime badges. Fed the
 * spoiler-free `AdventureSearchEntry`; with no banner it falls back to the on-brand Sigil.
 */
export function AdventureCard({ adventure }: { adventure: AdventureSearchEntry }) {
  const visual = getAtmosphereVisual((adventure.atmosphere ?? 'default') as AtmosphereType);
  const shaped = { id: adventure.id, name: adventure.title, tags: adventure.tags ?? [] };

  return (
    <Link
      href={`/adventures/${adventure.slug}`}
      className="entity-card group"
      style={{ '--ec-accent': visual.rgb.join(', ') } as React.CSSProperties}
    >
      <span className="entity-card__accent" aria-hidden />

      <div className="entity-card__banner">
        <EntityImage entry={shaped} visual={visual} aspect="3 / 1" />
      </div>

      <div className="entity-card__body">
        <div className="flex items-center gap-2.5">
          <EntitySeal entry={shaped} visual={visual} size="sm" />
          <h3 className="font-display text-[1.05rem] leading-tight text-ink transition-colors group-hover:text-gold">
            {adventure.title}
          </h3>
        </div>

        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[0.62rem] uppercase tracking-[0.14em] text-ink-muted">
          <span style={{ color: atmosRgba(visual, 0.9) }}>{LENGTH_LABEL[adventure.length]}</span>
          {adventure.playtime && (
            <>
              <span aria-hidden>·</span>
              <span>{adventure.playtime}</span>
            </>
          )}
        </div>

        {(adventure.summary || adventure.blurb) && (
          <p className="entity-card__blurb mt-2 text-sm leading-snug text-ink-muted">
            {adventure.summary || adventure.blurb}
          </p>
        )}
      </div>
    </Link>
  );
}
