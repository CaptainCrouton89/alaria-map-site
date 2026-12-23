import type { MapConfig } from '@/types/location';

export const TILES_BASE_URL = 'https://tiles.alariawiki.online/tiles-q85';

export async function fetchTileConfig(): Promise<MapConfig> {
  const res = await fetch(`${TILES_BASE_URL}/config.json`);
  if (!res.ok) {
    throw new Error('Tiles not found on R2. Upload tiles to the alaria bucket.');
  }
  return res.json();
}
