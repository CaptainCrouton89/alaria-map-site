'use client';

import { useEffect, useRef, useState } from 'react';
import { Pencil, X } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { FieldGuide, Preview, Problems, validate } from './entry-editor/EditorPanes';
import { joinSource, splitSource } from './entry-editor/frontmatter';

// Comfortable source text: 14px, 1.7 line height, tab-sized, wraps instead of scrolling sideways.
const FIELD = 'resize-none bg-transparent font-mono text-[14px] leading-[1.7] tracking-normal outline-none focus-visible:bg-[var(--parchment-dark)]/40 whitespace-pre-wrap break-words [tab-size:2]';

/**
 * Admin-only editor for one codex entry's source file (frontmatter + markdown).
 * Shows an "Edit entry" button to signed-in admins; opens a full-screen editor.
 */
export function EntryEditor({ entryId }: { entryId: string }) {
  const { canEdit } = useAuth();
  const [open, setOpen] = useState(false);
  const openerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // A native modal dialog moves focus in and keeps Tab inside; closing hands it back to the opener.
  useEffect(() => {
    if (!open) return;
    const opener = openerRef.current;
    dialogRef.current?.showModal();
    return () => opener?.focus();
  }, [open]);
  const [text, setText] = useState('');
  const [original, setOriginal] = useState('');
  const [sha, setSha] = useState<string | undefined>();
  const [mode, setMode] = useState<'guided' | 'raw'>('guided');
  const [pane, setPane] = useState<'edit' | 'preview'>('edit');
  const [activeKey, setActiveKey] = useState<string | undefined>();
  const [status, setStatus] = useState<{ kind: 'idle' | 'loading' | 'saving' | 'saved' | 'error'; msg?: string }>({ kind: 'idle' });

  useEffect(() => {
    if (!open) return;
    fetch(`/api/codex/source?id=${encodeURIComponent(entryId)}`)
      .then(async (r) => {
        const j = await r.json();
        if (!r.ok) throw new Error(j.error ?? `HTTP ${r.status}`);
        setText(j.text);
        setOriginal(j.text);
        setSha(j.sha);
        setStatus({ kind: 'idle' });
      })
      .catch((e) => setStatus({ kind: 'error', msg: e.message }));
  }, [open, entryId]);

  if (!canEdit) return null;

  const dirty = text !== original;
  const parts = splitSource(text);
  const originalId = /^id\s*:\s*["']?([^"'\n]+?)["']?\s*$/m.exec(splitSource(original)?.fm ?? '')?.[1];
  const { issues, present } = validate(text, originalId);
  const errors = issues.filter((i) => i.level === 'error').length;

  /** Track which frontmatter field the cursor is in, for the guidance panel. */
  function trackCursor(el: HTMLTextAreaElement) {
    const before = el.value.slice(0, el.selectionStart).split('\n');
    for (let i = before.length - 1; i >= 0; i--) {
      const m = /^([A-Za-z_][\w-]*)\s*:/.exec(before[i]);
      if (m) return setActiveKey(m[1]);
    }
    setActiveKey(undefined);
  }
  function onKeys(e: React.KeyboardEvent) {
    if ((e.metaKey || e.ctrlKey) && e.key === 's') {
      e.preventDefault();
      if (dirty && errors === 0) save();
    }
  }

  async function save() {
    setStatus({ kind: 'saving' });
    const r = await fetch('/api/codex/source', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: entryId, text, sha }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) {
      setStatus({ kind: 'error', msg: j.error ?? `HTTP ${r.status}` });
      return;
    }
    // The save is already live: reload so the page shows it.
    window.location.reload();
  }

  function close() {
    if (dirty && !confirm('Discard unsaved changes?')) return;
    setOpen(false);
    setStatus({ kind: 'idle' });
  }

  return (
    <>
      <button
        ref={openerRef}
        type="button"
        onClick={() => {
          setStatus({ kind: 'loading' });
          setOpen(true);
        }}
        className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] px-3 py-1.5 text-xs uppercase tracking-[0.12em] text-ink-muted hover:text-gold hover:border-gold transition-colors"
      >
        <Pencil className="w-3.5 h-3.5" /> Edit entry
      </button>

      {open && (
        <dialog ref={dialogRef} aria-label="Edit codex entry" onCancel={(e) => { e.preventDefault(); close(); }} className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none flex-col border-0 bg-[var(--parchment)] p-0 text-inherit open:flex">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[var(--border)] px-4 py-3 pr-4">
            <h2 className="text-sm uppercase tracking-[0.12em] text-ink-muted">Editing entry</h2>
            <div role="group" aria-label="Source layout" className="flex overflow-hidden rounded border border-[var(--border)] text-xs">
              {(['guided', 'raw'] as const).map((m) => (
                <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}
                  className={`px-3 py-1.5 uppercase tracking-[0.1em] ${mode === m ? 'bg-[var(--parchment-light)] text-gold' : 'text-ink-muted hover:text-ink'}`}>
                  {m === 'guided' ? 'Fields + body' : 'Raw source'}
                </button>
              ))}
            </div>
            <div role="group" aria-label="Pane" className="flex overflow-hidden rounded border border-[var(--border)] text-xs lg:hidden">
              {(['edit', 'preview'] as const).map((p) => (
                <button key={p} type="button" aria-pressed={pane === p} onClick={() => setPane(p)}
                  className={`px-3 py-1.5 uppercase tracking-[0.1em] ${pane === p ? 'bg-[var(--parchment-light)] text-gold' : 'text-ink-muted hover:text-ink'}`}>
                  {p}
                </button>
              ))}
            </div>
            <div className="ml-auto flex items-center gap-2 pr-1">
              {status.msg && (
                <span role="status" className={`max-w-[26ch] truncate text-xs ${status.kind === 'error' ? 'text-red-400' : 'text-gold'}`} title={status.msg}>
                  {status.msg}
                </span>
              )}
              {errors > 0 && <span className="text-xs text-red-400">{errors} error{errors > 1 ? 's' : ''}</span>}
              <button
                type="button"
                onClick={save}
                disabled={!dirty || errors > 0 || status.kind === 'saving' || status.kind === 'loading'}
                className="rounded bg-gold/90 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-black disabled:opacity-40"
              >
                {status.kind === 'saving' ? 'Saving…' : 'Save'}
              </button>
              <button type="button" onClick={close} aria-label="Close editor" className="p-1.5 text-ink-muted hover:text-ink">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
          {status.kind === 'loading' ? (
            <p className="p-6 text-sm text-ink-muted">Loading…</p>
          ) : (
            <div className="grid min-h-0 flex-1 lg:grid-cols-2">
              <div className={`${pane === 'edit' ? 'flex' : 'hidden'} min-h-0 flex-col lg:flex lg:border-r lg:border-[var(--border)]`}>
                {mode === 'guided' && parts ? (
                  <>
                    <div className="shrink-0 border-b border-[var(--border)] bg-[var(--parchment-light)]/60">
                      <label htmlFor="entry-fm" className="block px-5 pt-3 text-[11px] uppercase tracking-[0.16em] text-gold-muted">Frontmatter · fields</label>
                      <textarea
                        id="entry-fm"
                        value={parts.fm}
                        onChange={(e) => { setText(joinSource({ ...parts, fm: e.target.value })); trackCursor(e.target); }}
                        onSelect={(e) => trackCursor(e.currentTarget)}
                        onKeyDown={onKeys}
                        spellCheck={false}
                        rows={Math.min(14, Math.max(5, parts.fm.split('\n').length + 1))}
                        className={`${FIELD} block max-h-[30vh] w-full px-5 py-2 text-gold-muted`}
                      />
                    </div>
                    <label htmlFor="entry-body" className="block px-5 pt-3 text-[11px] uppercase tracking-[0.16em] text-ink-muted">Body · markdown</label>
                    <textarea
                      id="entry-body"
                      value={parts.body}
                      onChange={(e) => setText(joinSource({ ...parts, body: e.target.value }))}
                      onFocus={() => setActiveKey(undefined)}
                      onKeyDown={onKeys}
                      spellCheck
                      className={`${FIELD} min-h-0 flex-1 px-5 py-2 text-ink`}
                    />
                  </>
                ) : (
                  <textarea
                    aria-label="Entry source"
                    value={text}
                    onChange={(e) => { setText(e.target.value); trackCursor(e.target); }}
                    onSelect={(e) => trackCursor(e.currentTarget)}
                    onKeyDown={onKeys}
                    spellCheck={false}
                    className={`${FIELD} min-h-0 flex-1 px-5 py-4 text-ink`}
                  />
                )}
              </div>
              <div className={`${pane === 'preview' ? 'block' : 'hidden'} min-h-0 overflow-y-auto lg:block`}>
                <div className="sticky top-0 z-10 max-h-[30%] overflow-y-auto border-b border-[var(--border)] bg-[var(--parchment)]">
                  <Problems issues={issues} />
                  <FieldGuide activeKey={activeKey} present={present} />
                </div>
                <Preview text={text} />
              </div>
            </div>
          )}
        </dialog>
      )}
    </>
  );
}
