// The engraved border: a gold frame with a graduated scale, compass points, and the names of the
// seas that run off each edge.

type Side = 'n' | 'e' | 's' | 'w';
export interface WorldRect { x: number; y: number; size: number }

// `at` runs along the edge from 0 to 1, left to right or top to bottom, beside the named water.
const SEAS: { side: Side; at: number; name: string }[] = [
  { side: 'n', at: 0.22, name: 'North Sea' },
  { side: 'n', at: 0.69, name: 'Ocean of Azuros' },
  { side: 'e', at: 0.16, name: 'Norswell Sea' },
  { side: 'e', at: 0.40, name: 'Sea of Fools' },
  { side: 'e', at: 0.74, name: 'Slumber Deep' },
  { side: 's', at: 0.24, name: 'Frozen Sea' },
  { side: 's', at: 0.39, name: 'Sea of Daggers' },
  { side: 's', at: 0.74, name: 'Slumber Deep' },
  { side: 'w', at: 0.29, name: 'The Shattered Sea' },
  { side: 'w', at: 0.42, name: 'Solemn Sea' },
  { side: 'w', at: 0.68, name: 'Ocean of Elorina' },
  { side: 'w', at: 0.86, name: 'Dismar Deep' },
];
const POINTS: [Side, string][] = [['n', 'N'], ['e', 'E'], ['s', 'S'], ['w', 'W']];
const DIVISIONS = 64;

const GOLD = '201, 162, 39';
const PALE = '232, 212, 160';

/** Width of the border in CSS pixels. It stays the same at every zoom. */
export const frameWidth = (viewWidth: number) => (viewWidth < 640 ? 17 : 26);

export function drawFrame(ctx: CanvasRenderingContext2D, { x, y, size }: WorldRect, band: number, fontFamily: string) {
  const small = band < 20;
  const scale = small ? 3 : 4;
  const outer = size + band * 2;

  ctx.save();
  // Band
  ctx.beginPath();
  ctx.rect(x - band, y - band, outer, outer);
  ctx.rect(x, y, size, size);
  ctx.fillStyle = 'rgba(17, 13, 9, 0.86)';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
  ctx.shadowBlur = 22;
  ctx.fill('evenodd');
  ctx.shadowColor = 'transparent';

  // Lines, from the world outward
  const line = (inset: number, width: number, alpha: number) => {
    ctx.lineWidth = width;
    ctx.strokeStyle = `rgba(${GOLD}, ${alpha})`;
    ctx.strokeRect(x - inset, y - inset, size + inset * 2, size + inset * 2);
  };
  line(0.5, 1.5, 0.95);
  line(scale + 1.5, 0.75, 0.7);
  line(band - 3.5, 0.75, 0.55);
  line(band - 0.75, 1.5, 0.9);

  // Graduated scale: alternate divisions filled, as on a printed atlas
  ctx.fillStyle = `rgba(${GOLD}, 0.8)`;
  const step = size / DIVISIONS;
  for (let i = 0; i < DIVISIONS; i += 2) {
    ctx.fillRect(x + i * step, y - scale - 1, step, scale);
    ctx.fillRect(x + (i + 1) * step, y + size + 1, step, scale);
    ctx.fillRect(x - scale - 1, y + i * step, scale, step);
    ctx.fillRect(x + size + 1, y + (i + 1) * step, scale, step);
  }

  // Lettering runs along the middle of the space between the scale and the outer lines.
  const middle = (scale + 1.5 + band - 3.5) / 2;
  const place = (side: Side, at: number, draw: () => void) => {
    ctx.save();
    if (side === 'n') ctx.translate(x + at * size, y - middle);
    if (side === 's') ctx.translate(x + at * size, y + size + middle);
    if (side === 'w') { ctx.translate(x - middle, y + at * size); ctx.rotate(-Math.PI / 2); }
    if (side === 'e') { ctx.translate(x + size + middle, y + at * size); ctx.rotate(Math.PI / 2); }
    draw();
    ctx.restore();
  };

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const fontSize = small ? 7.5 : 10;
  ctx.letterSpacing = small ? '1px' : '2.2px';
  ctx.font = `500 ${fontSize}px ${fontFamily}`;
  const used: Record<Side, [number, number][]> = { n: [], e: [], s: [], w: [] };
  for (const { side } of SEAS) used[side] = [[size / 2 - band, size / 2 + band]];
  for (const { side, at, name } of SEAS) {
    const text = name.toUpperCase();
    const half = ctx.measureText(text).width / 2 + fontSize * 1.4;
    const from = at * size - half;
    const to = at * size + half;
    // On a small map some names do not fit beside each other; the earlier one stays.
    if (from < 0 || to > size || used[side].some(([a, b]) => from < b && to > a)) continue;
    used[side].push([from, to]);
    place(side, at, () => {
      ctx.fillStyle = `rgba(${PALE}, 0.88)`;
      ctx.fillText(text, 0, 0.5);
      ctx.fillStyle = `rgba(${GOLD}, 0.7)`;
      for (const dir of [-1, 1]) diamond(ctx, dir * (half - fontSize * 0.5), 0, small ? 1.3 : 1.8);
    });
  }

  // Compass points, each on a pointed plate that breaks the outer line
  ctx.letterSpacing = '0px';
  ctx.font = `600 ${small ? 11 : 15}px ${fontFamily}`;
  for (const [side, letter] of POINTS) {
    place(side, 0.5, () => {
      const h = band * 0.72;
      const w = band * 0.95;
      // Letters on the sides stand upright.
      if (side === 'e') ctx.rotate(-Math.PI / 2);
      if (side === 'w') ctx.rotate(Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(0, -w); ctx.lineTo(h, 0); ctx.lineTo(0, w); ctx.lineTo(-h, 0);
      ctx.closePath();
      ctx.fillStyle = '#17110a';
      ctx.fill();
      ctx.lineWidth = 1.25;
      ctx.strokeStyle = `rgba(${GOLD}, 0.95)`;
      ctx.stroke();
      ctx.fillStyle = `rgb(${PALE})`;
      ctx.fillText(letter, 0, 1);
    });
  }

  // Corners: a square plate with an eight-pointed star
  for (const [cx, cy] of [[x - band / 2, y - band / 2], [x + size + band / 2, y - band / 2], [x - band / 2, y + size + band / 2], [x + size + band / 2, y + size + band / 2]]) {
    ctx.fillStyle = '#17110a';
    ctx.fillRect(cx - band / 2, cy - band / 2, band, band);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = `rgba(${GOLD}, 0.95)`;
    ctx.strokeRect(cx - band / 2 + 0.75, cy - band / 2 + 0.75, band - 1.5, band - 1.5);
    for (let i = 0; i < 8; i++) {
      const long = i % 2 === 0 ? band * 0.36 : band * 0.21;
      const a = (i * Math.PI) / 4;
      const point = (angle: number, r: number) => ctx.lineTo(cx + Math.sin(angle) * r, cy - Math.cos(angle) * r);
      // Each point is half light, half dark, as on an engraved compass rose.
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        point(a, long);
        point(a + (dir * Math.PI) / 8, band * 0.1);
        ctx.closePath();
        ctx.fillStyle = dir < 0 ? `rgb(${PALE})` : `rgba(${GOLD}, 0.6)`;
        ctx.fill();
      }
    }
  }
  ctx.restore();
}

function diamond(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x, y - r); ctx.lineTo(x + r, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r, y);
  ctx.fill();
}
