
/**
 * The codex section pages (/codex/section/<slug>): one crawlable index per major
 * category, linking every indexable entry in it. `overviewId` is the category's
 * overview entry, whose blurb and opening paragraphs introduce the page.
 */
export interface CodexSection {
  slug: string;
  category: string;
  /** Page heading and <title>, phrased the way people search ("Gods of Alaria"). */
  title: string;
  /** Short label used on links and in breadcrumbs. */
  label: string;
  overviewId: string;
}

export const CODEX_SECTIONS: CodexSection[] = [
  { slug: 'realms', category: 'geography', title: 'Realms and Places of Alaria', label: 'Realms & Places', overviewId: 'overview-geography' },
  { slug: 'peoples', category: 'races', title: 'Peoples of Alaria', label: 'Peoples', overviewId: 'overview-races' },
  { slug: 'gods', category: 'deities', title: 'Gods of Alaria', label: 'Gods', overviewId: 'overview-deities' },
  { slug: 'history', category: 'history', title: 'History of Alaria', label: 'History', overviewId: 'overview-history' },
  { slug: 'bestiary', category: 'creatures', title: 'Bestiary of Alaria', label: 'Bestiary', overviewId: 'overview-creatures' },
  { slug: 'factions', category: 'factions', title: 'Factions of Alaria', label: 'Factions', overviewId: 'overview-factions' },
];

export function sectionBySlug(slug: string): CodexSection | undefined {
  return CODEX_SECTIONS.find((s) => s.slug === slug);
}

export function sectionForCategory(category: string): CodexSection | undefined {
  return CODEX_SECTIONS.find((s) => s.category === category);
}
