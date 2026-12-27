import type { MapConfig } from '@/types/location';

export const TILES_BASE_URL = 'https://tiles.alariawiki.online/tiles-q85';

/** The published tile set. Kept here, not fetched, so the map does not wait for a request before its first tile. */
export const MAP_CONFIG: MapConfig = { imageWidth: 20480, imageHeight: 20480, tileSize: 256, minZoom: 0, maxZoom: 5 };

/** A first visit opens on the middle of the world at this zoom. */
export const OPENING_ZOOM = 2;

const openingTiles = (columns: number[]) =>
  columns.flatMap((x) => [3, 4, 5, 6].map((y) => `${TILES_BASE_URL}/${OPENING_ZOOM}/${x}/${y}.webp`));

/** The tiles in that opening view, for the page to request before its scripts run. */
export const OPENING_TILES = openingTiles([4, 5]);
export const OPENING_TILES_WIDE = openingTiles([2, 3, 6, 7]);

/** The painted world is a square this many coordinate units wide (20480 px at the deepest zoom, 5). */
export const WORLD_UNITS = 640;
export const TILE_PIXELS = 256;
export const DEEPEST_ZOOM = 5;
