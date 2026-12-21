/** Shared by MarkdownContent (heading ids) and EntryToc (jump links) so both agree on every id. */
export interface Heading {
  id: string;
  text: string;
  level: number;
  /** 1-based line in the markdown source, used to match rendered headings to ids. */
  line: number;
}

export function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'section'
  );
}

/** Returns a function that hands out unique ids, suffixing repeats with -2, -3 … */
export function uniqueSlugger(): (text: string) => string {
  const seen = new Map<string, number>();
  return (text) => {
    const base = slugify(text);
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    return n === 1 ? base : `${base}-${n}`;
  };
}

/** ATX headings (## – ####) of a markdown body, skipping fenced code. */
export function extractHeadings(markdown: string): Heading[] {
  const slug = uniqueSlugger();
  const out: Heading[] = [];
  let fence = false;
  const lines = markdown.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*(```|~~~)/.test(line)) { fence = !fence; continue; }
    if (fence) continue;
    const m = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const text = m[2].replace(/[*_`]|\[([^\]]*)\]\([^)]*\)/g, (_, t) => t ?? '').trim();
    out.push({ id: slug(text), text, level: m[1].length, line: i + 1 });
  }
  return out;
}
