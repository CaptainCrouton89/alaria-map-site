import type { Adventure } from '@/types/adventure';
import type { AtmosphereVisual } from '@/lib/atmosphere';
import { atmosRgba } from '@/lib/atmosphere';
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

/** The one facts band under the hero: length, playtime, party, capability, status, plus the party note. */
export function AdventureSpecs({ adventure, visual }: { adventure: Adventure; visual: AtmosphereVisual }) {
  const facts = [
    { label: 'Length', value: LENGTH_LABEL[adventure.length] },
    ...(adventure.playtime ? [{ label: 'Playtime', value: adventure.playtime }] : []),
    { label: 'Party', value: adventure.partyBand.size },
    { label: 'Capability', value: CAPABILITY_LABEL[adventure.partyBand.capability] },
    ...(visual.label ? [{ label: 'Setting', value: visual.label }] : []),
    { label: 'Status', value: humanizeId(adventure.status) },
  ];
  return (
    <div className="border-b border-border" style={{ background: `linear-gradient(180deg, ${atmosRgba(visual, 0.07)}, transparent)` }}>
      <div className="mx-auto max-w-6xl px-6 py-4">
        <dl className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3 md:flex md:flex-wrap md:gap-x-12">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-1">
              <dt className="text-xs uppercase tracking-[0.14em] text-ink-muted">{f.label}</dt>
              <dd className="font-display text-base text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
        {adventure.partyBand.notes && (
          <p className="mt-3 max-w-[46rem] text-sm italic leading-relaxed text-ink-muted">{adventure.partyBand.notes}</p>
        )}
      </div>
    </div>
  );
}
