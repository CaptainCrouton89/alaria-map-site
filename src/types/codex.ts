export type EntryWeight = 'legendary' | 'major' | 'standard' | 'minor' | 'footnote';

export type AtmosphereType =
  | 'civilization'
  | 'sacred'
  | 'cursed'
  | 'ancient'
  | 'dangerous'
  | 'trade'
  | 'nature'
  | 'water'
  | 'default';

/** A resolved pointer to another entity, for graph navigation. */
export interface EntityRef {
  id: string;
  name: string;
}

/** An authored typed edge leaving this entity (e.g. polity/capitalOf -> nation). */
export interface OutEdge {
  rel: string;
  kind: string;
  target: string;
  targetName: string;
  when?: string;
  note?: string;
}

/** The reverse of an OutEdge: another entity points a typed edge AT this one. */
export interface InEdge {
  rel: string;
  kind: string;
  source: string;
  sourceName: string;
  when?: string;
  note?: string;
}

// ─── Monster statblock layer (per-system, sidecar-authored) ──────────────────
// Structured DATA layer for monster mechanics — separate from the freeform
// `mechanics` field, which is untouched. Authored as sidecar YAML in
// content/codex/stats/<id>.yaml (one block per file); entities carry lightweight
// refs in frontmatter; the build resolves + attaches them. See
// content/codex/stats/README.md for the authoring contract.

/** Game system a statblock is written for. A key, never a rewrite — pf2e later. */
export type MonsterSystem = 'dnd5e';

/** Closed set of intrinsic, system-agnostic combat roles — the always-present Neutral descriptor.
 *  A runtime single source of truth: the build validates authored `role:` against it and the
 *  {@link MonsterRole} type is derived from it so the two can never drift. */
export const MONSTER_ROLES = [
  'brute', 'skirmisher', 'artillery', 'controller',
  'lurker', 'leader', 'soldier', 'minion',
] as const;
/** Intrinsic, system-agnostic combat role — derived from {@link MONSTER_ROLES}. */
export type MonsterRole = typeof MONSTER_ROLES[number];

export interface StatblockSpeed {
  walk?: number; fly?: number; swim?: number; burrow?: number; climb?: number;
  /** true when the fly speed can hover. */
  hover?: boolean;
}
export interface StatblockAbilities {
  str: number; dex: number; con: number; int: number; wis: number; cha: number;
}
export type AbilityKey = keyof StatblockAbilities;
export interface StatblockDefense {
  ac: number; acSource?: string;
  hp: number; hitDice?: string;
  speed: StatblockSpeed;
}
export interface StatblockSenses {
  darkvision?: number; blindsight?: number; tremorsense?: number; truesight?: number;
  passivePerception?: number;
}
/** Structure meets prose: a named feature whose body is freeform markdown. */
export interface StatblockEntry { name: string; text: string; }

/** A fully structured 5e statblock — the authored sidecar shape (YAML). */
export interface Statblock {
  id: string;                       // unique; equals the filename (sans .yaml)
  system: MonsterSystem;
  variant: string;                  // switcher key; one per (entity, system, variant)
  label: string;                    // card display name (may differ from entity name)
  subtitle?: string;                // "Gargantuan dragon (chromatic), chaotic evil"
  defense: StatblockDefense;
  abilities: StatblockAbilities;
  saves?: Partial<Record<AbilityKey, number>>;   // final bonuses; lint-validated
  skills?: Record<string, number>;               // final bonuses; lint-validated
  damageVulnerabilities?: string[];
  damageResistances?: string[];
  damageImmunities?: string[];
  conditionImmunities?: string[];
  senses?: StatblockSenses;
  languages?: string[];
  cr: number;                       // XP + PB derived & lint-validated from this
  traits?: StatblockEntry[];
  actions?: StatblockEntry[];
  bonusActions?: StatblockEntry[];
  reactions?: StatblockEntry[];
  legendary?: StatblockEntry[];     // per-action cost lives in the text
  legendaryCount?: number;          // "can take N legendary actions"
  lair?: StatblockEntry[];
  lairIntro?: string;               // Lair Actions section intro (the "On initiative count 20…" lead; mirrors the legendary intro)
  regionalEffects?: StatblockEntry[]; // Regional Effects section (canon for every legendary lair monster)
}

/** A lightweight statblock reference in entity frontmatter (no full block). */
export interface StatblockRef {
  id: string;
  system: MonsterSystem;
  label: string;
  cr?: number;
  level?: number;                   // pf2e later
}

/** A statblock after the build resolves it: authored data + derived fields
 *  (xp, proficiencyBonus) + the many-to-many reverse (other entities sharing it). */
export interface ResolvedStatblock extends Statblock {
  xp?: number;                      // derived from cr (build)
  proficiencyBonus?: number;        // derived from cr (build)
  alsoUsedBy?: EntityRef[];         // OTHER entities referencing this block id
  variantLabel?: string;            // switcher display name, from the entity's frontmatter ref `label` (≠ the block's own card-title `label`)
}

/** portrait: upright banner beside the text. full-height: the banner fills the first screen.
 *  illustrated: one centred column with wide framed pictures. */
export const PAGE_LAYOUTS = ['portrait', 'full-height', 'illustrated'] as const;
export type PageLayout = (typeof PAGE_LAYOUTS)[number];

export interface CodexEntry {
  id: string;
  name: string;
  category: string;
  section: string;
  tags: string[];
  content: string;
  /** TTRPG rules text, shown behind a toggle (off by default). */
  mechanics?: string;
  sourceFile: string;
  /** Entity .md filename under content/codex/entities (the canonical source). */
  entityFile?: string;
  sourceHeader: string;
  relatedIds?: string[];
  mapLocationId?: string;
  parentLocationId?: string;
  weight?: EntryWeight;
  // New entity model (baked by scripts/build-codex.mts from content/codex/entities/)
  entityType?: string;
  /** Four-way taxonomy axis: race | culture | template | creature. */
  entityCategory?: string;
  blurb?: string;
  /** Card-preview image URL: the frontmatter `banner:`, else the first body image (resolved by build). */
  banner?: string;
  /** Admin override: CSS object-position for the hero banner crop, e.g. "50% 25%". */
  bannerPosition?: string;
  /** Admin override: hero banner min-height in px (else weight-derived default). */
  bannerHeight?: number;
  /** Hero crop on phones, where a wide painting loses its sides (else bannerPosition). */
  bannerPositionPhone?: string;
  /** Page style; needs a banner. Left out, the entry gets the standard banner page. */
  layout?: PageLayout;
  atmosphere?: AtmosphereType;
  coordinates?: [number, number];
  zoomLevel?: number;
  // Graph navigation (the codex travels by relation, not by category tree)
  partOf?: EntityRef | null;   // containment parent ("part of X")
  contains?: EntityRef[];      // direct children ("contains …")
  relations?: OutEdge[];       // authored typed edges leaving this entity
  incoming?: InEdge[];         // authored typed edges pointing at this entity
  seeAlso?: EntityRef[];       // mention-scan links not already covered above
  derivedInhabitants?: string[]; // race entity ids, computed by build (authored + inheritance)
  // Monster statblock layer (baked by build from frontmatter refs + content/codex/stats/)
  /** Intrinsic combat role — the always-present Neutral descriptor (monster pages). */
  role?: MonsterRole;
  /** Per-system resolved statblocks, grouped by system, variant order preserved.
   *  Attached by the build from this entity's frontmatter `statblocks:` refs. */
  statblocks?: Record<string, ResolvedStatblock[]>;
}

/** Lightweight record shipped to the client for codex search (public/codex-search.json). */
export interface SearchEntry {
  id: string;
  name: string;
  entityType: string;
  category: string; // top-level taxonomy slug (geography, races, deities, cosmology…)
  blurb: string;
  /** Card-preview image URL (banner frontmatter, else first body image) — for landing/search cards. */
  banner?: string;
  weight: EntryWeight;
  tags: string[];
  /** Unfinished entry (placeholder body, see lib/entry-stub.ts) — cards and results mark it. */
  stub?: boolean;
  /** Too thin to index (see isThinEntry): noindex on the page, absent from the sitemap. */
  thin?: boolean;
  entityCategory?: string;
  aliases?: string[];
  derivedInhabitantNames?: string[]; // resolved race names for search (from derivedInhabitants)
}

export interface AtmosphereStyle {
  tint: string;
}

export interface Section {
  name: string;
  slug: string;
  entries: CodexEntry[];
}

export interface Category {
  name: string;
  slug: string;
  icon: string;
  description: string;
  sections: Section[];
}
