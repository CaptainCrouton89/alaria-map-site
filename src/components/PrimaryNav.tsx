'use client';

import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { Search, Map as MapIcon, MessagesSquare } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { BuyMapButton } from '@/components/BuyMapButton';
import { AuthButton } from '@/components/AuthButton';
import { WatchCampaign } from '@/components/WatchCampaign';

/** Never-expiring invite to the Alaria Discord server; lands in #general. */
const DISCORD_INVITE = 'https://discord.gg/YdD9WBpC4z';

interface PrimaryNavProps {
  /** Which surface is current — its pill renders in the active style. */
  active: 'map' | 'codex' | 'adventures';
  /** When provided, a Search pill is shown that calls this on click. */
  onSearch?: () => void;
  /** Keyboard hint shown on the Search pill (e.g. 'f'). */
  searchKbd?: string;
  /** Rendered on its own row under the buttons, so it stays below them when they wrap. */
  below?: ReactNode;
  /** Right offset in px on wide screens, so the cluster slides clear of an open side panel. */
  offsetRight?: number;
}

/**
 * The shared floating navigation cluster,
 * pinned top-right on every surface. The map and the codex both render this, so
 * the buttons live on the same side and stay in sync from one source.
 *
 * Its z-index sits below the map's location sidebar (z-1000), so when a place is
 * open the sidebar cleanly covers the cluster rather than colliding with its
 * close button; on the map's default view and across the codex it stays fully
 * visible. Each surface wires its own Search target: the map opens place-search,
 * the codex opens the codex overlay.
 */
export function PrimaryNav({ active, onSearch, searchKbd = 'f', below, offsetRight = 0 }: PrimaryNavProps) {
  return (
    <div
      className={`fixed top-3 right-3 sm:top-4 sm:right-4 z-[900] flex flex-wrap items-center justify-end gap-2 max-sm:gap-x-1.5 max-sm:[&>[data-slot=button]]:px-2 transition-[translate] duration-300 ease-[cubic-bezier(0.2,0,0,1)] lg:-translate-x-[var(--nav-shift)] ${
        active === 'map'
          ? 'max-w-[calc(100vw-4rem)] lg:max-w-[calc(100vw-4rem-var(--nav-shift))]'
          : 'max-w-[calc(100vw-1.5rem)]'
      }`}
      style={{ '--nav-shift': `${offsetRight}px` } as CSSProperties}
    >
      {onSearch && (
        <Button
          variant="nav"
          size="sm"
          onClick={onSearch}
          aria-label="Search"
          title={`Search (press ${searchKbd})`}
        >
          <Search className="w-4 h-4" />
          <span className="hidden sm:inline">Search</span>
          <kbd
            className="hidden sm:inline font-mono text-[10px] px-1 py-0.5 rounded ml-0.5"
            style={{ background: 'rgba(232,224,208,0.10)', border: '1px solid var(--border)' }}
          >
            {searchKbd}
          </kbd>
        </Button>
      )}

      <Button asChild variant={active === 'map' ? 'nav-active' : 'nav'} size="sm">
        <Link href="/" aria-label="World map">
          <MapIcon className="w-4 h-4" />
          <span className="hidden sm:inline">Map</span>
        </Link>
      </Button>

      <Button asChild variant={active === 'codex' ? 'nav-active' : 'nav'} size="sm">
        <Link href="/codex" aria-label="Codex">
          Codex
        </Link>
      </Button>

      <Button asChild variant={active === 'adventures' ? 'nav-active' : 'nav'} size="sm">
        <Link href="/adventures" aria-label="Adventures">
          Adventures
        </Link>
      </Button>

      <WatchCampaign discordInvite={DISCORD_INVITE} />

      <Button asChild variant="nav" size="sm">
        <a
          href={DISCORD_INVITE}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Join the Alaria community on Discord (opens in a new tab)"
          title="Join the Alaria community on Discord: find a game, share campaigns, help with the wiki"
        >
          <MessagesSquare className="hidden sm:block" />
          <span>Discord</span>
        </a>
      </Button>

      <BuyMapButton variant="nav" size="sm" label="Buy map" />
      <AuthButton />
      {below && <div className="basis-full flex justify-end">{below}</div>}
    </div>
  );
}
