import Link from 'next/link';
import { cache } from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { BookOpen } from 'lucide-react';
import { getEntriesByIds, getEntryById } from '@/lib/codex-data';
import { plainText } from '@/lib/seo';
import { byProminence, getSearchIndex } from '@/lib/codex-index';
import { sectionBySlug } from '@/lib/codex-sections';
import { CodexChrome } from '@/components/codex/CodexChrome';
import { EntityCard } from '@/components/codex/EntityCard';

// Always read the live index (D1 in production), so new entries appear without a redeploy.
export const dynamic = 'force-dynamic';

const FEATURED_COUNT = 12;
const INTRO_PARAGRAPHS = 2;

/** The overview entry, read once per request: metadata and the page both need it. */
const getOverview = cache(getEntryById);

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const section = sectionBySlug((await params).slug);
  if (!section) return { title: 'Not found', robots: { index: false } };
  const overview = await getOverview(section.overviewId);
  const description = overview?.blurb ? plainText(overview.blurb) : `${section.title}: every entry in the Codex of Alaria.`;
  const url = `/codex/section/${section.slug}`;
  return {
    title: section.title,
    description,
    alternates: { canonical: url },
    openGraph: { title: section.title, description, url },
  };
}

/** The overview entry's opening prose paragraphs, as plain text (no images, headings or quotes). */
function openingParagraphs(markdown: string, count: number): string[] {
  return markdown
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p && !/^(#|!\[|>|\||-|\*|\d+\.)/.test(p))
    .slice(0, count)
    .map(plainText);
}

export default async function SectionPage({ params }: PageProps) {
  const section = sectionBySlug((await params).slug);
  if (!section) notFound();

  const [overview, index] = await Promise.all([getOverview(section.overviewId), getSearchIndex()]);
  // Thin entries are noindex, so the section indexes the rest.
  const entries = index.filter((e) => e.category === section.category && e.entityType !== 'overview' && !e.thin);
  const featuredIds = entries.slice().sort(byProminence).slice(0, FEATURED_COUNT).map((e) => e.id);
  const featured = await getEntriesByIds(featuredIds);
  const alphabetical = entries.slice().sort((a, b) => a.name.localeCompare(b.name));
  const intro = overview ? openingParagraphs(overview.content, INTRO_PARAGRAPHS) : [];

  // A–Z groups by first letter (accents folded, so "Ámas Kiori" files under A).
  const groups = new Map<string, typeof alphabetical>();
  for (const e of alphabetical) {
    const ch = e.name.normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '').charAt(0).toUpperCase() || '#';
    const key = /[A-Z]/.test(ch) ? ch : '#';
    groups.set(key, [...(groups.get(key) ?? []), e]);
  }

  return (
    <div
      className="min-h-screen"
      style={{ background: `linear-gradient(180deg, rgba(201,162,39,0.05) 0, transparent 520px), var(--parchment)` }}
    >
      <CodexChrome entryId={section.overviewId} />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-36 pb-14 md:pt-28">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs uppercase tracking-[0.2em] text-gold-muted">
          <Link href="/codex" className="hover:text-gold transition-colors">Codex</Link>
          <span aria-hidden className="mx-2">›</span>
          <span>{section.label}</span>
        </nav>

        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-ink mb-5 break-words">{section.title}</h1>

        <div className="max-w-3xl space-y-4 text-[1.05rem] leading-relaxed text-ink" style={{ fontFamily: 'var(--font-serif)' }}>
          {intro.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        {overview && (
          <Link
            href={`/codex/${overview.id}`}
            className="mt-5 inline-flex items-center gap-2 text-gold hover:text-[#f3dd8a] border-b border-gold-muted transition-colors"
          >
            <BookOpen className="w-4 h-4" />
            Read the full entry: {overview.name}
          </Link>
        )}

        {featured.length > 0 && (
          <section className="mt-12">
            <h2 className="font-display text-[1.25rem] leading-tight text-ink mb-4">Where to start</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {featured.map((entry) => <EntityCard key={entry.id} entry={entry} />)}
            </div>
          </section>
        )}

        <section className="mt-12">
          <h2 className="font-display text-[1.25rem] leading-tight text-ink mb-1">
            All {section.label.toLowerCase()}, A to Z
          </h2>
          <p className="text-sm text-ink-muted mb-5">{alphabetical.length.toLocaleString()} entries</p>
          <div className="space-y-6">
            {[...groups.entries()].map(([letter, list]) => (
              <div key={letter}>
                <h3 className="font-display text-gold text-lg mb-2 border-b border-border/60 pb-1">{letter}</h3>
                <ul className="columns-2 sm:columns-3 lg:columns-4 gap-x-6 text-[0.92rem]">
                  {list.map((e) => (
                    <li key={e.id} className="break-inside-avoid py-0.5">
                      <a href={`/codex/${e.id}`} className="text-ink hover:text-gold transition-colors">
                        {e.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
