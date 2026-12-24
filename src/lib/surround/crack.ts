// The Ezz Rift, drawn as a crack in the glass the map is seen through. It comes in
// past the window's edge when the whole map is in view, and carries on outside it.

type Point = { x: number; y: number };
/** A straight piece of the crack in CSS pixels, with half its width at each end. */
export interface Shard { from: Point; to: Point; wide: number; thin: number }

// The cracks that spread from the edge: turn from straight ahead in radians, length as a part of
// the longest, how much each one curves, and its number of pieces.
const RAYS = [
  [0, 1, 0.30, 7], [0.62, 0.34, -0.34, 4], [-0.40, 0.58, -0.30, 5], [1.22, 0.42, 0.20, 3], [-1.05, 0.26, 0.34, 3],
];
// Short cracks that join two of them: ray and joint, then ray and joint.
const JOINS = [[0, 2, 1, 2], [0, 1, 2, 2], [1, 3, 3, 2], [2, 3, 0, 3]];
const BENDS = [0.10, -0.20, 0.16, -0.09, 0.24, -0.17, 0.07];
const LENGTHS = [0.62, 0.95, 1.30, 0.85, 1.40, 1.05, 1.25];

/** The shader draws this many pieces, so the crack always has exactly this many. */
export const SHARDS = 33;

function run(start: Point, heading: number, length: number, curve: number, count: number, wide: number, seed: number): Shard[] {
  const parts = Array.from({ length: count }, (_, i) => LENGTHS[(i + seed) % 7]);
  const total = parts.reduce((a, b) => a + b, 0);
  const width = (at: number) => wide * (1 - at) ** 1.7;
  let from = start;
  let gone = 0;
  return parts.map((part, i) => {
    const angle = heading + curve * (gone / total) + BENDS[(i + seed) % 7];
    const step = (part / total) * length;
    const to = { x: from.x + Math.cos(angle) * step, y: from.y + Math.sin(angle) * step };
    const shard = { from, to, wide: width(gone / total), thin: width((gone + part) / total) };
    gone += part;
    from = to;
    return shard;
  });
}

export function crackFrom(root: Point, heading: number, length: number): Shard[] {
  const wide = Math.min(Math.max(length * 0.024, 2.4), 7.5);
  const hair = 0.5;
  const rays = RAYS.map(([turn, part, curve, count], i) => run(root, heading + turn, length * part, curve, count, i ? hair : wide, i * 2));
  const joins = JOINS.map(([a, i, b, j]) => ({ from: rays[a][i].from, to: rays[b][j].from, wide: hair * 0.5, thin: hair * 0.35 }));
  // A second crack leaves the longest one part of the way along.
  const fork = run(rays[0][4].from, heading - 0.42, length * 0.36, 0.2, 3, hair, 3);
  // Outside the window it widens for as far as the map can be dragged.
  const outside = run(root, heading + Math.PI, length * 5, -0.25, 4, wide, 2)
    .map((shard, i) => ({ ...shard, wide: wide * (1 + i * 0.9), thin: wide * (1.9 + i * 0.9) }));
  return [...outside, ...rays.flat(), ...joins, ...fork];
}

export function distanceTo({ from, to }: Shard, p: Point) {
  const x = to.x - from.x, y = to.y - from.y;
  const t = Math.min(Math.max(((p.x - from.x) * x + (p.y - from.y) * y) / (x * x + y * y), 0), 1);
  return Math.hypot(p.x - from.x - x * t, p.y - from.y - y * t);
}
