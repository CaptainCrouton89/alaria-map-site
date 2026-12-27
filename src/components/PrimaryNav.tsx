'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Search, Map as MapIcon, MessagesSquare, Ellipsis } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { BuyMapButton } from '@/components/BuyMapButton';
import { AuthButton } from '@/components/AuthButton';
import { WatchCampaign } from '@/components/WatchCampaign';
import { DISCORD_INVITE } from '@/lib/discord';

interface PrimaryNavProps {
  /** Which surface is current — its pill renders in the active style. */
  active: 'map' | 'codex' | 'adventures';
  /** When provided, a Search pill is shown that calls this on click. */
  onSearch?: () => void;
  /** Keyboard hint shown on the Search pill (e.g. 'f'). */
  searchKbd?: string;
  /** Extra secondary control (the codex ruleset switch), shown beside the secondary links or inside the More menu. */
  below?: ReactNode;
  /** Right offset in px on wide screens, so the cluster slides clear of an open side panel. */
  offsetRight?: number;
  /** Open the Codex in a new tab, for the interactive map, which is slow to load again. */
  codexInNewTab?: boolean;
}

/**
 * The shared floating navigation, pinned top-right on every surface as ONE row
 * that is never taller than 44px and sits 8px from the top (52px in total).
 *
 * Primary group (boxed): Search and the three destinations. Secondary group
 * (Watch, Discord, Buy map, sign-in/admin, ruleset switch): quiet text buttons
 * in the row from 1280px up, and a "More" menu below that, so the row never
 * wraps. The secondary items are always mounted, so the Watch dialog they own
 * keeps working while the menu is closed.
 *
 * Its z-index sits below the map's location sidebar (z-1000), so when a place is
 * open the sidebar cleanly covers it.
 */
export function PrimaryNav({ active, onSearch, searchKbd = 'f', below, offsetRight = 0, codexInNewTab = false }: PrimaryNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        moreRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <div
      ref={rootRef}
      className={`fixed top-2 right-2 sm:right-4 z-[900] flex h-9 flex-nowrap items-center justify-end gap-1.5 sm:gap-2 max-sm:[&>[data-slot=button]]:px-2 transition-[translate] duration-300 ease-[cubic-bezier(0.2,0,0,1)] lg:-translate-x-[var(--nav-shift)] ${
        active === 'map'
          ? 'max-w-[calc(100vw-3.5rem)] lg:max-w-[calc(100vw-4rem-var(--nav-shift))]'
          : 'max-w-[calc(100vw-1rem)]'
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
            className="hidden md:inline font-mono text-[10px] px-1 py-0.5 rounded ml-0.5"
            style={{ background: 'rgba(232,224,208,0.10)', border: '1px solid var(--border)' }}
          >
            {searchKbd}
          </kbd>
        </Button>
      )}

      <Button asChild variant={active === 'map' ? 'nav-active' : 'nav'} size="sm">
        <Link href="/" aria-label="World map" aria-current={active === 'map' ? 'page' : undefined}>
          <MapIcon className="w-4 h-4" />
          <span className="hidden sm:inline">Map</span>
        </Link>
      </Button>

      <Button asChild variant={active === 'codex' ? 'nav-active' : 'nav'} size="sm">
        <Link
          href="/codex"
          {...(codexInNewTab && { target: '_blank', rel: 'noopener noreferrer' })}
          aria-label={codexInNewTab ? 'Codex (opens in a new tab)' : 'Codex'}
          aria-current={active === 'codex' ? 'page' : undefined}
        >
          Codex
        </Link>
      </Button>

      <Button asChild variant={active === 'adventures' ? 'nav-active' : 'nav'} size="sm">
        <Link
          href="/adventures"
          aria-label="Adventures"
          aria-current={active === 'adventures' ? 'page' : undefined}
        >
          Adventures
        </Link>
      </Button>

      <Button
        ref={moreRef}
        variant="nav"
        size="sm"
        className="xl:hidden px-2"
        aria-label="More"
        aria-haspopup="true"
        aria-expanded={menuOpen}
        aria-controls="primary-nav-more"
        onClick={() => setMenuOpen((o) => !o)}
      >
        <Ellipsis className="w-4 h-4" />
      </Button>

      {/* Secondary group: a dropdown panel below 1280px, an inline row of quiet buttons from 1280px. */}
      <div
        id="primary-nav-more"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest('a')) setMenuOpen(false);
        }}
        className={`${
          menuOpen ? 'flex' : 'max-xl:hidden'
        } max-xl:absolute max-xl:right-0 max-xl:top-full max-xl:mt-1.5 max-xl:w-56 max-xl:flex-col max-xl:items-stretch max-xl:gap-0.5 max-xl:rounded-lg max-xl:border max-xl:border-[var(--border)] max-xl:bg-[var(--parchment)] max-xl:p-1.5 max-xl:shadow-xl max-xl:[&>[data-slot=button]]:w-full max-xl:[&>[data-slot=button]]:justify-start max-xl:[&>[data-slot=button]]:bg-transparent xl:flex xl:h-9 xl:items-center xl:gap-1 xl:rounded-lg xl:border xl:border-[var(--border)] xl:bg-[var(--parchment-dark)]/85 xl:px-1 xl:shadow-md xl:backdrop-blur-sm`}
      >
        {below}
        <WatchCampaign />

        <Button asChild variant="nav-quiet" size="sm">
          <a
            href={DISCORD_INVITE}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Join the Alaria community on Discord (opens in a new tab)"
            title="Join the Alaria community on Discord: find a game, share campaigns, help with the wiki"
          >
            <MessagesSquare />
            <span>Discord</span>
          </a>
        </Button>

        <BuyMapButton variant="nav-quiet" size="sm" label="Buy map" />
        <AuthButton />
      </div>
    </div>
  );
}
