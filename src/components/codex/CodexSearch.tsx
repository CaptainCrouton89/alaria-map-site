'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Shuffle, X } from 'lucide-react';
import type { SearchEntry } from '@/types/codex';
import { StubBadge } from './StubEntry';
import { pickWanderEntry } from '@/lib/entry-stub';
import { entryVisual, matchContext, rankResults, type MatchContext } from '@/lib/codex-search';
import { EntitySeal } from '@/components/codex/EntitySeal';

interface CodexSearchProps {
  open: boolean;
  onClose: () => void;
}

const MAX_RESULTS = 50;

// ── module-level index cache ─────────────────────────────────────────────────
// The whole codex search index (public/codex-search.json) is ~800KB, so we fetch
// it once and share it across every place the palette opens. The landing page
// fetches the same file, so by the time the palette opens there it's usually
// already in the browser's HTTP cache too.
let cachedIndex: SearchEntry[] | null = null;
let inflight: Promise<SearchEntry[]> | null = null;

function loadIndex(): Promise<SearchEntry[]> {
  if (cachedIndex) return Promise.resolve(cachedIndex);
  if (!inflight) {
    inflight = fetch('/codex-search.json')
      .then((r) => r.json())
      .then((data: SearchEntry[]) => {
        cachedIndex = data;
        return data;
      })
      .catch(() => {
        inflight = null; // allow a retry on the next open
        return [];
      });
  }
  return inflight;
}

export function CodexSearch({ open, onClose }: CodexSearchProps) {
  const router = useRouter();
  const [index, setIndex] = useState<SearchEntry[] | null>(cachedIndex);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevQuery, setPrevQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // A native modal dialog keeps Tab inside it and returns focus to the opener when it closes.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    else if (!open && d.open) d.close();
  }, [open]);

  // Load the index the first time the palette opens; focus the field every open.
  useEffect(() => {
    if (!open) return;
    if (!index) loadIndex().then(setIndex);
    inputRef.current?.focus();
    inputRef.current?.select();
  }, [open, index]);

  // Lock body scroll while the palette is up so the page behind it doesn't move.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const results = useMemo(
    () => (index ? rankResults(index, query, MAX_RESULTS) : []),
    [index, query],
  );

  // Reset the highlight to the first row whenever the query changes. Adjusting
  // state during render (the React-recommended pattern for deriving state from a
  // prior value) keeps activeIndex in range without a cascading effect.
  if (query !== prevQuery) {
    setPrevQuery(query);
    setActiveIndex(0);
  }

  // Scroll the highlighted row into view as the user arrows through.
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>('[data-active="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  // Escape closes from anywhere (input focused or not), before other handlers see it.
  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      e.stopPropagation();
      setQuery('');
      setActiveIndex(0);
      onClose();
    };
    window.addEventListener('keydown', onEsc, true);
    return () => window.removeEventListener('keydown', onEsc, true);
  }, [open, onClose]);

  const close = () => {
    setQuery('');
    setActiveIndex(0);
    onClose();
  };

  const go = (id: string) => {
    router.push(`/codex/${id}`);
    close();
  };

  const wander = () => {
    const e = index && pickWanderEntry(index);
    if (e) go(e.id);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (e.shiftKey) {
        wander();
        return;
      }
      const choice = results[activeIndex];
      if (choice) go(choice.id);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search the Codex"
      onCancel={(e) => e.preventDefault()}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none items-start justify-center bg-transparent p-0 pt-[8vh] px-4 text-inherit open:flex backdrop:bg-transparent"
      onMouseDown={close}
    >
      {open && (<>
      {/* Backdrop */}
      <div className="absolute inset-0" style={{ background: 'rgba(15,13,10,0.55)', backdropFilter: 'blur(3px)' }} />

      {/* Palette */}
      <div
        className="relative w-[760px] max-w-[calc(100vw-2rem)] rounded-lg overflow-hidden flex flex-col"
        style={{
          background: 'var(--parchment-light)',
          border: '1px solid var(--gold-muted)',
          boxShadow: '0 24px 64px rgba(0,0,0,0.6), inset 0 0 0 1px rgba(201,162,39,0.12)',
          maxHeight: '84vh',
        }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        {/* Search field */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b" style={{ borderColor: 'var(--border)' }}>
          <Search className="w-5 h-5 shrink-0" style={{ color: 'var(--gold-muted)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search the Codex — places, powers, people…"
            aria-label="Search the Codex"
            className="flex-1 bg-transparent outline-none text-lg font-display placeholder:text-ink-muted"
            style={{ color: 'var(--ink)', letterSpacing: '0.01em' }}
          />
          <button
            type="button"
            onClick={close}
            aria-label="Close search"
            title="Close (Esc)"
            className="inline-flex items-center gap-1.5 shrink-0 rounded-md px-1.5 py-1 cursor-pointer transition-colors hover:bg-[rgba(232,224,208,0.1)] outline-none focus-visible:ring-2 focus-visible:ring-ring"
            style={{ color: 'var(--ink-muted)' }}
          >
            <kbd className="hidden sm:inline font-mono text-[10px] px-1.5 py-0.5 rounded" style={{ background: 'rgba(232,224,208,0.08)', border: '1px solid var(--border)' }}>
              esc
            </kbd>
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results / states */}
        {!index ? (
          <div className="px-4 py-8 text-center text-sm" style={{ color: 'var(--ink-muted)' }}>
            Opening the archive…
          </div>
        ) : !query.trim() ? (
          <div className="px-4 py-7 text-center text-sm" style={{ color: 'var(--ink-muted)' }}>
            Type to search the world of Alaria.
            <div className="mt-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
              Press <Kbd>⇧</Kbd> <Kbd>↵</Kbd> to wander to a random entry.
            </div>
          </div>
        ) : results.length === 0 ? (
          <div className="px-4 py-8 text-center text-sm italic" style={{ color: 'var(--ink-muted)' }}>
            No entries match &ldquo;{query.trim()}&rdquo;.
          </div>
        ) : (
          <ul ref={listRef} className="overflow-y-auto py-1" style={{ minHeight: 0 }}>
            {results.map((entry, i) => (
              <ResultRow
                key={entry.id}
                entry={entry}
                query={query}
                active={i === activeIndex}
                onActivate={() => setActiveIndex(i)}
                onSelect={() => go(entry.id)}
              />
            ))}
          </ul>
        )}

        {/* Footer hints */}
        <div
          className="flex items-center justify-between gap-3 px-4 py-2 text-[11px] border-t"
          style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)', background: 'rgba(15,13,10,0.25)' }}
        >
          <span className="flex items-center gap-3">
            <span><Kbd>↑</Kbd><Kbd>↓</Kbd> navigate</span>
            <span><Kbd>↵</Kbd> open</span>
          </span>
          <button
            type="button"
            onClick={wander}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-gold cursor-pointer"
          >
            <Shuffle className="w-3 h-3" />
            Wander <Kbd>⇧</Kbd><Kbd>↵</Kbd>
          </button>
        </div>
      </div>
      </>)}
    </dialog>
  );
}

// ── sub-components ────────────────────────────────────────────────────────────

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd
      className="font-mono text-[10px] px-1 py-0.5 rounded mx-0.5"
      style={{ background: 'rgba(232,224,208,0.08)', border: '1px solid var(--border)' }}
    >
      {children}
    </kbd>
  );
}

function ResultRow({
  entry,
  query,
  active,
  onActivate,
  onSelect,
}: {
  entry: SearchEntry;
  query: string;
  active: boolean;
  onActivate: () => void;
  onSelect: () => void;
}) {
  const visual = entryVisual(entry);
  const [r, g, b] = visual.rgb;
  const ctx = matchContext(entry, query);
  return (
    <li data-active={active}>
      <button
        type="button"
        onMouseEnter={onActivate}
        onClick={onSelect}
        aria-current={active || undefined}
        className="group w-full flex items-start gap-3 pl-5 pr-4 py-3 text-left transition-colors cursor-pointer relative"
        style={{
          background: active ? `rgba(${r},${g},${b},0.2)` : 'transparent',
          boxShadow: active ? `inset 0 0 0 1px rgba(${r},${g},${b},0.55)` : undefined,
        }}
      >
        {/* atmosphere spine */}
        <span
          aria-hidden
          className="absolute left-0 top-0 bottom-0"
          style={{ width: active ? 5 : 3, background: `rgba(${r},${g},${b},${active ? 1 : 0.6})` }}
        />
        <EntitySeal entry={{ entityType: entry.entityType, tags: [] }} visual={visual} size="sm" />
        <span className="flex flex-col min-w-0 flex-1">
          <span className="flex items-baseline gap-2">
            <span
              className="font-display truncate transition-colors"
              style={{ fontSize: '1rem', color: active ? 'var(--gold)' : 'var(--ink)' }}
            >
              <Highlight text={entry.name} query={query} />
            </span>
            <span className="text-[10px] uppercase tracking-[0.12em] shrink-0" style={{ color: 'var(--ink-muted)' }}>
              {entry.entityType}
            </span>
            {entry.stub && <StubBadge />}
          </span>
          {ctx ? (
            <span className="text-sm leading-snug line-clamp-2 mt-0.5" style={{ color: 'var(--ink)', opacity: 0.88 }}>
              <span className="text-[10px] uppercase tracking-[0.12em] mr-1.5" style={{ color: 'var(--gold-muted)' }}>
                {ctx.label}
              </span>
              <Marked ctx={ctx} />
            </span>
          ) : (
            entry.blurb && (
              <span className="text-sm leading-snug line-clamp-2 mt-0.5" style={{ color: 'var(--ink)', opacity: 0.88 }}>
                {entry.blurb}
              </span>
            )
          )}
        </span>
      </button>
    </li>
  );
}

const MARK_STYLE = { background: 'rgba(201,162,39,0.28)', color: 'var(--gold)', borderRadius: 2, padding: '0 1px' } as const;

function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim().toLowerCase();
  const i = q ? text.toLowerCase().indexOf(q) : -1;
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark style={MARK_STYLE}>{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

function Marked({ ctx }: { ctx: MatchContext }) {
  return (
    <>
      {ctx.text.slice(0, ctx.at)}
      <mark style={MARK_STYLE}>{ctx.text.slice(ctx.at, ctx.at + ctx.len)}</mark>
      {ctx.text.slice(ctx.at + ctx.len)}
    </>
  );
}
