'use client';

import { useCallback, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

interface Lists {
  owners: string[];
  invited: string[];
}

export function AdminsManager() {
  const [lists, setLists] = useState<Lists | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'denied'>('loading');
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await fetch('/api/admins', { cache: 'no-store' });
    if (!res.ok) return setStatus('denied');
    setLists(await res.json());
    setStatus('ready');
  }, []);
  useEffect(() => {
    void Promise.resolve().then(load);
  }, [load]);

  async function send(method: 'POST' | 'DELETE', target: string) {
    setBusy(true);
    setError(null);
    const res = await fetch('/api/admins', {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: target }),
    });
    const j = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) return setError(j.error ?? `Request failed (${res.status})`);
    setLists((l) => (l ? { ...l, invited: j.invited } : l));
    if (method === 'POST') setEmail('');
  }

  if (status === 'loading') return <p>Loading…</p>;
  if (status === 'denied') return <p>Only admins can see this page. Sign in with an admin Google account.</p>;

  return (
    <div className="space-y-8">
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (email.trim()) send('POST', email);
        }}
      >
        <label htmlFor="invite-email" className="sr-only">
          Email address to invite
        </label>
        <input
          id="invite-email"
          type="email"
          required
          placeholder="name@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 rounded border border-current/30 bg-transparent px-3 py-2"
        />
        <Button type="submit" disabled={busy}>
          {busy ? 'Saving…' : 'Invite admin'}
        </Button>
      </form>
      {error && (
        <p role="alert" className="text-red-700">
          {error}
        </p>
      )}

      <section>
        <h2 className="mb-2 text-lg">Invited admins</h2>
        {lists!.invited.length === 0 ? (
          <p className="opacity-70">No one invited yet.</p>
        ) : (
          <ul className="space-y-2">
            {lists!.invited.map((e) => (
              <li key={e} className="flex items-center justify-between gap-4">
                <span>{e}</span>
                <Button variant="outline" size="sm" disabled={busy} onClick={() => send('DELETE', e)}>
                  Remove
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="mb-2 text-lg">Owners</h2>
        <p className="mb-2 text-sm opacity-70">Set in the site&apos;s environment; always admins.</p>
        <ul className="space-y-1">
          {lists!.owners.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
