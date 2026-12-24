import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Adventure } from '@/types/adventure';
import type { AtmosphereVisual } from '@/lib/atmosphere';
import { atmosRgba } from '@/lib/atmosphere';
import { PlaceMap, type MapPoint } from '@/components/codex/PlaceMap';
import { humanizeId } from './sceneUtil';

// Mirrors Infobox's `ChipGroup`/`Chip` markup. `Chip` hardcodes `/codex/<id>` there, so this
// renders codex refs as links and plain keywords as static chips, both in the same idiom.
function ChipGroup({
  label,
  accent,
  children,
}: {
  label: string;
  accent: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <h3 className="text-[11px] uppercase tracking-[0.13em] font-display" style={{ color: accent }}>
        {label}
      </h3>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function RefChip({ id, name, accent }: { id: string; name: string; accent: string }) {
  return (
    <Link
      href={`/codex/${id}`}
      className="codex-chip inline-block rounded-sm border border-border bg-parchment px-2 py-0.5 text-[13px] leading-snug text-ink transition-colors"
      style={{ '--accent': accent } as React.CSSProperties}
    >
      {name}
    </Link>
  );
}

function TagChip({ tag }: { tag: string }) {
  return (
    <Link
      href={`/codex/tag/${encodeURIComponent(tag)}`}
      title={`See all entries tagged "${tag}"`}
      className="inline-block rounded-sm border border-border bg-parchment px-2 py-0.5 text-[13px] leading-snug text-ink-muted transition-colors hover:text-gold"
    >
      {tag}
    </Link>
  );
}

function KeywordChip({ label }: { label: string }) {
  return (
    <span className="inline-block rounded-sm border border-border bg-parchment px-2 py-0.5 text-[13px] leading-snug text-ink-muted">
      {label}
    </span>
  );
}

/**
 * The adventure sidebar (the model is codex `Infobox`): quick facts (length, playtime, party
 * band), a `PlaceMap` of the scenes (numbered in scene order, each scene's place plotted at
 * true coords), and chip groups for themes/tags, pregens, and the codex locations it visits.
 * Visually consistent with the codex infobox — same panel chrome, accent bar, and chip idiom.
 */
export function AdventureInfobox({
  adventure,
  linkedTags = [],
  visual,
}: {
  adventure: Pick<Adventure, 'scenes' | 'visitsResolved' | 'themes' | 'tags' | 'pregens'>;
  /** The adventure's tags that have a codex tag page; the others show as plain chips. */
  linkedTags?: string[];
  visual: AtmosphereVisual;
}) {
  const accent = atmosRgba(visual, 1);
  const nameById: Record<string, string> = {};
  for (const r of adventure.visitsResolved ?? []) nameById[r.id] = r.name;

  // One point per scene place, in scene order.
  const seen = new Set<string>();
  const points: MapPoint[] = [];
  for (const sc of adventure.scenes) {
    if (!sc.coordinates || !sc.place || seen.has(sc.place)) continue;
    seen.add(sc.place);
    points.push({ id: sc.place, name: nameById[sc.place] ?? humanizeId(sc.id), coordinates: sc.coordinates });
  }
  const [first, ...later] = points;

  const themes = adventure.themes ?? [];
  const tags = adventure.tags ?? [];
  const pregens = adventure.pregens ?? [];
  const locations = adventure.visitsResolved ?? [];

  return (
    <div
      className="relative overflow-hidden rounded-md border border-border"
      style={{
        background: `linear-gradient(180deg, ${atmosRgba(visual, 0.08)}, rgba(44,36,22,0.4)), var(--parchment-light)`,
        boxShadow: '0 1px 3px rgba(0,0,0,0.35)',
      }}
    >
      <div
        className="h-[3px] w-full"
        style={{ background: `linear-gradient(90deg, ${accent}, ${atmosRgba(visual, 0.15)})` }}
      />

      {first && (
        <div className="border-b border-border last:border-b-0">
          <PlaceMap place={first} neighbors={later} settlements={[]} accent={accent} numbered />
          <ol className="px-5 py-3">
            {points.map((p, i) => (
              <li key={p.id} className="flex items-baseline gap-3 py-1 text-[15px]">
                <span className="w-4 shrink-0 text-right text-xs tabular-nums text-ink-muted">{i + 1}</span>
                <Link href={`/codex/${p.id}`} className="infobox-link">{p.name}</Link>
              </li>
            ))}
          </ol>
        </div>
      )}

      <div className="p-5 empty:hidden">
        {/* Relations / keyword chip groups */}
        {(themes.length || tags.length || pregens.length || locations.length) > 0 && (
          <div className="flex flex-col gap-4">
            {themes.length > 0 && (
              <ChipGroup label="Themes" accent={accent}>
                {themes.map((t) => (
                  <KeywordChip key={t} label={t} />
                ))}
              </ChipGroup>
            )}
            {tags.length > 0 && (
              <ChipGroup label="Tags" accent={accent}>
                {tags.map((t) =>
                  linkedTags.includes(t) ? <TagChip key={t} tag={t} /> : <KeywordChip key={t} label={t} />,
                )}
              </ChipGroup>
            )}
            {pregens.length > 0 && (
              <ChipGroup label="Pre-generated characters" accent={accent}>
                {pregens.map((id) => (
                  <RefChip key={id} id={id} name={nameById[id] ?? humanizeId(id)} accent={accent} />
                ))}
              </ChipGroup>
            )}
            {locations.length > 0 && (
              <ChipGroup label="Locations" accent={accent}>
                {locations.map((r) => (
                  <RefChip key={r.id} id={r.id} name={r.name} accent={accent} />
                ))}
              </ChipGroup>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
