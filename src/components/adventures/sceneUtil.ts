import type { AdventureScene } from '@/types/adventure';

/** "the-drowned-hall" → "The Drowned Hall". A readable fallback when no codex name exists. */
export function humanizeId(id: string): string {
  return id.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * The display label for a scene id: prefer the name of the codex place that embodies it
 * (resolved via the adventure's `visitsResolved`), else humanise the kebab scene id.
 */
export function sceneLabel(
  sceneId: string,
  scenes: Map<string, AdventureScene>,
  nameById: Record<string, string>,
): string {
  const place = scenes.get(sceneId)?.place;
  if (place && nameById[place]) return nameById[place];
  return humanizeId(sceneId);
}

export const SCENE_TYPE_LABEL: Record<AdventureScene['type'], string> = {
  location: 'Location',
  person: 'Person',
  org: 'Organization',
  event: 'Event',
  activity: 'Activity',
};
