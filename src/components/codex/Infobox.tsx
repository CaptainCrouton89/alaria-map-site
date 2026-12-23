import Link from 'next/link';
import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import type { CodexEntry, EntityRef } from '@/types/codex';
import type { AdventureRef } from '@/types/adventure';
import type { AtmosphereVisual } from '@/lib/atmosphere';
import { atmosRgba } from '@/lib/atmosphere';
import { PlaceMap, type MapPoint } from './PlaceMap';

/** Names shown in one row before the rest fold away. */
const ROW_LIMIT = 8;
/** The first group of places starts open unless it is longer than this. */
const OPEN_LIMIT = 16;

// Edge kinds whose two directions describe the same fact (A borders B ⇔ B borders A).
// For these we merge outbound + inbound into one group instead of listing twice.
const SYMMETRIC = new Set(['borders', 'separatedBy', 'alliedWith', 'allyOf', 'rivalOf', 'atWarWith', 'tradesWith']);

// Outbound edge labels (this entity → other); any other kind is spelled out from its name.
const KIND_LABELS: Record<string, string> = { allyOf: 'Allied with', rivalOf: 'Rivals', inhabits: 'Lives in', participatedIn: 'Took part in' };
// Inbound edge labels (other → this entity), phrased from this entity's vantage.
const REVERSE_LABELS: Record<string, string> = {
  capitalOf: 'Capital', ruledBy: 'Rules', memberOf: 'Members', vassalOf: 'Vassals',
  founded: 'Founded by', foundedBy: 'Founded', inhabitedBy: 'Lives in', inhabits: 'Inhabited by',
  originatedIn: 'Origin of', worships: 'Worshipped by', subraceOf: 'Subraces', participatedIn: 'Participants',
  occurredDuring: 'Events', createdBy: 'Created', precededBy: 'Followed by', caused: 'Caused by',
  attunedTo: 'Attuned to it', protects: 'Protected by', guards: 'Guarded by', produces: 'Produced by',
  sourceOf: 'Source', channels: 'Channelled by', tributaryOf: 'Tributaries', ruinsOf: 'Ruins',
};
const humanize = (k: string) => k.replace(/([A-Z])/g, (c) => ` ${c.toLowerCase()}`).replace(/^./, (c) => c.toUpperCase());
const outLabel = (k: string) => KIND_LABELS[k] ?? humanize(k);
const inLabel = (k: string) => REVERSE_LABELS[k] ?? `${humanize(k)} (from)`;

const SETTLEMENTS = new Set(['city', 'town', 'village', 'fortress']);

/** Places inside, by type, in the order a traveller would ask for them. */
const PLACE_GROUPS: Array<[label: string, types: string[]]> = [
  ['Nations', ['nation']],
  ['Regions', ['region']],
  ['Cities', ['city']],
  ['Towns', ['town', 'village']],
  ['Fortresses', ['fortress']],
  ['Ruins', ['ruins']],
  ['Landmarks', ['poi']],
  ['Wilds', ['wilderness']],
  ['Waters', ['water']],
];

export interface ContainedPlace extends EntityRef {
  type?: string;
  coordinates?: [number, number];
}

function Names({ items, base = '/codex' }: { items: EntityRef[]; base?: string }) {
  return items.map((it, i) => (
    <span key={it.id}>
      <Link href={`${base}/${it.id}`} className="infobox-link">{it.name}</Link>
      {i < items.length - 1 && ', '}
    </span>
  ));
}

function Row({ label, items, base }: { label: string; items: EntityRef[]; base?: string }) {
  if (!items.length) return null;
  // Folding away one or two names costs more than showing them.
  const limit = items.length > ROW_LIMIT + 2 ? ROW_LIMIT : items.length;
  return (
    <div className="infobox-row">
      <dt>{label}</dt>
      <dd>
        <Names items={items.slice(0, limit)} base={base} />
        {items.length > limit && (
          <details className="infobox-more">
            <summary>{items.length - limit} more</summary>
            <Names items={items.slice(limit)} base={base} />
          </details>
        )}
      </dd>
    </div>
  );
}

function PlacesInside({ places }: { places: ContainedPlace[] }) {
  const known = new Set(PLACE_GROUPS.flatMap(([, types]) => types));
  const groups = [
    ...PLACE_GROUPS.map(([label, types]) => ({ label, items: places.filter((p) => p.type && types.includes(p.type)) })),
    { label: 'Other', items: places.filter((p) => !p.type || !known.has(p.type)) },
  ].filter((g) => g.items.length);

  return (
    <section className="border-t border-border px-5 py-4">
      <h3 className="mb-1 flex items-baseline justify-between font-display text-sm text-ink">
        Places inside
        <span className="font-sans text-xs tabular-nums text-ink-muted">{places.length}</span>
      </h3>
      {groups.map((g, i) => (
        <details key={g.label} className="infobox-group" open={places.length <= ROW_LIMIT || (i === 0 && g.items.length <= OPEN_LIMIT)}>
          <summary>
            <span className="flex-1">{g.label}</span>
            <span className="tabular-nums text-ink-muted">{g.items.length}</span>
            <ChevronDown aria-hidden className="infobox-chevron h-3.5 w-3.5 text-ink-muted" />
          </summary>
          <p><Names items={g.items} /></p>
        </details>
      ))}
    </section>
  );
}

interface InfoboxProps {
  entry: CodexEntry;
  visual: AtmosphereVisual;
  /** Coordinates of border neighbours, by id. */
  neighborCoords?: Record<string, [number, number]>;
  /** The places directly inside this one, with the type and position the page resolved. */
  places?: ContainedPlace[];
  /** Adventures that visit this location. */
  adventuresHere?: AdventureRef[];
}

/**
 * The panel beside an entry: the painted map around the place, then how it connects to
 * everything else. The name, type and parent are in the hero, so they are not repeated here.
 */
export function Infobox({ entry, visual, neighborCoords = {}, places = [], adventuresHere = [] }: InfoboxProps) {
  // One row per label, so both directions of a relation that read the same become one list.
  const rows = new Map<string, EntityRef[]>();
  const add = (label: string, ref: EntityRef) => {
    const items = rows.get(label) ?? [];
    if (!items.some((it) => it.id === ref.id)) items.push(ref);
    rows.set(label, items);
  };
  for (const r of entry.relations ?? []) add(outLabel(r.kind), { id: r.target, name: r.targetName });
  for (const r of entry.incoming ?? [])
    add(SYMMETRIC.has(r.kind) ? outLabel(r.kind) : inLabel(r.kind), { id: r.source, name: r.sourceName });

  const borders = rows.get('Borders') ?? [];
  rows.delete('Borders');
  const seeAlso = entry.seeAlso ?? [];
  const adventures = adventuresHere.map((a) => ({ id: a.slug, name: a.title }));
  const hasRows = borders.length + rows.size + seeAlso.length + adventures.length > 0;
  if (!entry.coordinates && !hasRows && !places.length) return null;

  const onMap = (refs: ContainedPlace[]): MapPoint[] =>
    refs.flatMap((r) => (r.coordinates ? [{ id: r.id, name: r.name, coordinates: r.coordinates }] : []));

  let relations: ReactNode = null;
  if (hasRows) {
    relations = (
      <dl className="px-5 py-4">
        <Row label="Adventures" items={adventures} base="/adventures" />
        <Row label="Borders" items={borders} />
        {[...rows].map(([label, items]) => <Row key={label} label={label} items={items} />)}
        <Row label="See also" items={seeAlso} />
      </dl>
    );
  }

  return (
    <div
      className="relative overflow-hidden rounded-md border border-border"
      style={{
        background: `linear-gradient(180deg, ${atmosRgba(visual, 0.08)}, rgba(44,36,22,0.4)), var(--parchment-light)`,
        boxShadow: '0 1px 3px rgba(0,0,0,0.35)',
      }}
    >
      {entry.coordinates && (
        <div className="border-b border-border last:border-b-0">
          <PlaceMap
            place={{ id: entry.id, name: entry.name, coordinates: entry.coordinates }}
            zoomLevel={entry.zoomLevel}
            neighbors={onMap(borders.map((b) => ({ ...b, coordinates: neighborCoords[b.id] })))}
            settlements={onMap(places.filter((p) => p.type && SETTLEMENTS.has(p.type)))}
            accent={atmosRgba(visual, 1)}
          />
        </div>
      )}
      {relations}
      {places.length > 0 && <PlacesInside places={places} />}
    </div>
  );
}
