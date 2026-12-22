'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { SearchEntry } from '@/types/codex';
import { pickWanderEntry } from '@/lib/entry-stub';

// The whole codex search index (public/codex-search.json) is several hundred KB, so it is
// fetched only when someone searches or wanders, once, and shared by every caller.
let cachedIndex: SearchEntry[] | null = null;
let inflight: Promise<SearchEntry[]> | null = null;

function fetchIndex(): Promise<SearchEntry[]> {
  if (cachedIndex) return Promise.resolve(cachedIndex);
  inflight ??= fetch('/codex-search.json')
    .then((r) => {
      if (!r.ok) throw new Error(`Failed to fetch codex index: ${r.status}`);
      return r.json();
    })
    .then((data: SearchEntry[]) => {
      if (!Array.isArray(data)) throw new Error('Codex index is not an array');
      cachedIndex = data;
      return data;
    })
    .catch((err) => {
      inflight = null; // the next load() tries again
      throw err;
    });
  return inflight;
}

/** The search index for one component. Nothing is fetched until `load` or `wander` is called. */
export function useSearchIndex() {
  const [index, setIndex] = useState<SearchEntry[] | null>(cachedIndex);
  const [failed, setFailed] = useState(false);
  const [wanderFailed, setWanderFailed] = useState(false);
  const wanderPending = useRef(false);
  const mounted = useRef(true);

  /** Resolves to null when the download failed; `failed` is then true until the next attempt. */
  const load = useCallback(async (): Promise<SearchEntry[] | null> => {
    setFailed(false);
    setWanderFailed(false);
    try {
      const data = await fetchIndex();
      if (mounted.current) setIndex(data);
      return data;
    } catch (err) {
      console.error(err);
      if (mounted.current) setFailed(true);
      return null;
    }
  }, []);

  /** Pass a random entry's id to `go` once the index is here, unless cancelled first. */
  const wander = async (go: (id: string) => void) => {
    if (wanderPending.current) return;
    wanderPending.current = true;
    try {
      const data = index ?? (await load());
      if (!wanderPending.current) return;
      if (!data) {
        if (mounted.current) setWanderFailed(true);
        return;
      }
      const entry = pickWanderEntry(data);
      if (entry) go(entry.id);
    } finally {
      wanderPending.current = false;
    }
  };

  const cancelWander = useCallback(() => {
    wanderPending.current = false;
  }, []);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      wanderPending.current = false;
    };
  }, []);

  return { index, failed, wanderFailed, load, wander, cancelWander };
}
