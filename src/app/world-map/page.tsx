import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PrimaryNav } from '@/components/PrimaryNav';

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://world.alariawiki.online';
const IMAGE_URL = `${BASE}/alaria-world-map.webp`;
const TITLE = 'Map of Alaria — the world of Heart Rush';
const ALT =
  'Illustrated fantasy map of the whole world of Alaria, showing its realms, mountains, seas, forests and cities, from the Heart Rush tabletop roleplaying game.';
const CAPTION = 'The world of Alaria, shown whole. Open the interactive map to zoom in and explore every realm and city.';
const DESCRIPTION =
  'A large illustrated map of Alaria, the original fantasy world of the Heart Rush tabletop roleplaying game, with its realms, cities, seas and wilds.';

export const metadata: Metadata = {
  title: 'Map of Alaria',
  description: DESCRIPTION,
  alternates: { canonical: `${BASE}/world-map` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${BASE}/world-map`, images: [{ url: IMAGE_URL, width: 2048, height: 2048, alt: ALT }] },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ImageObject',
  contentUrl: IMAGE_URL,
  url: `${BASE}/world-map`,
  name: TITLE,
  description: ALT,
  caption: CAPTION,
  width: 2048,
  height: 2048,
  encodingFormat: 'image/webp',
  representativeOfPage: true,
  creditText: 'The Codex of Alaria',
  acquireLicensePage: `${BASE}/buy`,
};

export default function WorldMapPage() {
  return (
    <div className="min-h-screen w-full bg-parchment text-ink">
      <PrimaryNav active="map" />
      <main className="mx-auto w-full max-w-4xl px-5 pb-16 pt-20 sm:px-8">
        <h1 className="font-display text-3xl font-semibold leading-tight text-balance">Map of Alaria</h1>
        <p className="mt-3 text-base leading-relaxed text-ink-muted text-pretty">
          Alaria is the original fantasy world of the Heart Rush tabletop roleplaying game: a flat world of
          sprawling realms, ancient cities, strange peoples, gods and wild places, where a traveller who
          walks far enough wraps around into Celestia. This map shows the whole of it. Every realm, city and
          landmark on it has an entry in the Codex of Alaria.
        </p>
        <figure className="m-0 mt-6">
          <div className="overflow-hidden rounded-xl border border-border bg-[var(--parchment-dark)] shadow-md">
            <Image src="/alaria-world-map.webp" alt={ALT} width={2048} height={2048} priority sizes="(min-width: 896px) 832px, 100vw" className="block h-auto w-full" />
          </div>
          <figcaption className="mt-2 text-sm text-ink-muted text-pretty">{CAPTION}</figcaption>
        </figure>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link href="/" className="text-gold hover:text-[#f3dd8a] transition-colors">Open the interactive map →</Link>
          <Link href="/codex" className="text-gold hover:text-[#f3dd8a] transition-colors">Browse the Codex →</Link>
          <Link href="/buy" className="text-gold hover:text-[#f3dd8a] transition-colors">Get the full-resolution map →</Link>
        </div>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
