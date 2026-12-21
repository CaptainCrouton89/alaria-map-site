// The one definition of an "unfinished" codex entry. Imported by the compiler (plain Node type
// stripping: relative imports only, no `@/` alias) and by the site.

/** A body line that is scaffolding rather than prose (TODO, TBD, WIP, stub, N/A…). */
export const PLACEHOLDER_RE = /^(todo|tbd|wip|stub|n\/?a|xxx|placeholder|\.\.\.)\b/i;

/**
 * A stub still has fewer real words than this. Measured on the 246 entity files that contain a
 * placeholder line: 234 have 55 words or fewer of real text, and the other 12 are articles of
 * 236 to 2,538 words with a TODO left in a section. Anything between would be a judgment call.
 */
export const STUB_MAX_WORDS = 120;

function lines(body: string): string[] {
  return body.split('\n').map((l) => l.trim());
}

/** The body with placeholder lines removed. Real text, headings and links are untouched. */
export function withoutPlaceholders(body: string): string {
  return body
    .split('\n')
    .filter((l) => !PLACEHOLDER_RE.test(l.trim()))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** True when the body has a placeholder line and under STUB_MAX_WORDS words of other prose (headings excluded). */
export function isStubBody(body: string): boolean {
  const all = lines(body);
  if (!all.some((l) => PLACEHOLDER_RE.test(l))) return false;
  const words = all
    .filter((l) => l && !l.startsWith('#') && !PLACEHOLDER_RE.test(l))
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return words < STUB_MAX_WORDS;
}

export const isStubEntry = (entry: { content: string }): boolean => isStubBody(entry.content);

/** A random entry for "Wander", preferring finished ones; stubs stay reachable when nothing else is left. */
export function pickWanderEntry<T extends { stub?: boolean }>(index: T[]): T | undefined {
  const finished = index.filter((e) => !e.stub);
  const pool = finished.length ? finished : index;
  return pool[Math.floor(Math.random() * pool.length)];
}
