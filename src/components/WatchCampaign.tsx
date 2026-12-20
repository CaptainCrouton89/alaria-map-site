'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { ArrowUpRight, CirclePlay, Play, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const RENEWAL_PLAYLIST = 'https://www.youtube.com/playlist?list=PLMEhezMcpCSz3QEG6rtgwP4PZQiJOETB0';
const VE_BANNER = 'https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/1/banner.webp';

export function WatchCampaign({ discordInvite }: { discordInvite: string }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <Button
        variant="nav"
        size="sm"
        aria-label="Watch a campaign set in Alaria"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        onKeyDown={(event) => {
          if (event.key === ' ') event.stopPropagation();
        }}
      >
        <CirclePlay aria-hidden="true" />
        Watch
      </Button>
      <dialog
        ref={dialog}
        aria-labelledby="campaign-title"
        closedby="any"
        onKeyDown={(event) => event.stopPropagation()}
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain rounded-xl border border-border bg-parchment text-ink shadow-2xl backdrop:bg-parchment-dark/70 backdrop:backdrop-blur-sm motion-safe:open:animate-in motion-safe:open:fade-in motion-safe:open:zoom-in-95 duration-300"
      >
        <a
          href={RENEWAL_PLAYLIST}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Watch all sessions on YouTube: Renewal by Payneless (opens in a new tab)"
          className="group block rounded-t-xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold"
        >
          <div className="relative isolate overflow-hidden px-4 min-[360px]:px-6 pt-32 sm:pt-40">
            <Image src={VE_BANNER} alt="" fill unoptimized className="-z-20 object-cover object-[center_30%] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-parchment via-parchment/50 via-30% to-transparent to-75%" />
            <h2 id="campaign-title" className="font-display text-4xl font-semibold">Renewal</h2>
            <p className="mt-1 text-sm text-ink">A D&amp;D campaign by Payneless</p>
          </div>
          <div className="px-4 min-[360px]:px-6 pt-4 pb-6">
            <p className="text-base leading-relaxed text-ink">
              Three groups set out on the island of Ve. The locals say that if you sail east, you’ll end up right back where you started.
            </p>
            <span className="mt-5 flex min-h-11 items-center justify-center gap-2 rounded-md bg-gold px-2 text-center text-sm font-semibold text-parchment-dark transition-colors group-hover:bg-ink group-active:bg-gold-muted">
              <Play className="size-4 shrink-0 fill-current" aria-hidden="true" />
              Watch all sessions on YouTube
            </span>
          </div>
        </a>
        <a
          href={discordInvite}
          target="_blank"
          rel="noopener noreferrer"
          className="group block border-t border-border bg-parchment-light px-4 min-[360px]:px-6 py-4 transition-colors hover:bg-secondary/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold"
        >
          <span className="flex items-center gap-1 text-sm font-medium text-gold underline-offset-4 group-hover:underline">
            Want your campaign featured?
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
          <span className="mt-1 block text-sm leading-relaxed text-ink-muted">
            Post your campaign name and a video link in #general on the Alaria Discord.
          </span>
          <span className="sr-only">Opens Discord in a new tab</span>
        </a>
        <Button
          variant="outline"
          size="icon"
          aria-label="Close campaign preview"
          onClick={() => dialog.current?.close()}
          className="absolute right-3 top-3 size-11 rounded-full bg-parchment/90"
        >
          <X aria-hidden="true" />
        </Button>
      </dialog>
    </>
  );
}
