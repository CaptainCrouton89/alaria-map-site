export type PlaneId = 'astral' | 'ethereal' | 'material' | 'celestia' | 'nethereal' | 'phlethageros' | 'malstaris';

export interface Plane {
  id: PlaneId;
  name: string;
  note: string;
  entry: string;
  /** Where the plane lies from the Material Plane, as a screen direction: [1, 0] is right and [0, -1] is up. */
  way: [number, number];
  height: number;
  /** Its own painting. Planes without one are drawn from the map of Alaria. */
  art?: string;
}

const art = (id: string) => `https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/${id}/map.webp`;

/** The paintings are 4096 px wide, a fifth of the map, so the closest zooms would only blur them. */
export const ART_MAX_ZOOM = 3;

/** From the highest to the lowest, with Celestia beside the Material Plane. */
export const PLANES: Plane[] = [
  { id: 'astral', name: 'Astral Plane', note: 'Where souls rise', entry: '/codex/plane-astral-plane', way: [0, -1], height: 2, art: art('plane-astral-plane') },
  { id: 'ethereal', name: 'Ethereal Plane', note: 'Threads to the soul', entry: '/codex/plane-ethereal-and-nethereal-planes#ethereal-plane', way: [0, -1], height: 1 },
  { id: 'material', name: 'Material Plane', note: 'The known world', entry: '/codex/plane-material-plane', way: [0, 0], height: 0 },
  { id: 'celestia', name: 'Celestia', note: 'The world’s reflection', entry: '/codex/plane-celestia', way: [1, 0], height: 0 },
  { id: 'nethereal', name: 'Nethereal Plane', note: 'Threads to the shadow', entry: '/codex/plane-ethereal-and-nethereal-planes#nethereal-plane', way: [0, 1], height: -1 },
  { id: 'phlethageros', name: 'Phlethageros', note: 'The underside of the world', entry: '/codex/plane-phlethageros', way: [0, 1], height: -2, art: art('plane-phlethageros') },
  { id: 'malstaris', name: 'Malstaris', note: 'Where shadows sink', entry: '/codex/plane-malstaris', way: [0, 1], height: -3, art: art('plane-malstaris') },
];

export const planeOf = (id: PlaneId) => PLANES.find((plane) => plane.id === id)!;

/** The direction of travel from one plane to another. */
export function wayTo(from: PlaneId, to: PlaneId): [number, number] {
  if (to === 'celestia') return [1, 0];
  if (from === 'celestia') return [-1, 0];
  return [0, planeOf(to).height > planeOf(from).height ? -1 : 1];
}
