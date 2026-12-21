import { getIndexRows } from '@/lib/seo';

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://world.alariawiki.online';
const SHOWN = new Set(['legendary', 'major', 'standard']);

export const dynamic = 'force-dynamic';

/** llms.txt (llmstxt.org): a Markdown map of the codex for AI assistants and answer engines. */
export async function GET() {
  const rows = (await getIndexRows()).filter((r) => SHOWN.has(r.weight ?? ''));
  const byType = new Map<string, typeof rows>();
  for (const r of rows) {
    const k = r.entityType ?? 'other';
    byType.set(k, [...(byType.get(k) ?? []), r]);
  }
  const sections = [...byType.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([type, list]) =>
      `## ${type}\n\n` +
      list
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((r) => `- [${r.name}](${BASE}/codex/${r.id})${r.blurb ? `: ${r.blurb.replace(/\s+/g, ' ')}` : ''}`)
        .join('\n'),
    );
  const body = `# The Codex of Alaria

> Alaria is the original fantasy world of the Heart Rush tabletop roleplaying game. This codex is its illustrated encyclopedia and interactive map: realms, cities, peoples, gods, factions, creatures and history, linked by their relations.

- [Interactive map](${BASE}/)
- [Codex home](${BASE}/codex)
- [Adventures set in Alaria](${BASE}/adventures)
- [Full entry list (sitemap)](${BASE}/sitemap.xml)

${sections.join('\n\n')}
`;
  return new Response(body, { headers: { 'content-type': 'text/markdown; charset=utf-8' } });
}
