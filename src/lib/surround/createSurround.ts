import L from 'leaflet';
import { crackFrom, distanceTo, type Shard } from './crack';
import daemonStars from './daemonStars.json';
import { drawFrame, frameWidth, type WorldRect } from './frame';
import { CHOIR, FORGE, FORGE_LINES, GRAVES } from './lore';
import { type PlaneId, wayTo } from '../planes';
import { CLOUD_FRAGMENT, PLANE_FRAGMENT, PLANE_NUMBER, THREAD_FRAGMENT, THREAD_STEPS, THREAD_VERTEX } from './planeShaders';
import { SKY_FRAGMENT, SKY_VERTEX, STAR_FRAGMENT, STAR_VERTEX } from './shaders';
import { AURIS_DAYS, NYXARA_DAYS, brynPath, brynX, choirSong, moonDay, moonFace, moonOrbit, weekday } from './sky';

const REFLECTION_URL = '/surround/world.webp';
// The sky changes slowly, so while the map is still it is drawn at this rate.
const IDLE_FRAME_MS = 40;
const HOVER_PX = 13;
// How long the glow takes to spread around the window's edge, and to draw back
const RIM_IN_MS = 1900;
const RIM_OUT_MS = 1100;
// How long the cloud between planes takes to roll in, and to roll off
const CLOUD_IN_MS = 750;
const CLOUD_OUT_MS = 1100;
const CLOUD_TINT: Record<PlaneId, [number, number, number]> = {
  material: [0.50, 0.46, 0.40], celestia: [0.80, 0.77, 0.84], ethereal: [0.34, 0.45, 0.57], nethereal: [0.075, 0.055, 0.105],
  astral: [0.78, 0.80, 0.84], malstaris: [0.19, 0.19, 0.20], phlethageros: [0.26, 0.15, 0.11],
};
// A point drawn outside the window
const HIDDEN = [-1000, -1000, 1, 0];

type Point = { x: number; y: number };
// Star position in world widths: 0 to 1 is the world, and stars lie outside it.
type Star = Point & { place: Point; size: number; vary: number };
type Lit = '' | 'sun' | 'lost' | 'forge' | 'rift' | 'choir';

export interface Surround {
  /**
   * Passes through cloud to another plane. `ready` settles when its art has loaded; `swap` changes the
   * map beneath the cloud and settles when the new one can be seen. A later call replaces an earlier one.
   */
  flipTo(plane: PlaneId, ready: () => Promise<unknown>, swap: () => Promise<unknown>): void;
  /** The settlements whose threads show in the Ethereal and Nethereal Planes: x and y in world widths, and strength. */
  setThreads(places: [number, number, number][]): void;
  remove(): void;
}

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
 * Bryn's light and the choir that sings to it, the lost moon, the Fornace, the Ezz Rift
 * at the window's edge, and the parchment border. It sits above the tiles and below the pins, and stops
 * drawing once the map fills the window. Whatever can be named opens its codex entry through `openEntry`.
 * `fitDrop` is how far below the window's middle the world sits when it is fitted. The other planes have skies of their own.
 */
export function createSurround(map: L.Map, world: L.LatLngBounds, fitZoom: () => number, fitDrop: number, openEntry: (path: string, newTab: boolean) => void): Surround {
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
  // The crack is in world widths, so it moves with the sky as the map is dragged.
  let rift = { x: 0, y: 0, length: 1 };
  let shards: Shard[] = [];
  // How far the glow has spread around the window's edge, from 0 to 1
  let rim = 0;
  let fit = 0;
  let sunPath = 0;
  let stars: (Star | undefined)[] = [];
  // In world widths, like the stars
  let forge = { x: 0, y: 0, size: 0 };
  let lit: Lit = '';
  let zooming = false;
  let hovered = -1;
  let frame = 0;
  let lastDraw = 0;
  let reflection = 0;
  let reflectionLoadedAt = 0;
  let disposed = false;
  let plane: PlaneId = 'material';
  // 0 is clear, 1 is all cloud, and it is clear again at 2.
  let cloud = 0;
  let cloudGoal = 0;
  let cloudWay: [number, number] = [0, 1];
  let cloudTint = CLOUD_TINT.material;
  let onCloud: (() => void) | null = null;
  let threads = new Float32Array(0);

  // --- WebGL ---
  const image = new Image();
  const starData = new Float32Array((daemonStars.length + FORGE.length + AURIS_DAYS + NYXARA_DAYS + 1) * 4);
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
      skyAt: at(sky, ['view', 'ratio', 'world', 'time', 'bryn', 'brynPath', 'light', 'reflection', 'border', 'orbits', 'moons', 'lost', 'shards', 'widths', 'rift', 'closer', 'rim', 'measured']),
      starAt: at(star, ['view', 'ratio', 'time', 'lit', 'choir']),
      planes: null as ReturnType<typeof setUpPlanes> | null,
    };
  };
  // Built on the first flip, so the opening view does not wait for it.
  const setUpPlanes = (gl: WebGL2RenderingContext) => {
    const at = <T extends string>(program: WebGLProgram, names: T[]) =>
      Object.fromEntries(names.map((name) => [name, gl.getUniformLocation(program, name)])) as Record<T, WebGLUniformLocation | null>;
    const sky = compile(gl, SKY_VERTEX, PLANE_FRAGMENT);
    const cloud = compile(gl, SKY_VERTEX, CLOUD_FRAGMENT);
    const thread = compile(gl, THREAD_VERTEX, THREAD_FRAGMENT);
    return {
      sky, cloud, thread, threadBuffer: gl.createBuffer(), sent: null as Float32Array | null,
      skyAt: at(sky, ['view', 'ratio', 'world', 'time', 'reflection', 'border', 'orbits', 'moons', 'measured', 'plane', 'sun', 'moonAt']),
      cloudAt: at(cloud, ['view', 'ratio', 'time', 'way', 'cover', 'tint']),
      threadAt: at(thread, ['view', 'world', 'time', 'sinks']),
    };
  };
  const planeScene = () => {
    if (!scene) return null;
    try {
      return (scene.planes ??= setUpPlanes(scene.gl));
    } catch (error) {
      if (!scene.gl.isContextLost()) console.error('The other planes could not be drawn', error);
      return null;
    }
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
    const left = (size.x - worldPx) / 2;
    const top = (size.y - worldPx) / 2 + fitDrop;
    const bottom = size.y - top - worldPx;
    room = { x: left / worldPx, y: bottom / worldPx };
    // The crack starts on the side with more sky and runs inward.
    const beside = room.x >= room.y;
    const length = Math.min(Math.max((beside ? left : bottom) * 0.74, 58), 330);
    const edge = beside ? { x: size.x, y: size.y * 0.71 } : { x: size.x * 0.76, y: size.y };
    const place = (p: Point) => ({ x: (p.x - left) / worldPx, y: (p.y - top) / worldPx });
    rift = { ...place(edge), length: length / worldPx };
    shards = crackFrom(edge, beside ? Math.PI + 0.36 : -Math.PI / 2 - 0.34, length)
      .map(({ from, to, wide, thin }) => ({ from: place(from), to: place(to), wide: wide / worldPx, thin: thin / worldPx }));
    // The Fornace stands to the lower left, or below the map where there is no room beside it.
    const wide = room.x >= room.y;
    const broken = lostMoon();
    const belowMoon = top + (broken.y + 1.7 * broken.r) * worldPx + 16;
    const aboveKey = size.y - (wide || size.x >= 640 ? 112 : 54);
    const forgePx = Math.min(wide ? left * 0.36 : bottom * 0.42, aboveKey - (wide ? belowMoon : top + worldPx + 22), 130);
    forge = forgePx < 44 ? { x: 0, y: 0, size: 0 } : {
      x: ((wide ? left * 0.5 : size.x * 0.27) - left) / worldPx,
      y: ((wide ? Math.min(top + worldPx * 0.76, aboveKey - forgePx / 2) : top + worldPx + 22 + forgePx / 2) - top) / worldPx,
      size: forgePx / worldPx,
    };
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
    stars = daemonStars.map(({ daemon, place }, i) => {
      const spot = spotOf.get(i);
      return spot && { ...spot, place: places[i], size: 26 + 20 * vary(place + daemon), vary: vary(daemon) };
    });
  };

  /**
   * Spots spread over all the sky in the window around the fitted world, clear of the
   * page's buttons. The same window always gives the same spots.
   */
  const scatter = (count: number, worldPx: number): Point[] => {
    const left = (size.x - worldPx) / 2;
    const top = (size.y - worldPx) / 2 + fitDrop;
    // A nearly square window has only a narrow strip of sky beside the paper.
    const tight = Math.max(room.x, room.y) < 0.16;
    const gap = frameWidth(worldPx) + (tight ? 5 : 12);
    const phone = size.x < 640;
    const broken = lostMoon();
    const free = (p: Point) => {
      if (p.x > left - gap && p.x < left + worldPx + gap && p.y > top - gap && p.y < top + worldPx + gap) return false;
      const q = { x: (p.x - left) / worldPx, y: (p.y - top) / worldPx };
      if (Math.hypot(q.x - broken.x, q.y - broken.y) * worldPx < broken.r * worldPx * 1.7 + 8) return false;
      if (forge.size && Math.max(Math.abs(q.x - forge.x), Math.abs(q.y - forge.y)) * worldPx < (forge.size * worldPx) / 2 + 14) return false;
      if (inRift(q, worldPx)) return false;
      if (p.y < 58 && (phone || p.x > size.x - 830)) return false;
      if (p.x < 60 && p.y < 130) return false;
      return !(p.x < 290 && p.y > size.y - 104);
    };
    const spots: Point[] = [];
    for (let i = 0, n = 0; i < count; i++) {
      // The steps fill the window evenly; of several free spots, take the one furthest from the rest.
      let best: Point | undefined;
      let most = -1;
      for (let tries = 0; tries < 5; ) {
        const p = { x: 14 + ((n * 0.7548776662) % 1) * (size.x - 28), y: 14 + ((n * 0.5698402910) % 1) * (size.y - 28) };
        if (++n > count * 800) break;
        if (!free(p)) continue;
        tries++;
        const away = Math.min(1e6, ...spots.map((q) => Math.hypot(p.x - q.x, p.y - q.y)));
        if (away > most) { most = away; best = p; }
      }
      if (!best) break;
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
  // The third moon rode between the other two.
  const lostOrbit = () => moonOrbit(room, 0.61, 0.405);
  const moonRadius = () => Math.min(0.041, Math.max(room.x, room.y) * 0.24);
  const lostMoon = () => {
    const tight = Math.max(room.x, room.y) < 0.1;
    const p = lostOrbit().at(tight ? (room.x >= room.y ? 0.5 : 0.57) : 0.585);
    return { x: 0.5 + p.x, y: 0.5 + p.y, r: moonRadius() * 0.82 };
  };
  const inRift = (p: Point, scale: number) => shards.some((shard) => (distanceTo(shard, p) - shard.wide) * scale < 14);
  // The crack is part of the whole-world view and fades as the map comes closer.
  const riftShown = (rect: WorldRect) => 1 - Math.min(Math.max(Math.log2(rect.size / worldUnits) - fit - 0.1, 0) / 0.5, 1);
  const song = () => (still.matches ? 1 : choirSong(seconds(), sunPath));
  const moonsOn = (rect: WorldRect) => {
    const t = seconds();
    // One trip around the map takes a minute for each day of the moon's cycle.
    const turns = [0.955 + t / (AURIS_DAYS * 60), 0.545 + t / (NYXARA_DAYS * 60)];
    const radius = moonRadius();
    return orbits().map((orbit, i) => {
      const p = orbit.at(turns[i]);
      return {
        x: rect.x + (0.5 + p.x) * rect.size, y: rect.y + (0.5 + p.y) * rect.size,
        r: radius * (i ? 0.78 : 1) * rect.size, phase: moonFace(i ? NYXARA_DAYS : AURIS_DAYS),
      };
    });
  };
  const onScreen = (rect: WorldRect, p: Point): Point => ({ x: rect.x + p.x * rect.size, y: rect.y + p.y * rect.size });

  /** Bryn's disc, which shows only beside the map. The path repeats, so this is the crossing nearest the window's middle. */
  const brynOn = (rect: WorldRect) => {
    const middle = (size.x / 2 - rect.x) / rect.size;
    const x = brynX(seconds(), sunPath);
    const at = onScreen(rect, { x: x + Math.round((middle - x) / sunPath) * sunPath, y: 0.5 });
    return { ...at, r: 0.031 * rect.size, shown: !within(rect, at, frameWidth(rect.size)) };
  };

  const forgeOn = (rect: WorldRect) => FORGE.map(([x, y]) => onScreen(rect, { x: forge.x + (x - 0.5) * forge.size, y: forge.y + (y - 0.5) * forge.size }));

  // Aurus and Nydus never rise or set. Each hangs where the third moon lies in the Material Plane's sky.
  const planeSun = (rect: WorldRect) => {
    const { x, y } = lostMoon();
    return { ...onScreen(rect, { x, y }), r: moonRadius() * 1.25 * rect.size };
  };
  // Auris rides the Ethereal Plane and Nyxara the Nethereal.
  const moonOf = () => (plane === 'ethereal' ? 0 : plane === 'nethereal' ? 1 : -1);
  const hasSun = () => plane === 'astral' || plane === 'malstaris';

  // --- Drawing ---
  const drawCorners = (gl: WebGL2RenderingContext, program: WebGLProgram, corners: WebGLBuffer | null) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, corners);
    const corner = gl.getAttribLocation(program, 'corner');
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const drawPlane = (rect: WorldRect) => {
    const planes = planeScene();
    if (!scene || !planes) return;
    const { gl, corners } = scene;
    const { sky, thread, threadBuffer, skyAt: at, threadAt } = planes;
    const time = seconds();
    const sun = planeSun(rect);
    gl.viewport(0, 0, skyCanvas.width, skyCanvas.height);
    gl.disable(gl.BLEND);
    gl.useProgram(sky);
    gl.uniform2f(at.view, size.x, size.y);
    gl.uniform1f(at.ratio, ratio);
    gl.uniform3f(at.world, rect.x, rect.y, rect.size);
    gl.uniform1f(at.time, time);
    gl.uniform1f(at.reflection, reflectionLoadedAt ? 1 : 0);
    gl.uniform1f(at.border, frameWidth(rect.size));
    gl.uniform1f(at.measured, plane === 'celestia' || plane === 'ethereal' || plane === 'nethereal' ? 1 : 0);
    gl.uniform2fv(at.orbits, [...orbits(), lostOrbit()].flatMap(({ rx, ry }) => [rx * rect.size, ry * rect.size]));
    gl.uniform4fv(at.moons, moonsOn(rect).flatMap((m) => [m.x, m.y, m.r, m.phase]));
    gl.uniform1i(at.plane, PLANE_NUMBER[plane]);
    gl.uniform1i(at.moonAt, moonOf());
    gl.uniform4f(at.sun, sun.x, sun.y, sun.r, lit === 'sun' ? 1 : 0);
    drawCorners(gl, sky, corners);

    if (moonOf() < 0 || !threads.length) return;
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(thread);
    gl.bindBuffer(gl.ARRAY_BUFFER, threadBuffer);
    if (planes.sent !== threads) {
      gl.bufferData(gl.ARRAY_BUFFER, threads, gl.STATIC_DRAW);
      planes.sent = threads;
    }
    const place = gl.getAttribLocation(thread, 'thread');
    gl.enableVertexAttribArray(place);
    gl.vertexAttribPointer(place, 4, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(place, 1);
    gl.uniform2f(threadAt.view, size.x, size.y);
    gl.uniform3f(threadAt.world, rect.x, rect.y, rect.size);
    gl.uniform1f(threadAt.time, time);
    gl.uniform1f(threadAt.sinks, plane === 'nethereal' ? 1 : 0);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (THREAD_STEPS + 1) * 2, threads.length / 4);
    gl.vertexAttribDivisor(place, 0);
  };
  const drawCloud = () => {
    const planes = planeScene();
    if (!scene || !planes) return;
    const { gl, corners } = scene;
    const { cloud: program, cloudAt: at } = planes;
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(program);
    gl.uniform2f(at.view, size.x, size.y);
    gl.uniform1f(at.ratio, ratio);
    gl.uniform1f(at.time, seconds());
    gl.uniform2f(at.way, ...cloudWay);
    gl.uniform1f(at.cover, cloud);
    gl.uniform3f(at.tint, ...cloudTint);
    drawCorners(gl, program, corners);
  };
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
    gl.uniform1f(at.measured, 1);
    gl.uniform1f(at.reflection, reflection);
    gl.uniform1f(at.border, frameWidth(rect.size));
    gl.uniform2fv(at.orbits, [...paths, lostOrbit()].flatMap(({ rx, ry }) => [rx * rect.size, ry * rect.size]));
    gl.uniform4fv(at.moons, moons.flatMap((m) => [m.x, m.y, m.r, m.phase]));
    const broken = lostMoon();
    const pieces = onScreen(rect, broken);
    gl.uniform4f(at.lost, pieces.x, pieces.y, broken.r * rect.size, lit === 'lost' ? 1 : 0);
    gl.uniform4fv(at.shards, shards.flatMap(({ from, to }) => [from, to].flatMap((p) => { const q = onScreen(rect, p); return [q.x, q.y]; })));
    gl.uniform2fv(at.widths, shards.flatMap(({ wide, thin }) => [wide * rect.size, thin * rect.size]));
    const root = onScreen(rect, rift);
    gl.uniform4f(at.rift, root.x, root.y, rift.length * rect.size, riftShown(rect));
    gl.uniform1f(at.closer, rect.size / (worldUnits * 2 ** fit));
    gl.uniform1f(at.rim, rim * rim * (3 - 2 * rim));
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // A star goes out as a moon passes in front of it.
    const uncovered = (p: Point) => Math.min(...moons.map((m) => (Math.hypot(m.x - p.x, m.y - p.y) - m.r) / 12), 1);
    stars.forEach((star, i) => {
      if (!star) { starData.set(HIDDEN, i * 4); return; }
      const p = onScreen(rect, star);
      const clear = uncovered(p);
      starData.set(clear > 0 ? [p.x, p.y, star.size * clear, star.vary] : HIDDEN, i * 4);
    });
    // One mark on a moon's path for each day of its cycle
    let next = stars.length * 4;
    forgeOn(rect).forEach((p, i) => {
      const fire = i === FORGE.length - 1;
      const clear = forge.size ? uncovered(p) : 0;
      const width = (fire ? 40 : 21 + 9 * ((i * 0.618) % 1)) * (lit === 'forge' ? 1.35 : 1);
      starData.set(clear > 0 ? [p.x, p.y, width * clear, (fire ? 3 : 2) + ((i * 0.37) % 1)] : HIDDEN, next);
      next += 4;
    });
    const edge = frameWidth(rect.size) + 3;
    paths.forEach((path, i) => {
      const days = i ? NYXARA_DAYS : AURIS_DAYS;
      for (let day = 0; day < days; day++, next += 4) {
        const at = path.at(day / days);
        const mark = { x: 0.5 + at.x, y: 0.5 + at.y };
        const p = onScreen(rect, mark);
        const seen = !within(rect, p, edge) && moons.every((m) => Math.hypot(m.x - p.x, m.y - p.y) > m.r + 2);
        starData.set(seen ? [p.x, p.y, 4, -1 - i] : HIDDEN, next);
      }
    });
    const choir = onScreen(rect, { x: CHOIR.x / worldUnits, y: CHOIR.y / worldUnits });
    const singing = song() * light;
    if (singing > 0) starData.set([choir.x, choir.y, Math.min(Math.max(rect.size * 0.17, 74), 150), -3], next);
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
    gl.uniform1f(starAt.choir, singing * (lit === 'choir' ? 1.3 : 1));
    gl.drawArrays(gl.POINTS, 0, next / 4);
    if (singing > 0) {
      // Only the choir sits over translucent map light. Adding RGB here could exceed alpha.
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.drawArrays(gl.POINTS, next / 4, 1);
    }
  };

  const drawLines = (rect: WorldRect) => {
    lines.setTransform(ratio, 0, 0, ratio, 0, 0);
    lines.clearRect(0, 0, size.x, size.y);
    drawFrame(lines, rect, size, fontFamily, !scene, plane === 'celestia' ? 'mirrored' : plane === 'material' || moonOf() >= 0 ? 'seas' : 'plain');
    if (plane !== 'material') return;

    if (lit === 'forge') {
      const points = forgeOn(rect);
      lines.strokeStyle = 'rgba(176, 206, 255, 0.55)';
      lines.lineWidth = 1.1;
      for (const path of FORGE_LINES) {
        for (let i = 1; i < path.length; i++) {
          const [p, q] = [points[path[i - 1]], points[path[i]]];
          // Each line stops short of the stars it joins.
          const gap = Math.min(6 / Math.hypot(q.x - p.x, q.y - p.y), 0.4);
          lines.beginPath();
          lines.moveTo(p.x + (q.x - p.x) * gap, p.y + (q.y - p.y) * gap);
          lines.lineTo(q.x + (p.x - q.x) * gap, q.y + (p.y - q.y) * gap);
          lines.stroke();
        }
      }
    }
    if (lit === 'lost') {
      const from = onScreen(rect, lostMoon());
      const text = Math.min(Math.max(rect.size * 0.021, 11), 16);
      const places = GRAVES.map(({ x, y }) => onScreen(rect, { x: x / worldUnits, y: y / worldUnits }));
      for (const to of places) reachTo(from, to, 6, '190, 226, 230');
      lines.font = `italic 600 ${text}px ${fontFamily}`;
      lines.textAlign = 'left';
      lines.textBaseline = 'middle';
      lines.lineJoin = 'round';
      lines.lineWidth = 3.5;
      lines.strokeStyle = 'rgba(14, 14, 22, 0.82)';
      lines.fillStyle = 'rgb(226, 242, 244)';
      GRAVES.forEach(({ name }, i) => {
        lines.strokeText(name, places[i].x + 11, places[i].y);
        lines.fillText(name, places[i].x + 11, places[i].y);
      });
    }
    const star = stars[hovered];
    if (star) reachTo(onScreen(rect, star), onScreen(rect, star.place), 9, '255, 226, 160');
  };

  /** A line from something in the sky to a ring around its place on the map. */
  const reachTo = (from: Point, to: Point, ring: number, colour: string) => {
    const line = lines.createLinearGradient(from.x, from.y, to.x, to.y);
    line.addColorStop(0, `rgba(${colour}, 0.15)`);
    line.addColorStop(1, `rgba(${colour}, 0.95)`);
    lines.strokeStyle = line;
    lines.lineWidth = 1.5;
    const gap = ring / Math.max(Math.hypot(to.x - from.x, to.y - from.y), ring);
    lines.beginPath();
    lines.moveTo(from.x, from.y);
    lines.lineTo(to.x + (from.x - to.x) * gap, to.y + (from.y - to.y) * gap);
    lines.stroke();
    lines.strokeStyle = `rgba(${colour}, 0.95)`;
    lines.beginPath();
    lines.arc(to.x, to.y, ring, 0, Math.PI * 2);
    lines.stroke();
  };

  // Day and night belong to the whole-world view; closer in, the map keeps its own colours.
  const lightAt = (rect: WorldRect) => 1 - Math.min(Math.max(Math.log2(rect.size / worldUnits) - fit - 0.5, 0), 1);

  let shown = true;
  const draw = (withLines = true) => {
    const rect = worldRect();
    const light = lightAt(rect);
    const covered = rect.x <= 0 && rect.y <= 0 && rect.x + rect.size >= size.x && rect.y + rect.size >= size.y;
    const show = light > 0 || !covered || plane !== 'material' || cloud > 0;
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
    if (plane === 'material') drawSky(rect, light);
    else drawPlane(rect);
    if (cloud > 0) drawCloud();
    // The frame's ornaments sit above the sky, so they fade while the cloud covers it.
    lineCanvas.style.opacity = cloud > 0 && cloud < 2 ? String(Math.max(0, Math.abs(1 - cloud) * 2 - 1)) : '';
    if (withLines) drawLines(rect);
    lastDraw = performance.now();
  };

  // An open card travels with its moon or with Bryn.
  const followCard = () => {
    if (namedMoon < 0 && !namedSun) return;
    const bryn = brynOn(worldRect());
    if (namedSun && !bryn.shown) { leave(); return; }
    const at = namedSun ? bryn : moonsOn(worldRect())[namedMoon];
    card.setLatLng(map.containerPointToLatLng([at.x, at.y]));
  };

  let lastTick = 0;
  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const passed = Math.min(now - lastTick, 50);
    lastTick = now;
    const goal = lit === 'rift' ? 1 : 0;
    const spreading = rim !== goal;
    if (spreading) {
      const step = still.matches ? 1 : passed / (goal ? RIM_IN_MS : RIM_OUT_MS);
      rim = goal ? Math.min(rim + step, 1) : Math.max(rim - step, 0);
    }
    const rolling = cloud !== cloudGoal;
    if (rolling) {
      cloud = Math.min(cloud + passed / (cloudGoal === 1 ? CLOUD_IN_MS : CLOUD_OUT_MS), cloudGoal);
      if (cloud === cloudGoal) {
        if (cloud === 2) cloud = cloudGoal = 0;
        onCloud?.();
        onCloud = null;
      }
    }
    if (zooming) draw();
    else if (rolling || spreading) draw(false);
    else if (!still.matches && shown && performance.now() - lastDraw >= IDLE_FRAME_MS) {
      draw(false);
      followCard();
    }
  };

  // --- Names on hover or tap ---
  const card = L.tooltip({ className: 'pin-tooltip', direction: 'auto', offset: [14, 0], opacity: 1 });
  const cardHtml = (name: string, kind: string, text: string) =>
    `<div class="pin-tip"><span class="pin-tip-name">${name}</span><span class="pin-tip-type">${kind}</span><div class="pin-tip-blurb">${text}</div><span class="pin-tip-hint">Open entry &rarr;</span></div>`;
  const showCard = (at: Point, html: string, gap: number, rect: WorldRect) => {
    card.setLatLng(map.containerPointToLatLng([at.x, at.y])).setContent(html).openOn(map);
    const element = card.getElement()!;
    element.style.maxWidth = `${Math.min(360, size.x - 16)}px`;
    const w = element.offsetWidth, h = element.offsetHeight;
    const top = 52;
    const bottom = size.y - (at.x < 290 + w / 2 ? 100 : 8);
    const space = gap + 6; // Leaflet's arrow
    // Prefer the side away from the map so the card doesn't cover the line to a place.
    const left = at.x - space - w >= 8, right = at.x + space + w <= size.x - 8;
    const above = at.y - space - h >= top, under = at.y + space + h <= bottom;
    let dir: 'top' | 'bottom' | 'left' | 'right';
    if (left && at.x < rect.x) dir = 'left';
    else if (right && at.x > rect.x + rect.size) dir = 'right';
    else if (above || under) dir = under && (!above || at.y > rect.y + rect.size / 2) ? 'bottom' : 'top';
    else if (left || right) dir = right ? 'right' : 'left';
    else dir = at.y > size.y / 2 ? 'top' : 'bottom';
    const upright = dir === 'top' || dir === 'bottom';
    const slide = upright
      ? Math.min(Math.max(at.x, w / 2 + 8), size.x - w / 2 - 8) - at.x
      : Math.min(Math.max(at.y, h / 2 + top), size.y - h / 2 - 8) - at.y;
    element.style.setProperty('--slide', `${slide}px`);
    card.options.direction = dir;
    card.options.offset = upright ? [slide, dir === 'bottom' ? gap : -gap] : [dir === 'left' ? -gap : gap, slide];
    card.update();
  };
  let named = '';
  let namedMoon = -1;
  let namedSun = false;
  // What was named when the press began. A mouse names a star before it clicks; a finger's first tap
  // only names it, and the second opens it.
  let pressed = '';
  let finger = false;
  const onPress = (e: PointerEvent) => { pressed = named; finger = e.pointerType === 'touch'; };
  /** What is under the pointer in the sky when no moon or daemon's star is. */
  const nameOther = (rect: WorldRect, p: Point, reach: number) => {
    const none = { found: '' as Lit, where: null as Point | null, gap: 14, html: '', path: '' };
    const away = (q: Point) => Math.hypot(q.x - p.x, q.y - p.y);
    const half = (forge.size * rect.size) / 2;
    const fire = onScreen(rect, forge);
    if (half && Math.max(Math.abs(fire.x - p.x), Math.abs(fire.y - p.y)) < half + 6) {
      return { ...none, found: 'forge' as Lit, where: fire, gap: half + 14, path: '/codex/creature-fornace',
        html: cardHtml('The Fornace', 'Engine of the Star Forges', 'The Vyko walked out of their star foundry an age ago. Its core has never gone cold.') };
    }
    if (riftShown(rect) > 0.5 && inRift({ x: (p.x - rect.x) / rect.size, y: (p.y - rect.y) / rect.size }, rect.size)) {
      return { ...none, found: 'rift' as Lit, where: p, gap: 30, path: '/codex/artifact-the-cage#where-the-lock-runs-thin',
        html: cardHtml('The Ezz Rift', 'A Crack in the World', 'The six planes of Alaria end at this edge. Melera’s song broke it twelve million years ago, and it has never sealed.') };
    }
    const broken = lostMoon();
    const pieces = onScreen(rect, broken);
    const r = broken.r * rect.size;
    const { rx, ry } = lostOrbit();
    const k = { x: (p.x - rect.x - rect.size / 2) / (rx * rect.size), y: (p.y - rect.y - rect.size / 2) / (ry * rect.size) };
    const offPath = Math.abs(k.x ** 2 + k.y ** 2 - 1) / (2 * Math.hypot(k.x / (rx * rect.size), k.y / (ry * rect.size)));
    const onPieces = away(pieces) < r * 1.6 + 4;
    if (onPieces || offPath < reach * 0.6) {
      return { ...none, found: 'lost' as Lit, where: onPieces ? pieces : p, gap: onPieces ? r * 1.6 + 8 : 14, path: '/codex/plane-stars-suns-and-moons#the-lost-third-moon',
        html: cardHtml('The Third Moon', 'Lost in the Ezz Rift', 'Its true name is gone too. Any of these places may be its grave.') };
    }
    return none;
  };
  /** What is under the pointer in another plane's sky. */
  const nameInPlane = (rect: WorldRect, p: Point) => {
    const none = { found: '' as Lit, where: null as Point | null, gap: 14, html: '', path: '', moon: -1 };
    const sun = planeSun(rect);
    if (hasSun() && Math.hypot(sun.x - p.x, sun.y - p.y) < sun.r + 5) {
      const aurus = plane === 'astral';
      return { ...none, found: 'sun' as Lit, where: sun, gap: sun.r + 8,
        path: `/codex/plane-stars-suns-and-moons#${aurus ? 'aurus-the-white-sun' : 'nydus-the-black-sun'}`,
        html: aurus
          ? cardHtml('Aurus', 'The White Sun', 'It never rises or sets. Every soul is drawn from its light.')
          : cardHtml('Nydus', 'The Black Sun', 'It never sets. Every shadow is drawn from its darkness.') };
    }
    const i = moonOf();
    if (i < 0) return none;
    const moon = moonsOn(rect)[i];
    if (Math.hypot(moon.x - p.x, moon.y - p.y) > moon.r + 4) return none;
    const { day, face } = moonDay(i ? NYXARA_DAYS : AURIS_DAYS);
    return { ...none, moon: i, where: moon, gap: moon.r + 6,
      path: `/codex/plane-stars-suns-and-moons#${i ? 'nyxara-the-dark-moon' : 'auris-the-bright-moon'}`,
      html: i
        ? cardHtml('Nyxara', 'The Dark Moon', `It rides the Nethereal Plane. ${face}, day ${day} of ${NYXARA_DAYS}.`)
        : cardHtml('Auris', 'The Bright Moon', `It rides the Ethereal Plane. ${face}, day ${day} of ${AURIS_DAYS}.`) };
  };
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
    let sun = false;
    let found: Lit = '';
    if (plane !== 'material') {
      if (!inside && scene && !cloud) ({ found, where, gap, html, path, moon } = nameInPlane(rect, p));
    } else if (!inside && shown) {
      const reach = click && finger ? HOVER_PX * 1.7 : HOVER_PX;
      const moons = scene ? moonsOn(rect) : [];
      const bryn = scene && brynOn(rect);
      moon = moons.findIndex((m) => Math.hypot(m.x - p.x, m.y - p.y) < m.r + 4);
      if (moon >= 0) {
        const { day, face } = moonDay(moon ? NYXARA_DAYS : AURIS_DAYS);
        where = moons[moon];
        gap = moons[moon].r + 6;
        path = `/codex/plane-stars-suns-and-moons#${moon ? 'nyxara-the-dark-moon' : 'auris-the-bright-moon'}`;
        html = moon
          ? cardHtml('Nyxara', 'The Dark Moon', `${face}, day ${day} of ${NYXARA_DAYS}.`)
          : cardHtml('Auris', 'The Bright Moon', `${face}, day ${day} of ${AURIS_DAYS}. Today is ${weekday()}.`);
      } else if (bryn && bryn.shown && Math.hypot(bryn.x - p.x, bryn.y - p.y) < bryn.r + 5) {
        sun = true;
        where = bryn;
        gap = bryn.r + 8;
        html = cardHtml('Bryn', 'The Sun’s Spirit', 'The sun woke when the Ezz Rift opened. It crosses the sky because Bryn chooses to, and it listens to those who sing.');
        path = '/codex/person-bryn';
      } else if (scene) {
        let best = reach;
        stars.forEach((s, i) => {
          if (!s) return;
          const at = onScreen(rect, s);
          const away = Math.hypot(at.x - p.x, at.y - p.y);
          if (away < best) { best = away; star = i; where = at; }
        });
        if (star >= 0) {
          html = cardHtml(daemonStars[star].daemon, 'Daemon', `Looks down on ${daemonStars[star].place}.`);
          path = `/codex/${daemonStars[star].id}`;
        } else {
          ({ found, where, gap, html, path } = nameOther(rect, p, reach));
        }
      }
    } else if (inside && scene && shown && song() * lightAt(rect) > 0.25) {
      const choir = onScreen(rect, { x: CHOIR.x / worldUnits, y: CHOIR.y / worldUnits });
      if (Math.hypot(choir.x - p.x, choir.y - p.y) < (click && finger ? 24 : 18)) {
        found = 'choir';
        where = choir;
        html = cardHtml('Enuau Kemjallb', 'The House of the Sun', 'Its own sect of the Order of Bryn sings as the sun comes up.');
        path = '/codex/1555';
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
    namedSun = sun;
    container.style.cursor = html ? 'pointer' : '';
    // On short phones the name card would cover the three northern graves.
    if (found === 'lost' && where && where.y < rect.y && where.y + gap + 155 > rect.y + 0.18 * rect.size) {
      gap = rect.y + 0.30 * rect.size - where.y;
    }
    if (where) showCard(where, html, gap, rect);
    else card.close();
    if (star !== hovered || found !== lit) {
      hovered = star;
      lit = found;
      draw();
    }
  };
  const leave = () => {
    named = '';
    namedMoon = -1;
    namedSun = false;
    container.style.cursor = '';
    card.close();
    if (hovered >= 0 || lit) { hovered = -1; lit = ''; draw(); }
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

  // --- Passing between planes ---
  const rollTo = (goal: 1 | 2) => new Promise<void>((resolve) => {
    if (still.matches || !planeScene() || document.hidden) {
      cloud = cloudGoal = goal === 1 ? 1 : 0;
      if (still.matches || !scene) cloud = cloudGoal = 0;
      resolve();
      return;
    }
    cloudGoal = goal;
    onCloud = resolve;
  });
  type Flip = { to: PlaneId; ready: () => Promise<unknown>; swap: () => Promise<unknown> };
  let next: Flip | null = null;
  let flipping = false;
  const flip = async () => {
    flipping = true;
    while (next && !disposed) {
      leave();
      cloudWay = wayTo(plane, next.to);
      cloudTint = CLOUD_TINT[next.to];
      await rollTo(1);
      while (next && !disposed) {
        const { to, ready, swap }: Flip = next;
        await ready();
        if (disposed) return;
        if (next.to !== to) continue; // another plane was chosen meanwhile
        next = null;
        plane = to;
        const seen = swap();
        draw();
        await seen;
      }
      if (disposed) return;
      await rollTo(2);
      draw();
    }
    flipping = false;
  };

  layOut();
  draw();
  frame = requestAnimationFrame(tick);
  Promise.all(['italic 500', '500', '600'].map((style) => document.fonts.load(`${style} 12px ${fontFamily}`))).then(() => { if (!disposed) draw(); });
  map.on('move', onMove).on('zoomanim', onZoomAnim).on('zoomend', onZoomEnd).on('resize', onResize);
  map.on('mousemove', point).on('click', point).on('mouseout zoomstart dragstart', leave);
  container.addEventListener('pointerdown', onPress, true);
  still.addEventListener('change', onStill);

  const remove = () => {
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
  return {
    remove,
    flipTo(to, ready, swap) {
      next = { to, ready, swap };
      if (!flipping) void flip();
    },
    setThreads(places) {
      threads = new Float32Array(places.flatMap(([x, y, strength]) => [x, y, vary(`${x},${y}`), strength]));
      if (moonOf() >= 0) draw();
    },
  };
}
