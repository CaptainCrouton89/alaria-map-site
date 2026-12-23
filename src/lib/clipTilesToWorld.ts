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
    const right = coords.x + 1 - config.imageWidth / tilePixels;
    const bottom = coords.y + 1 - config.imageHeight / tilePixels;
    if (right <= 0 && bottom <= 0) return;
    // A clip that ends exactly on an edge shared with another tile is antialiased, and Leaflet's
    // plus-lighter blending shows that as a bright line, so those sides are clipped 1px outside.
    const inset = (padding: number) => (padding > 0 ? `${padding * 100}%` : '-1px');
    tile.style.clipPath = `inset(-1px ${inset(right)} ${inset(bottom)} -1px)`;
  });
}
