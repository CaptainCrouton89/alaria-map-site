'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, GripHorizontal, Loader2, Move, RotateCcw, TriangleAlert } from 'lucide-react';
import type { CodexEntry } from '@/types/codex';
import type { AtmosphereVisual } from '@/lib/atmosphere';
import { useAuth } from '@/hooks/useAuth';
import { EntityImage } from './EntityImage';

const MIN_HEIGHT = 140;
const MAX_HEIGHT = 1000;
/** On narrow screens a full-height banner would crop the sides of the 16:9 art, so it shrinks to this share. */
const NARROW_SCALE = 0.74;

interface HeroFrameProps {
  entry: CodexEntry;
  visual: AtmosphereVisual;
  /** CSS background string for the dark bottom gradient overlay. */
  gradient: string;
  flourishes: boolean;
  /** Resolved initial crop position ("50% 33%") — override or default. */
  initialPosition: string;
  /** Resolved initial banner min-height (px) — override or weight default. */
  initialHeight: number;
  /** Weight-derived defaults, restored by "Reset". */
  defaultPosition: string;
  defaultHeight: number;
  /** Fill the first screen instead of using a pixel height; the banner editor then only moves the crop. */
  fullHeight?: boolean;
  /** Server-rendered overlay content (breadcrumb + title block). */
  children: React.ReactNode;
}

type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

function parsePosition(pos: string): { x: number; y: number } {
  const [x, y] = pos.trim().split(/\s+/).map(parseFloat);
  return { x: Number.isFinite(x) ? x : 50, y: Number.isFinite(y) ? y : 50 };
}

/** How many pixels of the cover-fitted image are cropped away on each axis. */
function hiddenPixels(img: HTMLImageElement): { x: number; y: number } {
  const { clientWidth: w, clientHeight: h, naturalWidth, naturalHeight } = img;
  const scale = Math.max(w / naturalWidth, h / naturalHeight);
  return { x: naturalWidth * scale - w, y: naturalHeight * scale - h };
}

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

/**
 * The full-bleed hero header. For everyone it just renders the banner image,
 * gradient, and the server-supplied overlay. For a logged-in admin it adds an
 * "Adjust banner" mode: drag the image to reposition the crop, drag the bottom
 * handle to resize, and each gesture autosaves to the entity .md frontmatter.
 */
export function HeroFrame({
  entry,
  visual,
  gradient,
  flourishes,
  initialPosition,
  initialHeight,
  defaultPosition,
  defaultHeight,
  fullHeight = false,
  children,
}: HeroFrameProps) {
  const { canEdit: isAdmin } = useAuth();
  const hasBanner = Boolean(entry.banner);

  const [editing, setEditing] = useState(false);
  const [position, setPosition] = useState(initialPosition);
  const [height, setHeight] = useState(initialHeight);
  const [status, setStatus] = useState<SaveStatus>('idle');

  const headerRef = useRef<HTMLElement>(null);
  // Latest committed values, read on pointer-up (state closures can lag a drag).
  const liveRef = useRef({ position: initialPosition, height: initialHeight });
  const dragRef = useRef<{
    mode: 'move' | 'resize';
    startClientX: number;
    startClientY: number;
    start: { x: number; y: number };
    hidden: { x: number; y: number };
    startHeight: number;
  } | null>(null);

  // Serialized, latest-wins saver so rapid drags never overlap requests.
  const savingRef = useRef(false);
  const pendingRef = useRef<{ position?: string | null; height?: number | null } | null>(null);

  const flush = useCallback(async () => {
    if (savingRef.current) return;
    const payload = pendingRef.current;
    if (!payload) return;
    pendingRef.current = null;
    savingRef.current = true;
    setStatus('saving');
    try {
      const res = await fetch('/api/codex/banner', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: entry.id, ...payload }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('saved');
    } catch {
      setStatus('error');
    } finally {
      savingRef.current = false;
      if (pendingRef.current) void flush();
    }
  }, [entry.id]);

  const save = useCallback(
    (change: { position?: string | null; height?: number | null }) => {
      pendingRef.current = { ...pendingRef.current, ...change };
      void flush();
    },
    [flush],
  );

  const beginDrag = (mode: 'move' | 'resize') => (e: React.PointerEvent) => {
    if (!editing) return;
    const img = headerRef.current?.querySelector('img');
    if (!img?.naturalWidth) return;
    e.preventDefault();
    e.stopPropagation();
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    dragRef.current = {
      mode,
      startClientX: e.clientX,
      startClientY: e.clientY,
      start: parsePosition(liveRef.current.position),
      hidden: hiddenPixels(img),
      startHeight: liveRef.current.height,
    };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    const delta = e.clientY - d.startClientY;
    if (d.mode === 'move') {
      // object-position is a share of the hidden pixels, so dividing by them keeps the image under the pointer.
      const along = (start: number, moved: number, hidden: number) =>
        hidden < 1 ? start : clamp(start - (moved / hidden) * 100, 0, 100);
      const x = along(d.start.x, e.clientX - d.startClientX, d.hidden.x);
      const y = along(d.start.y, delta, d.hidden.y);
      const next = `${x.toFixed(1)}% ${y.toFixed(1)}%`;
      liveRef.current.position = next;
      setPosition(next);
    } else {
      const h = clamp(Math.round(d.startHeight + delta), MIN_HEIGHT, MAX_HEIGHT);
      liveRef.current.height = h;
      setHeight(h);
    }
  };

  const endDrag = () => {
    const d = dragRef.current;
    if (!d) return;
    dragRef.current = null;
    // Save only what this drag changed, so moving the crop does not pin the default height.
    save(d.mode === 'move' ? { position: liveRef.current.position } : { height: liveRef.current.height });
  };

  const reset = () => {
    liveRef.current = { position: defaultPosition, height: defaultHeight };
    setPosition(defaultPosition);
    setHeight(defaultHeight);
    save({ position: null, height: null });
  };

  // Enter (save & close) / Escape (close) finish editing. Drags already autosave
  // on release, so the latest crop is persisted by the time the editor closes.
  useEffect(() => {
    if (!editing) return;
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)) return;
      if (e.key === 'Enter' || e.key === 'Escape') {
        e.preventDefault();
        setEditing(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [editing]);

  return (
    <header
      ref={headerRef}
      className={`relative flex flex-col justify-end overflow-hidden ${fullHeight ? 'hero-full' : 'border-b border-border'}`}
      style={fullHeight ? ({ '--crop': position, '--crop-phone': entry.bannerPositionPhone ?? position } as React.CSSProperties) : { minHeight: hasBanner ? `min(${height}px, max(56.25vw, ${Math.round(height * NARROW_SCALE)}px))` : `${Math.round(height * NARROW_SCALE)}px` }}
    >
      {/* Background: full-bleed banner image (sigil fallback handled inside) */}
      <div className="absolute inset-0">
        <EntityImage
          src={entry.banner}
          entry={entry}
          visual={visual}
          className="w-full h-full"
          objectPosition={fullHeight ? 'var(--hero-crop)' : position}
        />
      </div>

      {/* Dark bottom gradient so the overlay text reads clearly */}
      <div className="pointer-events-none absolute inset-0" style={{ background: gradient }} />
      {/* Top shade so the breadcrumb and nav stay readable over bright art */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24" style={{ background: 'linear-gradient(180deg, rgba(15,13,10,0.7), transparent)' }} />

      {flourishes && (
        <>
          <div className="corner-flourish corner-flourish-tl" />
          <div className="corner-flourish corner-flourish-tr" />
        </>
      )}

      {children}

      {/* ── Admin: banner crop editor ──────────────────────────────────────── */}
      {isAdmin && hasBanner && (
        <div
          className={`absolute right-3 z-40 flex flex-col items-end gap-2 ${
            editing ? 'bottom-6' : 'bottom-3'
          }`}
        >
          {!editing ? (
            <button
              onClick={() => {
                setEditing(true);
                setStatus('idle');
              }}
              className="flex items-center gap-1.5 rounded-md border border-[#4d4436] bg-[#2c2416]/90 px-2.5 py-1.5 text-xs font-medium text-[#e8e0d0] shadow-lg backdrop-blur-sm transition hover:text-[#c9a227]"
            >
              <Move className="h-3.5 w-3.5" />
              Adjust banner
            </button>
          ) : (
            <div className="w-52 rounded-lg border border-[#4d4436] bg-[#2c2416]/95 p-3 text-[#e8e0d0] shadow-xl backdrop-blur-sm">
              <p className="flex items-center gap-1.5 text-[11px] text-[#9a8f7a]">
                <GripHorizontal className="h-3.5 w-3.5" />
                {fullHeight ? 'Drag image' : 'Drag image · drag base to resize'}
              </p>
              <dl className="mt-2 flex justify-between text-xs tabular-nums">
                <div>
                  <dt className="text-[10px] uppercase tracking-wide text-[#9a8f7a]">Vertical</dt>
                  <dd>{parsePosition(position).y.toFixed(0)}%</dd>
                </div>
                {!fullHeight && (
                  <div className="text-right">
                    <dt className="text-[10px] uppercase tracking-wide text-[#9a8f7a]">Height</dt>
                    <dd>{height}px</dd>
                  </div>
                )}
              </dl>
              <div className="mt-3 flex items-center justify-between">
                <button
                  onClick={reset}
                  className="flex items-center gap-1 text-[11px] text-[#9a8f7a] transition hover:text-[#c9a227]"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
                <button
                  onClick={() => setEditing(false)}
                  className="flex items-center gap-1 rounded bg-[#c9a227] px-2.5 py-1 text-[11px] font-medium text-[#1a1612] transition hover:bg-[#d9b237]"
                >
                  Done
                  <kbd className="rounded bg-[#1a1612]/20 px-1 text-[9px] leading-none">↵</kbd>
                </button>
              </div>
              <p className="mt-2 flex items-center gap-1 text-[10px] text-[#9a8f7a]">
                {status === 'saving' && (
                  <>
                    <Loader2 className="h-3 w-3 animate-spin" /> Saving…
                  </>
                )}
                {status === 'saved' && (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" /> Saved
                  </>
                )}
                {status === 'error' && (
                  <>
                    <TriangleAlert className="h-3 w-3 text-red-400" /> Save failed
                  </>
                )}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Drag surfaces — only mounted in edit mode, above the overlay (z-10). */}
      {editing && (
        <>
          <div
            className="absolute inset-0 z-20"
            style={{ cursor: dragRef.current?.mode === 'move' ? 'grabbing' : 'grab' }}
            onPointerDown={beginDrag('move')}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          />
          {!fullHeight && <div
            className="absolute inset-x-0 bottom-0 z-30 flex h-4 items-center justify-center"
            style={{ cursor: 'ns-resize', background: 'rgba(201,162,39,0.28)' }}
            onPointerDown={beginDrag('resize')}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            <GripHorizontal className="h-3 w-3 text-[#1a1612]/70" />
          </div>}
          <div className="pointer-events-none absolute inset-0 z-30 ring-2 ring-inset ring-[#c9a227]/60" />
        </>
      )}
    </header>
  );
}
