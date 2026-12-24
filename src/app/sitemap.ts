import type { MetadataRoute } from 'next';
import { getIndexRows } from '@/lib/seo';
import { getAllAdventures } from '@/lib/adventures-data';
import { CODEX_SECTIONS } from '@/lib/codex-sections';

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://world.alariawiki.online';
const PRIORITY: Record<string, number> = { legendary: 0.9, major: 0.8, standard: 0.6, minor: 0.4, footnote: 0.3 };

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const rows = await getIndexRows();
  return [
    { url: `${BASE}/`, priority: 1 },
    { url: `${BASE}/codex`, priority: 1 },
    ...CODEX_SECTIONS.map((s) => ({ url: `${BASE}/codex/section/${s.slug}`, priority: 0.9 })),
    { url: `${BASE}/world-map`, priority: 0.9, images: [`${BASE}/alaria-world-map.webp`] },
    { url: `${BASE}/adventures`, priority: 0.8 },
    ...getAllAdventures().flatMap((a) => [
      { url: `${BASE}/adventures/${a.slug}`, priority: 0.7 },
      ...(a.chapters ?? []).map((c) => ({ url: `${BASE}/adventures/${a.slug}/${c.slug}`, priority: 0.6 })),
    ]),
    ...rows.filter((r) => !r.thin).map((r) => ({ url: `${BASE}/codex/${r.id}`, priority: PRIORITY[r.weight ?? 'standard'] ?? 0.5 })),
  ];
}
