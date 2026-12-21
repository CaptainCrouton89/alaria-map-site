'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { useSystem, type ReaderSystem } from './SystemProvider';

const OPTIONS: { value: ReaderSystem; label: string; cue: string }[] = [
  { value: 'neutral', label: 'Neutral', cue: 'Ruleset: Neutral. Creature statblocks are hidden.' },
  { value: 'dnd5e', label: 'D&D 5e', cue: 'Ruleset: D&D 5e. Statblocks show on creature entries that have one.' },
];

/**
 * Labelled ruleset choice in the floating nav. The only thing it changes is
 * whether a codex entry shows its monster statblock (see `Statblock`): Neutral
 * hides it, D&D 5e shows the 5e block. Pages with no statblock look identical
 * either way, so each change also raises a short status message.
 */
export function SystemToggle() {
  const { system, setSystem } = useSystem();
  const [cue, setCue] = useState('');
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const choose = (opt: (typeof OPTIONS)[number]) => {
    if (opt.value === system) return;
    setSystem(opt.value);
    setCue(opt.cue);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCue(''), 3500);
  };

  return (
    <div
      role="group"
      aria-label="Ruleset"
      title="Ruleset: Neutral hides creature statblocks, D&D 5e shows them on creature entries"
      className="inline-flex items-center gap-2 px-2 py-1 text-xs text-[var(--ink-muted)]"
    >
      <span className="font-medium tracking-wide">Ruleset</span>
      <span className="inline-flex items-center gap-0.5 rounded-md border border-[var(--border)] bg-[var(--parchment-light)] p-0.5">
        {OPTIONS.map((opt) => {
          const active = system === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => choose(opt)}
              aria-pressed={active}
              className={`h-6 cursor-pointer rounded px-2 text-xs font-medium tracking-wide transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                active
                  ? 'statblock-systemtoggle__on text-[var(--ink)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </span>
      {/* Portaled: the nav is a transformed box (fixed would anchor to it) and may be collapsed. */}
      {mounted &&
        createPortal(
          <div
            role="status"
            className={
              cue
                ? 'pointer-events-none fixed bottom-6 left-1/2 z-[1100] max-w-[90vw] -translate-x-1/2 rounded-md border border-[var(--gold-muted)] bg-[var(--parchment)] px-3.5 py-2 text-sm text-[var(--ink)] shadow-xl'
                : 'sr-only'
            }
          >
            {cue}
          </div>,
          document.body,
        )}
    </div>
  );
}
