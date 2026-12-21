import type { Metadata } from 'next';
import type { SearchEntry } from '@/types/codex';
import { getSearchIndex } from '@/lib/codex-index';
import { CodexHome } from './CodexHome';

export const metadata: Metadata = {
  title: { absolute: 'The Codex of Alaria' },
  description:
    'The encyclopedia of Alaria: its realms, peoples, gods, history, creatures and factions, with an interactive map of the whole world.',
  alternates: { canonical: '/codex' },
};

// Always read the live index (D1 in production), so new entries appear without a redeploy.
export const dynamic = 'force-dynamic';

const OVERVIEW_ORDER = [
  'overview-geography', 'overview-races', 'overview-creatures', 'overview-factions',
  'overview-magic', 'overview-deities', 'overview-cosmology', 'overview-history',
  'overview-personae', 'overview-artifacts',
];

const CORNERSTONE_COUNT = 24;

/** Cornerstones rotate hourly: a stable order within the hour, a new one the next. */
function hourlyPick<T>(arr: readonly T[], n: number): T[] {
  const out = arr.slice();
  let s = Math.floor(Date.now() / 3_600_000) >>> 0;
  const rand = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out.slice(0, n);
}

export default async function CodexPage() {
  const index = await getSearchIndex();
  const byId = new Map(index.map((e) => [e.id, e]));
  const overviews = OVERVIEW_ORDER.map((id) => byId.get(id)).filter((e): e is SearchEntry => Boolean(e));
  const cornerstones = hourlyPick(
    index.filter((e) => e.entityType !== 'overview' && (e.weight === 'legendary' || e.weight === 'major')),
    CORNERSTONE_COUNT,
  );
  return <CodexHome overviews={overviews} cornerstones={cornerstones} />;
}
