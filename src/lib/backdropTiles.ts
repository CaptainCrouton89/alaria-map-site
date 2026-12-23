import L from 'leaflet';
import type { MapConfig } from '@/types/location';

// 100 tiles, about 1.6 MB, cover the whole world at this level.
export const BACKDROP_ZOOM = 2;

/**
 * A blurry copy of the whole world that sits behind the sharp tiles, so a place whose sharp
 * tile is still loading shows the map instead of the page background.
 */
export function createBackdropTiles(tilesPath: string, config: MapConfig, world: L.LatLngBounds): L.TileLayer {
  const zoom = Math.min(BACKDROP_ZOOM, config.maxZoom);
  const layer = L.tileLayer(`${tilesPath}/{z}/{x}/{y}.webp`, {
    minZoom: config.minZoom - 2,
    maxZoom: config.maxZoom,
    minNativeZoom: zoom,
    maxNativeZoom: zoom,
    noWrap: true,
    tileSize: config.tileSize,
    zIndex: 0,
    className: 'backdrop-tiles',
    bounds: world,
  });
  // Leaflet loads only the tiles in view. Covering the world here loads them all once and keeps them.
  const pixels = L.bounds(L.CRS.Simple.latLngToPoint(world.getNorthWest(), zoom), L.CRS.Simple.latLngToPoint(world.getSouthEast(), zoom));
  (layer as unknown as { _getTiledPixelBounds(): L.Bounds })._getTiledPixelBounds = () => pixels;
  return layer;
}
