import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { entryDescription } from '@/lib/seo';
import { getEntryById, getEntriesByIds } from '@/lib/codex-data';
import { getAdventuresForLocation } from '@/lib/adventures-data';
import { calculateEntryWeight } from '@/lib/entry-weight';
import { determineAtmosphere, getAtmosphereVisual, atmosRgba } from '@/lib/atmosphere';
import { EntityHero } from '@/components/codex/EntityHero';
import { FullHeightHero, IllustratedPage, PortraitPage, TagLinks } from '@/components/codex/PageLayouts';
import { CodexBody } from '@/components/codex/CodexBody';
import { CodexChrome } from '@/components/codex/CodexChrome';
import { Infobox } from '@/components/codex/Infobox';
import { RoleChip } from '@/components/codex/RoleChip';
import { Statblock } from '@/components/codex/Statblock';
import { EntryEditor } from '@/components/codex/EntryEditor';
import { StubEntry } from '@/components/codex/StubEntry';
import { isStubEntry, isThinEntry } from '@/lib/entry-stub';
import { META_TYPE_LABELS } from './type-labels';

interface PageProps {
  params: Promise<{ entryId: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { entryId } = await params;
  const entry = await getEntryById(entryId);
  if (!entry) return { title: 'Not found', robots: { index: false } };
  const typeLabel = (entry.entityType && META_TYPE_LABELS[entry.entityType]) || 'Entry';
  const title = `${entry.name} (${typeLabel})`;
  const description = entryDescription(entry, typeLabel);
  const url = `/codex/${entry.id}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    ...(isThinEntry(entry) ? { robots: { index: false, follow: true } } : {}),
    openGraph: { type: 'article', title, description, url },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function EntryPage({ params }: PageProps) {
  const { entryId } = await params;
  const entry = await getEntryById(entryId);
  if (!entry) notFound();

  const weight = calculateEntryWeight(entry);
  const atmosphere = entry.atmosphere ?? determineAtmosphere(entry.tags);
  const visual = getAtmosphereVisual(atmosphere);

  // Reverse-link: adventures that visit this location, for the infobox "Adventures here" group.
  const adventuresHere = getAdventuresForLocation(entry.id);

  // Resolve coordinates of bordering entities (both edge directions) so the
  // infobox can name them on its map.
  const borderIds = new Set<string>();
  for (const r of entry.relations ?? []) if (r.kind === 'borders') borderIds.add(r.target);
  for (const r of entry.incoming ?? []) if (r.kind === 'borders') borderIds.add(r.source);
  const neighborCoords: Record<string, [number, number]> = {};
  for (const n of await getEntriesByIds([...borderIds])) {
    if (n.coordinates) neighborCoords[n.id] = n.coordinates;
  }

  // The places inside, with their type and position: the infobox groups them and marks settlements on its map.
  const places =
    entry.entityType === 'overview'
      ? (entry.contains ?? [])
      : (await getEntriesByIds((entry.contains ?? []).map((r) => r.id))).map((p) => ({
          id: p.id, name: p.name, type: p.entityType, coordinates: p.coordinates,
        }));

  // Overviews (e.g. the Bestiary) name the entries they discuss; surface them as a browsable index.
  const indexEntries =
    entry.entityType === 'overview'
      ? (await getEntriesByIds([...(entry.contains ?? []), ...(entry.seeAlso ?? [])].map((r) => r.id))).sort((a, b) =>
          a.name.localeCompare(b.name),
        )
      : [];

  // ── At-a-glance facts ─────────────────────────────────────────────────────
  // Derived server-side from the fully resolved entry. Only include facts that
  // are cheaply available; omit any fact whose data is missing.

  // Type label reuse: must match the `typeLabel()` function in EntityHero.
  const TYPE_LABELS: Record<string, string> = {
    region: 'Region', wilderness: 'Wilderness', water: 'Body of Water',
    city: 'City', town: 'Town', village: 'Village', fortress: 'Fortress',
    ruins: 'Ruin', poi: 'Landmark', nation: 'Nation', faction: 'Organization',
    deity: 'Deity', plane: 'Plane', event: 'Event', era: 'Era', person: 'Person',
    artifact: 'Artifact', race: 'People', creature: 'Creature', template: 'Template',
  };
  const ENTITY_CATEGORY_LABELS: Record<string, string> = {
    race: 'Race', culture: 'Culture', template: 'Template', creature: 'Creature',
  };
  let entryTypeLabel = 'Entry';
  if (entry.entityType && TYPE_LABELS[entry.entityType]) {
    entryTypeLabel = TYPE_LABELS[entry.entityType];
  } else if (entry.tags.includes('god')) {
    entryTypeLabel = 'Deity';
  } else if (entry.tags.includes('dragon')) {
    entryTypeLabel = 'Dragon';
  } else if (entry.tags.includes('daemon')) {
    entryTypeLabel = 'Daemon';
  }

  // Capital: inbound `capitalOf` edge (the capital entity points at this one).
  const capitalRef = (entry.incoming ?? []).find((r) => r.kind === 'capitalOf');

  // Borders count (both edge directions, deduped by id).
  const allBorderIds = new Set<string>();
  for (const r of entry.relations ?? []) if (r.kind === 'borders') allBorderIds.add(r.target);
  for (const r of entry.incoming ?? []) if (r.kind === 'borders') allBorderIds.add(r.source);

  // Derived inhabitants: resolve ids to names for the "Peoples" fact.
  const inhabitantNames = (await getEntriesByIds(entry.derivedInhabitants ?? [])).map((race) => race.name);

  type GlanceFact = { label: string; value: string; href?: string };
  const glanceFacts: GlanceFact[] = [];

  // The type already shows in the hero's eyebrow and the infobox, so the strip starts after it.
  if (entry.entityCategory && ENTITY_CATEGORY_LABELS[entry.entityCategory]) {
    glanceFacts.push({ label: 'Category', value: ENTITY_CATEGORY_LABELS[entry.entityCategory] });
  }
  if (entry.tags.includes('playable')) {
    glanceFacts.push({ label: 'Player Option', value: 'Yes' });
  }

  if (entry.partOf) {
    glanceFacts.push({ label: 'Within', value: entry.partOf.name, href: `/codex/${entry.partOf.id}` });
  }
  if (capitalRef) {
    glanceFacts.push({ label: 'Capital', value: capitalRef.sourceName, href: `/codex/${capitalRef.source}` });
  }
  if ((entry.contains ?? []).length > 0) {
    const n = entry.contains!.length;
    glanceFacts.push({ label: 'Contains', value: `${n} ${n === 1 ? 'place' : 'places'}` });
  }
  if (allBorderIds.size > 0) {
    const n = allBorderIds.size;
    glanceFacts.push({ label: 'Borders', value: `${n} ${n === 1 ? 'realm' : 'realms'}` });
  }
  if (inhabitantNames.length > 0) {
    glanceFacts.push({ label: 'Peoples', value: inhabitantNames.join(' · ') });
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: entry.name,
    about: { '@type': 'Thing', name: entry.name, additionalType: entryTypeLabel },
    description: entry.blurb || undefined,
    image: entry.banner || undefined,
    keywords: entry.tags.join(', ') || undefined,
    isPartOf: { '@type': 'WebSite', name: 'The Codex of Alaria' },
    breadcrumb: entry.partOf
      ? {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Codex', item: 'https://world.alariawiki.online/codex' },
            { '@type': 'ListItem', position: 2, name: entry.partOf.name, item: `https://world.alariawiki.online/codex/${entry.partOf.id}` },
            { '@type': 'ListItem', position: 3, name: entry.name },
          ],
        }
      : undefined,
  };

  // The special layouts are built around a painting, so an entry without one keeps the standard page.
  const layout = entry.banner && !isStubEntry(entry) ? entry.layout : undefined;
  const infobox = <Infobox entry={entry} visual={visual} neighborCoords={neighborCoords} places={places} adventuresHere={adventuresHere} />;
  const article = (
    <>
      <div className="mb-4 flex justify-end empty:hidden"><EntryEditor entryId={entry.id} /></div>
      {entry.role && <RoleChip role={entry.role} />}
      {isStubEntry(entry) ? <StubEntry entry={entry} /> : <CodexBody entry={entry} weight={weight} accent={atmosRgba(visual, 1)} indexEntries={indexEntries} />}
      <Statblock statblocks={entry.statblocks} />
    </>
  );

  return (
    <div
      className="min-h-screen"
      style={{
        background: `linear-gradient(180deg, ${atmosRgba(visual, 0.05)} 0, transparent 640px), var(--parchment)`,
      }}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      {/* Floating search + Map/Codex cluster (top-right). The hero's breadcrumb
          (Codex › … ›) stays at top-left; the cluster adds the search overlay
          and the Map switch this page otherwise lacks. */}
      <CodexChrome entryId={entry.id} />

      {layout === 'portrait' ? (
        <PortraitPage entry={entry} infobox={infobox}>{article}</PortraitPage>
      ) : layout === 'illustrated' ? (
        <IllustratedPage entry={entry} visual={visual} infobox={infobox}>{article}</IllustratedPage>
      ) : (
        <>
          {layout === 'full-height'
            ? <FullHeightHero entry={entry} visual={visual} />
            : <EntityHero entry={isStubEntry(entry) ? { ...entry, blurb: '' } : entry} weight={weight} visual={visual} glanceFacts={glanceFacts} />}
          <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-10 lg:grid lg:grid-cols-[minmax(0,1fr)_330px] lg:items-start">
            <main className="min-w-0">{article}</main>
            <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:overscroll-contain">
              {infobox}
              {layout && <TagLinks tags={entry.tags} />}
            </aside>
          </div>
        </>
      )}
    </div>
  );
}
