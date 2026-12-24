// The things in the sky that can be named besides the moons and the daemons' stars. Places are in map units.

/**
 * The proposed graves of the lost third moon. The first three are in plane-stars-suns-and-moons;
 * the plateau's own entry says a fragment struck it.
 */
export const GRAVES = [
  { name: 'Desert of One Million Shards', x: 218, y: 125 },
  { name: 'Morgnor’s Cradle', x: 192, y: 150 },
  { name: 'Ural’s lair', x: 394, y: 165 },
  { name: 'Selengreyb Plateau', x: 86, y: 612 },
];

/** Enuau Kemjallb, the House of the Sun, which keeps its own sect of the Order of Bryn. */
export const CHOIR = { x: 275.83, y: 416.91 };

/**
 * The Fornace, drawn in stars: a furnace with its chimney, the arch of its hearth, and the fire (last).
 * The figure is ours; the codex describes the engine but no constellation. Points fill a unit square.
 */
export const FORGE = [
  [0.02, 0.98], [0.07, 0.50], [0.33, 0.29], [0.37, 0.02], [0.64, 0.05], [0.67, 0.31], [0.95, 0.52], [0.99, 1.0],
  [0.29, 0.97], [0.50, 0.55], [0.72, 0.99], [0.51, 0.83],
];
export const FORGE_LINES = [[0, 1, 2, 3, 4, 5, 6, 7, 10, 9, 8, 0], [2, 5]];
