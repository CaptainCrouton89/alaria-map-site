'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export interface MapPoint {
  id: string;
  name: string;
  coordinates: [number, number];
}

interface NeighborMapProps {
  center: { name: string; coordinates: [number, number] };
  neighbors: MapPoint[];
  accent: string;
  /** Keep `neighbors` in the order given (a route) instead of nearest first. */
  keepOrder?: boolean;
  /** How many rows show before "Show all". Default 6. */
  limit?: number;
}

const W = 290;
const H = 120;
const PAD = 14;
const DIRS = ['east', 'south-east', 'south', 'south-west', 'west', 'north-west', 'north', 'north-east'];

/** Compass word for the direction from a to b (x → east, y → south, image origin top-left). */
function direction(a: [number, number], b: [number, number]): string {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]); // 0 = east, +π/2 = south
  return DIRS[((Math.round(ang / (Math.PI / 4)) % 8) + 8) % 8];
}

/**
 * Neighbours of a place, readable at the sidebar's width: a small unlabelled schematic of
 * where each one lies (numbered dots at true relative position, the hub in the accent colour)
 * above a numbered list of full-width links with their compass direction. The numbers tie
 * dots to rows, so no label ever has to fit on the drawing. Long lists collapse behind
 * "Show all".
 */
export function NeighborMap({ center, neighbors, accent, keepOrder = false, limit = 6 }: NeighborMapProps) {
  const [open, setOpen] = useState(false);
  const dist = (p: MapPoint) => Math.hypot(p.coordinates[0] - center.coordinates[0], p.coordinates[1] - center.coordinates[1]);
  const rows = (keepOrder ? neighbors : [...neighbors].sort((a, b) => dist(a) - dist(b))).map((n, i) => ({
    ...n,
    n: i + 1,
    dir: direction(center.coordinates, n.coordinates),
  }));
  const shown = open ? rows : rows.slice(0, limit);

  const all = [center.coordinates, ...rows.map((r) => r.coordinates)];
  const xs = all.map((p) => p[0]);
  const ys = all.map((p) => p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const scale = Math.min((W - 2 * PAD) / Math.max(maxX - minX, 1), (H - 2 * PAD) / Math.max(maxY - minY, 1));
  const offX = (W - (maxX - minX) * scale) / 2;
  const offY = (H - (maxY - minY) * scale) / 2;
  const project = ([x, y]: [number, number]) => [offX + (x - minX) * scale, offY + (y - minY) * scale];
  const [cx, cy] = project(center.coordinates);

  return (
    <div className="flex flex-col gap-3">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={`${center.name} and its neighbours`} className="block rounded-sm" style={{ background: 'rgba(15,13,10,0.35)' }}>
        {rows.map((r) => {
          const [x, y] = project(r.coordinates);
          return <line key={`l-${r.id}`} x1={cx} y1={cy} x2={x} y2={y} stroke={accent} strokeOpacity={0.3} />;
        })}
        {rows.map((r) => {
          const [x, y] = project(r.coordinates);
          return (
            <g key={r.id} opacity={r.n > shown.length ? 0.35 : 1}>
              <circle cx={x} cy={y} r={7} fill="var(--parchment-light)" stroke="var(--ink-muted)" strokeWidth={1} />
              <text x={x} y={y + 3} textAnchor="middle" fontSize={8.5} fill="var(--ink)" style={{ fontFamily: 'var(--font-sans)' }}>
                {r.n}
              </text>
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r={9} fill={accent} fillOpacity={0.25} />
        <circle cx={cx} cy={cy} r={4.5} fill={accent} stroke="var(--parchment)" strokeWidth={1.5} />
      </svg>

      <ol className="flex flex-col">
        {shown.map((r) => (
          <li key={r.id} className="border-b border-border/50 last:border-b-0">
            <Link
              href={`/codex/${r.id}`}
              className="codex-chip group flex items-baseline gap-3 py-1.5 text-sm text-ink transition-colors hover:text-gold"
              style={{ '--accent': accent } as React.CSSProperties}
            >
              <span className="w-4 shrink-0 text-right text-[11px] tabular-nums text-ink-muted">{r.n}</span>
              <span className="min-w-0 flex-1 leading-snug">{r.name}</span>
              <span className="shrink-0 text-[11px] uppercase tracking-[0.1em] text-ink-muted">{r.dir}</span>
            </Link>
          </li>
        ))}
      </ol>

      {rows.length > limit && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="flex items-center gap-1.5 self-start text-xs uppercase tracking-[0.12em] text-ink-muted transition-colors hover:text-gold"
        >
          <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
          {open ? 'Show fewer' : `Show all ${rows.length}`}
        </button>
      )}
    </div>
  );
}
