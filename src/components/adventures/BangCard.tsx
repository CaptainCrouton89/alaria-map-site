import type { ReactNode } from 'react';

/** A parsed `Mode · Intent · Difficulty` encounter-beat tag line (§1.6). */
export interface BeatTag {
  mode: string;
  intent: string;
  difficulty: string;
}

// The craft vocabulary (craft guide §A). Intent is the strongest discriminator of a
// beat tag line from ordinary prose, so detection keys on it. A plain array + indexOf is
// used over a Set/`.some()`/char-class regex to stay robust through prod minification.
const INTENTS = [
  'Gate', 'Pressure', 'Revelation', 'Choice', 'Showcase', 'Reward', 'Climax', 'Reversal',
];

// An Intent (or Mode) may tip or compound, e.g. `Climax/Choice`, `Reversal/Climax`,
// `Social→Combat` — normalise the joiners to `/` then split on the literal string.
function splitTokens(s: string): string[] {
  const out: string[] = [];
  for (const raw of s.replace(/→/g, '/').replace(/>/g, '/').split('/')) {
    const t = raw.trim();
    if (t) out.push(t);
  }
  return out;
}

/** True when the (possibly compound) Intent token includes Choice — i.e. the beat is a Bang. */
export function intentIsChoice(intent: string): boolean {
  return splitTokens(intent).indexOf('Choice') !== -1;
}

/**
 * Parse the first line under a `####` beat heading. Returns the three tags when the
 * line is a `Mode · Intent · Difficulty` triple (middot U+00B7 separated) whose middle
 * token names a known Intent (including compounds like `Climax/Choice`), else null. Used
 * by {@link AdventureBody}'s `p` override to find beats — and Bangs — without a brittle scan.
 */
export function parseBeatTag(line: string): BeatTag | null {
  const parts: string[] = [];
  for (const raw of line.split('·')) {
    const t = raw.trim();
    if (t) parts.push(t);
  }
  if (parts.length !== 3) return null;
  let known = false;
  for (const seg of splitTokens(parts[1])) {
    if (INTENTS.indexOf(seg) !== -1) known = true;
  }
  if (!known) return null;
  return { mode: parts[0], intent: parts[1], difficulty: parts[2] };
}

function TagChip({ children, accent = false }: { children: ReactNode; accent?: boolean }) {
  return (
    <span
      className={`inline-block rounded-sm border px-1.5 py-0.5 text-[10px] uppercase tracking-[0.12em] font-display ${
        accent
          ? 'border-gold text-gold bg-gold/[0.08]'
          : 'border-border text-ink-muted bg-parchment'
      }`}
    >
      {children}
    </span>
  );
}

/**
 * The styled tag strip + body for one encounter beat. A Bang (Intent = Choice) gets a
 * distinct gold decision-card accent; every other beat still shows its `Mode · Intent ·
 * Difficulty` chip strip so the page reads consistently. The body is rendered markdown
 * (`<MarkdownContent>` from the fenced beat block) so resolved codex links survive, with the
 * source clause breaks preserved as hard breaks by the generator.
 */
export function BangCard({ tag, children }: { tag: BeatTag; children: ReactNode }) {
  const isChoice = intentIsChoice(tag.intent);
  return (
    <div
      className={`not-prose my-4 rounded-md border-l-2 py-3 pl-4 pr-3 ${
        isChoice ? 'border-gold bg-gold/[0.05]' : 'border-border bg-parchment-light/40'
      }`}
    >
      <div className="mb-2 flex flex-wrap items-center gap-1.5">
        {isChoice && (
          <span className="mr-1 text-[10px] uppercase tracking-[0.16em] font-display text-gold">
            Decision
          </span>
        )}
        <TagChip>{tag.mode}</TagChip>
        <TagChip accent={isChoice}>{tag.intent}</TagChip>
        <TagChip>{tag.difficulty}</TagChip>
      </div>
      <div className="text-[0.95rem] leading-relaxed text-ink-muted [&_a]:text-gold [&_a]:underline [&_a]:underline-offset-2 [&_strong]:text-ink [&_p]:m-0 [&_li]:mb-1 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </div>
  );
}
