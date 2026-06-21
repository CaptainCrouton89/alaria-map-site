'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import type { MonsterSystem } from '@/types/codex';

/**
 * The reader's active rules system. `neutral` is the lore-only default — no
 * statblocks render; the always-present Neutral descriptor (the role chip) is
 * the only mechanical hint. Selecting a system reveals its statblocks.
 */
export type ReaderSystem = 'neutral' | MonsterSystem;

const STORAGE_KEY = 'alaria.system';
const VALID: readonly ReaderSystem[] = ['neutral', 'dnd5e'];

// ── localStorage-backed external store ───────────────────────────────────────
// Read via useSyncExternalStore so the value is SSR-safe by construction: the
// server and the initial hydration use the server snapshot (`neutral`), then
// React re-reads the client snapshot after hydration — revealing the persisted
// choice without a setState-in-effect and without a hydration mismatch.

const listeners = new Set<() => void>();

function readSystem(): ReaderSystem {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY) as ReaderSystem | null;
    if (stored && VALID.includes(stored)) return stored;
  } catch {
    /* localStorage unavailable (private mode, etc.) */
  }
  return 'neutral';
}

function writeSystem(s: ReaderSystem) {
  try {
    window.localStorage.setItem(STORAGE_KEY, s);
  } catch {
    /* persistence is best-effort; the live value still updates below. */
  }
  for (const l of listeners) l();
}

function subscribe(onChange: () => void): () => void {
  listeners.add(onChange);
  // Keep other tabs in sync too.
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) onChange();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener('storage', onStorage);
  };
}

const serverSnapshot = (): ReaderSystem => 'neutral';

interface SystemContextValue {
  system: ReaderSystem;
  setSystem: (s: ReaderSystem) => void;
}

const SystemContext = createContext<SystemContextValue | null>(null);

/**
 * Provides the persisted reader system to every codex surface so the
 * {@link CodexChrome} toggle and each entity page's `<Statblock>` share one
 * setting. Mounted in the codex layout (`src/app/codex/layout.tsx`).
 */
export function SystemProvider({ children }: { children: ReactNode }) {
  const system = useSyncExternalStore(subscribe, readSystem, serverSnapshot);
  const setSystem = useCallback((s: ReaderSystem) => writeSystem(s), []);
  const value = useMemo(() => ({ system, setSystem }), [system, setSystem]);
  return <SystemContext.Provider value={value}>{children}</SystemContext.Provider>;
}

/** Read the reader's active system + setter. Must be used under a SystemProvider. */
export function useSystem(): SystemContextValue {
  const ctx = useContext(SystemContext);
  if (!ctx) throw new Error('useSystem must be used within a <SystemProvider>');
  return ctx;
}
