'use client';

import { AuthButton } from '@/components/AuthButton';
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

  const card = 'rounded-lg border border-border bg-parchment-light/60 p-5';
  const row = 'flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3';

  if (status === 'loading')
    return (
      <p role="status" className={`${card} text-sm text-ink-muted`}>
        Loading the list of admins…
      </p>
    );
  if (status === 'denied')
    return (
      <div role="alert" className={card}>
        <h2 className="font-display text-lg">Admins only</h2>
        <p className="mt-1 text-sm text-ink-muted">
          Only admins can see this page. Sign in with an admin Google account, then come back.
        </p>
        <div className="mt-3">
          <AuthButton />
        </div>
      </div>
    );
  const l = lists!;
  const heading = 'font-display text-lg tracking-wide';
  const meta = 'text-xs text-ink-muted';

  return (
    <div className="space-y-6">
      <section className={card} aria-labelledby="invite-heading">
        <h2 id="invite-heading" className={heading}>
          Invite an admin
        </h2>
        <form
          className="mt-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (email.trim()) send('POST', { email: email.trim() });
          }}
        >
          <label htmlFor="invite-email" className="mb-1.5 block text-sm font-medium">
            Email address
          </label>
          <div className="flex flex-wrap gap-2">
            <input
              id="invite-email"
              type="email"
              required
              autoComplete="off"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-9 min-w-0 flex-1 basis-56 rounded-lg border border-border bg-parchment-dark/60 px-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
            />
            <Button type="submit" disabled={busy}>
              {busy ? 'Sending…' : 'Send invite'}
            </Button>
          </div>
        </form>
        {error && (
          <p role="alert" className="mt-3 text-sm text-red-400">
            {error}
          </p>
        )}
        {notice && (
          <p role="status" className="mt-3 break-all text-sm text-gold">
            {notice}
          </p>
        )}
      </section>

      <section className={card} aria-labelledby="pending-heading">
        <h2 id="pending-heading" className={heading}>
          Pending invites <span className={meta}>({l.invites.length})</span>
        </h2>
        {l.invites.length === 0 ? (
          <p className="mt-2 text-sm text-ink-muted">No invites waiting. Anyone you invite appears here until they sign in.</p>
        ) : (
          <ul className="mt-1 divide-y divide-border">
            {l.invites.map((i) => (
              <li key={i.id} className={row}>
                <span className="min-w-0 break-all">
                  {i.email}
                  <span className={`${meta} block`}>Sent {day(i.sentAt)}</span>
                </span>
                <Button variant="outline" size="sm" disabled={busy} onClick={() => send('DELETE', { inviteId: i.id })}>
                  Revoke
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className={card} aria-labelledby="admins-heading">
        <h2 id="admins-heading" className={heading}>
          Who has access <span className={meta}>({l.owners.length + l.admins.length})</span>
        </h2>
        <ul className="mt-1 divide-y divide-border">
          {l.owners.map((e) => (
            <li key={e} className={row}>
              <span className="min-w-0 break-all">{e}</span>
              <span className="rounded-full border border-gold-muted px-2 py-0.5 text-xs text-gold">Owner</span>
            </li>
          ))}
          {l.admins.map((a) => (
            <li key={a.email} className={row}>
              <span className="min-w-0 break-all">
                {a.email}
                {a.acceptedAt && <span className={`${meta} block`}>Joined {day(a.acceptedAt)}</span>}
              </span>
              <Button variant="outline" size="sm" disabled={busy} onClick={() => send('DELETE', { email: a.email })}>
                Remove
              </Button>
            </li>
          ))}
        </ul>
        {l.admins.length === 0 && <p className="border-t border-border pt-3 text-sm text-ink-muted">No admins besides the owners yet.</p>}
      </section>
    </div>
  );
}
