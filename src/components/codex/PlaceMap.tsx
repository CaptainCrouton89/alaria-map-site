import Link from 'next/link';
import { Maximize2 } from 'lucide-react';
import { DEEPEST_ZOOM, TILES_BASE_URL, TILE_PIXELS, WORLD_UNITS } from '@/lib/tiles';

export interface MapPoint {
  id: string;
  name: string;
  coordinates: [number, number];
}

interface PlaceMapProps {
  place: MapPoint;
  zoomLevel?: number;
  /** Bordering places, named on the map. */
  neighbors: MapPoint[];
  /** Settlements inside this place, drawn as small dots. */
  settlements: MapPoint[];
  accent: string;
  /** Number the pins in the order given, `place` first, for a list beside the map to refer to. */
  numbered?: boolean;
}

// Label positions are worked out at the sidebar's width; a wider panel only adds room.
const W = 328;
const H = 300;
const PAD_X = 34;
const PAD_Y = 30;
const LABEL_H = 18;
const CLOSEST = 16; // px per unit: the deepest tiles stay sharp on a 2x screen
const EDGE = 12;

type Box = { x: number; y: number; w: number; h: number };
const overlaps = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);
const pct = (v: number, of: number) => `${(v / of) * 100}%`;

/** The part of the world to show: this place, its neighbours and its settlements, as close as they allow. */
function frame({ place, zoomLevel = 3, neighbors, settlements }: PlaceMapProps) {
  const points = [place, ...neighbors, ...settlements].map((p) => p.coordinates);
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const farthest = Math.max(W / WORLD_UNITS, Math.min(2, 2 ** zoomLevel));
  const closest = points.length > 1 ? CLOSEST : Math.min(CLOSEST, 2 ** zoomLevel);
  const fit = Math.min((W - 2 * PAD_X) / Math.max(x1 - x0, 0.01), (H - 2 * PAD_Y) / Math.max(y1 - y0, 0.01));
  const scale = clamp(fit, farthest, closest);
  // When everything does not fit, stay on the place itself.
  const [cx, cy] = fit < farthest ? place.coordinates : [(x0 + x1) / 2, (y0 + y1) / 2];
  return {
    scale,
    left: clamp(cx - W / scale / 2, 0, WORLD_UNITS - W / scale),
    top: clamp(cy - H / scale / 2, 0, WORLD_UNITS - H / scale),
  };
}

/**
 * Where a place is and what surrounds it, on the painted map itself. The tiles are plain
 * images, so the map needs no script. A neighbour too far away to fit is named at the edge
 * nearest to it, with an arrow.
 */
export function PlaceMap(props: PlaceMapProps) {
  const { place, neighbors, settlements, accent, numbered = false } = props;
  const radius = numbered ? 10 : 6;
  const { scale, left, top } = frame(props);
  const project = ([x, y]: [number, number]) => ({ x: (x - left) * scale, y: (y - top) * scale });

  const zoom = clamp(Math.ceil(Math.log2(scale * 2) - 0.25), 1, DEEPEST_ZOOM);
  const span = TILE_PIXELS / 2 ** zoom;
  const last = WORLD_UNITS / span - 1;
  const tiles: Array<[number, number]> = [];
  for (let tx = Math.floor(left / span); tx <= Math.min(last, Math.floor((left + W / scale) / span)); tx++)
    for (let ty = Math.floor(top / span); ty <= Math.min(last, Math.floor((top + H / scale) / span)); ty++) tiles.push([tx, ty]);

  const placed: Box[] = [{ x: W - 34, y: 0, w: 34, h: 34 }]; // the "open map" button
  const pins = [place, ...neighbors].map((p) => {
    const at = project(p.coordinates);
    const dot = { x: clamp(at.x, EDGE, W - EDGE), y: clamp(at.y, EDGE, H - EDGE) };
    const outside = dot.x !== at.x || dot.y !== at.y;
    return { ...p, dot, angle: outside ? (Math.atan2(at.y - dot.y, at.x - dot.x) * 180) / Math.PI : null };
  });
  for (const { dot } of pins) placed.push({ x: dot.x - radius, y: dot.y - radius, w: 2 * radius, h: 2 * radius });
  const labelled = pins.map((p, i) => {
    const w = p.name.length * (i === 0 && !numbered ? 8.2 : 6.7) + 8;
    const { x, y } = p.dot;
    const spots: Box[] = [
      { x: x - w / 2, y: y + radius + 2, w, h: LABEL_H },
      { x: x - w / 2, y: y - radius - 2 - LABEL_H, w, h: LABEL_H },
      { x: x + radius + 3, y: y - LABEL_H / 2, w, h: LABEL_H },
      { x: x - radius - 3 - w, y: y - LABEL_H / 2, w, h: LABEL_H },
    ].map((b) => ({ ...b, x: clamp(b.x, 4, Math.max(4, W - w - 4)) }));
    const label = spots.find((b) => b.y >= 2 && b.y + b.h <= H - 2 && !placed.some((o) => overlaps(b, o)));
    if (label) placed.push(label);
    return { ...p, label };
  });

  return (
    <div className="relative overflow-hidden bg-parchment-dark" style={{ aspectRatio: `${W} / ${H}` }}>
      <div aria-hidden className="absolute inset-0" style={{ filter: 'saturate(0.8) brightness(0.8)' }}>
        {tiles.map(([tx, ty]) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={`${tx}-${ty}`}
            src={`${TILES_BASE_URL}/${zoom}/${tx}/${ty}.webp`}
            alt=""
            className="absolute max-w-none"
            style={{
              left: pct((tx * span - left) * scale, W),
              top: pct((ty * span - top) * scale, H),
              // Slight overlap: tiles that only touch show a hairline between them.
              width: `calc(${pct(span * scale, W)} + 0.6px)`,
              height: `calc(${pct(span * scale, H)} + 0.6px)`,
            }}
          />
        ))}
      </div>
      <div aria-hidden className="absolute inset-0" style={{ boxShadow: 'inset 0 0 36px rgba(15,13,10,0.6)' }} />

      <Link href={`/?loc=${place.id}`} className="group absolute inset-0" aria-label={`Open ${place.name} on the full map`}>
        <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-sm bg-parchment-dark/80 text-ink transition-colors group-hover:text-gold">
          <Maximize2 className="h-3.5 w-3.5" />
        </span>
      </Link>

      {/* The list under the map holds the same links for keyboard and screen readers. */}
      <div aria-hidden>
        {settlements.map((s) => {
          const { x, y } = project(s.coordinates);
          if (x < 0 || y < 0 || x > W || y > H) return null;
          return (
            <Link
              key={s.id}
              href={`/codex/${s.id}`}
              tabIndex={-1}
              title={s.name}
              className="group absolute flex h-3 w-3 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
              style={{ left: pct(x, W), top: pct(y, H) }}
            >
              <span className={`${settlements.length > 40 ? 'h-[3px] w-[3px]' : 'h-[5px] w-[5px]'} rounded-full bg-ink ring-1 ring-black/70 transition-transform group-hover:scale-[1.8]`} />
            </Link>
          );
        })}
        {labelled.map((p, i) => {
          const self = i === 0 && !numbered;
          return (
            <Link
              key={p.id}
              href={self ? `/?loc=${p.id}` : `/codex/${p.id}`}
              tabIndex={-1}
              title={p.name}
              className={`place-map-pin ${self ? 'place-map-pin--self' : ''} ${numbered ? 'place-map-pin--numbered' : ''}`}
              style={{ '--accent': accent } as React.CSSProperties}
            >
              <span className="place-map-dot" style={{ left: pct(p.dot.x, W), top: pct(p.dot.y, H) }}>
                {numbered && i + 1}
                {!numbered && p.angle !== null && (
                  <svg viewBox="0 0 12 12" width="12" height="12" style={{ transform: `rotate(${p.angle}deg)` }}>
                    <path d="M2 1.5 10.5 6 2 10.5Z" fill="var(--ink)" stroke="#0f0d0a" />
                  </svg>
                )}
              </span>
              {p.label && (
                <span
                  className="place-map-label"
                  style={{ left: pct(p.label.x + p.label.w / 2, W), top: pct(p.label.y + LABEL_H / 2, H) }}
                >
                  {p.name}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
