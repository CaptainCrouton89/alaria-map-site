'use client';

import { useEffect, useState } from 'react';
import { DiscordInvite } from '@/components/DiscordInvite';
import { PrimaryNav } from '@/components/PrimaryNav';
import { CodexSearch } from '@/components/codex/CodexSearch';
import { SystemToggle } from '@/components/codex/SystemToggle';

/**
 * Persistent codex chrome: the shared {@link PrimaryNav} cluster plus the search
 * overlay it opens. Mounted on every codex surface (landing, entity, tag) so
 * search and the Map↔Codex switch are reachable from anywhere — including deep
 * entity pages, which otherwise have no navigation but the breadcrumb.
 *
 * `f` (matching the map's place-search shortcut) and `/` open the overlay, except
 * while the user is typing in a field or holding a modifier (so Cmd/Ctrl+F still
 * reaches the browser's find).
 */
export function CodexChrome({
  active = 'codex',
  entryId,
  onSearchOpen,
}: {
  active?: 'map' | 'codex' | 'adventures';
  entryId?: string;
  onSearchOpen?: () => void;
} = {}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const openSearch = () => {
    onSearchOpen?.();
    setSearchOpen(true);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      const isTyping =
        target?.isContentEditable || tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if (isTyping) return;
      if (e.key === 'f' || e.key === 'F' || e.key === '/') {
        e.preventDefault();
        onSearchOpen?.();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onSearchOpen]);

  return (
    <>
      <PrimaryNav active={active} onSearch={openSearch} searchKbd="f" below={<SystemToggle />} />
      {active === 'codex' && !searchOpen && <DiscordInvite entryId={entryId} />}
      <CodexSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
