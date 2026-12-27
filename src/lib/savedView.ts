import type { Map as LeafletMap } from 'leaflet';

const VIEW_KEY = 'alaria.mapView';

export interface SavedView {
  center: [number, number];
  zoom: number;
}

/** Where this visitor last left the map, or null on a first visit or without browser storage. */
export function readSavedView(): SavedView | null {
  try {
    const saved = localStorage.getItem(VIEW_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    if (error instanceof DOMException || error instanceof SyntaxError) return null;
    throw error;
  }
}

export function saveView(map: LeafletMap): void {
  const { lat, lng } = map.getCenter();
  try {
    localStorage.setItem(VIEW_KEY, JSON.stringify({ center: [lat, lng], zoom: map.getZoom() } satisfies SavedView));
  } catch (error) {
    // Without browser storage the next visit opens on the middle of the world.
    if (!(error instanceof DOMException)) throw error;
  }
}
