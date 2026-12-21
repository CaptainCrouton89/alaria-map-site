import Link from 'next/link';
import type { CodexEntry } from '@/types/codex';

const GROUPS: Array<{ label: string; types: string[] }> = [
  { label: 'Creatures', types: ['creature'] },
  { label: 'Peoples', types: ['race'] },
  { label: 'Places', types: ['region', 'wilderness', 'water', 'city', 'town', 'village', 'fortress', 'ruins', 'poi', 'nation', 'plane'] },
];

export const ENTRY_INDEX_ID = 'entry-index';

/** Entries an overview names, grouped by kind, with one line of each blurb. */
export function EntryIndex({ entries, accent }: { entries: CodexEntry[]; accent: string }) {
  const used = new Set<string>();
  const groups = GROUPS.map((g) => {
    const items = entries.filter((e) => e.entityType && g.types.includes(e.entityType));
    items.forEach((e) => used.add(e.id));
    return { label: g.label, items };
  });
  const rest = entries.filter((e) => !used.has(e.id));
  if (rest.length) groups.push({ label: 'Also named here', items: rest });

  return (
    <section id={ENTRY_INDEX_ID} aria-labelledby="entry-index-title" className="mt-12 max-w-[40rem] scroll-mt-24">
      <h2 id="entry-index-title" className="font-display text-[1.6rem] font-semibold text-ink border-b border-border pb-2">
        Index
      </h2>
      {groups.filter((g) => g.items.length).map((g) => (
        <div key={g.label} className="mt-6">
          <h3 className="mb-1 text-[11px] font-display uppercase tracking-[0.14em]" style={{ color: accent }}>
            {g.label}
          </h3>
          <ul className="divide-y divide-border/60">
            {g.items.map((e) => (
              <li key={e.id}>
                <Link href={`/codex/${e.id}`} className="group block py-2.5 transition-colors">
                  <span className="font-display text-[1.05rem] text-ink group-hover:text-gold">{e.name}</span>
                  {e.blurb && (
                    <span className="mt-0.5 block text-[15px] leading-snug text-ink-muted line-clamp-2">{e.blurb}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
