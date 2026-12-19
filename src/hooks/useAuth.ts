'use client';

import { useEffect, useState } from 'react';

export interface AuthState {
  user: { email: string; name: string; picture?: string } | null;
  canEdit: boolean;
  loaded: boolean;
}

let cached: Promise<AuthState> | null = null;

/** Who is signed in (Google) and whether they may edit the codex. One fetch per page load. */
export function useAuth(): AuthState {
  const [state, setState] = useState<AuthState>({ user: null, canEdit: false, loaded: false });
  useEffect(() => {
    cached ??= fetch('/api/auth/me', { cache: 'no-store' })
      .then((r) => r.json())
      .then((j) => ({ user: j.user, canEdit: !!j.canEdit, loaded: true }))
      .catch(() => ({ user: null, canEdit: false, loaded: true }));
    cached.then(setState);
  }, []);
  return state;
}
