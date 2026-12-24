import L from 'leaflet';
import type { MapConfig } from '@/types/location';

/** The map's tiles reversed from east to west. Level 0 is not a whole number of tiles wide, so it starts at 1. */
export function createMirrorTiles(tilesPath: string, config: MapConfig, world: L.LatLngBounds): L.GridLayer {
  const Mirror = L.GridLayer.extend({
    createTile(coords: L.Coords, done: L.DoneCallback) {
      const across = config.imageWidth / (config.tileSize * 2 ** (config.maxZoom - coords.z));
      const tile = L.DomUtil.create('div');
      const img = L.DomUtil.create('img', '', tile);
      img.alt = '';
      img.style.cssText = 'display:block;width:100%;height:100%;transform:scaleX(-1)';
      img.onload = () => done(undefined, tile);
      img.onerror = () => done(new Error('tile'), tile);
      img.src = `${tilesPath}/${coords.z}/${across - 1 - coords.x}/${coords.y}.webp`;
      return tile;
    },
  });
  return new (Mirror as unknown as new (options: L.GridLayerOptions) => L.GridLayer)({
    minZoom: config.minZoom - 2,
    minNativeZoom: 1,
    maxZoom: config.maxZoom,
    noWrap: true,
    tileSize: config.tileSize,
    keepBuffer: 3,
    updateWhenIdle: false,
    bounds: world.pad(-0.0001),
  });
}
