import Link from 'next/link';
import type { CodexEntry } from '@/types/codex';
import type { AtmosphereVisual } from '@/lib/atmosphere';
import { Breadcrumb, typeLabel } from './EntityHero';
import { HeroFrame } from './HeroFrame';

/** Shade behind the breadcrumb, then a fade from the painting into the page so the text starts without a hard edge. */
const FULL_HEIGHT_GRADIENT =
  'linear-gradient(rgba(15,13,10,0.75), transparent 20%), linear-gradient(transparent 48%, color-mix(in srgb, var(--parchment) 80%, transparent) 78%, var(--parchment))';

/** `layout: full-height` — the banner fills the first screen with the title centred at its foot. */
export function FullHeightHero({ entry, visual }: { entry: CodexEntry; visual: AtmosphereVisual }) {
  return (
    <HeroFrame
      entry={entry}
      visual={visual}
      gradient={FULL_HEIGHT_GRADIENT}
      flourishes={false}
      fullHeight
      initialPosition={entry.bannerPosition ?? '50% 33%'}
      defaultPosition="50% 33%"
      initialHeight={0}
      defaultHeight={0}
    >
      <div className="absolute inset-x-0 top-0 z-10 mx-auto max-w-6xl px-6 pt-14 sm:pt-5">
        <Breadcrumb entry={entry} />
      </div>
      <div className="relative z-10 px-6 pb-14 text-center">
        <h1
          className="font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1.08] text-ink text-balance break-words"
          style={{ textShadow: '0 2px 20px #000' }}
        >
          {entry.name}
        </h1>
        {entry.blurb && (
          <p className="mx-auto mt-4 max-w-[40rem] font-serif text-lg italic leading-snug text-ink text-pretty sm:text-[1.3rem]" style={{ textShadow: '0 1px 10px #000' }}>
            &ldquo;{entry.blurb}&rdquo;
          </p>
        )}
      </div>
    </HeroFrame>
  );
}

/** `layout: illustrated` — a wide banner, then one centred column whose pictures run wider than the text. */
export function IllustratedPage({ entry, visual, infobox, children }: { entry: CodexEntry; visual: AtmosphereVisual; infobox: React.ReactNode; children: React.ReactNode }) {
  return (
    <>
      <HeroFrame
        entry={entry}
        visual={visual}
        gradient="linear-gradient(rgba(15,13,10,0.75), transparent 20%, transparent 40%, rgba(15,13,10,0.93))"
        flourishes={false}
        initialPosition={entry.bannerPosition ?? '50% 45%'}
        defaultPosition="50% 45%"
        initialHeight={entry.bannerHeight ?? 540}
        defaultHeight={540}
      >
        <div className="absolute inset-x-0 top-0 z-10 mx-auto max-w-6xl px-6 pt-14 sm:pt-5">
          <Breadcrumb entry={entry} />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-[67rem] px-6 pb-8 pt-36">
          <h1 className="font-display text-[clamp(2.2rem,4.5vw,3.5rem)] font-semibold leading-[1.08] text-ink break-words" style={{ textShadow: '0 2px 16px rgba(0,0,0,0.95)' }}>
            {entry.name}
          </h1>
          {entry.blurb && (
            <p className="mt-4 max-w-[40rem] font-serif text-lg italic leading-snug text-ink text-pretty sm:text-[1.3rem]" style={{ textShadow: '0 1px 10px rgba(0,0,0,0.95)' }}>
              &ldquo;{entry.blurb}&rdquo;
            </p>
          )}
        </div>
      </HeroFrame>
      <div className="illustrated-page mx-auto max-w-[67rem] px-6 py-12">
        <main>{children}</main>
        <aside className="mx-auto mt-10 max-w-[42rem]">
          {infobox}
          <TagLinks tags={entry.tags} />
        </aside>
      </div>
    </>
  );
}

/** `layout: portrait` — an upright banner beside the text; above the title on narrow screens. */
export function PortraitPage({ entry, infobox, children }: { entry: CodexEntry; infobox: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-[76rem] px-6 pb-12 pt-14 sm:pt-5">
      <Breadcrumb entry={entry} />
      <div className="portrait-page">
        <img src={entry.banner} alt={entry.name} className="portrait-page__image" style={{ objectPosition: entry.bannerPosition }} />
        <main className="portrait-page__text">
          <p className="mb-2.5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-gold">{typeLabel(entry)}</p>
          <h1 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.08] text-ink break-words">{entry.name}</h1>
          {entry.blurb && (
            <p className="mt-4 max-w-[40rem] font-serif text-lg italic leading-snug text-ink text-pretty sm:text-[1.3rem]">&ldquo;{entry.blurb}&rdquo;</p>
          )}
          <div className="mt-9 border-t border-border pt-8">{children}</div>
        </main>
        <aside className="portrait-page__facts">
          {infobox}
          <TagLinks tags={entry.tags} />
        </aside>
      </div>
    </div>
  );
}

export function TagLinks({ tags }: { tags: string[] }) {
  if (!tags.length) return null;
  return (
    <ul aria-label="Tags" className="mt-4 flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li key={tag}>
          <Link
            href={`/codex/tag/${encodeURIComponent(tag)}`}
            className="block rounded-sm border border-border px-2 py-0.5 text-xs text-ink-muted transition-colors hover:border-gold-muted hover:text-gold"
          >
            {tag}
          </Link>
        </li>
      ))}
    </ul>
  );
}
