import { MONSTER_ROLES, PAGE_LAYOUTS } from '@/types/codex';

/** What the codex compiler (src/lib/codex-compile/compile.ts) accepts in entity frontmatter. */

export interface Split { open: string; fm: string; close: string; body: string }

/** Split a source file into its frontmatter block and body, keeping delimiters so they rejoin byte-for-byte. */
export function splitSource(text: string): Split | null {
  const m = /^(---[ \t]*\r?\n)([\s\S]*?)(\r?\n---[ \t]*(?:\r?\n|$))([\s\S]*)$/.exec(text);
  return m ? { open: m[1], fm: m[2], close: m[3], body: m[4] } : null;
}
export const joinSource = (s: Split) => s.open + s.fm + s.close + s.body;

export const ENTITY_TYPES = [
  'overview', 'region', 'nation', 'city', 'town', 'fortress', 'ruins', 'wilderness', 'water', 'poi',
  'deity', 'daemon', 'plane', 'faction', 'creature', 'race', 'template', 'magic', 'artifact', 'event', 'era', 'person',
];
export const WEIGHTS = ['legendary', 'major', 'standard', 'minor', 'footnote'];
export const ATMOSPHERES = ['civilization', 'sacred', 'cursed', 'ancient', 'dangerous', 'trade', 'nature', 'water', 'default'];
export const ENTITY_CATEGORIES = ['race', 'culture', 'template', 'creature'];
export const CATEGORIES = ['geography', 'races', 'creatures', 'factions', 'magic', 'deities', 'cosmology', 'history', 'personae', 'artifacts'];
export const RELATIONS: Record<string, string[]> = {
  spatial: ['within', 'borders', 'controlsPassage', 'liesOn', 'separatedBy'],
  culture: ['inhabitedBy', 'originatedIn', 'worships', 'subraceOf', 'inhabits'],
  cosmology: ['attunedTo', 'inhabits', 'sourceOf', 'channels', 'requires', 'flipSideOf'],
  polity: ['capitalOf', 'memberOf', 'ruledBy', 'rivalOf', 'allyOf', 'protects', 'atWarWith', 'tributaryOf'],
  history: ['participatedIn', 'occurredDuring', 'precededBy', 'caused', 'within'],
  origin: ['createdBy', 'ruinsOf', 'foundedBy', 'successorOf'],
  economy: ['tradesWith', 'produces', 'skyRouteTo'],
  possession: ['guards', 'boundTo', 'imprisons'],
};

export interface FieldDoc { key: string; required?: boolean; summary: string; values?: string[] }
export const FIELDS: FieldDoc[] = [
  { key: 'id', required: true, summary: 'Stable identifier and page URL. Never change it; saving is refused without it.' },
  { key: 'name', required: true, summary: 'Page title, shown in search and links. Mentions of this name in other entries become links.' },
  { key: 'entityType', required: true, summary: 'What kind of thing this is. Drives the category, default weight, atmosphere and card style.', values: ENTITY_TYPES },
  { key: 'blurb', summary: 'One-sentence summary for cards and search results.' },
  { key: 'coordinates', summary: 'Map pin as [x, y] in map pixels. Omit for entries with no place on the map.' },
  { key: 'zoomLevel', summary: 'Map zoom (a number) at which the pin appears.' },
  { key: 'tags', summary: 'List of lowercase words. Some set the page mood (e.g. temple, ruins, trade).' },
  { key: 'aliases', summary: 'Other names for search and link detection.' },
  { key: 'sources', summary: 'List of where the material comes from.' },
  { key: 'relations', summary: 'List of typed links to other entries: { rel: spatial, kind: within, target: "<id>" }. The "within" kind sets what contains this entry.' },
  { key: 'weight', summary: 'How prominent the page is. Left out, it follows entityType and body length.', values: WEIGHTS },
  { key: 'atmosphere', summary: 'Page tint. Left out, it follows tags then entityType.', values: ATMOSPHERES },
  { key: 'category', summary: 'Only for entityType overview: which top-level category the page heads.', values: CATEGORIES },
  { key: 'entityCategory', summary: 'Taxonomy axis for race/creature pages.', values: ENTITY_CATEGORIES },
  { key: 'banner', summary: 'Hero image URL. Left out, the first image in the body is used on cards.' },
  { key: 'bannerPosition', summary: 'CSS object-position for the banner crop, e.g. "50% 25%".' },
  { key: 'bannerPositionPhone', summary: 'Banner crop on phones for the full-height layout, e.g. "17% 30%". Left out, it follows bannerPosition.' },
  { key: 'bannerHeight', summary: 'Banner minimum height in pixels (a number).' },
  { key: 'layout', summary: 'Page style; needs a banner. portrait: an upright banner beside the text. full-height: a wide banner filling the first screen. illustrated: one centred column with wide framed pictures; for an upright picture, end its URL with #upright so it is not cropped. Left out, the standard banner page.', values: [...PAGE_LAYOUTS] },
  { key: 'role', summary: 'Combat role on monster pages.', values: [...MONSTER_ROLES] },
  { key: 'statblocks', summary: 'List of statblock references: { id, system: dnd5e, label, cr }. The ids must exist as statblock files.' },
  { key: 'review', summary: 'Editorial review marker; not shown on the page.' },
];
const KNOWN = new Map(FIELDS.map((f) => [f.key, f]));

export interface Issue { level: 'error' | 'warn' | 'info'; key?: string; line?: number; message: string }

interface Top { key: string; value: string; line: number; raw: string[] }

/** Top-level `key: value` lines of the frontmatter, each with its indented continuation lines. */
function topLevel(fm: string): Top[] {
  const out: Top[] = [];
  fm.split(/\r?\n/).forEach((l, i) => {
    const m = /^([A-Za-z_][\w-]*)\s*:\s*(.*)$/.exec(l);
    if (m) out.push({ key: m[1], value: m[2].trim(), line: i + 1, raw: [] });
    else if (out.length && l.trim()) out[out.length - 1].raw.push(l);
  });
  return out;
}
const unquote = (v: string) => v.replace(/^["']|["']$/g, '');

export function validate(text: string, originalId: string | undefined): { issues: Issue[]; present: Set<string> } {
  const issues: Issue[] = [];
  const s = splitSource(text);
  if (!s) {
    issues.push({ level: 'error', message: 'No frontmatter block. The file must start with a line of three dashes, then the fields, then another line of three dashes.' });
    return { issues, present: new Set() };
  }
  const tops = topLevel(s.fm);
  const present = new Set(tops.map((t) => t.key));
  const seen = new Set<string>();
  for (const t of tops) {
    if (seen.has(t.key)) issues.push({ level: 'error', key: t.key, line: t.line, message: `"${t.key}" appears twice; the file will not parse.` });
    seen.add(t.key);
  }
  const get = (k: string) => tops.find((t) => t.key === k);
  const enumCheck = (k: string, allowed: string[]) => {
    const t = get(k);
    if (!t || !t.value) return;
    const v = unquote(t.value);
    if (!allowed.includes(v)) issues.push({ level: k === 'role' ? 'error' : 'warn', key: k, line: t.line, message: `"${v}" is not a known ${k}. Use one of: ${allowed.join(', ')}.` });
  };

  const id = get('id');
  if (!id || !id.value) issues.push({ level: 'error', key: 'id', message: 'The id field is required.' });
  else if (originalId && unquote(id.value) !== originalId) issues.push({ level: 'error', key: 'id', line: id.line, message: `The id was "${originalId}". Changing it would orphan this page and every link to it.` });
  const name = get('name');
  if (!name || !unquote(name.value)) issues.push({ level: 'error', key: 'name', message: 'The name field is required; the page title and links come from it.' });
  const et = get('entityType');
  if (!et) issues.push({ level: 'warn', key: 'entityType', message: 'No entityType; the entry is filed as "uncategorized" under Geography.' });
  else enumCheck('entityType', ENTITY_TYPES);
  enumCheck('weight', WEIGHTS);
  enumCheck('atmosphere', ATMOSPHERES);
  enumCheck('entityCategory', ENTITY_CATEGORIES);
  enumCheck('layout', [...PAGE_LAYOUTS]);
  if (get('layout') && !get('banner')) issues.push({ level: 'warn', key: 'layout', message: 'The layout needs a banner; without one the page uses the standard style.' });
  enumCheck('role', [...MONSTER_ROLES]);
  if (et && unquote(et.value) === 'overview') {
    const c = get('category');
    if (!c) issues.push({ level: 'warn', key: 'category', message: 'Overview pages need a category, or they are filed under Geography.' });
    else enumCheck('category', CATEGORIES);
  }
  const co = get('coordinates');
  if (co && !/^\[\s*-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?\s*\]$/.test(co.value))
    issues.push({ level: 'warn', key: 'coordinates', line: co.line, message: 'Coordinates should be [x, y] with two numbers, e.g. [36, 459].' });
  for (const k of ['zoomLevel', 'bannerHeight']) {
    const t = get(k);
    if (t && !/^-?\d+(\.\d+)?$/.test(t.value)) issues.push({ level: 'warn', key: k, line: t.line, message: `${k} must be a plain number.` });
  }
  for (const k of ['tags', 'aliases', 'sources', 'relations', 'statblocks']) {
    const t = get(k);
    if (t && t.value && !t.value.startsWith('[')) issues.push({ level: 'warn', key: k, line: t.line, message: `${k} must be a list ([a, b] or one "- item" per line).` });
  }
  const rel = get('relations');
  if (rel) {
    const lines = [rel.value, ...rel.raw].join('\n');
    for (const m of lines.matchAll(/rel:\s*([A-Za-z]+)\s*,\s*kind:\s*([A-Za-z]+)/g)) {
      const kinds = RELATIONS[m[1]];
      if (!kinds) issues.push({ level: 'warn', key: 'relations', message: `Unknown relation group "${m[1]}". Known: ${Object.keys(RELATIONS).join(', ')}.` });
      else if (!kinds.includes(m[2])) issues.push({ level: 'warn', key: 'relations', message: `"${m[2]}" is not a known kind under ${m[1]}. Known: ${kinds.join(', ')}.` });
    }
    const n = (lines.match(/rel:/g) ?? []).length;
    if (n !== (lines.match(/target:/g) ?? []).length) issues.push({ level: 'warn', key: 'relations', message: 'Every relation needs a target.' });
  }
  for (const t of tops) if (!KNOWN.has(t.key)) issues.push({ level: 'info', key: t.key, line: t.line, message: `"${t.key}" is not a built-in field, so it shows in the sidebar as a fact.` });

  const m = s.body.indexOf('<!-- mechanics -->'), a = s.body.indexOf('<!-- author-notes -->');
  if (m >= 0 && a >= 0 && a < m) issues.push({ level: 'warn', message: 'The author-notes marker comes before the mechanics marker, so the mechanics text is dropped. Author notes must be last.' });
  return { issues, present };
}
