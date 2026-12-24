import type { EntityRef } from '@/types/codex';

/**
 * Published Adventures — the in-app types for the parallel adventure corpus.
 * Source of truth: content/adventures/ (one file per adventure, one folder per campaign) → compiled by scripts/build-adventures.mts.
 * Mirrors src/types/codex.ts in shape. Generated outputs are never hand-edited.
 */

export type LeadType = 'clue' | 'geography' | 'temporal' | 'proactive' | 'trail' | 'player';

/** A directed, annotated connection between two scenes (a clue/geography/etc. lead). */
export interface Lead {
  /** Source scene id (the scene whose sentinel declared this lead). Populated for leadsIn rendering. */
  from: string;
  /** Target scene id (within this adventure). */
  to: string;
  type: LeadType;
  /** Short in-fiction gloss: the clue/object/reason that carries the lead. */
  via: string;
  /** Optional codex id the clue points at (deep-link target). */
  reveals?: string;
}

export interface AdventureScene {
  id: string;
  /** In a campaign, the address of the page this scene is on. Absent when the adventure is one page. */
  page?: string;
  type: 'location' | 'person' | 'org' | 'event' | 'activity';
  /** Codex id, if this scene is embodied by a codex entity. */
  place?: string;
  tag: 'core' | 'optional';
  mustReach: boolean;
  leadsOut: Lead[];
  /** Computed inverse across the adventure: leads from other scenes pointing here. */
  leadsIn: Lead[];
  /** Reserved per-encounter stat seams in this scene (stat layer is empty in MVP). */
  encounterIds: string[];
  /** Copied from the `place` codex entity, if any (for the scene map). */
  coordinates?: [number, number];
}

/** One chapter of a campaign: content/adventures/<campaign>/<slug>.md, shown at /adventures/<campaign>/<slug>. */
export interface AdventureChapter {
  slug: string;
  title: string;
  /** Sort key within the campaign. Unique; gaps are fine. */
  position: number;
  summary: string;
  playtime?: string;
  visits: string[];
  content: string;
  visitsResolved: EntityRef[];
}

/** A pointer to an adventure, for index cards + the codex reverse-link ("Adventures here"). */
export interface AdventureRef {
  /** `adv-<slug>`. */
  id: string;
  slug: string;
  title: string;
  blurb: string;
}

export interface Adventure {
  // ── identity + index (from frontmatter) ──
  id: string;
  slug: string;
  title: string;
  kind: 'adventure';
  blurb: string;
  summary: string;
  length: 'one-shot' | 'short' | 'campaign';
  playtime?: string;
  partyBand: { size: string; capability: 'fresh' | 'seasoned' | 'veteran'; notes?: string };
  anchors: string[];
  visits: string[];
  pregens?: string[];
  themes?: string[];
  tags?: string[];
  banner?: string;
  bannerHeight?: number;
  bannerPosition?: string;
  atmosphere?: string;
  status: 'draft' | 'playtest' | 'published';
  credits?: string;
  /** Stat-layer toggle; empty in MVP (body is fully rules-agnostic). */
  systems: string[];

  // ── rendered + structural (derived by the build) ──
  /** Full GM-facing markdown: wikilinks resolved to /codex/<id>, author-notes stripped,
   *  scene sentinels replaced by ```adv-scene``` fences, lead/stats sentinels stripped. */
  content: string;
  scenes: AdventureScene[];
  /** Flat list across scenes — the stat-layer contract surface. */
  encounterIds: string[];
  /** `visits` ids resolved to {id, name} via the codex byId (for the sidebar). Links to /codex/<id>. */
  visitsResolved: EntityRef[];
  /** Present only for a campaign, in reading order. `scenes`, `visits` and `visitsResolved` above
   *  then cover the whole campaign, chapters included. */
  chapters?: AdventureChapter[];
}

/** The trimmed, spoiler-free record shipped in public/adventures-search.json. */
export interface AdventureSearchEntry {
  id: string;
  slug: string;
  title: string;
  blurb: string;
  summary: string;
  length: 'one-shot' | 'short' | 'campaign';
  playtime?: string;
  themes?: string[];
  tags?: string[];
  atmosphere?: string;
  status: 'draft' | 'playtest' | 'published';
}
