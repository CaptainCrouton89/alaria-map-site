import L from 'leaflet';
import daemonStars from './daemonStars.json';
import { drawFrame, frameWidth, type WorldRect } from './frame';
import { SKY_FRAGMENT, SKY_VERTEX, STAR_FRAGMENT, STAR_VERTEX } from './shaders';
import { AURIS_DAYS, BRYN_PATH, NYXARA_DAYS, brynX, moonDay, moonOrbit, moonPhase, weekday } from './sky';

const REFLECTION_URL = '/surround/world.webp';
// The sky changes slowly, so while the map is still it is drawn at this rate.
const IDLE_FRAME_MS = 40;
const HOVER_PX = 13;

type Point = { x: number; y: number };
// Star position in world widths: 0 to 1 is the world, and stars lie outside it.
type Star = Point & { place: Point; size: number; vary: number };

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
 * drawing once the map fills the window. Returns a cleanup function.
 */
export function createSurround(map: L.Map, world: L.LatLngBounds, fitZoom: () => number): () => void {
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
  const fontFamily = getComputedStyle(document.documentElement).getPropertyValue('--font-cinzel') || getComputedStyle(document.body).getPropertyValue('--font-cinzel') || 'Georgia, serif';
  const gl = skyCanvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
  const worldUnits = world.getEast() - world.getWest();

  let size = map.getSize();
  let ratio = 1;
  let wide = true;
  let margin = 0;
  let fit = 0;
  let stars: Star[] = [];
  let zooming = false;
  let hovered = -1;
  let frame = 0;
  let lastDraw = 0;
  let reflection = 0;
  let reflectionLoadedAt = 0;
  let disposed = false;

  // --- WebGL ---
  const sky = gl && compile(gl, SKY_VERTEX, SKY_FRAGMENT);
  const starProgram = gl && compile(gl, STAR_VERTEX, STAR_FRAGMENT);
  const uniform = (program: WebGLProgram, name: string) => gl!.getUniformLocation(program, name);
  const at = sky && {
    view: uniform(sky, 'view'), ratio: uniform(sky, 'ratio'), world: uniform(sky, 'world'), time: uniform(sky, 'time'),
    bryn: uniform(sky, 'bryn'), brynPath: uniform(sky, 'brynPath'), light: uniform(sky, 'light'),
    reflection: uniform(sky, 'reflection'), moons: uniform(sky, 'moons'),
  };
  const starAt = starProgram && {
    view: uniform(starProgram, 'view'), ratio: uniform(starProgram, 'ratio'), time: uniform(starProgram, 'time'), lit: uniform(starProgram, 'lit'),
  };
  const corners = gl?.createBuffer() ?? null;
  const starBuffer = gl?.createBuffer() ?? null;
  const starData = new Float32Array(daemonStars.length * 4);
  if (gl) {
    gl.bindBuffer(gl.ARRAY_BUFFER, corners);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
    const image = new Image();
    image.onload = () => {
      if (disposed) return;
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
      reflectionLoadedAt = performance.now();
      if (still.matches) draw();
    };
    image.src = REFLECTION_URL;
  }
  // Without WebGL the page's own dark background shows, inside the same border.
  const onLost = () => { skyCanvas.style.display = 'none'; };
  skyCanvas.addEventListener('webglcontextlost', onLost);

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
    wide = size.x >= size.y;
    fit = fitZoom();
    const worldPx = worldUnits * 2 ** fit;
    margin = Math.max(((wide ? size.x : size.y) / worldPx - 1) / 2, 0.08);
    const nearest = (frameWidth(size.x) + 12) / worldPx;
    // Each star is level with its place (or straight above or below it, in a tall window), past
    // the nearer edge of the world.
    stars = daemonStars.map(({ daemon, place, x, y }) => {
      const at = { x: x / worldUnits, y: y / worldUnits };
      const depth = nearest + vary(daemon + place) * Math.max(margin * 0.94 - nearest, 0);
      const along = wide ? at.x : at.y;
      const out = along < 0.5 ? -depth : 1 + depth;
      return {
        x: wide ? out : at.x, y: wide ? at.y : out,
        place: at, size: 26 + 20 * vary(place + daemon), vary: vary(daemon),
      };
    });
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

  const orbits = () => [moonOrbit(margin, wide, 0.46, 0.35), moonOrbit(margin, wide, 0.76, 0.46)];
  const moonsOn = (rect: WorldRect) => {
    const t = seconds();
    // One trip around the map takes a minute for each day of the moon's cycle.
    const turns = [0.955 + t / (AURIS_DAYS * 60), 0.545 + t / (NYXARA_DAYS * 60)];
    const radius = Math.min(0.041, margin * 0.24);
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
    if (!gl || !sky || !at || !starProgram || !starAt || gl.isContextLost()) return;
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
    gl.uniform1f(at.bryn, brynX(time));
    gl.uniform1f(at.brynPath, BRYN_PATH);
    gl.uniform1f(at.light, light);
    gl.uniform1f(at.reflection, reflection);
    gl.uniform4fv(at.moons, moonsOn(rect).flatMap((m) => [m.x, m.y, m.r, m.phase]));
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    stars.forEach((star, i) => {
      const p = onScreen(rect, star);
      starData.set([p.x, p.y, star.size, star.vary], i * 4);
    });
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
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
    gl.drawArrays(gl.POINTS, 0, stars.length);
  };

  const drawLines = (rect: WorldRect) => {
    lines.setTransform(ratio, 0, 0, ratio, 0, 0);
    lines.clearRect(0, 0, size.x, size.y);
    // The moons' paths, marked once for each day of the cycle
    lines.save();
    lines.beginPath();
    lines.rect(0, 0, size.x, size.y);
    lines.rect(rect.x, rect.y, rect.size, rect.size);
    lines.clip('evenodd');
    orbits().forEach((orbit, i) => {
      const days = i ? NYXARA_DAYS : AURIS_DAYS;
      lines.strokeStyle = i ? 'rgba(176, 154, 226, 0.20)' : 'rgba(232, 212, 160, 0.22)';
      lines.lineWidth = 0.75;
      lines.beginPath();
      lines.ellipse(rect.x + rect.size / 2, rect.y + rect.size / 2, orbit.rx * rect.size, orbit.ry * rect.size, 0, 0, Math.PI * 2);
      lines.stroke();
      lines.fillStyle = i ? 'rgba(176, 154, 226, 0.5)' : 'rgba(232, 212, 160, 0.55)';
      for (let day = 0; day < days; day++) {
        const p = orbit.at(day / days);
        lines.beginPath();
        lines.arc(rect.x + (0.5 + p.x) * rect.size, rect.y + (0.5 + p.y) * rect.size, 1.4, 0, Math.PI * 2);
        lines.fill();
      }
    });
    lines.restore();

    drawFrame(lines, rect, frameWidth(size.x), fontFamily);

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

  const tick = () => {
    frame = requestAnimationFrame(tick);
    if (zooming) draw();
    else if (!still.matches && shown && performance.now() - lastDraw >= IDLE_FRAME_MS) draw(false);
  };

  // --- Names on hover or tap ---
  const card = L.tooltip({ className: 'pin-tooltip', direction: 'auto', offset: [14, 0], opacity: 1 });
  const cardHtml = (name: string, kind: string, text: string) =>
    `<div class="pin-tip"><span class="pin-tip-name">${name}</span><span class="pin-tip-type">${kind}</span><div class="pin-tip-blurb" style="margin-bottom:0">${text}</div></div>`;
  let named = '';
  const point = (e: L.LeafletMouseEvent) => {
    const rect = worldRect();
    const p = e.containerPoint;
    const inside = p.x >= rect.x && p.y >= rect.y && p.x <= rect.x + rect.size && p.y <= rect.y + rect.size;
    let star = -1;
    let html = '';
    let where: Point | null = null;
    if (!inside && shown) {
      const reach = e.originalEvent.type === 'click' ? HOVER_PX * 1.7 : HOVER_PX;
      const moons = gl ? moonsOn(rect) : [];
      const moon = moons.findIndex((m) => Math.hypot(m.x - p.x, m.y - p.y) < m.r + 4);
      if (moon >= 0) {
        const { day, face } = moonDay(moon ? NYXARA_DAYS : AURIS_DAYS);
        where = moons[moon];
        html = moon
          ? cardHtml('Nyxara', 'The Dark Moon', `${face}, day ${day} of ${NYXARA_DAYS}.`)
          : cardHtml('Auris', 'The Bright Moon', `${face}, day ${day} of ${AURIS_DAYS}. Today is ${weekday()}.`);
      } else if (gl) {
        let best = reach;
        stars.forEach((s, i) => {
          const q = onScreen(rect, s);
          const away = Math.hypot(q.x - p.x, q.y - p.y);
          if (away < best) { best = away; star = i; where = q; }
        });
        if (star >= 0) html = cardHtml(daemonStars[star].daemon, 'Daemon', `Looks down on ${daemonStars[star].place}.`);
      }
    }
    if (html === named) return;
    named = html;
    container.style.cursor = html ? 'help' : '';
    // Opens away from the world, so it does not cover the line to the daemon's place.
    const below = !wide && p.y > rect.y;
    card.options.direction = wide ? (p.x < size.x / 2 ? 'left' : 'right') : below ? 'bottom' : 'top';
    card.options.offset = wide ? [p.x < size.x / 2 ? -14 : 14, 0] : [0, below ? 14 : -14];
    if (where) card.setLatLng(map.containerPointToLatLng([(where as Point).x, (where as Point).y])).setContent(html).openOn(map);
    else card.close();
    if (star !== hovered) {
      hovered = star;
      draw();
    }
  };
  const leave = () => {
    named = '';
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
  document.fonts.load(`500 10px ${fontFamily}`).then(() => { if (!disposed) draw(); });
  map.on('move', onMove).on('zoomanim', onZoomAnim).on('zoomend', onZoomEnd).on('resize', onResize);
  map.on('mousemove', point).on('click', point).on('mouseout zoomstart dragstart', leave);
  still.addEventListener('change', onStill);

  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    map.off('move', onMove).off('zoomanim', onZoomAnim).off('zoomend', onZoomEnd).off('resize', onResize);
    map.off('mousemove', point).off('click', point).off('mouseout zoomstart dragstart', leave);
    still.removeEventListener('change', onStill);
    skyCanvas.removeEventListener('webglcontextlost', onLost);
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    pane.remove();
  };
}
