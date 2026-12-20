'use client';

import { Fragment } from 'react';
import { useSystem, type ReaderSystem } from './SystemProvider';

const OPTIONS: { value: ReaderSystem; label: string }[] = [
  { value: 'neutral', label: 'Neutral' },
  { value: 'dnd5e', label: 'D&D 5e' },
];

/**
 * Segmented `Neutral · D&D 5e` control in the floating codex chrome. Off by
 * default (Neutral) — mirroring the off-by-default `mechanics` <details>. Styled
 * to match the nav pills (border + parchment-light + shadow); the active segment
 * carries the gold-selected treatment.
 */
export function SystemToggle() {
  const { system, setSystem } = useSystem();
  return (
    <div
      role="group"
      aria-label="Rules system"
      title="Choose the rules layer — Neutral hides statblocks"
      className="inline-flex items-center gap-0.5 rounded-md border border-[var(--border)] bg-[var(--parchment-light)] p-0.5 shadow-md"
    >
      {OPTIONS.map((opt, i) => {
        const active = system === opt.value;
        return (
          <Fragment key={opt.value}>
            {i > 0 && (
              <span aria-hidden className="px-0.5 text-xs text-[var(--ink-muted)] select-none">
                ·
              </span>
            )}
            <button
              type="button"
              onClick={() => setSystem(opt.value)}
              aria-pressed={active}
              className={`h-7 cursor-pointer rounded px-2.5 text-xs font-medium tracking-wide transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                active
                  ? 'statblock-systemtoggle__on text-[var(--ink)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {opt.label}
            </button>
          </Fragment>
        );
      })}
    </div>
  );
}
