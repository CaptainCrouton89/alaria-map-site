'use client';

import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, Map, Shuffle, Search } from 'lucide-react';
import type { SearchEntry } from '@/types/codex';
import { StubBadge } from '@/components/codex/StubEntry';
import { pickWanderEntry } from '@/lib/entry-stub';
import { CodexChrome } from '@/components/codex/CodexChrome';
import { EntityImage } from '@/components/codex/EntityImage';
import { Sigil } from '@/components/codex/Sigil';
import { getAtmosphereVisual } from '@/lib/atmosphere';
import { categoryVisual, entryVisual, rankResults } from '@/lib/codex-search';

// ─── constants ───────────────────────────────────────────────────────────────
// Ranking + atmosphere helpers live in @/lib/codex-search so the search overlay
// and this landing page rank and tint results identically.

const OVERVIEW_ORDER = [
  'overview-geography', 'overview-races', 'overview-creatures', 'overview-factions',
  'overview-magic', 'overview-deities', 'overview-cosmology', 'overview-history',
  'overview-personae', 'overview-artifacts',
];

/** Portal subtitles for each overview category. */
const CATEGORY_SUBTITLE: Record<string, string> = {
  geography: 'Realms, cities & wilds',
  races: 'Peoples of Alaria',
  creatures: 'Beasts & monsters',
  factions: 'Powers & orders',
  magic: 'Forces & arts',
  deities: 'Gods & the divine',
  cosmology: 'Planes & the astral',
  history: 'Ages & events',
  personae: 'Figures of note',
  artifacts: 'Relics of power',
};

// The codex landing hero — a hand-written 16:9 oil painting of Bryn, Alaria's
// awakened sun, over the flat warmth-band-to-sunless-latitudes world. (The world
// is a flat plane: walk to the edge and you wrap into Celestia, so there is no
// rim or void to show.)
const LANDING_BANNER_URL =
  'https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/codex-landing-bryn-flat/banner.webp';
const BRYN_CAPTION =
  'Bryn, the waking sun — its path across Alaria is sung by the dawn-choirs, not fixed';

// ─── sub-components ──────────────────────────────────────────────────────────

function ResultRow({ entry }: { entry: SearchEntry }) {
  const visual = entryVisual(entry);
  const [r, g, b] = visual.rgb;
  const isLegendary = entry.weight === 'legendary';
  const isMajor = entry.weight === 'major';
  const isFootnote = entry.weight === 'footnote' || entry.weight === 'minor';
  const isProminent = isLegendary || isMajor;

  const thumbSize = isLegendary ? 48 : isMajor ? 40 : isFootnote ? 26 : 36;

  return (
    <li style={{ borderBottom: '1px solid rgba(77,68,54,0.55)' }}>
      <Link
        href={`/codex/${entry.id}`}
        className="group flex items-center gap-3.5 hover:bg-gold/[0.07] transition-colors"
        style={{
          padding: isProminent ? '0.8rem 0.85rem 0.8rem 1rem' : isFootnote ? '0.45rem 0.85rem 0.45rem 1rem' : '0.6rem 0.85rem 0.6rem 1rem',
          position: 'relative',
        }}
      >
        {/* atmosphere spine */}
        <span
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: 3,
            background: `rgba(${r},${g},${b},0.85)`,
          }}
        />
        {/* banner preview (cropped square), Sigil fallback */}
        <span
          className="shrink-0 overflow-hidden rounded"
          style={{ width: thumbSize, height: thumbSize }}
        >
          <EntityImage
            src={entry.banner}
            entry={{ id: entry.id, name: entry.name, entityType: entry.entityType, tags: [] }}
            visual={visual}
            aspect="1 / 1"
          />
        </span>
        {/* text */}
        <span className="flex flex-col min-w-0 flex-1">
          <span className={`flex items-baseline gap-2 ${isFootnote ? '' : ''}`}>
            <span
              className="font-display group-hover:text-gold transition-colors"
              style={{ fontSize: isLegendary ? '1.15rem' : isFootnote ? '0.92rem' : '1rem', color: 'var(--ink)' }}
            >
              {entry.name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.12em] shrink-0" style={{ color: 'var(--ink-muted)' }}>
              {entry.entityType}
            </span>
            {entry.stub && <StubBadge />}
          </span>
          {entry.blurb && !isFootnote && (
            <span className="text-sm truncate" style={{ color: 'var(--ink-muted)' }}>{entry.blurb}</span>
          )}
          {entry.blurb && isFootnote && (
            <span className="text-[0.8rem] truncate" style={{ color: 'var(--ink-muted)', display: 'inline', marginLeft: '0.4rem' }}>{entry.blurb}</span>
          )}
        </span>
      </Link>
    </li>
  );
}

/**
 * Shared hover behaviour for the landing's image cards: lift, tighten the
 * atmosphere-tinted border, and cast a hue-matched glow. Restored on leave.
 */
// One warm gold keyline shared by every landing card; the category hue lives only
// in the top bar, the eyebrow and the hover glow, so the grid reads as one set.
const CARD_KEYLINE = 'rgba(201,162,39,0.3)';
const CARD_KEYLINE_HOVER = 'rgba(201,162,39,0.75)';

function cardHover(r: number, g: number, b: number) {
  return {
    onMouseEnter: (e: React.MouseEvent<HTMLElement>) => {
      const el = e.currentTarget;
      el.style.borderColor = CARD_KEYLINE_HOVER;
      el.style.transform = 'translateY(-3px)';
      el.style.boxShadow = `0 12px 28px -10px rgba(${r},${g},${b},0.45)`;
    },
    onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
      const el = e.currentTarget;
      el.style.borderColor = CARD_KEYLINE;
      el.style.transform = 'translateY(0)';
      el.style.boxShadow = 'none';
    },
  };
}

/** Bottom-anchored title + accent eyebrow, overlaid on a card's cover image. */
function CardCaption({
  title, eyebrow, accent, big = false,
}: { title: string; eyebrow: string; accent: string; big?: boolean }) {
  return (
    <div className="absolute bottom-0 left-0 right-0" style={{ padding: big ? '0.7rem 0.8rem' : '0.8rem 0.95rem' }}>
      <div
        className="font-display leading-tight"
        style={{ fontSize: big ? '1.12rem' : '1.3rem', color: 'var(--ink)', textShadow: '0 2px 10px rgba(0,0,0,0.95)' }}
      >
        {title}
      </div>
      <div
        className="mt-1"
        style={{ fontSize: big ? '0.66rem' : '0.72rem', textTransform: 'uppercase', letterSpacing: '0.11em', color: accent, textShadow: '0 1px 6px rgba(0,0,0,0.95)' }}
      >
        {eyebrow}
      </div>
    </div>
  );
}

// Gradient that seats the caption against the cover so text always reads.
const COVER_SCRIM = 'linear-gradient(180deg, rgba(15,13,10,0) 30%, rgba(15,13,10,0.5) 64%, rgba(15,13,10,0.93) 100%)';
// Realm cards carry two-line titles over busy art, so their scrim starts higher and is denser.
const REALM_SCRIM = 'linear-gradient(180deg, rgba(15,13,10,0.1) 10%, rgba(15,13,10,0.72) 45%, rgba(15,13,10,0.96) 100%)';

// Deterministic shuffle: the order is stable within a seed window (here, one hour)
// but reshuffles as the seed advances, so the cornerstone marquee feels different
// through the day. mulberry32 PRNG + Fisher–Yates.
function seededShuffle<T>(arr: readonly T[], seed: number): T[] {
  const out = arr.slice();
  let s = seed >>> 0;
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
  return out;
}

/**
 * Cornerstone feature card. Shows the entry's banner when one exists; these
 * marquee entries have no art yet, so the fallback is *designed* atmospheric
 * cover art (hue wash + radial glow + corner flourishes) rather than a flat
 * sigil — it reads as intentional, not broken. Title overlays the cover; the
 * blurb sits beneath.
 */
function FeatureCard({ entry }: { entry: SearchEntry }) {
  const visual = entryVisual(entry);
  const [r, g, b] = visual.rgb;
  const eyebrow = `${entry.entityType}${visual.label ? ` · ${visual.label}` : ''}`;

  return (
    <Link
      href={`/codex/${entry.id}`}
      className="group block overflow-hidden rounded-[0.55rem] border transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      style={{ borderColor: CARD_KEYLINE, background: 'var(--parchment-light)' }}
      {...cardHover(r, g, b)}
    >
      {/* cover */}
      <div className="relative overflow-hidden" style={{ height: 150 }}>
        {entry.banner ? (
          <EntityImage
            src={entry.banner}
            entry={{ id: entry.id, name: entry.name, entityType: entry.entityType, tags: [] }}
            visual={visual}
            objectPosition="50% 40%"
            className="w-full h-full transition-transform duration-[650ms] ease-out group-hover:scale-[1.06]"
          />
        ) : (
          <div className="absolute inset-0" aria-hidden>
            <div className="absolute inset-0" style={{ background: `linear-gradient(160deg, rgba(${r},${g},${b},0.2), rgba(15,13,10,0.92) 80%)` }} />
            <div className="absolute inset-0" style={{ background: `radial-gradient(70% 110% at 78% 40%, rgba(${r},${g},${b},0.22), transparent 70%)` }} />
            {/* the entry's own generated crest, large and faint, like a wax seal pressed into the cover */}
            <Sigil
              entry={{ id: entry.id, entityType: entry.entityType, tags: [] }}
              visual={visual}
              size={190}
              className="absolute -right-5 -top-5 opacity-[0.38] transition-opacity duration-500 group-hover:opacity-60"
            />
            {/* illuminated initial */}
            <span
              className="font-display absolute left-4 top-2 leading-none"
              style={{ fontSize: '3.6rem', color: 'var(--gold)', opacity: 0.8, textShadow: '0 2px 12px rgba(0,0,0,0.8)' }}
            >
              {entry.name.charAt(0)}
            </span>
            {/* inset gold frame in place of an image edge */}
            <span style={{ position: 'absolute', inset: 6, border: '1px solid rgba(201,162,39,0.28)', borderRadius: '0.3rem' }} />
          </div>
        )}
        <div className="absolute top-0 left-0 right-0" style={{ height: 2, background: `linear-gradient(90deg, rgba(${r},${g},${b},0.85), rgba(${r},${g},${b},0.05))`, zIndex: 2 }} />
        <div className="pointer-events-none absolute inset-0" style={{ background: COVER_SCRIM }} />
        <CardCaption title={entry.name} eyebrow={eyebrow} accent={`rgba(${r},${g},${b},0.95)`} big />
        {entry.stub && <StubBadge className="absolute right-2.5 top-3 z-[3] bg-parchment-dark/85" />}
      </div>
      {/* body */}
      {entry.blurb && (
        <div style={{ padding: '0.65rem 0.8rem 0.85rem' }}>
          <div
            className="text-[0.84rem] leading-[1.5]"
            style={{ color: 'var(--ink-muted)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
          >
            {entry.blurb}
          </div>
        </div>
      )}
    </Link>
  );
}

/**
 * One of the ten "realms of lore" — a banner cover card. Every overview entity
 * has a 16:9 banner, cropped to a 4:3 tile with the realm name + subtitle
 * overlaid. Hover zooms the art and lights the atmosphere-hued border.
 */
function RealmCard({ overview, wide }: { overview: SearchEntry; wide: boolean }) {
  const category = overview.category;
  const visual = categoryVisual(category);
  const [r, g, b] = visual.rgb;
  const subtitle = CATEGORY_SUBTITLE[category];
  if (subtitle === undefined) throw new Error(`No subtitle for category: ${category}`);

  return (
    <Link
      href={`/codex/${overview.id}`}
      className={`group relative block overflow-hidden rounded-[0.5rem] border transition-all aspect-[4/3] lg:aspect-auto ${wide ? 'lg:col-span-2' : ''} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold`}
      style={{ borderColor: CARD_KEYLINE, background: 'rgba(15,13,10,0.6)' }}
      {...cardHover(r, g, b)}
    >
      <div className="absolute inset-0">
        <EntityImage
          src={overview.banner}
          entry={{ id: overview.id, name: overview.name, entityType: overview.entityType, tags: [] }}
          visual={visual}
          objectPosition="50% 40%"
          className="w-full h-full transition-transform duration-[650ms] ease-out group-hover:scale-[1.07]"
        />
      </div>
      <div className="pointer-events-none absolute inset-0" style={{ background: REALM_SCRIM }} />
      <div className="absolute top-0 left-0 right-0" style={{ height: 2, background: `linear-gradient(90deg, rgba(${r},${g},${b},0.85), rgba(${r},${g},${b},0.05))` }} />
      <CardCaption title={overview.name} eyebrow={subtitle} accent={`rgba(${r},${g},${b},0.95)`} />
    </Link>
  );
}

// ─── main page ───────────────────────────────────────────────────────────────

// Cornerstone strip: a snap-scrolling row with previous/next buttons. It never moves
// on its own, so a card is never clipped mid-read; native scroll (touch, trackpad,
// keyboard focus on a card) keeps working. Each button press moves one page of
// whole cards, and the buttons grey out at the ends.
const CORNERSTONE_CSS = `
.cornerstone-strip { display: flex; gap: 0.875rem; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; padding: 0.2rem 0.1rem 0.5rem; scroll-padding-inline: 0.1rem; }
.cornerstone-strip::-webkit-scrollbar { display: none; }
.cornerstone-strip > * { flex: 0 0 100%; min-width: 0; scroll-snap-align: start; }
@media (min-width: 640px) { .cornerstone-strip > * { flex-basis: calc((100% - 0.875rem) / 2); } }
@media (min-width: 1024px) { .cornerstone-strip > * { flex-basis: calc((100% - 1.75rem) / 3); } }
@media (min-width: 1400px) { .cornerstone-strip > * { flex-basis: calc((100% - 2.625rem) / 4); } }
`;

function StripButton({ dir, disabled, onClick }: { dir: 'prev' | 'next'; disabled: boolean; onClick: () => void }) {
  const Icon = dir === 'prev' ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === 'prev' ? 'Previous cornerstones' : 'Next cornerstones'}
      className="flex h-8 w-8 items-center justify-center rounded-full border transition-colors enabled:cursor-pointer enabled:hover:bg-gold/10 enabled:hover:border-gold disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      style={{ borderColor: 'var(--gold-muted)', color: 'var(--gold)', background: 'rgba(20,17,13,0.6)' }}
    >
      <Icon size={16} />
    </button>
  );
}

function CornerstoneCarousel({ entries }: { entries: SearchEntry[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const sync = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);
  useEffect(() => {
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, [sync, entries]);

  const page = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = (card?.offsetWidth ?? 288) + 14;
    const perPage = Math.max(1, Math.round((el.clientWidth + 14) / step));
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * perPage * step, behavior: smooth ? 'smooth' : 'auto' });
  };

  return (
    <div>
      <style dangerouslySetInnerHTML={{ __html: CORNERSTONE_CSS }} />
      <div className="mb-2 flex justify-end gap-2">
        <StripButton dir="prev" disabled={edge.start} onClick={() => page(-1)} />
        <StripButton dir="next" disabled={edge.end} onClick={() => page(1)} />
      </div>
      <div ref={ref} onScroll={sync} className="cornerstone-strip" role="group" aria-label="Cornerstone entries">
        {entries.map((entry) => (
          <div key={entry.id}>
            <FeatureCard entry={entry} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CodexPage() {
  const router = useRouter();
  const [index, setIndex] = useState<SearchEntry[] | null>(null);
  // Read once on mount (lazy initializer) so render stays pure; seeds the hourly shuffle.
  const [hourSeed] = useState(() => Math.floor(Date.now() / 3_600_000));
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetch('/codex-search.json')
      .then((r) => r.json())
      .then((data: SearchEntry[]) => setIndex(data))
      .catch(() => setIndex([]));
  }, []);

  // Wander: pick a random entry on click (random in an event handler is pure-safe,
  // unlike during render) and navigate there.
  const wander = () => {
    const e = index && pickWanderEntry(index);
    if (!e) return;
    router.push(`/codex/${e.id}`);
  };

  // `q` (immediate) drives the snappy view switch hero↔results; `dq` (deferred)
  // drives the expensive filter/list render so it never blocks a keystroke.
  const q = query.trim().toLowerCase();
  const deferredQuery = useDeferredValue(query);
  const dq = deferredQuery.trim().toLowerCase();

  // Ten overview portals in canonical order
  const overviews = useMemo(() => {
    if (!index) return [];
    const byId: Record<string, SearchEntry> = Object.fromEntries(
      index.filter((e) => e.entityType === 'overview').map((e) => [e.id, e]),
    );
    return OVERVIEW_ORDER.map((id) => byId[id]).filter((e): e is SearchEntry => Boolean(e));
  }, [index]);

  // Cornerstone carousel: every legendary/major non-overview entry, shuffled into a
  // fresh order each hour (a time-of-day seed) so the marquee feels different through
  // the day. Random in a useMemo is fine here — this list only renders client-side,
  // after the index has loaded, so there is no SSR order to mismatch on hydration.
  const cornerstones = useMemo(() => {
    if (!index) return [];
    const pool = index.filter(
      (e) => e.entityType !== 'overview' && (e.weight === 'legendary' || e.weight === 'major'),
    );
    // Cap the marquee at a rotating subset so the loop stays watchable and the
    // DOM stays light; the hourly reseed cycles different cornerstones through the day.
    return seededShuffle(pool, hourSeed).slice(0, 24);
  }, [index, hourSeed]);

  const results = useMemo(() => {
    if (!index) return [];
    return rankResults(index, dq, 200);
  }, [index, dq]);

  const bannerVisual = getAtmosphereVisual('water');

  return (
    <div
      className="min-h-screen"
      style={{ background: 'var(--parchment)', color: 'var(--ink)', fontFamily: 'var(--sans)' }}
    >
      {/* Floating search + Map/Codex cluster (top-right), shared across codex pages */}
      <CodexChrome />

      {/* ════════════════ PERSISTENT SEARCH SHELL ════════════════ */}
      {/* A single, always-mounted <input> lives here. Hero decoration mounts and
          unmounts around it via {!q && …}, but the input keeps a stable position
          in the React tree (shell → content → box → input), so it never loses
          focus when the first keystroke flips the view from hero to results. */}
      <div
        className={q ? 'max-w-3xl mx-auto px-4 sm:px-6' : ''}
        style={
          q
            ? { paddingTop: '4.5rem' }
            : { position: 'relative', height: 460, overflow: 'hidden' }
        }
      >
        {/* hero backdrop — image, overlay, corner flourishes (no-query only) */}
        {!q && (
          <>
            <div style={{ position: 'absolute', inset: 0 }}>
              <EntityImage
                src={LANDING_BANNER_URL}
                entry={{ id: 'codex-landing', name: 'The Codex of Alaria', entityType: 'plane', tags: [] }}
                visual={bannerVisual}
                objectPosition="50% 45%"
                className="w-full h-full"
              />
            </div>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(ellipse at center, rgba(15,13,10,0.5) 15%, rgba(15,13,10,0.9) 100%)',
                zIndex: 2,
              }}
            />
            <span
              style={{
                position: 'absolute', top: 0, left: 0, width: '2.5rem', height: '2.5rem',
                borderTop: '2px solid rgba(201,162,39,0.3)', borderLeft: '2px solid rgba(201,162,39,0.3)', zIndex: 3,
              }}
            />
            <span
              style={{
                position: 'absolute', top: 0, right: 0, width: '2.5rem', height: '2.5rem',
                borderTop: '2px solid rgba(201,162,39,0.3)', borderRight: '2px solid rgba(201,162,39,0.3)', zIndex: 3,
              }}
            />
          </>
        )}

        {/* content wrapper — ALWAYS rendered so the input keeps its tree slot */}
        <div
          style={
            q
              ? undefined
              : {
                  position: 'absolute', inset: 0, zIndex: 4,
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
                  padding: '0 1.25rem',
                }
          }
        >
          {/* hero heading (no-query only) */}
          {!q && (
            <>
              <div className="flex items-center gap-3 mb-3" style={{ color: 'var(--gold-muted)' }} aria-hidden>
                <span style={{ height: 1, width: '3rem', background: 'linear-gradient(90deg, transparent, var(--gold-muted))' }} />
                <span style={{ color: 'var(--gold)' }}>❧</span>
                <span style={{ height: 1, width: '3rem', background: 'linear-gradient(270deg, transparent, var(--gold-muted))' }} />
              </div>
              <h1
                className="font-display font-semibold"
                style={{ fontSize: 'clamp(1.6rem, 4vw, 2.5rem)', letterSpacing: '0.02em', textShadow: '0 2px 4px rgba(0,0,0,0.98), 0 2px 24px rgba(0,0,0,0.9)', color: 'var(--ink)' }}
              >
                The Codex of Alaria
              </h1>
              <p style={{ fontSize: '0.9rem', margin: '0.35rem 0 0.9rem', textShadow: '0 1px 3px rgba(0,0,0,0.98), 0 1px 10px rgba(0,0,0,0.85)', color: 'var(--ink-muted)' }}>
                Search the world, then travel by its connections.
              </p>
            </>
          )}

          {/* THE single search box — stable position across query states */}
          <div
            className="flex items-center gap-2 transition-[border-color,box-shadow] duration-150 focus-within:border-gold focus-within:shadow-[0_0_0_3px_rgba(201,162,39,0.18)]"
            style={{
              textAlign: 'left',
              width: q ? '100%' : 'min(36rem, 90%)',
              padding: '0.7rem 0.9rem',
              borderRadius: '0.4rem',
              background: q ? 'rgba(20,17,13,0.55)' : 'rgba(20,17,13,0.6)',
              borderWidth: 1,
              borderStyle: 'solid',
              borderColor: 'var(--gold-muted)',
            }}
          >
            <Search className="shrink-0" size={18} style={{ color: 'var(--ink-muted)' }} />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search places, powers, people…"
              aria-label="Search the codex"
              style={{
                all: 'unset',
                flex: 1,
                color: 'var(--ink)',
                fontFamily: 'var(--display)',
                fontSize: '1rem',
                letterSpacing: '0.02em',
              }}
            />
          </div>

          {/* quick links (no-query only) */}
          {!q && (
            <div className="flex items-center gap-5 mt-2.5" style={{ fontSize: '0.8rem', textShadow: '0 1px 3px rgba(0,0,0,0.98), 0 1px 8px rgba(0,0,0,0.85)' }}>
              <Link
                href="/"
                className="flex items-center gap-1.5 transition-opacity hover:opacity-80 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold"
                style={{ color: 'var(--gold)', borderBottom: '1px solid var(--gold-muted)' }}
              >
                <Map size={12} />
                Open the world map
              </Link>
              <button
                type="button"
                onClick={wander}
                className="flex items-center gap-1.5 cursor-pointer bg-transparent p-0 transition-opacity hover:opacity-80 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold"
                style={{ color: 'var(--gold)', borderBottom: '1px solid var(--gold-muted)' }}
              >
                <Shuffle size={12} />
                Wander to a random entry
              </button>
            </div>
          )}
        </div>

        {/* caption (no-query only) */}
        {!q && (
          <div
            style={{
              position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 5,
              fontFamily: 'ui-monospace, monospace', fontSize: '0.65rem',
              color: 'rgba(232,224,208,0.7)',
              background: 'linear-gradient(transparent, rgba(0,0,0,0.5))',
              padding: '0.55rem 1rem 0.35rem',
            }}
          >
            {BRYN_CAPTION}
          </div>
        )}
      </div>

      {/* ════════════════ SEARCH RESULTS ════════════════ */}
      {q && (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
          {!index ? (
            <p className="text-center" style={{ color: 'var(--ink-muted)' }}>Loading the archive…</p>
          ) : (
            <>
              <p className="text-xs uppercase mb-4" style={{ letterSpacing: '0.14em', color: 'var(--ink-muted)' }}>
                {`${results.length}${results.length === 200 ? '+' : ''} result${results.length === 1 ? '' : 's'}`}
              </p>
              <ul
                className="flex flex-col overflow-hidden rounded-[0.4rem]"
                style={{
                  border: '1px solid var(--border)',
                  background: 'rgba(44,36,22,0.35)',
                }}
              >
                {results.map((entry) => (
                  <ResultRow key={entry.id} entry={entry} />
                ))}
                {results.length === 0 && (
                  <li className="px-4 py-8 text-center" style={{ color: 'var(--ink-muted)' }}>
                    No entries match &ldquo;{query}&rdquo;.
                  </li>
                )}
              </ul>
            </>
          )}
        </div>
      )}

      {/* ════════════════ NO-QUERY LANDING CONTENT ════════════════ */}
      {!q && (
        <div style={{ padding: '1.6rem 1.4rem 3rem', maxWidth: '72rem', margin: '0 auto' }}>
          {!index ? (
            <p className="text-center py-8" style={{ color: 'var(--ink-muted)' }}>Loading the archive…</p>
          ) : (
            <>
              {/* ── Begin with — the cornerstones ── */}
              {cornerstones.length > 0 && (
                <section className="mb-8">
                  <p
                    className="mb-3"
                    style={{ fontSize: '0.66rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--ink-muted)' }}
                  >
                    Begin with — the cornerstones
                  </p>
                  <CornerstoneCarousel entries={cornerstones} />
                </section>
              )}

              {/* ── Browse the world ── */}
              {overviews.length > 0 && (
                <section>
                  <p
                    className="mb-3"
                    style={{ fontSize: '0.66rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--ink-muted)' }}
                  >
                    Browse the world — ten realms of lore
                  </p>
                  {/* 2 columns on small screens (5 even rows), 4 from lg. Ten does not
                      divide by 4, so the last two cards each span two columns and
                      fill the final row. */}
                  <div className="grid gap-4 grid-cols-2 lg:grid-cols-4 lg:auto-rows-[11.5rem]">
                    {overviews.map((o, i) => (
                      <RealmCard key={o.id} overview={o} wide={i >= overviews.length - 2 && overviews.length % 4 === 2} />
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
