// The map's border: a strip of old vellum like the map's own legend sheet, inked with a scale in
// miles, the compass points, and, closer in, distances and the seas that run off each edge.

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
const SIDES: Side[] = ['n', 'e', 's', 'w'];

// The painted scale bar is 500 miles long and 1,998 pixels wide on the 20,480-pixel world.
const WORLD_MILES = 5120;
const STEPS = [5, 10, 50, 100, 250, 500];

const INK = '38, 26, 15';
const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);

/** 0 while the whole world is in view, 1 once the map's own sea names can be read. */
const closeness = (worldPx: number) => clamp((Math.log2(worldPx) - Math.log2(1000)) / 1.1, 0, 1);
/** Width of the border in CSS pixels. It is a thin strip zoomed out and widens for its lettering. */
export const frameWidth = (worldPx: number) => clamp(worldPx / 72, 6, 10) + 18 * closeness(worldPx);

const hash = (n: number) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
/** Smooth noise from -1 to 1 along a line. */
const wander = (v: number) => {
  const i = Math.floor(v);
  const f = v - i;
  return (hash(i) + (hash(i + 1) - hash(i)) * f * f * (3 - 2 * f)) * 2 - 1;
};

let vellum: HTMLCanvasElement | null = null;
/** A repeating sheet of stained vellum, painted once. */
function vellumSheet() {
  if (vellum) return vellum;
  const n = 256;
  vellum = document.createElement('canvas');
  vellum.width = vellum.height = n;
  const ctx = vellum.getContext('2d')!;
  const image = ctx.createImageData(n, n);
  const cell = (x: number, y: number, period: number, seed: number) => hash((x % period) + (y % period) * 57 + seed * 131);
  const noise = (x: number, y: number, period: number, seed: number) => {
    const u = (x / n) * period, v = (y / n) * period;
    const i = Math.floor(u), j = Math.floor(v);
    const f = (u - i) ** 2 * (3 - 2 * (u - i)), g = (v - j) ** 2 * (3 - 2 * (v - j));
    const top = cell(i, j, period, seed) * (1 - f) + cell(i + 1, j, period, seed) * f;
    const low = cell(i, j + 1, period, seed) * (1 - f) + cell(i + 1, j + 1, period, seed) * f;
    return top * (1 - g) + low * g;
  };
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const blotch = noise(x, y, 5, 1) * 0.6 + noise(x, y, 13, 2) * 0.4;
      const fibre = noise(x, y, 64, 3) * 0.5 + hash(x + y * n) * 0.5;
      const stain = clamp((noise(x, y, 9, 4) - 0.62) * 3, 0, 1);
      const shade = 0.70 + 0.34 * blotch + 0.14 * (fibre - 0.5) - 0.26 * stain;
      image.data.set([150 * shade, (129 - 10 * stain) * shade, (92 - 18 * stain) * shade, 255], (x + y * n) * 4);
    }
  }
  ctx.putImageData(image, 0, 0);
  return vellum;
}

export function drawFrame(ctx: CanvasRenderingContext2D, rect: WorldRect, view: { x: number; y: number }, fontFamily: string) {
  const { x, y, size } = rect;
  const band = frameWidth(size);
  const close = closeness(size);
  const mile = size / WORLD_MILES;
  // Irregularities keep their place on the world, at a grain that suits the zoom.
  const grain = 2 ** Math.round(Math.log2(size)) / size;

  /** Runs `draw` with x along the edge, clockwise, and y pointing into the world. */
  const along = (side: Side, draw: (from: number, to: number, seed: number) => void) => {
    ctx.save();
    ctx.translate(side === 'e' || side === 's' ? x + size : x, side === 's' || side === 'w' ? y + size : y);
    ctx.rotate((SIDES.indexOf(side) * Math.PI) / 2);
    const [start, length, low] = {
      n: [x, view.x, false] as const, e: [y, view.y, false] as const, s: [x, view.x, true] as const, w: [y, view.y, true] as const,
    }[side];
    const pad = 40;
    const a = low ? start + size - length : -start;
    draw(Math.max(-band, a - pad), Math.min(size + band, a + length + pad), SIDES.indexOf(side) * 1000);
    ctx.restore();
  };

  ctx.save();
  // Vellum with an uneven outer edge. The far side of each strip is off the window when it is long.
  const sheet = ctx.createPattern(vellumSheet(), 'repeat')!;
  sheet.setTransform(new DOMMatrix().translate(x % 256, y % 256).scale(0.5));
  const outline = new Path2D();
  for (const side of SIDES) {
    along(side, (from, to, seed) => {
      if (to <= from) return;
      const strip = new Path2D();
      strip.moveTo(from, 0.5);
      for (let a = from; ; a = Math.min(a + 3, to)) {
        const g = a * grain;
        const rough = wander(g / 23 + seed) * 0.9 + wander(g / 7 + seed) * 0.6 + wander(g / 3 + seed) * 0.35;
        strip.lineTo(a, -band + rough * (0.6 + 0.5 * close));
        if (a >= to) break;
      }
      strip.lineTo(to, 0.5);
      strip.closePath();
      outline.addPath(strip, ctx.getTransform());
    });
  }
  const base = ctx.getTransform();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
  ctx.shadowBlur = 26;
  ctx.fillStyle = '#4d4029';
  ctx.fill(outline);
  ctx.shadowColor = 'transparent';
  ctx.clip(outline);
  ctx.setTransform(base);
  ctx.fillStyle = sheet;
  ctx.fillRect(Math.max(x - band - 4, -4), Math.max(y - band - 4, -4), Math.min(size + band * 2 + 8, view.x + 8), Math.min(size + band * 2 + 8, view.y + 8));

  const block = STEPS.find((miles) => miles * mile >= 9) ?? 500;
  const numbered = STEPS.find((miles) => miles > block && miles % block === 0 && miles * mile >= 90) ?? 500;
  const scale = 2.6 + 2.2 * close; // depth of the row of blocks
  const middle = -(scale + band) / 2 - 0.5;

  for (const side of SIDES) {
    along(side, (from, to, seed) => {
      if (to <= from) return;
      // Browned toward the outer edge, as if handled and singed
      const burn = ctx.createLinearGradient(0, 0, 0, -band - 1);
      burn.addColorStop(0, 'rgba(40, 24, 10, 0.30)');
      burn.addColorStop(0.3, 'rgba(40, 24, 10, 0.04)');
      burn.addColorStop(0.65, 'rgba(40, 24, 10, 0.10)');
      burn.addColorStop(1, 'rgba(26, 14, 6, 0.72)');
      ctx.fillStyle = burn;
      ctx.fillRect(from, -band - 3, to - from, band + 4);

      // Pen lines, wavering and unevenly inked
      const pen = (depth: number, width: number, alpha: number) => {
        ctx.lineWidth = width;
        const start = Math.max(from, -depth);
        const end = Math.min(to, size + depth);
        for (let a = start; a < end; a += 24) {
          ctx.strokeStyle = `rgba(${INK}, ${alpha * (0.82 + 0.18 * wander((a * grain) / 40 + seed + depth))})`;
          ctx.beginPath();
          for (let b = a; b <= Math.min(a + 25, end); b += 5) ctx.lineTo(b, -depth + wander((b * grain) / 17 + seed + depth * 9) * 0.35);
          ctx.stroke();
        }
      };
      pen(0.5, 1.2, 0.95);
      pen(scale + 0.5, 0.7, 0.8);
      if (close > 0) pen(band - 4, 0.7, 0.65 * close);

      // The scale counts outward from the compass point, so both halves of an edge match.
      const centre = size / 2;
      const last = Math.ceil(WORLD_MILES / 2 / block);
      const low = Math.max(-last, Math.floor((from - centre) / (block * mile)));
      const high = Math.min(last - 1, Math.floor((to - centre) / (block * mile)));
      for (let i = low; i <= high; i++) {
        const a = Math.max(centre + i * block * mile, 0);
        const b = Math.min(centre + (i + 1) * block * mile, size);
        const out = i < 0 ? -i - 1 : i;
        if (out % 2 === 0) {
          ctx.fillStyle = `rgba(${INK}, ${0.80 + 0.12 * hash(i + seed)})`;
          ctx.fillRect(a, -scale - 0.5, b - a, scale);
        }
        const miles = Math.abs(i) * block;
        if (i === 0 || miles % numbered) continue;
        const mark = centre + i * block * mile;
        ctx.strokeStyle = `rgba(${INK}, 0.85)`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(mark, -scale);
        ctx.lineTo(mark, -scale - 2.2 - 2 * close);
        ctx.stroke();
      }

      if (close > 0.35) letter(side, from, to, centre);
      ornament(centre, middle, side);
    });
  }

  function text(side: Side, words: string, a: number, alpha: number) {
    ctx.save();
    ctx.translate(a, middle - 1);
    if (side === 's') ctx.rotate(Math.PI);
    ctx.fillStyle = `rgba(${INK}, ${alpha})`;
    ctx.fillText(words, 0, 0.5);
    ctx.restore();
  }

  function letter(side: Side, from: number, to: number, centre: number) {
    const ink = clamp((close - 0.35) / 0.2, 0, 1);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const taken: [number, number][] = [[centre - band, centre + band]];
    ctx.font = `italic 500 14px ${fontFamily}`;
    ctx.letterSpacing = '1.6px';
    for (const { side: on, at, name } of SEAS) {
      if (on !== side) continue;
      const a = (side === 's' || side === 'w' ? 1 - at : at) * size;
      const half = ctx.measureText(name).width / 2 + 12;
      if (taken.some(([p, q]) => a - half < q && a + half > p)) continue;
      taken.push([a - half, a + half]);
      text(side, name, a, 0.88 * ink);
    }
    ctx.font = `500 11px ${fontFamily}`;
    ctx.letterSpacing = '0.4px';
    const step = numbered * mile;
    for (let i = Math.ceil((from - centre) / step); i <= Math.floor((to - centre) / step); i++) {
      const a = centre + i * step;
      if (i === 0 || a < 24 || a > size - 24) continue;
      const words = `${(Math.abs(i) * numbered).toLocaleString('en-US')}${Math.abs(i) === 1 ? ' miles' : ''}`;
      const half = ctx.measureText(words).width / 2 + 5;
      if (taken.some(([p, q]) => a - half < q && a + half > p)) continue;
      text(side, words, a, 0.72 * ink);
    }
  }

  /** The compass point: an inked star zoomed out, its letter closer in. */
  function ornament(a: number, depth: number, side: Side) {
    ctx.save();
    if (close > 0.35) {
      ctx.translate(a, depth - 1);
      ctx.rotate(-(SIDES.indexOf(side) * Math.PI) / 2);
      ctx.font = `600 17px ${fontFamily}`;
      ctx.letterSpacing = '0px';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = `rgba(${INK}, 0.95)`;
      ctx.fillText(side.toUpperCase(), 0, 1);
    } else {
      star(a, -band / 2, band * 0.62);
    }
    ctx.restore();
  }

  function star(cx: number, cy: number, r: number) {
    ctx.fillStyle = 'rgb(128, 108, 74)';
    ctx.strokeStyle = `rgba(${INK}, 0.95)`;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const reach = i % 2 ? r * 0.34 : r;
      ctx.lineTo(cx + Math.sin((i * Math.PI) / 4) * reach, cy - Math.cos((i * Math.PI) / 4) * reach);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // One side of each point is inked, as on an engraved compass rose.
    ctx.fillStyle = `rgba(${INK}, 0.9)`;
    for (let i = 0; i < 8; i += 2) {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.sin((i * Math.PI) / 4) * r, cy - Math.cos((i * Math.PI) / 4) * r);
      ctx.lineTo(cx + Math.sin(((i + 1) * Math.PI) / 4) * r * 0.34, cy - Math.cos(((i + 1) * Math.PI) / 4) * r * 0.34);
      ctx.fill();
    }
  }

  for (const cx of [x - band / 2, x + size + band / 2]) for (const cy of [y - band / 2, y + size + band / 2]) star(cx, cy, band * 0.4);
  ctx.restore();
}
