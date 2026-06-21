import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Adventure } from '@/types/adventure';
import type { AtmosphereVisual } from '@/lib/atmosphere';
import { atmosRgba } from '@/lib/atmosphere';
import { NeighborMap, type MapPoint } from '@/components/codex/NeighborMap';
import { humanizeId } from './sceneUtil';

const LENGTH_LABEL: Record<Adventure['length'], string> = {
  'one-shot': 'One-shot',
  short: 'Short',
  campaign: 'Campaign',
};
const CAPABILITY_LABEL: Record<Adventure['partyBand']['capability'], string> = {
  fresh: 'Fresh',
  seasoned: 'Seasoned',
  veteran: 'Veteran',
};

// Mirrors Infobox's `Fact` row.
function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-1.5">
      <dt className="shrink-0 text-[11px] uppercase tracking-[0.12em] text-ink-muted">{label}</dt>
      <dd className="min-w-0 text-right text-sm text-ink">{children}</dd>
    </div>
  );
}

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

function KeywordChip({ label }: { label: string }) {
  return (
    <span className="inline-block rounded-sm border border-border bg-parchment px-2 py-0.5 text-[13px] leading-snug text-ink-muted">
      {label}
    </span>
  );
}

const centroid = (pts: MapPoint[]): [number, number] => [
  pts.reduce((a, p) => a + p.coordinates[0], 0) / pts.length,
  pts.reduce((a, p) => a + p.coordinates[1], 0) / pts.length,
];

/**
 * The adventure sidebar (the model is codex `Infobox`): quick facts (length, playtime, party
 * band), a `NeighborMap` scene map (primary anchor at the hub, each scene's place plotted at
 * true coords), and chip groups for themes/tags, pregens, and the codex locations it visits.
 * Visually consistent with the codex infobox — same panel chrome, accent bar, and chip idiom.
 */
export function AdventureInfobox({
  adventure,
  visual,
}: {
  adventure: Adventure;
  visual: AtmosphereVisual;
}) {
  const accent = atmosRgba(visual, 1);
  const nameById: Record<string, string> = {};
  for (const r of adventure.visitsResolved ?? []) nameById[r.id] = r.name;

  // Scene-map points: each scene embodied by a codex place, at its copied coordinates.
  const seen = new Set<string>();
  const points: MapPoint[] = [];
  for (const s of adventure.scenes) {
    if (!s.coordinates || !s.place || seen.has(s.place)) continue;
    seen.add(s.place);
    points.push({ id: s.place, name: nameById[s.place] ?? humanizeId(s.id), coordinates: s.coordinates });
  }

  // Hub = the primary anchor when it is one of the plotted places, else the cloud's centroid.
  let center: { name: string; coordinates: [number, number] } | null = null;
  let neighbors: MapPoint[] = [];
  if (points.length >= 2) {
    const anchorPoint =
      points.find((p) => p.id === adventure.anchors[0]) ??
      points.find((p) => adventure.anchors.includes(p.id));
    if (anchorPoint) {
      center = { name: anchorPoint.name, coordinates: anchorPoint.coordinates };
      neighbors = points.filter((p) => p.id !== anchorPoint.id);
    } else {
      const anchorName = nameById[adventure.anchors[0]] ?? adventure.title;
      center = { name: anchorName, coordinates: centroid(points) };
      neighbors = points;
    }
  }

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

      <div className="p-5">
        {/* Header */}
        <div className="mb-4 border-b border-border pb-4">
          <div className="font-display leading-tight text-ink">{adventure.title}</div>
          <div className="text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Adventure{visual.label ? ` · ${visual.label}` : ''}
          </div>
        </div>

        {/* Quick facts */}
        <dl className="divide-y divide-border/60">
          <Fact label="Length">{LENGTH_LABEL[adventure.length]}</Fact>
          {adventure.playtime && <Fact label="Playtime">{adventure.playtime}</Fact>}
          <Fact label="Party">{adventure.partyBand.size}</Fact>
          <Fact label="Capability">{CAPABILITY_LABEL[adventure.partyBand.capability]}</Fact>
          <Fact label="Status">{humanizeId(adventure.status)}</Fact>
        </dl>
        {adventure.partyBand.notes && (
          <p className="mt-3 text-[0.82rem] italic leading-snug text-ink-muted">
            {adventure.partyBand.notes}
          </p>
        )}

        {/* Scene map */}
        {center && (
          <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
            <h3 className="text-[11px] uppercase tracking-[0.13em] font-display" style={{ color: accent }}>
              The scene map
            </h3>
            <div
              className="rounded border border-border/70 px-1 py-2"
              style={{ background: atmosRgba(visual, 0.05) }}
            >
              <NeighborMap center={center} neighbors={neighbors} accent={accent} />
            </div>
          </div>
        )}

        {/* Relations / keyword chip groups */}
        {(themes.length || tags.length || pregens.length || locations.length) > 0 && (
          <div className="mt-4 flex flex-col gap-4 border-t border-border pt-4">
            {themes.length > 0 && (
              <ChipGroup label="Themes" accent={accent}>
                {themes.map((t) => (
                  <KeywordChip key={t} label={t} />
                ))}
              </ChipGroup>
            )}
            {tags.length > 0 && (
              <ChipGroup label="Tags" accent={accent}>
                {tags.map((t) => (
                  <KeywordChip key={t} label={t} />
                ))}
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
