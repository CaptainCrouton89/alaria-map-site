'use client';

import { useState } from 'react';
import { AlertTriangle, Info, XCircle } from 'lucide-react';
import { MarkdownContent } from '../MarkdownContent';
import { FIELDS, splitSource, validate, type Issue } from './frontmatter';

const MECH = '<!-- mechanics -->';
const NOTES = '<!-- author-notes -->';

/** The body as the entry page shows it: author notes dropped, mechanics split off behind a toggle. */
function splitBody(body: string) {
  const ni = body.indexOf(NOTES);
  const lore = (ni < 0 ? body : body.slice(0, ni)).trim();
  const mi = lore.indexOf(MECH);
  return mi < 0 ? { lore, mechanics: '' } : { lore: lore.slice(0, mi).trim(), mechanics: lore.slice(mi + MECH.length).trim() };
}

function fmValue(fm: string, key: string): string {
  const m = new RegExp(`^${key}\\s*:\\s*(.*)$`, 'm').exec(fm);
  return m ? m[1].trim().replace(/^["']|["']$/g, '') : '';
}

/** Same MarkdownContent + codex-prose styles the entry page uses. Links to other entries are added
 *  by the build when the entry is saved, so they do not appear here. */
export function Preview({ text }: { text: string }) {
  const s = splitSource(text);
  if (!s) return <p className="p-6 text-sm text-ink-muted">Add a frontmatter block to see a preview.</p>;
  const { lore, mechanics } = splitBody(s.body);
  const name = fmValue(s.fm, 'name');
  const type = fmValue(s.fm, 'entityType');
  const blurb = fmValue(s.fm, 'blurb');
  return (
    <div className="mx-auto max-w-prose px-6 py-6">
      <p className="text-xs uppercase tracking-[0.16em] text-ink-muted">{type || 'uncategorized'}</p>
      <h1 className="mt-1 text-3xl font-semibold text-ink">{name || 'Untitled'}</h1>
      {blurb && <p className="mt-2 italic text-ink-muted">{blurb}</p>}
      <div className="codex-prose mt-6">
        <MarkdownContent content={lore} />
        {mechanics && (
          <details className="codex-mechanics mt-8 border-t border-border pt-4">
            <summary className="cursor-pointer select-none text-sm font-medium uppercase tracking-wide text-ink-muted">Game mechanics</summary>
            <div className="mt-4"><MarkdownContent content={mechanics} /></div>
          </details>
        )}
      </div>
    </div>
  );
}

const ICON = { error: XCircle, warn: AlertTriangle, info: Info } as const;
const TONE = { error: 'text-red-400', warn: 'text-gold', info: 'text-ink-muted' } as const;

export function Problems({ issues }: { issues: Issue[] }) {
  if (!issues.length) return <p className="px-4 py-3 text-xs text-ink-muted">Frontmatter looks valid.</p>;
  return (
    <ul className="space-y-1.5 px-4 py-3">
      {issues.map((i, n) => {
        const Icon = ICON[i.level];
        return (
          <li key={n} className={`flex gap-2 text-xs leading-snug ${TONE[i.level]}`}>
            <Icon className="mt-px h-3.5 w-3.5 shrink-0" aria-label={i.level} />
            <span>{i.line ? <span className="opacity-70">Line {i.line}: </span> : null}{i.message}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** The field the cursor is on, plus a browsable list of every field the compiler reads. */
export function FieldGuide({ activeKey, present }: { activeKey?: string; present: Set<string> }) {
  const [all, setAll] = useState(false);
  const active = FIELDS.find((f) => f.key === activeKey);
  return (
    <div className="px-4 py-3 text-xs">
      {active && (
        <div className="mb-3 rounded border border-gold-muted/50 bg-[var(--parchment-light)] p-3">
          <p className="font-mono text-gold">{active.key}{active.required && <span className="ml-2 font-sans text-[10px] uppercase tracking-wider text-ink-muted">required</span>}</p>
          <p className="mt-1 leading-relaxed text-ink">{active.summary}</p>
          {active.values && <p className="mt-1 leading-relaxed text-ink-muted">One of: {active.values.join(', ')}</p>}
        </div>
      )}
      <button type="button" onClick={() => setAll(!all)} className="uppercase tracking-[0.12em] text-ink-muted hover:text-gold">
        {all ? 'Hide' : 'Show'} all fields
      </button>
      {all && (
        <dl className="mt-2 space-y-2">
          {FIELDS.map((f) => (
            <div key={f.key}>
              <dt className="font-mono text-ink">{f.key}{f.required ? ' *' : ''}{!present.has(f.key) && <span className="ml-2 font-sans text-[10px] uppercase tracking-wider text-ink-muted">not set</span>}</dt>
              <dd className="leading-relaxed text-ink-muted">{f.summary}{f.values ? ` Values: ${f.values.join(', ')}.` : ''}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

export { validate };
