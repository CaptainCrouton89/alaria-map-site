import { EyeOff } from 'lucide-react';
import { MarkdownContent } from '@/components/codex/MarkdownContent';

/**
 * A styled "GM only" callout for the ` ```gm ``` ` fence. The adventure page is a
 * GM-facing tool, so this content renders here — but it is stripped from the search
 * index and OG summaries upstream (WS1), so secrets never leak into previews (§1.3).
 * Visually flagged in the perilous hue so it reads as not-for-players at a glance.
 */
export function GMCallout({ text }: { text: string }) {
  return (
    <div
      className="not-prose my-5 rounded-md border px-5 py-4"
      style={{ borderColor: 'rgba(208,106,90,0.4)', background: 'rgba(208,106,90,0.06)' }}
    >
      <div
        className="mb-2 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] font-display"
        style={{ color: 'rgba(208,106,90,0.95)' }}
      >
        <EyeOff className="h-3 w-3" aria-hidden />
        GM only — not for players
      </div>
      <div className="text-[0.95rem] leading-relaxed text-ink-muted [&_a]:text-gold [&_li]:mb-1 [&_p]:mb-2 [&_p:last-child]:mb-0 [&_strong]:text-ink [&_ul]:list-disc [&_ul]:pl-5">
        <MarkdownContent content={text} />
      </div>
    </div>
  );
}
