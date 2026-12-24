import L from 'leaflet';
import type { MapConfig } from '@/types/location';
import { createMirrorTiles } from './mirrorTiles';
import { ART_MAX_ZOOM, type PlaneId, planeOf } from './planes';

// The cloud between planes opens after this long even if some tiles are still loading.
const TILES_WAIT_MS = 2500;
const WORLD_IMAGE = '/surround/world.webp';

export interface PlaneLayers {
  /** Fetches and decodes a plane's painting, so that it appears whole. Rejects if it cannot be loaded. */
  load(plane: PlaneId): Promise<unknown>;
  /** Puts a plane's map in place of the current one. Settles when it can be seen. */
  show(plane: PlaneId): Promise<unknown>;
}

/** `worldTiles` gives the layers that draw Alaria itself, the sharp one first. */
export function createPlaneLayers(map: L.Map, worldTiles: () => L.GridLayer[], tilesPath: string, config: MapConfig, world: L.LatLngBounds): PlaneLayers {
  // Below the sky and weather, which are at 250
  const pane = map.createPane('plane');
  pane.style.zIndex = '210';
  pane.style.pointerEvents = 'none';
  const container = map.getContainer();
  const paintings = new Map<PlaneId, Promise<unknown>>();
  let current: L.Layer[] = [];

  const loaded = (layer: L.GridLayer) =>
    new Promise<void>((resolve) => {
      if (!layer.isLoading()) { resolve(); return; }
      const timer = setTimeout(resolve, TILES_WAIT_MS);
      layer.once('load', () => { clearTimeout(timer); resolve(); });
    });

  /** The small copy of the world, reversed, for places whose sharp tile is still loading */
  const mirrorBackdrop = () => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 1 1');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.innerHTML = `<image href="${WORLD_IMAGE}" width="1" height="1" preserveAspectRatio="none" transform="translate(1) scale(-1 1)"/>`;
    return L.svgOverlay(svg, world, { pane: 'plane' });
  };

  return {
    load(plane) {
      const { art } = planeOf(plane);
      if (!art) return Promise.resolve();
      let painting = paintings.get(plane);
      if (!painting) {
        const image = new Image();
        image.src = art;
        painting = image.decode();
        painting.catch(() => paintings.delete(plane)); // so the next visit tries again
        paintings.set(plane, painting);
      }
      return painting;
    },
    show(plane) {
      const { art } = planeOf(plane);
      const maxZoom = art ? ART_MAX_ZOOM : config.maxZoom;
      if (map.getZoom() > maxZoom) map.setView(map.getCenter(), maxZoom, { animate: false });
      map.setMaxZoom(maxZoom);
      container.dataset.plane = plane;

      current.forEach((layer) => layer.remove());
      current = [];
      const usesWorld = !art && plane !== 'celestia';
      for (const layer of worldTiles()) {
        if (usesWorld) layer.addTo(map);
        else layer.remove();
      }
      if (usesWorld) return loaded(worldTiles()[0]);
      if (art) {
        current = [L.imageOverlay(art, world, { pane: 'plane' }).addTo(map)];
        return Promise.resolve();
      }
      const mirror = createMirrorTiles(tilesPath, config, world);
      current = [mirrorBackdrop().addTo(map), mirror.addTo(map)];
      return loaded(mirror);
    },
  };
}
