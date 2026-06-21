import { MarkdownContent } from '@/components/codex/MarkdownContent';

/**
 * The boxed, player-facing read-aloud panel. Distinct from GM prose: a serif-italic
 * "read this aloud" card seated off the left margin. Renders the fence's text as
 * markdown so any resolved codex links / emphasis survive, but it is authored to stop
 * at the reaction point and never dictate a PC's response (§1.3, craft §7c).
 */
export function ReadAloud({ text }: { text: string }) {
  return (
    <div
      className="not-prose my-5 rounded-md border border-gold-muted/40 bg-parchment-light/50 px-5 py-4"
      style={{ borderLeft: '3px solid var(--gold-muted)' }}
    >
      <div className="mb-1.5 text-[10px] uppercase tracking-[0.16em] font-display text-gold-muted">
        Read aloud
      </div>
      <div
        className="font-serif italic leading-relaxed text-ink [&_a]:not-italic [&_a]:text-gold [&_p]:mb-2 [&_p:last-child]:mb-0"
        style={{ fontSize: '1.05rem' }}
      >
        <MarkdownContent content={text} />
      </div>
    </div>
  );
}
