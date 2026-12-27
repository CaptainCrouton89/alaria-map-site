'use client';

import { useRef, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PLANES, planeOf, type PlaneId } from '@/lib/planes';

const BAR_BUTTON =
  'flex h-9 pointer-coarse:h-11 cursor-pointer items-center gap-2 rounded border border-border/40 bg-sidebar/85 px-3 text-xs text-ink-muted backdrop-blur-sm transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-gold';

function Disc({ id, className }: { id: PlaneId; className: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/planes/${id}.webp`} alt="" className={`shrink-0 rounded-full object-cover ${className}`} />;
}

interface PlanePickerProps {
  plane: PlaneId;
  open: boolean;
  setOpen: (open: boolean) => void;
  onChoose: (plane: PlaneId) => void;
  /** Called when a plane is about to be chosen, so its painting can start loading. */
  onConsider: (plane: PlaneId) => void;
}

/** Opens a list of the planes, from the highest to the lowest, with Celestia set beside the Material Plane. */
export function PlanePicker({ plane, open, setOpen, onChoose, onConsider }: PlanePickerProps) {
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && open) {
      setOpen(false);
      button.current?.focus();
      return;
    }
    const rows = [...(list.current?.querySelectorAll('button') ?? [])];
    const at = rows.indexOf(document.activeElement as HTMLButtonElement);
    const next = { ArrowDown: at + 1, ArrowUp: at < 0 ? rows.length - 1 : at - 1, Home: 0, End: rows.length - 1 }[e.key];
    if (!open || next === undefined) return;
    e.preventDefault();
    rows[(next + rows.length) % rows.length]?.focus();
  };

  const choose = (id: PlaneId) => {
    onChoose(id);
    // On a small screen the list would cover the plane it opened.
    if (window.matchMedia('(min-width: 1024px) and (min-height: 600px)').matches) return;
    setOpen(false);
    button.current?.focus();
  };

  return (
    <div className="relative" onKeyDown={onKeyDown}>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="plane-list"
        aria-label={`Planes: ${planeOf(plane).name}`}
        onClick={() => setOpen(!open)}
        className={`${BAR_BUTTON} pl-1.5`}
      >
        <Disc id={plane} className="size-6 ring-1 ring-gold-muted/70" />
        {planeOf(plane).name}
        <svg viewBox="0 0 10 6" aria-hidden className={`w-2.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>
          <path d="M1 5l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <ul
          ref={list}
          id="plane-list"
          className="absolute bottom-full left-0 [@media(max-height:500px)]:left-10 mb-2 w-64 max-h-[calc(100dvh-5rem)] pointer-fine:max-h-[calc(100dvh-7.5rem)] overflow-y-auto overscroll-contain rounded-lg border border-border/60 bg-sidebar/95 p-1.5 shadow-[0_6px_22px_rgba(0,0,0,0.5)] backdrop-blur-sm motion-safe:animate-in motion-safe:fade-in duration-150"
        >
          {PLANES.map(({ id, name, note }, i) => {
            const chosen = id === plane;
            const beside = id === 'celestia';
            return (
              <li key={id} className="relative">
                {/* The line that joins the planes, and the branch to Celestia */}
                <span aria-hidden className={`absolute left-6 w-px bg-gold-muted/40 ${i === 0 ? 'top-1/2 bottom-0' : i === PLANES.length - 1 ? 'top-0 bottom-1/2' : 'inset-y-0'}`} />
                {beside && <span aria-hidden className="absolute left-6 top-1/2 h-px w-6 bg-gold-muted/40" />}
                <button
                  type="button"
                  aria-current={chosen || undefined}
                  onClick={() => choose(id)}
                  onPointerEnter={() => onConsider(id)}
                  onFocus={() => onConsider(id)}
                  className={`relative flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-md py-1 pr-2 text-left transition-colors hover:bg-ink/8 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold ${beside ? 'pl-9' : 'pl-1.5'}`}
                >
                  <Disc id={id} className={`size-9 ring-offset-2 ring-offset-sidebar ${chosen ? 'ring-2 ring-gold' : 'ring-1 ring-gold-muted/50'}`} />
                  <span className="min-w-0">
                    <span className={`block font-display text-[13px] font-semibold leading-tight ${chosen ? 'text-gold' : 'text-ink'}`}>{name}</span>
                    <span className="block text-[11.5px] leading-snug text-ink-muted">{note}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/** Takes the place of the marker key on planes that have no pins. */
export function PlaneEntryLink({ plane }: { plane: PlaneId }) {
  const { name, entry } = planeOf(plane);
  return (
    <Link href={entry} target="_blank" rel="noopener noreferrer" aria-label={`Open the codex entry for ${name} (opens in a new tab)`} className={`${BAR_BUTTON} text-gold hover:text-[#f3dd8a]`}>
      Open entry
      <ArrowRight aria-hidden className="size-3.5" />
    </Link>
  );
}

export interface PlaneTitleState {
  plane: PlaneId;
  /** The plane is in view, so its name can fade. */
  arrived: boolean;
  failed?: boolean;
}

/** The name of the plane being entered, shown in the cloud on the way there. */
export function PlaneTitle({ title }: { title: PlaneTitleState | null }) {
  const plane = title && planeOf(title.plane);
  const pale = title && !title.failed && (title.plane === 'celestia' || title.plane === 'astral');
  return (
    <div role="status" className="pointer-events-none absolute inset-0 z-[800] flex items-center justify-center px-6 text-center">
      {plane && title && (
        <div key={`${title.plane}${title.failed ?? ''}`} className={`plane-title ${title.arrived ? 'plane-title-arrived' : ''} ${pale ? 'plane-title-pale' : ''}`}>
          <p className="font-display text-4xl font-semibold tracking-[0.08em] sm:text-6xl">{plane.name}</p>
          <p className="mt-3 text-lg italic sm:text-2xl" style={{ fontFamily: 'var(--font-serif)' }}>
            {title.failed ? 'Its map did not load. Choose it again to retry.' : plane.note}
          </p>
        </div>
      )}
    </div>
  );
}
