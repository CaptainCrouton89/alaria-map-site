'use client';

import { useEffect, useMemo, useState } from 'react';
import type { AdventureSearchEntry } from '@/types/adventure';
import { CodexChrome } from '@/components/codex/CodexChrome';
import { AdventureCard, AdventureFeature } from '@/components/adventures';

export default function AdventuresPage() {
  const [index, setIndex] = useState<AdventureSearchEntry[] | null>(null);

  useEffect(() => {
    fetch('/adventures-search.json')
      .then((r) => r.json())
      .then((data: AdventureSearchEntry[]) => setIndex(data))
      .catch(() => setIndex([]));
  }, []);

  // Hide drafts; show playtest + published (the lone MVP adventure is `playtest`). In dev,
  // show everything so unfinished drafts are still reachable while authoring.
  const visible = useMemo(() => {
    if (!index) return [];
    const showAll = process.env.NODE_ENV !== 'production';
    return index.filter((a) => showAll || a.status !== 'draft');
  }, [index]);

  return (
    <div
      className="min-h-screen"
      style={{ background: `linear-gradient(180deg, rgba(201,162,39,0.05) 0, transparent 520px), var(--parchment)` }}
    >
      {/* Floating search + Map/Codex/Adventures cluster, shared across codex surfaces */}
      <CodexChrome active="adventures" />

      <div className="mx-auto max-w-6xl px-4 pt-16 pb-12 sm:px-6 sm:pt-28 md:pt-20 sm:pb-14">
        {/* Title block — mirrors the codex tag page's header */}
        <div className="mb-4 text-center sm:mb-6">
          <h1 className="mb-2 font-display text-3xl font-semibold text-ink sm:text-4xl">Adventures of Alaria</h1>
          <p className="text-base text-ink-muted">
            Runnable, rules-agnostic scenarios<span className="hidden sm:inline"> — each set among the people and places of the codex</span>.
          </p>
        </div>

        {!index ? (
          <p className="py-8 text-center text-ink-muted">Loading the archive…</p>
        ) : visible.length === 0 ? (
          <p className="py-8 text-center text-ink-muted">No adventures published yet — check back soon.</p>
        ) : (
          <div className="flex flex-col gap-6 sm:gap-8">
            <AdventureFeature adventure={visible[0]} />
            {visible.length > 1 && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                {visible.slice(1).map((adventure) => (
                  <AdventureCard key={adventure.id} adventure={adventure} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
