'use client';

import { useCallback, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

interface Lists {
  owners: string[];
  admins: { email: string; invitedBy?: string; acceptedAt?: string }[];
  invites: { id: string; email: string; invitedBy: string; sentAt: string }[];
}

const day = (iso?: string) => (iso ? new Date(iso).toLocaleDateString() : '');

export function AdminsManager() {
  const [lists, setLists] = useState<Lists | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'denied'>('loading');
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await fetch('/api/admins', { cache: 'no-store' });
    if (!res.ok) return setStatus('denied');
    setLists(await res.json());
    setStatus('ready');
  }, []);
  useEffect(() => {
    void Promise.resolve().then(load);
  }, [load]);

  async function send(method: 'POST' | 'DELETE', body: Record<string, string>) {
    setBusy(true);
    setError(null);
    setNotice(null);
    const res = await fetch('/api/admins', {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const j = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) return setError(j.error ?? `Request failed (${res.status})`);
    setLists({ owners: j.owners, admins: j.admins, invites: j.invites });
    if (method === 'POST') {
      setNotice(j.sent ? `Invite emailed to ${body.email}.` : `Email is not configured here. Invite link: ${j.link}`);
      setEmail('');
    }
  }

  if (status === 'loading') return <p>Loading…</p>;
  if (status === 'denied') return <p>Only admins can see this page. Sign in with an admin Google account.</p>;
  const l = lists!;

  return (
    <div className="space-y-8">
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (email.trim()) send('POST', { email: email.trim() });
        }}
      >
        <label htmlFor="invite-email" className="sr-only">
          Email address to invite
        </label>
        <input
          id="invite-email"
          type="email"
          required
          placeholder="name@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 rounded border border-current/30 bg-transparent px-3 py-2"
        />
        <Button type="submit" disabled={busy}>
          {busy ? 'Sending…' : 'Send invite'}
        </Button>
      </form>
      {error && (
        <p role="alert" className="text-red-700">
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className="break-all">
          {notice}
        </p>
      )}

      <section>
        <h2 className="mb-2 text-lg">Pending invites</h2>
        {l.invites.length === 0 ? (
          <p className="opacity-70">No pending invites.</p>
        ) : (
          <ul className="space-y-2">
            {l.invites.map((i) => (
              <li key={i.id} className="flex items-center justify-between gap-4">
                <span>
                  {i.email} <span className="text-sm opacity-70">· sent {day(i.sentAt)}</span>
                </span>
                <Button variant="outline" size="sm" disabled={busy} onClick={() => send('DELETE', { inviteId: i.id })}>
                  Revoke
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="mb-2 text-lg">Admins</h2>
        <ul className="space-y-2">
          {l.owners.map((e) => (
            <li key={e}>
              {e} <span className="text-sm opacity-70">· owner</span>
            </li>
          ))}
          {l.admins.map((a) => (
            <li key={a.email} className="flex items-center justify-between gap-4">
              <span>
                {a.email}
                {a.acceptedAt && <span className="text-sm opacity-70"> · joined {day(a.acceptedAt)}</span>}
              </span>
              <Button variant="outline" size="sm" disabled={busy} onClick={() => send('DELETE', { email: a.email })}>
                Remove
              </Button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
