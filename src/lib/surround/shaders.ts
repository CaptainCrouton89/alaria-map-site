import { BORDER_PARTS, WORLD_MILES } from './frame';

export const SKY_VERTEX = `#version 300 es
in vec2 corner;
void main() { gl_Position = vec4(corner, 0.0, 1.0); }`;

/**
 * Paints everything outside the world, and only the light and the night inside it. Output is
 * premultiplied and no channel may exceed alpha: colour-managed displays drop the excess, which
 * shows as a hard line where alpha reaches zero.
 */
export const SKY_FRAGMENT = `#version 300 es
precision highp float;
precision highp int;
const float BORDER_PARTS = ${BORDER_PARTS.toFixed(1)};
const float WORLD_MILES = ${WORLD_MILES.toFixed(1)};
uniform vec2 view;        // CSS pixels
uniform float ratio;      // device pixels per CSS pixel
uniform vec3 world;       // left, top, size in CSS pixels
uniform float time;
uniform float bryn;
uniform float brynPath;
uniform float light;      // strength of day and night on the map
uniform float reflection; // 0 until the mirror image has loaded
uniform sampler2D map;
uniform float border;     // width of the parchment in CSS pixels
uniform vec2 orbits[2];   // half width and height of each moon's path in CSS pixels
uniform vec4 moons[2];    // x, y, radius in CSS pixels, phase
out vec4 color;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= 0.5; }
  return v;
}

// One star at most per cell; soft round points of varying size and warmth.
vec3 stars(vec2 p, float cell, float keep, float size) {
  vec2 id = floor(p / cell), f = fract(p / cell);
  float seed = hash(id);
  if (seed > keep) return vec3(0);
  vec2 at = 0.2 + 0.6 * vec2(hash(id + 7.1), hash(id + 3.7));
  float r = length(f - at) * cell;
  float bright = 0.25 + 0.75 * pow(hash(id + 1.3), 3.0);
  float twinkle = 0.82 + 0.18 * sin(time * (0.4 + hash(id + 9.0)) + seed * 400.0);
  vec3 tint = mix(vec3(0.72, 0.80, 1.0), vec3(1.0, 0.88, 0.70), hash(id + 5.5));
  return tint * bright * twinkle * exp(-r * r / (size * size));
}

vec4 moon(vec2 px, vec4 m, vec3 bright, vec3 dark, out vec3 halo) {
  vec2 p = (px - m.xy) / m.z;
  float r = length(p);
  float full = 0.5 - 0.5 * cos(m.w * 6.2831853);
  halo = bright * full * (0.20 * exp(-max(r - 1.0, 0.0) * 1.5) + 0.05 * exp(-max(r - 1.0, 0.0) * 0.45));
  float edge = 1.4 / m.z;
  float cover = 1.0 - smoothstep(1.0 - edge, 1.0, r);
  if (cover <= 0.0) return vec4(0);
  vec3 n = vec3(p, sqrt(max(1.0 - r * r, 0.0)));
  float a = m.w * 6.2831853;
  float lit = smoothstep(-0.06, 0.32, dot(n, vec3(sin(a), 0.0, -cos(a))));
  // The face turns once in about four minutes on a slightly tilted axis.
  vec2 t = mat2(0.96, 0.28, -0.28, 0.96) * p;
  vec2 q = vec2(atan(t.x, n.z) + time * 0.026, asin(clamp(t.y, -1.0, 1.0))) * 1.7;
  float seas = smoothstep(0.38, 0.66, fbm(q + 11.0));
  float grain = fbm(q * 4.0 + 3.0);
  vec3 ground = mix(bright, dark, seas * 0.62) * (0.80 + 0.38 * grain);
  vec3 c = ground * (0.045 + lit * (0.60 + 0.48 * n.z));
  c += bright * 0.10 * pow(1.0 - n.z, 3.0); // thin rim, so a new moon can still be found
  return vec4(c, 1.0) * cover;
}

// The parchment keeps to the map as it moves and zooms. Its noise uses whole-number hashing, which
// never repeats across the sheet; each finer layer fades in once its grain is wider than a pixel.
float speck(ivec2 p) {
  uvec2 q = uvec2(p) * uvec2(1597334677u, 3812015801u);
  uint n = (q.x ^ q.y) * 1597334677u;
  n = (n ^ (n >> 15)) * 2246822519u;
  return float((n ^ (n >> 13)) >> 8) / 16777215.0;
}
float grain(vec2 p, vec2 scale, float pixel) {
  p *= scale;
  float fine = 1.0 - smoothstep(0.3, 0.9, max(scale.x, scale.y) * pixel);
  ivec2 i = ivec2(floor(p));
  vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float v = mix(mix(speck(i), speck(i + ivec2(1, 0)), f.x), mix(speck(i + ivec2(0, 1)), speck(i + ivec2(1, 1)), f.x), f.y);
  return (v - 0.5) * fine;
}
float layers(vec2 p, float scale, float pixel) {
  float v = 0.0, a = 1.0;
  for (int i = 0; i < 5; i++) {
    v += a * grain(p + float(i) * 37.0, vec2(scale), pixel);
    p = mat2(0.8, 0.6, -0.6, 0.8) * p; // turned each time, so the noise shows no grid
    scale *= 2.1; a *= 0.55;
  }
  return v;
}
float stripe(float v, float from, float to, float soft) {
  return clamp((v - from) / soft + 0.5, 0.0, 1.0) * clamp((to - v) / soft + 0.5, 0.0, 1.0);
}

/** The map's parchment edge, after its legend sheet: rgb, and how much of the pixel it covers. */
vec4 parchment(vec2 w, vec2 past, out float beyond) {
  float unit = world.z / BORDER_PARTS;    // CSS pixels in one paper unit, about the border's width
  vec2 p = w * BORDER_PARTS;
  float pixel = 1.0 / (unit * ratio);
  float wide = border / unit;
  float e = max(past.x, past.y) * BORDER_PARTS / wide; // 0 at the map, 1 at the outer edge
  float soft = pixel / wide;

  float corner = length(max(past * BORDER_PARTS / wide - 0.72, 0.0)) / 0.28;
  float reach = max(e, 0.72 + 0.28 * corner);
  float tear = 0.93 + 0.20 * layers(p, 1.1, pixel) + 0.07 * layers(p + 90.0, 9.0, pixel);
  beyond = (reach - tear) * border;
  float cover = clamp((tear - reach) / soft + 0.5, 0.0, 1.0);
  if (cover <= 0.0) return vec4(0);

  float cloth = layers(p + 11.0, 0.8, pixel);
  // Long fibres along the sheet, a fainter thread across it, and fine tooth
  float weave = 0.9 * grain(p + 0.05 * cloth, vec2(2.6, 15.0), pixel) + 0.8 * grain(p, vec2(9.0, 48.0), pixel)
    + 0.30 * grain(p + 5.0, vec2(40.0, 7.0), pixel) + 0.8 * layers(p + 61.0, 34.0, pixel);
  float outer = smoothstep(0.30, 1.0, reach / tear);
  float rim = smoothstep(0.62, 1.0, reach / tear);
  float ochre = smoothstep(0.0, 0.85, 0.9 * layers(p + 53.0, 0.6, pixel) + 0.55 * outer);
  // Rust gathers in a few places along the torn edge, broken up by the tooth of the sheet.
  float rust = smoothstep(0.50, 0.82, 0.85 * layers(p + 71.0, 0.33, pixel) + 0.42 * rim + 0.55 * layers(p + 23.0, 5.0, pixel)) * smoothstep(0.0, 0.5, rim);
  vec3 c = vec3(0.850, 0.790, 0.630) * (1.0 + 0.15 * cloth + 0.13 * weave);
  c = mix(c, vec3(0.655, 0.520, 0.275) * (1.0 + 0.22 * weave), 0.66 * ochre);
  c = mix(c, vec3(0.350, 0.215, 0.150) * (1.0 + 0.5 * weave), 0.78 * rust);
  // Pale fibres where the sheet is torn
  float torn = smoothstep(0.10, 0.0, tear - reach) * smoothstep(0.05, 0.35, layers(p + 140.0, 2.3, pixel));
  c = mix(c, vec3(0.90, 0.87, 0.78), 0.7 * torn);

  // The scale in miles, counted outward from the middle of each side
  bool level = past.y > past.x;
  float miles = abs((level ? w.x : w.y) - 0.5) * WORLD_MILES;
  float mile = world.z / WORLD_MILES * ratio; // device pixels
  float ends = 1.0 - step(0.5 * WORLD_MILES, miles);
  float shake = 0.010 * grain(p + 9.0, vec2(5.0), pixel);
  float v = e + shake;
  float bar = max(0.13, 2.0 / border);
  float pen = max(0.022, 0.9 * soft);
  float block = mod(miles, 100.0);
  float ink = stripe(v, 0.0, pen * 1.5, soft);
  ink = max(ink, ends * stripe(v, 0.0, bar, soft) * stripe(block, 0.0, 50.0, 1.0 / mile));
  ink = max(ink, stripe(v, bar, bar + pen, soft));
  ink = max(ink, 0.55 * smoothstep(14.0, 24.0, border) * stripe(v, 0.80, 0.80 + pen * 0.7, soft));
  for (int i = 0; i < 3; i++) {
    float every = i == 0 ? 250.0 : i == 1 ? 50.0 : 10.0;
    float shown = i == 0 ? 1.0 : smoothstep(9.0, 18.0, every * mile / ratio);
    float off = abs(mod(miles + every * 0.5, every) - every * 0.5);
    float tall = i == 0 ? 0.12 : i == 1 ? 0.075 : 0.045;
    float thick = max(0.5 / mile, 0.010 * unit * ratio / mile);
    ink = max(ink, ends * shown * 0.9 * stripe(v, bar, bar + tall, soft) * clamp((thick - off) * mile + 0.5, 0.0, 1.0));
  }
  ink *= 0.90 + 0.25 * layers(p + 17.0, 3.0, pixel);
  c = mix(c, vec3(0.135, 0.075, 0.040), clamp(ink, 0.0, 0.96));
  return vec4(c, cover);
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, view.y * ratio - gl_FragCoord.y) / ratio;
  vec2 w = (px - world.xy) / world.z;
  vec2 past = max(max(-w, w - 1.0), 0.0);
  float d = length(past);

  float dx = mod(w.x - bryn + brynPath * 0.5, brynPath) - brynPath * 0.5;
  vec2 sun = vec2(dx, w.y - 0.5);
  float day = exp(-(sun.x * sun.x * 2.1 + sun.y * sun.y * 0.9));
  float night = 1.0 - smoothstep(0.02, 0.98, day);
  float dusk = smoothstep(0.04, 0.45, day) * (1.0 - smoothstep(0.35, 0.95, day));

  if (d <= 0.0) {
    float shade = night * 0.46 * light;
    float warm = 0.13 * day * day * light;
    float glow = 0.10 * dusk * light;
    vec4 c = vec4(vec3(0.020, 0.030, 0.085), 1.0) * shade;
    c = vec4(vec3(1.0, 0.45, 0.14), 1.0) * glow + c * (1.0 - glow);
    c = vec4(vec3(1.0, 0.80, 0.42), 1.0) * warm + c * (1.0 - warm);
    c += (hash(gl_FragCoord.xy) - 0.5) / 255.0 * c.a; // hides banding in the wide gradient
    color = vec4(min(c.rgb, c.a), c.a);
    return;
  }

  float beyond;
  vec4 paper = parchment(w, past, beyond);
  paper.rgb = mix(paper.rgb * 0.90, paper.rgb * vec3(0.44, 0.46, 0.60), night * light);
  if (paper.a >= 1.0) { color = paper; return; }

  // The sky moves a little less than the map does, so it reads as further away.
  vec2 s = px - (world.xy + world.z * 0.5) * 0.45;
  float cloud = fbm(s * 0.0032 + 4.0);
  float band = fbm(s * 0.0075 + cloud * 2.2);
  vec3 sky = mix(vec3(0.020, 0.021, 0.043), vec3(0.052, 0.046, 0.098), smoothstep(0.30, 0.75, cloud));
  sky += vec3(0.050, 0.030, 0.072) * smoothstep(0.45, 0.85, band) + vec3(0.0, 0.030, 0.040) * smoothstep(0.50, 0.85, fbm(s * 0.005 + 31.0));
  float dim = 1.0 - 0.55 * smoothstep(0.55, 1.0, day);
  vec3 field = stars(s, 19.0, 0.34, 0.62) * 0.55 + stars(s + 50.0, 47.0, 0.42, 0.95) * 0.95;
  field *= 0.55 + 0.9 * smoothstep(0.35, 0.75, band);

  // Celestia: the same land, mirrored across the edge, blurring and thinning out with distance.
  vec2 drift = 0.006 * vec2(noise(w * 9.0 + time * 0.05), noise(w * 9.0 + 20.0 - time * 0.05)) * smoothstep(0.0, 0.2, d);
  vec3 image = textureLod(map, w + drift, 2.2 + 3.0 * smoothstep(0.0, 0.42, d)).rgb;
  float lum = dot(image, vec3(0.3, 0.59, 0.11));
  image = mix(vec3(lum), image, 0.62) * vec3(0.82, 0.88, 1.06);
  image /= 1.0 + 1.6 * smoothstep(0.35, 0.85, lum); // snow must not outshine the map
  float seen = reflection * (0.60 * exp(-d * 4.6) + 0.10 * exp(-d * 1.2)) * (0.80 + 0.40 * cloud);
  vec3 c = sky + image * seen * (0.55 + 0.75 * smoothstep(0.1, 0.9, day));
  c += field * dim * (1.0 - 0.72 * smoothstep(0.10, 0.45, seen));

  // Bryn. The disc shows beside the world; above it only the light does.
  float r = length(sun);
  float clear = smoothstep(0.0, 0.07, d);
  c += vec3(0.30, 0.165, 0.055) * exp(-r * 5.2) + vec3(0.11, 0.055, 0.020) * exp(-r * 1.9);
  c += clear * (vec3(1.0, 0.62, 0.24) * exp(-r * 26.0) * 0.9 + vec3(1.0, 0.90, 0.68) * smoothstep(0.031, 0.027, r));

  // The moons' paths, then the moons over them
  for (int i = 0; i < 2; i++) {
    vec2 q = px - world.xy - world.z * 0.5;
    vec2 k = q / orbits[i];
    float off = abs(dot(k, k) - 1.0) / max(length(2.0 * k / orbits[i]), 1e-6);
    c += (i == 0 ? vec3(0.91, 0.83, 0.63) : vec3(0.69, 0.60, 0.89)) * 0.17 * clamp(1.0 - off * 1.1, 0.0, 1.0);
  }
  for (int i = 1; i >= 0; i--) {
    vec3 halo;
    vec4 m = i == 0
      ? moon(px, moons[0], vec3(0.98, 0.96, 0.90), vec3(0.56, 0.58, 0.66), halo)
      : moon(px, moons[1], vec3(0.66, 0.56, 0.86), vec3(0.27, 0.19, 0.44), halo);
    c = (c + halo) * (1.0 - m.a) + m.rgb;
  }

  c *= 1.0 - 0.60 * exp(-max(beyond, 0.0) / 7.0); // the sheet's shadow
  c = mix(c, paper.rgb, paper.a);
  c += (hash(gl_FragCoord.xy) - 0.5) / 160.0; // hides banding in the dark gradients
  color = vec4(max(c, 0.0), 1.0);
}`;

// Daemon stars: position in CSS pixels, size, and a number that varies each one. The day marks on
// the moons' paths are drawn with them; theirs is -1 for Auris and -2 for Nyxara.
export const STAR_VERTEX = `#version 300 es
in vec4 star;
uniform vec2 view;
uniform float ratio;
uniform float time;
uniform float lit;
out float glow;
flat out float kind;
void main() {
  gl_Position = vec4(star.x / view.x * 2.0 - 1.0, 1.0 - star.y / view.y * 2.0, 0.0, 1.0);
  kind = star.w;
  bool on = float(gl_VertexID) == lit;
  glow = on ? 1.5 : 0.80 + 0.20 * sin(time * (0.5 + star.w * 0.7) + star.w * 60.0);
  gl_PointSize = star.z * (on ? 1.5 : 1.0) * ratio;
}`;

export const STAR_FRAGMENT = `#version 300 es
precision highp float;
in float glow;
flat in float kind;
out vec4 color;
void main() {
  vec2 p = abs(gl_PointCoord * 2.0 - 1.0);
  float r = length(p);
  if (kind < 0.0) {
    float dot = 0.5 * smoothstep(1.0, 0.45, r);
    color = vec4((kind > -1.5 ? vec3(0.91, 0.83, 0.63) : vec3(0.69, 0.60, 0.89)) * dot, dot);
    return;
  }
  float core = exp(-r * r * 130.0);
  float halo = 0.26 * exp(-r * r * 16.0);
  float rays = 0.55 * (exp(-p.y * 48.0) * exp(-p.x * 5.0) + exp(-p.x * 48.0) * exp(-p.y * 5.0));
  vec3 c = vec3(1.0, 0.96, 0.86) * core + vec3(1.0, 0.80, 0.42) * (halo + rays);
  c *= glow * smoothstep(1.0, 0.75, r);
  color = vec4(c, min(max(c.r, max(c.g, c.b)), 1.0));
}`;
