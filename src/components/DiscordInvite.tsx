'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { MessagesSquare, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { markInvited, readyForInvite, SESSION_VIDEOS_INVITE } from '@/lib/discord';

const PEOPLES_BANNER = 'https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/overview-races/banner.webp';

export function DiscordInvite({ entryId }: { entryId?: string }) {
  const popup = useRef<HTMLElement>(null);
  const [show, setShow] = useState(false);
  const { loaded, canEdit } = useAuth();

  useEffect(() => {
    if (show || !loaded || canEdit || !('showPopover' in HTMLElement.prototype)) return;
    if (!readyForInvite(entryId ? { article: entryId } : undefined)) return;

    let timer: number;
    const schedule = () => {
      window.clearTimeout(timer);
      if (document.hidden) return;
      timer = window.setTimeout(() => {
        if (document.hidden || document.querySelector(':modal')) return;
        setShow(true);
      }, 2500);
    };
    schedule();
    document.addEventListener('visibilitychange', schedule);
    document.addEventListener('close', schedule, true);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', schedule);
      document.removeEventListener('close', schedule, true);
    };
  }, [loaded, canEdit, entryId, show]);

  useEffect(() => {
    if (show && popup.current && markInvited()) popup.current.showPopover();
  }, [show]);

  if (!show) return null;
  return (
    <aside
      ref={popup}
      popover="auto"
      aria-labelledby="discord-title"
      onKeyDown={(event) => event.stopPropagation()}
      className="fixed inset-auto bottom-16 pointer-fine:bottom-24 left-4 m-0 w-96 max-w-[calc(100vw-2rem)] max-h-[calc(100dvh-5rem)] pointer-fine:max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain rounded-xl border border-gold-muted/60 bg-parchment text-ink shadow-2xl motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 duration-200"
    >
      <div className="relative isolate overflow-hidden px-5 pt-24 sm:pt-28">
        <Image src={PEOPLES_BANNER} alt="" fill unoptimized className="-z-20 object-cover object-[center_26%]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-parchment via-parchment/85 via-20% to-transparent to-60%" />
        <h2 id="discord-title" className="font-display text-2xl font-semibold leading-tight">Play in Alaria</h2>
      </div>
      <div className="p-5 pt-2">
        <p className="text-sm leading-relaxed text-pretty">
          Find a group in <span className="inline-block font-semibold">#find-a-game</span>. Watch or share recordings in <span className="inline-block font-semibold">#session-videos</span>. Trade campaign stories or help write the Codex.
        </p>
        <a
          href={SESSION_VIDEOS_INVITE}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => popup.current?.hidePopover()}
          className="mt-4 flex min-h-11 items-center justify-center gap-2 rounded-md bg-gold px-3 text-center text-sm font-semibold text-parchment-dark transition-[color,background-color,scale] hover:bg-ink active:bg-gold-muted active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <MessagesSquare aria-hidden="true" className="size-4 shrink-0" />
          Join Alaria on Discord
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
      <Button
        variant="outline"
        size="icon"
        aria-label="Dismiss Discord invitation"
        onClick={() => popup.current?.hidePopover()}
        className="absolute right-2 top-2 size-11 rounded-full bg-parchment/90 active:scale-[0.96]"
      >
        <X aria-hidden="true" />
      </Button>
    </aside>
  );
}
