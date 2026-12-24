/**
 * Build step: content/adventures/  ->  adventure compiled outputs.
 *
 * An adventure is one file, `<slug>.md`. A campaign is a folder, `<slug>/`: `index.md` is the
 * campaign itself (same frontmatter as an adventure) and every other `.md` is one chapter,
 * shown at /adventures/<slug>/<file name>.
 *
 * Sibling of scripts/build-codex.mts. Adventure files are canonical; this regenerates
 * (NEVER hand-edit any of these — edit the .md source and re-run):
 *   - data/adventures/compiled.json      ({ byId: Record<advId, Adventure> }, server-read, pretty)
 *   - public/adventures-search.json      (AdventureSearchEntry[] (+searchText), client, minified)
 *   - data/adventures/by-location.json   ({ [codexId]: AdventureRef[] } reverse index, server, pretty)
 *
 * Reads data/codex/compiled.json (the codex byId index) to resolve [[wikilinks]], validate
 * `visits`/`anchors`/scene `place=` ids, and resolve visit names — so this build runs AFTER the
 * codex build (`alaria-codex build`). It NEVER writes the codex outputs.
 *
 * Run: node scripts/build-adventures.mts   (native ESM + Node type-stripping; no tsx)
 */
import * as fs from 'fs';
import * as path from 'path';
import matter from 'gray-matter';
import type {
  Adventure,
  AdventureChapter,
  AdventureScene,
  AdventureSearchEntry,
  AdventureRef,
  Lead,
  LeadType,
} from '../src/types/adventure';
import type { EntityRef } from '../src/types/codex';

const REPO = path.resolve(import.meta.dirname, '..');
const ADV_DIR = path.join(REPO, 'content/adventures');
const DATA = path.join(REPO, 'data');
const PUBLIC = path.join(REPO, 'public');
const ADV_DATA = path.join(DATA, 'adventures');
const CODEX_COMPILED = path.join(DATA, 'codex', 'compiled.json');

// ---- codex index (read-only input) ---------------------------------------
type CodexRecord = { name: string; coordinates?: [number, number] };
const codex = JSON.parse(fs.readFileSync(CODEX_COMPILED, 'utf8')) as { byId: Record<string, CodexRecord> };
const codexById = codex.byId;

// ---- enums (the §1.2 schema + sentinel vocabularies) ---------------------
const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const LENGTHS = new Set(['one-shot', 'short', 'campaign']);
const CAPABILITIES = new Set(['fresh', 'seasoned', 'veteran']);
const STATUSES = new Set(['draft', 'playtest', 'published']);
const ATMOSPHERES = new Set([
  'civilization', 'sacred', 'cursed', 'ancient', 'dangerous', 'trade', 'nature', 'water', 'default',
]);
const SCENE_TYPES = new Set(['location', 'person', 'org', 'event', 'activity']);
const LEAD_TYPES = new Set(['clue', 'geography', 'temporal', 'proactive', 'trail', 'player']);

// ---- lint accumulator ----------------------------------------------------
type Severity = 'error' | 'warning';
interface Finding { severity: Severity; lint: string; adv: string; detail: string }
const findings: Finding[] = [];
const err = (lint: string, adv: string, detail: string) => findings.push({ severity: 'error', lint, adv, detail });
const warn = (lint: string, adv: string, detail: string) => findings.push({ severity: 'warning', lint, adv, detail });

// Schema-validation failures are build-fatal (no record can be built) — collected separately.
const schemaErrors: string[] = [];

// ---- helpers -------------------------------------------------------------

const AUTHOR_SENTINEL = '<!-- author-notes -->';
/** Strip the private author-notes block (sentinel -> EOF). Parity with build-codex's stripAuthorNotes. */
function stripAuthorNotes(content: string): string {
  const i = content.indexOf(AUTHOR_SENTINEL);
  return i < 0 ? content : content.slice(0, i).trim();
}

/** Parse `key=value` / `key="quoted value"` attribute pairs out of a sentinel's inner text. */
function parseAttrs(inner: string): Record<string, string> {
  const out: Record<string, string> = {};
  const re = /([\w-]+)=(?:"([^"]*)"|(\S+))/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(inner))) out[m[1]] = m[2] !== undefined ? m[2] : m[3];
  return out;
}

// Codex wikilink resolver — regex + warn/plaintext fallback reused VERBATIM from build-codex.mts:372.
const WIKILINK_RE = /\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g;
/** Resolve [[id]] / [[id|display]] -> [display|name](/codex/<id>); unresolved -> plain text. */
function resolveWikilinksToLinks(body: string): string {
  return body.replace(WIKILINK_RE, (_full, id: string, display?: string) => {
    const key = id.trim();
    const t = codexById[key];
    if (!t) return (display ?? key).trim();
    return `[${(display ?? t.name).trim()}](/codex/${key})`;
  });
}
/** Resolve [[id]] / [[id|display]] -> plain display/name text (for the spoiler-free search blob). */
function resolveWikilinksToText(body: string): string {
  return body.replace(WIKILINK_RE, (_full, id: string, display?: string) => {
    const key = id.trim();
    return (display ?? codexById[key]?.name ?? key).trim();
  });
}

/** Frontmatter + body of a file under content/adventures; unreadable frontmatter is a schema error. */
function readSource(file: string): { data: Record<string, any>; body: string } | null {
  try {
    const { data, content } = matter(fs.readFileSync(path.join(ADV_DIR, file), 'utf8'));
    return { data, body: stripAuthorNotes(content.trim()) };
  } catch (e) {
    schemaErrors.push(`${file}: frontmatter is not valid YAML (quote any value containing a colon): ${(e as Error).message}`);
    return null;
  }
}

const arr = (v: unknown): string[] | undefined => (Array.isArray(v) ? v.map(String) : undefined);

// Sentinel scanners (single-line HTML comments). Non-greedy to the first `-->`.
const SCENE_REPLACE_RE = /<!--\s*scene\b([\s\S]*?)-->/g;
const LEAD_REPLACE_RE = /<!--\s*lead\b[\s\S]*?-->/g;
const STATS_REPLACE_RE = /<!--\s*stats\b[\s\S]*?-->/g;
const SENTINEL_SCAN_RE = /<!--\s*(scene|lead|stats)\b([\s\S]*?)-->/g;

// Beat-tag vocabulary — keep in sync with BangCard.tsx's INTENTS (src/components/adventures/BangCard.tsx).
// A beat tag is `Mode · Intent · Difficulty` (middot U+00B7) whose middle token names a known Intent
// (incl. compounds like `Climax/Choice`); Intent is the discriminator.
const BEAT_INTENTS = ['Gate', 'Pressure', 'Revelation', 'Choice', 'Showcase', 'Reward', 'Climax', 'Reversal'];
function isBeatTagLine(line: string): boolean {
  const parts = line.split('·').map((s) => s.trim()).filter(Boolean);
  if (parts.length !== 3) return false;
  return parts[1].replace(/→/g, '/').replace(/>/g, '/').split('/').map((s) => s.trim())
    .some((seg) => BEAT_INTENTS.includes(seg));
}
// A beat's prose body ends at the first blank / list / heading / quote / fence line.
const BEAT_BODY_STOP = /^\s*([-*+]\s|\d+\.\s|#{1,6}\s|>|`{3})/;
/**
 * Wrap each `#### …` beat's tag paragraph in a ```adv-beat fence so AdventureBody dispatches it
 * through the prod-proven fenced-block path (the old `p`-override beat scan diverged under prod
 * minification for compound-Intent beats). The fence carries the tag line + the beat's prose body
 * (one markdown paragraph); body lines get a hard break (two trailing spaces) so the re-render keeps
 * the Situation/Stakes/… line structure. Any following list (e.g. a Bang's Resolutions) stays
 * OUTSIDE the fence — exactly as the old paragraph-only BangCard did.
 */
function wrapBeats(content: string): string {
  const lines = content.split('\n');
  const out: string[] = [];
  let i = 0;
  while (i < lines.length) {
    out.push(lines[i]);
    if (!/^####\s+/.test(lines[i])) { i++; continue; }
    let j = i + 1;
    while (j < lines.length && lines[j].trim() === '') j++;
    if (j >= lines.length || !isBeatTagLine(lines[j].trim())) { i++; continue; }
    for (let b = i + 1; b < j; b++) out.push(lines[b]); // blank line(s) between heading and tag
    const tag = lines[j].trim();
    const bodyLines: string[] = [];
    let k = j + 1;
    while (k < lines.length && lines[k].trim() !== '' && !BEAT_BODY_STOP.test(lines[k])) {
      bodyLines.push(lines[k]);
      k++;
    }
    out.push('```adv-beat', tag);
    for (let b = 0; b < bodyLines.length; b++) {
      out.push(b === bodyLines.length - 1 ? bodyLines[b] : bodyLines[b] + '  '); // 2 spaces = hard break
    }
    out.push('```');
    i = k;
  }
  return out.join('\n');
}

/**
 * The render-token `content`: full GM-facing markdown for compiled.json.
 *  - wikilinks -> /codex/<id> links
 *  - scene sentinels -> ```adv-scene\n<sceneId>\n``` tokens (WS2 renders these as SceneCards)
 *  - #### beat tag paragraphs -> ```adv-beat fences (prod-robust BangCard dispatch)
 *  - lead + stats sentinels stripped (their data lives structured in scenes[])
 *  - read-aloud / gm fences + `## GM secrets` KEPT (GM-facing page renders them)
 */
function buildContent(body: string): string {
  let out = body.replace(SCENE_REPLACE_RE, (_full, inner: string) => {
    const a = parseAttrs(inner);
    return '```adv-scene\n' + (a['id'] ?? '') + '\n```';
  });
  out = out.replace(LEAD_REPLACE_RE, '').replace(STATS_REPLACE_RE, '');
  out = resolveWikilinksToLinks(out);
  out = wrapBeats(out);
  return out.replace(/\n{3,}/g, '\n\n').trim();
}

/**
 * The spoiler-free `searchText` for the search index / OG summary:
 *  - `## GM secrets` section stripped (to next h2 or EOF)
 *  - ```gm fences stripped entirely
 *  - ```read-aloud fences kept as plain text (player-facing)
 *  - sentinels removed; wikilinks flattened to plain names; light markdown de-marking
 */
function buildSearchText(body: string): string {
  let st = body.replace(/\n##\s+GM secrets\b[\s\S]*?(?=\n##\s|$)/i, '\n');
  st = st.replace(/```gm\b[\s\S]*?```/g, '');
  st = st.replace(/```read-aloud\b[ \t]*\r?\n?([\s\S]*?)```/g, '$1');
  st = st.replace(/<!--[\s\S]*?-->/g, '');
  st = resolveWikilinksToText(st);
  st = st.replace(/^#{1,6}\s+/gm, '').replace(/\*\*/g, '');
  return st.replace(/\n{3,}/g, '\n\n').trim();
}

/**
 * bangUnderspecified lint: a `#### …` beat whose tag line is `<Mode> · Choice · <Difficulty>`
 * (Intent EXACTLY `Choice`) must carry ≥2 Resolutions bullets. Compound intents like
 * `Climax/Choice` are NOT Bangs by this rule (they prove out in prose).
 */
function lintBangs(body: string, advId: string): void {
  const lines = body.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (!/^####\s+/.test(lines[i])) continue;
    const beatName = lines[i].replace(/^####\s+/, '').trim();
    let j = i + 1;
    while (j < lines.length && lines[j].trim() === '') j++;
    if (j >= lines.length) continue;
    const tag = lines[j].trim();
    const parts = tag.split('·').map((s) => s.trim());
    if (parts.length !== 3 || parts[1] !== 'Choice') continue;

    let bullets = 0;
    let inRes = false;
    for (let k = j + 1; k < lines.length; k++) {
      const ln = lines[k];
      if (/^#{2,6}\s/.test(ln)) break; // next beat/scene/section ends this beat
      if (/^Resolutions\b/.test(ln.trim())) { inRes = true; continue; }
      if (inRes) {
        if (/^\s*[-*]\s+/.test(ln)) bullets++;
        else if (ln.trim() === '') continue;
        else break; // first non-bullet, non-blank line ends the Resolutions list
      }
    }
    if (bullets < 2) err('bangUnderspecified', advId, `Bang "${beatName}" (${tag}) has ${bullets} Resolutions bullet(s) (<2)`);
  }
}

// ---- campaign chapters ---------------------------------------------------

type ChapterSource = Omit<AdventureChapter, 'content' | 'visitsResolved'> & { body: string };

/** Every chapter of a campaign folder, in `position` order. Schema errors name the chapter file. */
function readChapters(folder: string): ChapterSource[] {
  const chapters: ChapterSource[] = [];
  const fileByPosition = new Map<number, string>();
  const names = fs.readdirSync(path.join(ADV_DIR, folder)).filter((f) => f.endsWith('.md') && f !== 'index.md').sort();
  for (const name of names) {
    const file = `${folder}/${name}`;
    const source = readSource(file);
    if (!source) continue;
    const d = source.data;
    const before = schemaErrors.length;
    const here = (msg: string) => schemaErrors.push(`${file}: ${msg}`);
    const slug = name.slice(0, -'.md'.length);

    if (!SLUG_RE.test(slug)) here(`file name becomes the page address, so use only lowercase letters, digits and hyphens`);
    if (typeof d.title !== 'string' || !d.title) here(`'title' required`);
    if (typeof d.summary !== 'string' || !d.summary) here(`'summary' required`);
    if (!Array.isArray(d.visits)) here(`'visits' required (a list of codex ids; [] if the chapter has none)`);
    if (d.playtime !== undefined && typeof d.playtime !== 'string') here(`'playtime' must be a string`);
    if (!Number.isInteger(d.position)) here(`'position' required and must be a whole number (got ${JSON.stringify(d.position)})`);
    else {
      const taken = fileByPosition.get(d.position);
      if (taken) here(`'position' ${d.position} is already used by ${taken}`);
      else fileByPosition.set(d.position, file);
    }

    if (schemaErrors.length > before) continue;
    chapters.push({
      slug,
      title: d.title,
      position: d.position,
      summary: d.summary,
      playtime: d.playtime,
      visits: (d.visits as unknown[]).map(String),
      body: source.body,
    });
  }
  return chapters.sort((a, b) => a.position - b.position);
}

// ---- per-adventure build -------------------------------------------------

interface Built { adv: Adventure; searchEntry: AdventureSearchEntry & { searchText: string }; ref: AdventureRef }

/** Build `<slug>.md`, or the campaign in `folder` whose own file is `<folder>/index.md`. */
function buildAdventure(file: string, folder?: string): Built | null {
  const before = schemaErrors.length;
  const chapterSources = folder ? readChapters(folder) : [];
  const source = readSource(file);
  if (!source) return null;
  const { data: d, body } = source;
  const here = (msg: string) => schemaErrors.push(`${file}: ${msg}`);

  // ── §1.2 schema validation (fatal) ──
  const id = typeof d.id === 'string' ? d.id : '';
  if (!id || !id.startsWith('adv-')) here(`'id' required and must be \`adv-<slug>\` (got ${JSON.stringify(d.id)})`);
  else if (folder && id !== `adv-${folder}`) here(`'id' must match the folder name: adv-${folder} (got ${id})`);
  else if (compiledById[id]) here(`'id' ${id} is already used by another adventure`);
  if (typeof d.title !== 'string' || !d.title) here(`'title' required`);
  if (d.kind !== 'adventure') here(`'kind' must be 'adventure' (got ${JSON.stringify(d.kind)})`);
  if (typeof d.blurb !== 'string' || !d.blurb) here(`'blurb' required`);
  if (typeof d.summary !== 'string' || !d.summary) here(`'summary' required`);
  if (typeof d.length !== 'string' || !LENGTHS.has(d.length)) here(`'length' must be one of ${[...LENGTHS].join('|')} (got ${JSON.stringify(d.length)})`);
  const pb = d.partyBand;
  if (!pb || typeof pb !== 'object') here(`'partyBand' required`);
  else {
    if (typeof pb.size !== 'string' || !pb.size) here(`'partyBand.size' required`);
    if (typeof pb.capability !== 'string' || !CAPABILITIES.has(pb.capability)) here(`'partyBand.capability' must be one of ${[...CAPABILITIES].join('|')} (got ${JSON.stringify(pb?.capability)})`);
  }
  if (!Array.isArray(d.anchors) || d.anchors.length < 1) here(`'anchors' required (>=1)`);
  if (!Array.isArray(d.visits) || d.visits.length < 1) here(`'visits' required (>=1)`);
  if (d.playtime !== undefined && typeof d.playtime !== 'string') here(`'playtime' must be a string`);
  if (d.atmosphere !== undefined && !(typeof d.atmosphere === 'string' && ATMOSPHERES.has(d.atmosphere))) here(`'atmosphere' out of enum (got ${JSON.stringify(d.atmosphere)})`);
  if (d.status !== undefined && !(typeof d.status === 'string' && STATUSES.has(d.status))) here(`'status' out of enum (got ${JSON.stringify(d.status)})`);
  if (d.systems !== undefined && !Array.isArray(d.systems)) here(`'systems' must be a list`);

  if (schemaErrors.length > before) return null; // can't build a record from invalid frontmatter

  const slug = id.slice('adv-'.length);
  const anchors = (d.anchors as unknown[]).map(String);
  const ownVisits = (d.visits as unknown[]).map(String);
  const visits = chapterSources.length ? [...new Set([ownVisits, ...chapterSources.map((c) => c.visits)].flat())] : ownVisits;
  const status = (d.status as Adventure['status']) ?? 'draft';
  const systems = Array.isArray(d.systems) ? (d.systems as unknown[]).map(String) : [];

  // Every page of the adventure: its own, then one per chapter. `label` names the page in lint
  // output; `href` is set only in a campaign, where a lead can cross from one page to another.
  const pages = [
    { label: id, href: folder && `/adventures/${slug}`, body, visits: ownVisits, anchors },
    ...chapterSources.map((c) => ({ label: `${id}/${c.slug}`, href: `/adventures/${slug}/${c.slug}`, body: c.body, visits: c.visits, anchors: [] as string[] })),
  ];

  // ── scene / lead / stats sentinel scan (nearest-preceding-scene association) ──
  const scenes: AdventureScene[] = [];
  const sceneById = new Map<string, AdventureScene>();
  const seenEncounter = new Set<string>();
  for (const page of pages) {
    let current: AdventureScene | null = null;

    for (const m of page.body.matchAll(SENTINEL_SCAN_RE)) {
      const kind = m[1];
      const a = parseAttrs(m[2]);

      if (kind === 'scene') {
        const sid = a['id'] ?? '';
        if (sceneById.has(sid)) err('duplicateSceneId', page.label, `scene id '${sid}' declared more than once`);
        const sceneType = SCENE_TYPES.has(a['type']) ? a['type'] : 'location';
        const place = a['place'];
        const coords = place ? codexById[place]?.coordinates : undefined;
        const scene: AdventureScene = {
          id: sid,
          ...(page.href ? { page: page.href } : {}),
          type: sceneType as AdventureScene['type'],
          place,
          tag: a['tag'] === 'optional' ? 'optional' : 'core',
          mustReach: a['must-reach'] === 'true',
          leadsOut: [],
          leadsIn: [],
          encounterIds: [],
          ...(coords ? { coordinates: coords } : {}),
        };
        scenes.push(scene);
        if (!sceneById.has(sid)) sceneById.set(sid, scene);
        current = scene;
      } else if (kind === 'lead') {
        if (!current) { warn('orphanScene', page.label, `lead with no preceding scene: ${m[0]}`); continue; }
        const type = (LEAD_TYPES.has(a['type']) ? a['type'] : 'clue') as LeadType;
        const lead: Lead = { from: current.id, to: a['to'] ?? '', type, via: a['via'] ?? '', ...(a['reveals'] ? { reveals: a['reveals'] } : {}) };
        current.leadsOut.push(lead);
      } else if (kind === 'stats') {
        if (!current) continue;
        const enc = a['encounter'];
        if (!enc) continue;
        if (seenEncounter.has(enc)) err('duplicateEncounterId', page.label, `encounter id '${enc}' declared more than once`);
        else { seenEncounter.add(enc); current.encounterIds.push(enc); }
      }
    }
  }

  // computed inverse lead graph + flat encounter list
  const allLeads = scenes.flatMap((s) => s.leadsOut);
  for (const s of scenes) s.leadsIn = allLeads.filter((l) => l.to === s.id);
  const encounterIds = scenes.flatMap((s) => s.encounterIds);

  const placesOn = (href?: string) => scenes.filter((s) => s.page === href).map((s) => s.place).filter((p): p is string => Boolean(p));
  const labelOf = (s: AdventureScene) => pages.find((p) => p.href === s.page)?.label ?? id;

  // ── lints ──
  // danglingVisit (error): every visits/anchors/place codex id must resolve.
  for (const page of pages) {
    for (const cid of new Set([...page.visits, ...page.anchors, ...placesOn(page.href)])) {
      if (!codexById[cid]) err('danglingVisit', page.label, `codex id '${cid}' not present in codex byId`);
    }
  }
  // danglingLead (error): every lead target must be a real scene id.
  for (const l of allLeads) {
    if (!sceneById.has(l.to)) err('danglingLead', labelOf(sceneById.get(l.from)!), `lead to='${l.to}' (from '${l.from}') targets a non-existent scene`);
  }
  // threeCluePoverty (error): a must-reach scene needs ≥3 DISTINCT inbound clue leads.
  for (const s of scenes) {
    if (!s.mustReach) continue;
    const clue = s.leadsIn.filter((l) => l.type === 'clue');
    const distinct = new Set(clue.map((l) => `${l.via}::${l.reveals ?? ''}`));
    if (distinct.size < 3) err('threeCluePoverty', labelOf(s), `must-reach scene '${s.id}' has ${distinct.size} distinct inbound clue lead(s) (<3)`);
  }
  // bangUnderspecified (error).
  for (const page of pages) lintBangs(page.body, page.label);
  // duplicateClueInto (warning): two clue leads into one scene sharing via or reveals.
  for (const s of scenes) {
    const clue = s.leadsIn.filter((l) => l.type === 'clue');
    const seenVia = new Set<string>();
    const seenRev = new Set<string>();
    for (const l of clue) {
      if (l.via && seenVia.has(l.via)) warn('duplicateClueInto', labelOf(s), `scene '${s.id}': two clue leads share via "${l.via}"`);
      if (l.via) seenVia.add(l.via);
      if (l.reveals && seenRev.has(l.reveals)) warn('duplicateClueInto', labelOf(s), `scene '${s.id}': two clue leads share reveals '${l.reveals}'`);
      if (l.reveals) seenRev.add(l.reveals);
    }
  }
  // orphanScene (warning): no inbound and no outbound leads.
  for (const s of scenes) {
    if (s.leadsOut.length === 0 && s.leadsIn.length === 0) warn('orphanScene', labelOf(s), `scene '${s.id}' has no inbound or outbound leads`);
  }
  for (const page of pages) {
    const bodyLinkIds = new Set([...page.body.matchAll(WIKILINK_RE)].map((m) => m[1].trim()));
    // unresolvedWikilink (warning).
    for (const lid of bodyLinkIds) {
      if (!codexById[lid]) warn('unresolvedWikilink', page.label, `[[${lid}]] not in codex byId`);
    }
    // visitsDrift (warning): a place / [[id]] / anchor id missing from the page's own `visits`.
    const visitsSet = new Set(page.visits);
    for (const bv of new Set([...placesOn(page.href), ...bodyLinkIds, ...page.anchors])) {
      if (!visitsSet.has(bv)) warn('visitsDrift', page.label, `'${bv}' appears in body/anchors/place but is not in frontmatter visits`);
    }
  }

  // ── rendered + structural derivations ──
  const content = buildContent(body);
  const searchText = buildSearchText(body);
  const resolveVisits = (ids: string[]): EntityRef[] => ids
    .map((vid) => { const r = codexById[vid]; return r ? { id: vid, name: r.name } : null; })
    .filter((r): r is EntityRef => r !== null);
  const chapters: AdventureChapter[] = chapterSources.map(({ body: chapterBody, ...c }) => ({
    ...c,
    content: buildContent(chapterBody),
    visitsResolved: resolveVisits(c.visits),
  }));

  const adv: Adventure = {
    id,
    slug,
    title: String(d.title),
    kind: 'adventure',
    blurb: String(d.blurb),
    summary: String(d.summary),
    length: d.length as Adventure['length'],
    playtime: typeof d.playtime === 'string' ? d.playtime : undefined,
    partyBand: { size: String(pb.size), capability: pb.capability, notes: typeof pb.notes === 'string' ? pb.notes : undefined },
    anchors,
    visits,
    pregens: arr(d.pregens),
    themes: arr(d.themes),
    tags: arr(d.tags),
    banner: typeof d.banner === 'string' ? d.banner : undefined,
    bannerHeight: typeof d.bannerHeight === 'number' ? d.bannerHeight : undefined,
    bannerPosition: typeof d.bannerPosition === 'string' ? d.bannerPosition : undefined,
    atmosphere: typeof d.atmosphere === 'string' ? d.atmosphere : undefined,
    status,
    credits: typeof d.credits === 'string' ? d.credits : undefined,
    systems,
    content,
    scenes,
    encounterIds,
    visitsResolved: resolveVisits(visits),
    ...(folder ? { chapters } : {}),
  };

  const searchEntry: AdventureSearchEntry & { searchText: string } = {
    id, slug, title: adv.title, blurb: adv.blurb, summary: adv.summary,
    length: adv.length, playtime: adv.playtime, themes: adv.themes, tags: adv.tags,
    atmosphere: adv.atmosphere, status, searchText,
  };
  const ref: AdventureRef = { id, slug, title: adv.title, blurb: adv.blurb };

  return { adv, searchEntry, ref };
}

// ---- run -----------------------------------------------------------------

const listing = fs.existsSync(ADV_DIR) ? fs.readdirSync(ADV_DIR, { withFileTypes: true }) : [];
const files = listing.filter((e) => e.isFile() && e.name.endsWith('.md')).map((e) => e.name).sort();
const folders = listing.filter((e) => e.isDirectory()).map((e) => e.name).sort();
// Single-file adventures first: /adventures features the first entry.
const sources: { file: string; folder?: string }[] = [
  ...files.map((file) => ({ file })),
  ...folders.map((folder) => ({ file: `${folder}/index.md`, folder })),
];

const compiledById: Record<string, Adventure> = {};
const searchIndex: (AdventureSearchEntry & { searchText: string })[] = [];
const byLocation: Record<string, AdventureRef[]> = {};

for (const { file, folder } of sources) {
  if (folder && !fs.existsSync(path.join(ADV_DIR, file))) {
    schemaErrors.push(`${file}: missing (a campaign folder needs an index.md)`);
    continue;
  }
  const built = buildAdventure(file, folder);
  if (!built) continue;
  const { adv, searchEntry, ref } = built;
  compiledById[adv.id] = adv;
  searchIndex.push(searchEntry);
  for (const vid of adv.visits) (byLocation[vid] ??= []).push(ref);
}

// Schema failures are fatal — bail before writing any output.
if (schemaErrors.length) {
  console.error(`\n[build-adventures] FATAL: ${schemaErrors.length} frontmatter schema error(s):`);
  for (const e of schemaErrors) console.error(`  - ${e}`);
  process.exit(1);
}

fs.mkdirSync(ADV_DATA, { recursive: true });
fs.writeFileSync(path.join(ADV_DATA, 'compiled.json'), JSON.stringify({ byId: compiledById }, null, 2));
fs.writeFileSync(path.join(PUBLIC, 'adventures-search.json'), JSON.stringify(searchIndex));
fs.writeFileSync(path.join(ADV_DATA, 'by-location.json'), JSON.stringify(byLocation, null, 2));

// ---- lint summary + gate -------------------------------------------------
const errors = findings.filter((f) => f.severity === 'error');
const warnings = findings.filter((f) => f.severity === 'warning');

console.log(`\n[build-adventures] ${sources.length} adventure(s) -> ${Object.keys(compiledById).length} compiled`);
console.log(`[build-adventures] outputs: data/adventures/compiled.json, public/adventures-search.json, data/adventures/by-location.json`);
console.log(`[build-adventures] lint: errors:${errors.length} warnings:${warnings.length}`);
for (const f of findings) {
  console.log(`  ${f.severity === 'error' ? 'ERROR' : 'warn '} ${f.lint} [${f.adv}] ${f.detail}`);
}

if (errors.length) {
  console.error(`\n[build-adventures] FAILED: ${errors.length} error-severity lint finding(s) gate the build.`);
  process.exit(1);
}
console.log(`[build-adventures] OK`);
