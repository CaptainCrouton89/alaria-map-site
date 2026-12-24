// The lettering on the map's parchment border. The parchment and its scale are painted in shaders.ts.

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

// 640 map units at 5 miles to a hex 1.125 units wide, the scale scripts/codex.mts measures by.
// The scale bar painted on the map disagrees with its own hexes, so it is not used.
export const WORLD_MILES = (640 * 5) / 1.125;
/** The border is this fraction of the world's width, so it grows and shrinks as part of the map. */
export const BORDER_PARTS = 84;
/** Width of the border in CSS pixels. Small phones get a little more than its true size. */
export const frameWidth = (worldPx: number) => Math.max(worldPx / BORDER_PARTS, 6);

const INK = '38, 22, 12';
const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);

/** Letters the border. `paper` also fills in plain parchment, for browsers without WebGL. */
export function drawFrame(ctx: CanvasRenderingContext2D, rect: WorldRect, view: { x: number; y: number }, fontFamily: string, paper: boolean) {
  const { x, y, size } = rect;
  const band = frameWidth(size);
  const mile = size / WORLD_MILES;
  const centre = size / 2;
  // Lettering fades in at the size where it can be read, then grows with the map.
  const ink = clamp((band - 22) / 10, 0, 1);
  const fineInk = clamp((band - 62) / 20, 0, 1);

  ctx.save();
  if (paper) {
    ctx.strokeStyle = '#a8966c';
    ctx.lineWidth = band;
    ctx.strokeRect(x - band / 2, y - band / 2, size + band, size + band);
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const side of SIDES) {
    ctx.save();
    // x runs along the edge, clockwise, and y points into the world.
    ctx.translate(side === 'e' || side === 's' ? x + size : x, side === 's' || side === 'w' ? y + size : y);
    ctx.rotate((SIDES.indexOf(side) * Math.PI) / 2);
    const start = { n: -x, e: -y, s: x + size - view.x, w: y + size - view.y }[side];
    const length = side === 'n' || side === 's' ? view.x : view.y;
    const seen = (a: number, half: number) => a + half > start && a - half < start + length;
    if (ink > 0) letter(side, seen);
    if (ink < 1) {
      ctx.globalAlpha = 1 - ink;
      star(centre, -band / 2, band * 0.5);
    }
    ctx.restore();
  }

  function text(side: Side, words: string, a: number, alpha: number) {
    ctx.save();
    ctx.translate(a, -band * 0.52);
    if (side === 's') ctx.rotate(Math.PI);
    ctx.fillStyle = `rgba(${INK}, ${alpha})`;
    ctx.fillText(words, 0, 0);
    ctx.restore();
  }

  function letter(side: Side, seen: (a: number, half: number) => boolean) {
    ctx.font = `600 ${band * 0.52}px ${fontFamily}`;
    ctx.letterSpacing = '0px';
    if (seen(centre, band)) {
      ctx.save();
      ctx.translate(centre, -band * 0.52);
      ctx.rotate(-(SIDES.indexOf(side) * Math.PI) / 2);
      ctx.fillStyle = `rgba(${INK}, ${0.95 * ink})`;
      ctx.fillText(side.toUpperCase(), 0, 0);
      ctx.restore();
    }
    const taken: [number, number][] = [[centre - band * 0.4, centre + band * 0.4]];
    const put = (words: string, a: number, margin: number, alpha: number) => {
      const half = ctx.measureText(words).width / 2 + band * margin;
      if (a - half < 0 || a + half > size || taken.some(([p, q]) => a - half < q && a + half > p)) return;
      taken.push([a - half, a + half]);
      if (seen(a, half)) text(side, words, a, alpha);
    };
    ctx.font = `italic 600 ${band * 0.42}px ${fontFamily}`;
    ctx.letterSpacing = `${band * 0.05}px`;
    for (const { side: on, at, name } of SEAS) if (on === side) put(name, (side === 's' || side === 'w' ? 1 - at : at) * size, 0.3, 0.9 * ink);
    const count = (step: number, skip: number, font: number, alpha: number) => {
      ctx.font = `italic 600 ${band * font}px ${fontFamily}`;
      ctx.letterSpacing = `${band * 0.012}px`;
      for (let miles = step; miles < WORLD_MILES / 2; miles += step) {
        if (skip && miles % skip === 0) continue;
        const words = `${miles.toLocaleString('en-US')}${miles === 250 ? ' miles' : ''}`;
        for (const way of [-1, 1]) put(words, centre + way * miles * mile, 0.08, alpha);
      }
    };
    count(250, 0, 0.36, 0.85 * ink);
    if (fineInk > 0) count(50, 250, 0.19, 0.75 * fineInk);
  }

  function star(cx: number, cy: number, r: number) {
    ctx.fillStyle = 'rgb(196, 178, 134)';
    ctx.strokeStyle = `rgba(${INK}, 0.95)`;
    ctx.lineWidth = Math.max(0.8, r * 0.05);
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

  for (const cx of [x - band / 2, x + size + band / 2]) for (const cy of [y - band / 2, y + size + band / 2]) star(cx, cy, band * 0.34);
  ctx.restore();
}
