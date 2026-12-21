import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { AtmosphereType, CodexEntry, EntryWeight } from '@/types/codex';
import { atmosRgba, getAtmosphereVisual } from '@/lib/atmosphere';
import { getAdventureBySlug } from '@/lib/adventures-data';
import { EntityHero } from '@/components/codex/EntityHero';
import { CodexChrome } from '@/components/codex/CodexChrome';
import { AdventureBody, AdventureInfobox } from '@/components/adventures';

interface PageProps {
  params: Promise<{ slug: string }>;
}

const LENGTH_LABEL: Record<string, string> = {
  'one-shot': 'One-shot',
  short: 'Short',
  campaign: 'Campaign',
};
const CAPABILITY_LABEL: Record<string, string> = {
  fresh: 'Fresh',
  seasoned: 'Seasoned',
  veteran: 'Veteran',
};
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const adv = getAdventureBySlug(slug);
  if (!adv) return { title: 'Adventure — Alaria' };
  const title = `${adv.title} — Alaria Adventures`;
  // Spoiler-free fields only (summary, not content; the build keeps GM secrets out of these).
  return {
    title,
    description: adv.summary,
    openGraph: {
      title,
      description: adv.summary,
      images: adv.banner ? [adv.banner] : [],
    },
  };
}

export default async function AdventurePage({ params }: PageProps) {
  const { slug } = await params;
  const adv = getAdventureBySlug(slug);
  if (!adv) notFound();

  const atmosphere = (adv.atmosphere ?? 'default') as AtmosphereType;
  const visual = getAtmosphereVisual(atmosphere);
  const weight: EntryWeight = 'major';

  // Shape the adventure as a CodexEntry-like object so EntityHero can render it. Several codex
  // components read `entry.tags` unguarded, so it must never be undefined.
  const heroEntry: CodexEntry = {
    id: adv.id,
    name: adv.title,
    category: '',
    section: '',
    entityType: 'adventure',
    tags: adv.tags ?? [],
    content: adv.content,
    sourceFile: '',
    sourceHeader: '',
    blurb: adv.blurb,
    banner: adv.banner,
    bannerHeight: adv.bannerHeight,
    bannerPosition: adv.bannerPosition,
    atmosphere,
    partOf: null,
  };

  const glanceFacts = [
    { label: 'Length', value: LENGTH_LABEL[adv.length] ?? cap(adv.length) },
    ...(adv.playtime ? [{ label: 'Playtime', value: adv.playtime }] : []),
    { label: 'Party', value: adv.partyBand.size },
    { label: 'Capability', value: CAPABILITY_LABEL[adv.partyBand.capability] ?? cap(adv.partyBand.capability) },
    { label: 'Status', value: cap(adv.status) },
  ];

  return (
    <div
      className="min-h-screen"
      style={{
        background: `linear-gradient(180deg, ${atmosRgba(visual, 0.05)} 0, transparent 640px), var(--parchment)`,
      }}
    >
      <CodexChrome active="adventures" />

      <EntityHero
        entry={heroEntry}
        weight={weight}
        visual={visual}
        glanceFacts={glanceFacts}
        root={{ href: '/adventures', label: 'Adventures' }}
      />

      <div className="mx-auto flex max-w-6xl flex-col-reverse gap-10 px-6 py-10 lg:grid lg:grid-cols-[minmax(0,1fr)_330px] lg:items-start">
        <main className="min-w-0">
          <AdventureBody adventure={adv} />
        </main>
        <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:overscroll-contain">
          <AdventureInfobox adventure={adv} visual={visual} />
        </aside>
      </div>
    </div>
  );
}
