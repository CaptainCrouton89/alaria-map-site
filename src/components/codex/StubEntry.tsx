import Link from 'next/link';
import type { CodexEntry, EntityRef } from '@/types/codex';
import { withoutPlaceholders } from '@/lib/entry-stub';
import { MarkdownContent } from './MarkdownContent';

/** Small self-contained "Unfinished" tag for cards, result rows and lists. Uses only site tokens. */
export function StubBadge({ className = '' }: { className?: string }) {
  return (
    <span
      title="This entry has not been written yet"
      className={`inline-flex shrink-0 items-center rounded-sm border border-dashed border-gold-muted px-1.5 py-px align-middle text-[9px] font-medium uppercase leading-snug tracking-[0.12em] text-gold-muted ${className}`}
    >
      Unfinished
    </span>
  );
}

const LABELS: Record<string, string> = {
  within: 'Within', borders: 'Borders', capitalOf: 'Capital of', memberOf: 'Member of',
};
const humanize = (k: string) => k.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase());

function Group({ label, items }: { label: string; items: EntityRef[] }) {
  if (!items.length) return null;
  return (
    <div>
      <h3 className="mb-1.5 font-display text-[11px] uppercase tracking-[0.13em] text-gold-muted">{label}</h3>
      <div className="flex flex-wrap gap-1.5">
        {items.map((r) => (
          <Link
            key={r.id}
            href={`/codex/${r.id}`}
            className="rounded-sm border border-border bg-parchment px-2 py-0.5 text-[13px] leading-snug text-ink transition-colors hover:border-gold-muted hover:text-gold"
          >
            {r.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

/**
 * The reading column of an entry whose body is still a placeholder: its real text first, one quiet
 * unfinished note, then the places it is tied to and where it sits on the map.
 */
export function StubEntry({ entry }: { entry: CodexEntry }) {
  const real = withoutPlaceholders(entry.content);
  const groups = new Map<string, EntityRef[]>();
  const add = (label: string, ref: EntityRef) => {
    const list = groups.get(label) ?? [];
    if (!list.some((r) => r.id === ref.id)) list.push(ref);
    groups.set(label, list);
  };
  if (entry.partOf) add('Within', entry.partOf);
  for (const r of entry.relations ?? []) {
    if (r.kind === 'within') continue;
    add(LABELS[r.kind] ?? humanize(r.kind), { id: r.target, name: r.targetName });
  }
  for (const r of entry.incoming ?? []) add(`${LABELS[r.kind] ?? humanize(r.kind)} (from)`, { id: r.source, name: r.sourceName });
  const contains = entry.contains ?? [];
  const CAP = 24;
  const [x, y] = entry.coordinates ?? [];

  return (
    <div className="max-w-prose">
      {real && (
        <div className="codex-prose">
          <MarkdownContent content={real} />
        </div>
      )}

      <p className={`flex items-center gap-2 text-sm text-ink-muted ${real ? 'mt-6' : ''}`}>
        <StubBadge />
        {real ? 'The rest of this entry is still to be written.' : 'Nothing has been written about this yet.'}
      </p>

      {(groups.size > 0 || contains.length > 0 || entry.coordinates) && (
        <section className="mt-6 flex flex-col gap-5 border-t border-border pt-6" aria-label="Where this sits">
          {[...groups].map(([label, items]) => <Group key={label} label={label} items={items} />)}
          <Group label={`Contains${contains.length > CAP ? ` (${CAP} of ${contains.length})` : ''}`} items={contains.slice(0, CAP)} />
          {entry.coordinates && (
            <div>
              <h3 className="mb-1.5 font-display text-[11px] uppercase tracking-[0.13em] text-gold-muted">On the map</h3>
              <p className="text-sm text-ink-muted">
                Pinned at {x}, {y}.{' '}
                <Link href={`/?loc=${entry.id}`} className="text-gold underline decoration-gold-muted underline-offset-2 hover:text-[#f3dd8a]">
                  Find {entry.name} on the map
                </Link>
              </p>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
