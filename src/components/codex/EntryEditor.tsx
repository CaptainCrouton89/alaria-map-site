'use client';

import { useEffect, useState } from 'react';
import { Pencil, X } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

/**
 * Admin-only editor for one codex entry's source file (frontmatter + markdown).
 * Shows an "Edit entry" button to signed-in admins; opens a full-screen editor.
 */
export function EntryEditor({ entryId }: { entryId: string }) {
  const { canEdit } = useAuth();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [original, setOriginal] = useState('');
  const [sha, setSha] = useState<string | undefined>();
  const [remote, setRemote] = useState(false);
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
        setRemote(!!j.remote);
        setStatus({ kind: 'idle' });
      })
      .catch((e) => setStatus({ kind: 'error', msg: e.message }));
  }, [open, entryId]);

  if (!canEdit) return null;

  const dirty = text !== original;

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
    if (j.mode === 'local') {
      window.location.reload();
      return;
    }
    setOriginal(text);
    setStatus({ kind: 'saved', msg: 'Saved. The site redeploys with this change in about two minutes.' });
  }

  function close() {
    if (dirty && !confirm('Discard unsaved changes?')) return;
    setOpen(false);
    setStatus({ kind: 'idle' });
  }

  return (
    <>
      <button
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
        <div role="dialog" aria-modal="true" aria-label="Edit codex entry" className="fixed inset-0 z-[1000] flex flex-col bg-[var(--parchment)]">
          <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
            <h2 className="text-sm uppercase tracking-[0.12em] text-ink-muted">Editing source</h2>
            <span className="text-xs text-ink-muted">
              Frontmatter (between the <code>---</code> lines) and markdown body. Keep the <code>id</code> line unchanged.
            </span>
            <div className="ml-auto flex items-center gap-2">
              {status.msg && (
                <span role="status" className={`text-xs ${status.kind === 'error' ? 'text-red-400' : 'text-gold'}`}>
                  {status.msg}
                </span>
              )}
              <button
                type="button"
                onClick={save}
                disabled={!dirty || status.kind === 'saving' || status.kind === 'loading'}
                className="rounded bg-gold/90 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-black disabled:opacity-40"
              >
                {status.kind === 'saving' ? 'Saving…' : remote ? 'Save & publish' : 'Save'}
              </button>
              <button type="button" onClick={close} aria-label="Close editor" className="p-1.5 text-ink-muted hover:text-ink">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
          {status.kind === 'loading' ? (
            <p className="p-6 text-sm text-ink-muted">Loading…</p>
          ) : (
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key === 's') {
                  e.preventDefault();
                  if (dirty) save();
                }
              }}
              spellCheck
              className="flex-1 resize-none bg-transparent p-6 font-mono text-sm leading-relaxed text-ink outline-none"
            />
          )}
        </div>
      )}
    </>
  );
}
