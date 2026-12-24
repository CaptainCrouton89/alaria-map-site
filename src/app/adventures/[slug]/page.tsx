import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { AtmosphereType, CodexEntry } from '@/types/codex';
import { atmosRgba, getAtmosphereVisual } from '@/lib/atmosphere';
import { getAdventureBySlug } from '@/lib/adventures-data';
import { getTagsInUse } from '@/lib/codex-data';
import { CodexChrome } from '@/components/codex/CodexChrome';
import { AdventureBody, AdventureInfobox, AdventureHero, AdventureSpecs, ChapterList } from '@/components/adventures';

interface PageProps {
  params: Promise<{ slug: string }>;
}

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
  // A tag that no codex entry carries has no tag page to link to.
  const linkedTags = await getTagsInUse(adv.tags ?? []);

  // Shape the adventure as a CodexEntry-like object so EntityHero can render it. Several codex
  // components read `entry.tags` unguarded, so it must never be undefined.
  const heroEntry: CodexEntry = {
    id: adv.id,
    name: adv.title,
    category: '',
    section: '',
    entityType: 'adventure',
    tags: linkedTags,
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

  return (
    <div
      className="min-h-screen"
      style={{
        background: `linear-gradient(180deg, ${atmosRgba(visual, 0.05)} 0, transparent 640px), var(--parchment)`,
      }}
    >
      <CodexChrome active="adventures" />

      <AdventureHero adventure={adv} heroEntry={heroEntry} visual={visual} />
      <AdventureSpecs adventure={adv} visual={visual} />
      {adv.chapters && adv.chapters.length > 0 && <ChapterList campaign={adv} chapters={adv.chapters} visual={visual} />}

      <div className="mx-auto flex max-w-6xl flex-col-reverse gap-10 px-6 py-10 lg:grid lg:grid-cols-[minmax(0,1fr)_330px] lg:items-start">
        <main className="min-w-0">
          <AdventureBody adventure={{ content: adv.content, scenes: adv.scenes, visitsResolved: adv.visitsResolved }} />
        </main>
        <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:overscroll-contain">
          <AdventureInfobox adventure={adv} linkedTags={linkedTags} visual={visual} />
        </aside>
      </div>
    </div>
  );
}
