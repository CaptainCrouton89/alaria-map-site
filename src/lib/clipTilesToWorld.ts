import type { TileLayer } from 'leaflet';
import type { MapConfig } from '@/types/location';

/**
 * Tiles on the right and bottom edges are padded to full size, and the served tiles have no
 * transparency, so the padding is black. Clip each edge tile to the painted world.
 * Call before adding the layer to a map.
 */
export function clipTilesToWorld(layer: TileLayer, config: MapConfig): TileLayer {
  return layer.on('tileloadstart', ({ tile, coords }) => {
    const tilePixels = config.tileSize * Math.pow(2, config.maxZoom - coords.z);
    const right = Math.max(coords.x + 1 - config.imageWidth / tilePixels, 0);
    const bottom = Math.max(coords.y + 1 - config.imageHeight / tilePixels, 0);
    if (right || bottom) tile.style.clipPath = `inset(0 ${right * 100}% ${bottom * 100}% 0)`;
  });
}
