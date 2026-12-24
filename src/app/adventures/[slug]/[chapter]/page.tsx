import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { AtmosphereType } from '@/types/codex';
import { atmosRgba, getAtmosphereVisual } from '@/lib/atmosphere';
import { getAdventureBySlug } from '@/lib/adventures-data';
import { CodexChrome } from '@/components/codex/CodexChrome';
import { AdventureBody, AdventureInfobox, AdventureHero, ChapterNav } from '@/components/adventures';

interface PageProps {
  params: Promise<{ slug: string; chapter: string }>;
}

async function findChapter(params: PageProps['params']) {
  const { slug, chapter } = await params;
  const campaign = getAdventureBySlug(slug);
  const chapters = campaign?.chapters ?? [];
  const at = chapters.findIndex((c) => c.slug === chapter);
  if (!campaign || at < 0) return null;
  return { campaign, chapter: chapters[at], previous: chapters[at - 1], next: chapters[at + 1] };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const found = await findChapter(params);
  if (!found) return { title: 'Adventure — Alaria' };
  const { campaign, chapter } = found;
  const title = `${chapter.title} — ${campaign.title} — Alaria Adventures`;
  return {
    title,
    description: chapter.summary,
    openGraph: { title, description: chapter.summary, images: campaign.banner ? [campaign.banner] : [] },
  };
}

export default async function ChapterPage({ params }: PageProps) {
  const found = await findChapter(params);
  if (!found) notFound();
  const { campaign, chapter, previous, next } = found;

  const visual = getAtmosphereVisual((campaign.atmosphere ?? 'default') as AtmosphereType);
  const page = `/adventures/${campaign.slug}/${chapter.slug}`;
  const scenes = campaign.scenes.filter((s) => s.page === page);
  const hasSidebar = chapter.visitsResolved.length > 0 || scenes.some((s) => s.coordinates);

  return (
    <div
      className="min-h-screen"
      style={{
        background: `linear-gradient(180deg, ${atmosRgba(visual, 0.05)} 0, transparent 640px), var(--parchment)`,
      }}
    >
      <CodexChrome active="adventures" />

      <AdventureHero adventure={campaign} chapter={chapter} visual={visual} />

      <div className="mx-auto flex max-w-6xl flex-col-reverse gap-10 px-6 py-10 lg:grid lg:grid-cols-[minmax(0,1fr)_330px] lg:items-start">
        <main className="min-w-0">
          {/* Scenes and names cover the whole campaign, so a lead can point into another chapter. */}
          <AdventureBody adventure={{ content: chapter.content, scenes: campaign.scenes, visitsResolved: campaign.visitsResolved }} />
          <ChapterNav campaign={campaign} previous={previous} next={next} />
        </main>
        {hasSidebar && (
          <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:overscroll-contain">
            <AdventureInfobox adventure={{ scenes, visitsResolved: chapter.visitsResolved }} visual={visual} />
          </aside>
        )}
      </div>
    </div>
  );
}
