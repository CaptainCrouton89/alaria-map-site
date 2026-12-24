import L from 'leaflet';
import daemonStars from './daemonStars.json';
import { drawFrame, frameWidth, type WorldRect } from './frame';
import { SKY_FRAGMENT, SKY_VERTEX, STAR_FRAGMENT, STAR_VERTEX } from './shaders';
import { AURIS_DAYS, NYXARA_DAYS, brynPath, brynX, moonDay, moonOrbit, moonPhase, weekday } from './sky';

const REFLECTION_URL = '/surround/world.webp';
// The sky changes slowly, so while the map is still it is drawn at this rate.
const IDLE_FRAME_MS = 40;
const HOVER_PX = 13;
// Room a name card needs above or below its star
const CARD_HEIGHT = 136;
// A point drawn outside the window
const HIDDEN = [-1000, -1000, 1, 0];

type Point = { x: number; y: number };
// Star position in world widths: 0 to 1 is the world, and stars lie outside it.
type Star = Point & { place: Point; size: number; vary: number };

const within = (rect: WorldRect, p: Point, edge: number) =>
  p.x >= rect.x - edge && p.y >= rect.y - edge && p.x <= rect.x + rect.size + edge && p.y <= rect.y + rect.size + edge;

/** A steady number from 0 to 1 for a string. */
const vary = (text: string) => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return ((h ^ (h >>> 15)) >>> 0) / 4294967296;
};

function compile(gl: WebGL2RenderingContext, vertex: string, fragment: string): WebGLProgram {
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? 'shader');
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return program;
}

/**
 * The scene around the world: the sky and its moons, the daemons' stars, Celestia's mirror image,
 * Bryn's light, and the engraved border. It sits above the tiles and below the pins, and stops
 * drawing once the map fills the window. A star or moon opens its codex entry through `openEntry`.
 * `fitDrop` is how far below the window's middle the world sits when it is fitted. Returns a cleanup function.
 */
export function createSurround(map: L.Map, world: L.LatLngBounds, fitZoom: () => number, fitDrop: number, openEntry: (path: string, newTab: boolean) => void): () => void {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const container = map.getContainer();
  const pane = map.createPane('surround');
  pane.style.zIndex = '250';
  pane.style.pointerEvents = 'none';
  const skyCanvas = L.DomUtil.create('canvas', '', pane);
  const lineCanvas = L.DomUtil.create('canvas', '', pane);
  for (const canvas of [skyCanvas, lineCanvas]) {
    canvas.style.position = 'absolute';
    canvas.setAttribute('aria-hidden', 'true');
  }
  // Leaflet moves this with the tiles while a zoom button's animation runs, which shows where they are.
  const probe = L.DomUtil.create('div', 'leaflet-zoom-animated', pane);
  probe.style.cssText = 'position:absolute;width:100px;height:100px;visibility:hidden';

  const lines = lineCanvas.getContext('2d')!;
  const fontFamily = getComputedStyle(document.documentElement).getPropertyValue('--font-serif') || getComputedStyle(document.body).getPropertyValue('--font-serif') || 'Georgia, serif';
  const gl = skyCanvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
  const worldUnits = world.getEast() - world.getWest();

  let size = map.getSize();
  let ratio = 1;
  let room = { x: 0, y: 0 };
  let fit = 0;
  let sunPath = 0;
  let stars: Star[] = [];
  let zooming = false;
  let hovered = -1;
  let frame = 0;
  let lastDraw = 0;
  let reflection = 0;
  let reflectionLoadedAt = 0;
  let disposed = false;

  // --- WebGL ---
  const image = new Image();
  const starData = new Float32Array((daemonStars.length + AURIS_DAYS + NYXARA_DAYS) * 4);
  const setUp = (gl: WebGL2RenderingContext) => {
    const sky = compile(gl, SKY_VERTEX, SKY_FRAGMENT);
    const star = compile(gl, STAR_VERTEX, STAR_FRAGMENT);
    const at = <T extends string>(program: WebGLProgram, names: T[]) =>
      Object.fromEntries(names.map((name) => [name, gl.getUniformLocation(program, name)])) as Record<T, WebGLUniformLocation | null>;
    const corners = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, corners);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
    return {
      gl, sky, star, corners, starBuffer: gl.createBuffer(),
      skyAt: at(sky, ['view', 'ratio', 'world', 'time', 'bryn', 'brynPath', 'light', 'reflection', 'border', 'orbits', 'moons']),
      starAt: at(star, ['view', 'ratio', 'time', 'lit']),
    };
  };
  let scene: ReturnType<typeof setUp> | null = null;
  // Without WebGL the page's own dark background shows, inside the same border.
  const start = () => {
    scene = null;
    try {
      if (gl && !gl.isContextLost()) scene = setUp(gl);
    } catch (error) {
      console.error('The sky around the map could not start', error);
    }
    skyCanvas.style.display = scene ? '' : 'none';
    showReflection();
  };
  const showReflection = () => {
    if (disposed || !scene || !image.complete || !image.naturalWidth) return;
    const { gl } = scene;
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
    reflectionLoadedAt ||= performance.now();
  };
  start();
  if (scene) {
    image.onload = () => {
      showReflection();
      if (still.matches && !disposed) draw();
    };
    image.src = REFLECTION_URL;
  }
  const onLost = (e: Event) => {
    e.preventDefault(); // lets the browser give the context back
    scene = null;
    skyCanvas.style.display = 'none';
    leave();
    draw();
  };
  const onRestored = () => { start(); draw(); };
  skyCanvas.addEventListener('webglcontextlost', onLost);
  skyCanvas.addEventListener('webglcontextrestored', onRestored);

  // --- Layout ---
  const layOut = () => {
    size = map.getSize();
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    for (const canvas of [skyCanvas, lineCanvas]) {
      canvas.width = Math.round(size.x * ratio);
      canvas.height = Math.round(size.y * ratio);
      canvas.style.width = `${size.x}px`;
      canvas.style.height = `${size.y}px`;
    }
    fit = fitZoom();
    const worldPx = worldUnits * 2 ** fit;
    sunPath = brynPath(size.x / (worldUnits * 2 ** Math.min(fit, map.getMinZoom())));
    room = { x: Math.max((size.x / worldPx - 1) / 2, 0.08), y: Math.max((size.y / worldPx - 1) / 2, 0.08) };
    const places = daemonStars.map(({ x, y }) => ({ x: x / worldUnits, y: y / worldUnits }));
    const spots = scatter(daemonStars.length, worldPx);
    // Each daemon takes the free spot closest to its place, the shortest reach first.
    const pairs = places.flatMap((p, i) => spots.map((q, j) => ({ i, j, away: Math.hypot(p.x - q.x, p.y - q.y) })));
    pairs.sort((a, b) => a.away - b.away);
    const spotOf = new Map<number, Point>();
    const used = new Set<number>();
    for (const { i, j } of pairs) {
      if (spotOf.has(i) || used.has(j)) continue;
      spotOf.set(i, spots[j]);
      used.add(j);
    }
    stars = daemonStars.map(({ daemon, place }, i) => ({
      ...spotOf.get(i)!, place: places[i], size: 26 + 20 * vary(place + daemon), vary: vary(daemon),
    }));
  };

  /**
   * Spots spread over all the sky in the window around the fitted world, clear of the
   * page's buttons. The same window always gives the same spots.
   */
  const scatter = (count: number, worldPx: number): Point[] => {
    const left = (size.x - worldPx) / 2;
    const top = (size.y - worldPx) / 2 + fitDrop;
    const gap = frameWidth(worldPx) + 12;
    const phone = size.x < 640;
    const free = (p: Point) => {
      if (p.x > left - gap && p.x < left + worldPx + gap && p.y > top - gap && p.y < top + worldPx + gap) return false;
      if (p.y < 58 && (phone || p.x > size.x - 830)) return false;
      if (p.x < 60 && p.y < 130) return false;
      return !(p.x < 250 && p.y > size.y - 100);
    };
    const spots: Point[] = [];
    for (let i = 0, n = 0; i < count; i++) {
      // The steps fill the window evenly; of several free spots, take the one furthest from the rest.
      let best: Point = { x: 14, y: size.y / 2 };
      let most = -1;
      for (let tries = 0; tries < 5; ) {
        const p = { x: 14 + ((n * 0.7548776662) % 1) * (size.x - 28), y: 14 + ((n * 0.5698402910) % 1) * (size.y - 28) };
        if (++n > count * 400) break;
        if (!free(p)) continue;
        tries++;
        const away = Math.min(1e6, ...spots.map((q) => Math.hypot(p.x - q.x, p.y - q.y)));
        if (away > most) { most = away; best = p; }
      }
      spots.push(best);
    }
    return spots.map((p) => ({ x: (p.x - left) / worldPx, y: (p.y - top) / worldPx }));
  };

  const seconds = () => (still.matches ? 0 : performance.now() / 1000);

  const worldRect = (): WorldRect => {
    if (zooming) {
      const box = probe.getBoundingClientRect();
      const from = container.getBoundingClientRect();
      return { x: box.left - from.left, y: box.top - from.top, size: (box.width / 100) * worldUnits };
    }
    const corner = map.latLngToContainerPoint(world.getNorthWest());
    // latLngToContainerPoint rounds; the tiles do not when the zoom is between levels.
    return { x: corner.x, y: corner.y, size: worldUnits * 2 ** map.getZoom() };
  };

  const orbits = () => [moonOrbit(room, 0.46, 0.35), moonOrbit(room, 0.76, 0.46)];
  const moonsOn = (rect: WorldRect) => {
    const t = seconds();
    // One trip around the map takes a minute for each day of the moon's cycle.
    const turns = [0.955 + t / (AURIS_DAYS * 60), 0.545 + t / (NYXARA_DAYS * 60)];
    const radius = Math.min(0.041, Math.max(room.x, room.y) * 0.24);
    return orbits().map((orbit, i) => {
      const p = orbit.at(turns[i]);
      return {
        x: rect.x + (0.5 + p.x) * rect.size, y: rect.y + (0.5 + p.y) * rect.size,
        r: radius * (i ? 0.78 : 1) * rect.size, phase: moonPhase(i ? NYXARA_DAYS : AURIS_DAYS),
      };
    });
  };
  const onScreen = (rect: WorldRect, p: Point): Point => ({ x: rect.x + p.x * rect.size, y: rect.y + p.y * rect.size });

  // --- Drawing ---
  const drawSky = (rect: WorldRect, light: number) => {
    if (!scene) return;
    const { gl, sky, star: starProgram, corners, starBuffer, skyAt: at, starAt } = scene;
    const moons = moonsOn(rect);
    const paths = orbits();
    const time = seconds();
    reflection = reflectionLoadedAt ? (still.matches ? 1 : Math.min((performance.now() - reflectionLoadedAt) / 1200, 1)) : 0;
    gl.viewport(0, 0, skyCanvas.width, skyCanvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.disable(gl.BLEND);
    gl.useProgram(sky);
    gl.bindBuffer(gl.ARRAY_BUFFER, corners);
    const corner = gl.getAttribLocation(sky, 'corner');
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(at.view, size.x, size.y);
    gl.uniform1f(at.ratio, ratio);
    gl.uniform3f(at.world, rect.x, rect.y, rect.size);
    gl.uniform1f(at.time, time);
    gl.uniform1f(at.bryn, brynX(time, sunPath));
    gl.uniform1f(at.brynPath, sunPath);
    gl.uniform1f(at.light, light);
    gl.uniform1f(at.reflection, reflection);
    gl.uniform1f(at.border, frameWidth(rect.size));
    gl.uniform2fv(at.orbits, paths.flatMap(({ rx, ry }) => [rx * rect.size, ry * rect.size]));
    gl.uniform4fv(at.moons, moons.flatMap((m) => [m.x, m.y, m.r, m.phase]));
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    stars.forEach((star, i) => {
      const p = onScreen(rect, star);
      // A star goes out as a moon passes in front of it.
      const clear = Math.min(...moons.map((m) => (Math.hypot(m.x - p.x, m.y - p.y) - m.r) / 12), 1);
      starData.set(clear > 0 ? [p.x, p.y, star.size * clear, star.vary] : HIDDEN, i * 4);
    });
    // One mark on a moon's path for each day of its cycle
    let next = stars.length * 4;
    const edge = frameWidth(rect.size) + 3;
    paths.forEach((path, i) => {
      const days = i ? NYXARA_DAYS : AURIS_DAYS;
      for (let day = 0; day < days; day++, next += 4) {
        const at = path.at(day / days);
        const p = onScreen(rect, { x: 0.5 + at.x, y: 0.5 + at.y });
        const seen = !within(rect, p, edge) && moons.every((m) => Math.hypot(m.x - p.x, m.y - p.y) > m.r + 2);
        starData.set(seen ? [p.x, p.y, 4, -1 - i] : HIDDEN, next);
      }
    });
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(starProgram);
    gl.bindBuffer(gl.ARRAY_BUFFER, starBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, starData, gl.DYNAMIC_DRAW);
    const star = gl.getAttribLocation(starProgram, 'star');
    gl.enableVertexAttribArray(star);
    gl.vertexAttribPointer(star, 4, gl.FLOAT, false, 0, 0);
    gl.uniform2f(starAt.view, size.x, size.y);
    gl.uniform1f(starAt.ratio, ratio);
    gl.uniform1f(starAt.time, time);
    gl.uniform1f(starAt.lit, hovered);
    gl.drawArrays(gl.POINTS, 0, starData.length / 4);
  };

  const drawLines = (rect: WorldRect) => {
    lines.setTransform(ratio, 0, 0, ratio, 0, 0);
    lines.clearRect(0, 0, size.x, size.y);
    drawFrame(lines, rect, size, fontFamily, !scene);

    const star = stars[hovered];
    if (!star) return;
    const from = onScreen(rect, star);
    const to = onScreen(rect, star.place);
    const line = lines.createLinearGradient(from.x, from.y, to.x, to.y);
    line.addColorStop(0, 'rgba(255, 226, 160, 0.15)');
    line.addColorStop(1, 'rgba(255, 226, 160, 0.95)');
    lines.strokeStyle = line;
    lines.lineWidth = 1.5;
    const gap = 9 / Math.max(Math.hypot(to.x - from.x, to.y - from.y), 9);
    lines.beginPath();
    lines.moveTo(from.x, from.y);
    lines.lineTo(to.x + (from.x - to.x) * gap, to.y + (from.y - to.y) * gap);
    lines.stroke();
    lines.strokeStyle = 'rgba(255, 226, 160, 0.95)';
    lines.beginPath();
    lines.arc(to.x, to.y, 9, 0, Math.PI * 2);
    lines.stroke();
  };

  let shown = true;
  const draw = (withLines = true) => {
    const rect = worldRect();
    const zoom = Math.log2(rect.size / worldUnits);
    // Day and night belong to the whole-world view; closer in, the map keeps its own colours.
    const light = 1 - Math.min(Math.max((zoom - fit - 0.5) / 1, 0), 1);
    const covered = rect.x <= 0 && rect.y <= 0 && rect.x + rect.size >= size.x && rect.y + rect.size >= size.y;
    const show = light > 0 || !covered;
    if (show !== shown) {
      shown = show;
      pane.style.visibility = show ? '' : 'hidden';
    }
    if (!zooming) {
      const origin = map.containerPointToLayerPoint([0, 0]);
      L.DomUtil.setPosition(skyCanvas, origin);
      L.DomUtil.setPosition(lineCanvas, origin);
      L.DomUtil.setTransform(probe, map.latLngToLayerPoint(world.getNorthWest()), 2 ** map.getZoom());
    }
    if (!show) return;
    drawSky(rect, light);
    if (withLines) drawLines(rect);
    lastDraw = performance.now();
  };

  // An open card travels with its moon.
  const followMoon = () => {
    if (namedMoon < 0) return;
    const moon = moonsOn(worldRect())[namedMoon];
    card.setLatLng(map.containerPointToLatLng([moon.x, moon.y]));
  };

  const tick = () => {
    frame = requestAnimationFrame(tick);
    if (zooming) draw();
    else if (!still.matches && shown && performance.now() - lastDraw >= IDLE_FRAME_MS) {
      draw(false);
      followMoon();
    }
  };

  // --- Names on hover or tap ---
  const card = L.tooltip({ className: 'pin-tooltip', direction: 'auto', offset: [14, 0], opacity: 1 });
  const cardHtml = (name: string, kind: string, text: string) =>
    `<div class="pin-tip"><span class="pin-tip-name">${name}</span><span class="pin-tip-type">${kind}</span><div class="pin-tip-blurb">${text}</div><span class="pin-tip-hint">Open entry &rarr;</span></div>`;
  const showCard = (at: Point, html: string, dir: 'left' | 'right' | 'top' | 'bottom', gap: number) => {
    card.options.direction = dir;
    card.options.offset = dir === 'left' ? [-gap, 0] : dir === 'right' ? [gap, 0] : [0, dir === 'bottom' ? gap : -gap];
    card.setLatLng(map.containerPointToLatLng([at.x, at.y])).setContent(html).openOn(map);
    // The card slides along to stay in the window and clear of the page's top bar; its arrow stays on the star.
    const element = card.getElement()!;
    const upright = dir === 'top' || dir === 'bottom';
    const half = (upright ? element.offsetWidth : element.offsetHeight) / 2 + 8;
    const slide = upright
      ? Math.min(Math.max(at.x, half), size.x - half) - at.x
      : Math.min(Math.max(at.y, half + 52), size.y - half) - at.y;
    element.style.setProperty('--slide', `${slide}px`);
    if (!slide) return;
    card.options.offset = upright ? [slide, dir === 'bottom' ? gap : -gap] : [dir === 'left' ? -gap : gap, slide];
    card.update();
  };
  let named = '';
  let namedMoon = -1;
  // What was named when the press began. A mouse names a star before it clicks; a finger's first tap
  // only names it, and the second opens it.
  let pressed = '';
  const onPress = () => { pressed = named; };
  const point = (e: L.LeafletMouseEvent) => {
    const rect = worldRect();
    const p = e.containerPoint;
    const inside = within(rect, p, frameWidth(rect.size));
    const click = e.originalEvent.type === 'click';
    let star = -1;
    let html = '';
    let path = '';
    let where: Point | null = null;
    let gap = 14;
    let moon = -1;
    if (!inside && shown) {
      const reach = click ? HOVER_PX * 1.7 : HOVER_PX;
      const moons = scene ? moonsOn(rect) : [];
      moon = moons.findIndex((m) => Math.hypot(m.x - p.x, m.y - p.y) < m.r + 4);
      if (moon >= 0) {
        const { day, face } = moonDay(moon ? NYXARA_DAYS : AURIS_DAYS);
        where = moons[moon];
        gap = moons[moon].r + 6;
        path = `/codex/plane-stars-suns-and-moons#${moon ? 'nyxara-the-dark-moon' : 'auris-the-bright-moon'}`;
        html = moon
          ? cardHtml('Nyxara', 'The Dark Moon', `${face}, day ${day} of ${NYXARA_DAYS}.`)
          : cardHtml('Auris', 'The Bright Moon', `${face}, day ${day} of ${AURIS_DAYS}. Today is ${weekday()}.`);
      } else if (scene) {
        let best = reach;
        stars.forEach((s, i) => {
          const q = onScreen(rect, s);
          const away = Math.hypot(q.x - p.x, q.y - p.y);
          if (away < best) { best = away; star = i; where = q; }
        });
        if (star >= 0) {
          html = cardHtml(daemonStars[star].daemon, 'Daemon', `Looks down on ${daemonStars[star].place}.`);
          path = `/codex/${daemonStars[star].id}`;
        }
      }
    }
    if (click && html && html === pressed) {
      openEntry(path, e.originalEvent.metaKey || e.originalEvent.ctrlKey);
      return;
    }
    // Leaflet closes the card on every click, so a tap has to open it again.
    if (html === named && !click) return;
    named = html;
    namedMoon = moon;
    container.style.cursor = html ? 'pointer' : '';
    // Opens away from the world, so it does not cover the line to the daemon's place.
    const beside = p.x < rect.x || p.x > rect.x + rect.size;
    const west = p.x < rect.x;
    const below = p.y > rect.y + rect.size / 2;
    // Beside the world but near the window's edge, it opens above or below, where there is space.
    const fits = (west ? p.x > 260 : size.x - p.x > 260) && p.y > 80 && p.y < size.y - (p.x < 520 ? 150 : 40);
    const y = (where ?? p).y;
    const above = y - gap - CARD_HEIGHT > 0;
    const under = y + gap + CARD_HEIGHT < size.y;
    const dir = beside && fits ? (west ? 'left' : 'right') : (below ? under || !above : under && !above) ? 'bottom' : 'top';
    if (where) showCard(where, html, dir, gap);
    else card.close();
    if (star !== hovered) {
      hovered = star;
      draw();
    }
  };
  const leave = () => {
    named = '';
    namedMoon = -1;
    container.style.cursor = '';
    card.close();
    if (hovered >= 0) { hovered = -1; draw(); }
  };

  const onMove = () => { if (!zooming) draw(); };
  const onZoomAnim = (e: L.ZoomAnimEvent) => {
    leave();
    zooming = true;
    const half = map.getSize().divideBy(2);
    const corner = map.project(world.getNorthWest(), e.zoom).subtract(map.project(e.center, e.zoom)).add(half);
    L.DomUtil.setTransform(probe, map.containerPointToLayerPoint(corner), 2 ** e.zoom);
  };
  const onZoomEnd = () => { zooming = false; draw(); };
  const onResize = () => { layOut(); draw(); };
  const onStill = () => draw();

  layOut();
  draw();
  frame = requestAnimationFrame(tick);
  Promise.all(['italic 500', '500', '600'].map((style) => document.fonts.load(`${style} 12px ${fontFamily}`))).then(() => { if (!disposed) draw(); });
  map.on('move', onMove).on('zoomanim', onZoomAnim).on('zoomend', onZoomEnd).on('resize', onResize);
  map.on('mousemove', point).on('click', point).on('mouseout zoomstart dragstart', leave);
  container.addEventListener('pointerdown', onPress, true);
  still.addEventListener('change', onStill);

  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    map.off('move', onMove).off('zoomanim', onZoomAnim).off('zoomend', onZoomEnd).off('resize', onResize);
    map.off('mousemove', point).off('click', point).off('mouseout zoomstart dragstart', leave);
    container.removeEventListener('pointerdown', onPress, true);
    still.removeEventListener('change', onStill);
    skyCanvas.removeEventListener('webglcontextlost', onLost);
    skyCanvas.removeEventListener('webglcontextrestored', onRestored);
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    pane.remove();
  };
}
