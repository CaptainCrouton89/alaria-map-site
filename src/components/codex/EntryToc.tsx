import { extractHeadings, type Heading } from './headings';

/**
 * Compact "In this entry" jump list built from the body's headings. Shown only
 * when the entry has enough sections to need one.
 */
export function EntryToc({ content, accent, extra = [] }: { content: string; accent: string; extra?: Heading[] }) {
  const own = extractHeadings(content).filter((h) => h.level >= 2);
  if (own.length < 2 && extra.length === 0) return null;
  const headings = [...own, ...extra];
  if (headings.length < 2 && extra.length === 0) return null;
  const top = Math.min(...headings.map((h) => h.level));

  return (
    <nav
      aria-label="In this entry"
      className="mb-8 max-w-prose rounded-md border border-border px-5 py-4"
      style={{ background: 'color-mix(in srgb, var(--parchment-light) 70%, transparent)' }}
    >
      <h2 className="mb-2 text-[11px] font-display uppercase tracking-[0.14em]" style={{ color: accent }}>
        In this entry
      </h2>
      <ol className="columns-1 sm:columns-2 gap-x-8 [&>li]:break-inside-avoid">
        {headings.map((h) => (
          <li key={h.id} style={{ paddingLeft: `${(h.level - top) * 0.9}rem` }}>
            <a
              href={`#${h.id}`}
              className="block py-1.5 text-[15px] leading-snug text-ink-muted transition-colors hover:text-gold focus-visible:text-gold"
            >
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
