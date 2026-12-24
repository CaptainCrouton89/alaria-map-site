import { SHARDS } from './crack';
import { BORDER_PARTS, CHECK_MILES, WORLD_MILES } from './frame';

export const SKY_VERTEX = `#version 300 es
in vec2 corner;
void main() { gl_Position = vec4(corner, 0.0, 1.0); }`;

/** The inputs, noise, moons and parchment border that every sky shader shares. */
export const SKY_SHARED = `#version 300 es
precision highp float;
precision highp int;
const float BORDER_PARTS = ${BORDER_PARTS.toFixed(1)};
const float WORLD_MILES = ${WORLD_MILES.toFixed(1)};
const float CHECK_MILES = ${CHECK_MILES.toFixed(1)};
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
uniform vec2 orbits[3];   // half width and height of each moon's path in CSS pixels; the lost moon's is last
uniform vec4 moons[2];    // x, y, radius in CSS pixels, phase
uniform vec4 lost;        // the broken moon: x, y, radius in CSS pixels, and 1 while it is named
uniform vec4 shards[${SHARDS}];  // the crack, in straight pieces: both ends in CSS pixels
uniform vec2 widths[${SHARDS}];  // half the crack's width at those ends
uniform vec4 rift;        // where the crack meets the edge of the fitted window, its length, and how clearly it shows
uniform float measured;   // 1 where the border carries a scale in miles
uniform float closer;     // how much larger the map is than when it is fitted
uniform float rim;        // how far the glow has spread from the crack around the window's edge, 0 to 1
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

// The third moon: the largest piece still holds its round side, and the rest trail away from the break,
// smaller and further apart. Each piece is a cell of the whole disc, moved outward and turned.
vec4 brokenMoon(vec2 px) {
  vec2 p = (px - lost.xy) / lost.z;
  if (dot(p, p) > 6.0) return vec4(0);
  // Where each piece came from, and how far it has gone
  vec3 cells[8] = vec3[8](vec3(-0.40, 0.12, 0.0), vec3(0.30, -0.62, 0.16), vec3(0.46, -0.08, 0.20), vec3(0.24, 0.52, 0.13),
    vec3(0.80, -0.36, 0.52), vec3(0.78, 0.26, 0.44), vec3(0.60, 0.70, 0.62), vec3(0.62, 0.02, 0.78));
  float soft = 1.3 / lost.z;
  vec4 c = vec4(0);
  for (int i = 0; i < 8; i++) {
    vec2 s = cells[i].xy;
    float gone = cells[i].z, id = float(i);
    float turn = gone * (1.6 * sin(id * 2.4) + 0.12 * sin(time * 0.13 + id * 1.7));
    vec2 way = normalize(s + vec2(0.45, 0.0));
    vec2 q = p + vec2(0.22, 0.0) - s - way * gone * 1.15 - 0.05 * gone * sin(time * vec2(0.11, 0.15) + id);
    q = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * q * (1.0 + gone * 0.35) + s;
    vec2 rough = q + 0.13 * (vec2(noise(q * 4.5 + 3.0), noise(q * 4.5 + 19.0)) - 0.5) + 0.05 * (vec2(noise(q * 13.0), noise(q * 13.0 + 7.0)) - 0.5);
    float inner = 9.0;
    for (int j = 0; j < 8; j++) {
      if (j == i) continue;
      vec2 between = cells[j].xy - s;
      inner = min(inner, dot((s + cells[j].xy) * 0.5 - rough, normalize(between)));
    }
    float cover = clamp(min(inner, 1.0 - length(q)) / soft + 0.5, 0.0, 1.0);
    if (cover <= 0.0) continue;
    vec3 n = vec3(q, sqrt(max(1.0 - dot(q, q), 0.0)));
    float lit = 0.26 + 0.74 * smoothstep(-0.15, 0.95, dot(n, normalize(vec3(-0.65, -0.45, 0.55))));
    float seas = smoothstep(0.38, 0.66, fbm(q * 1.9 + 40.0));
    vec3 face = mix(vec3(0.70, 0.75, 0.74), vec3(0.36, 0.43, 0.47), seas * 0.7) * lit * (0.72 + 0.5 * fbm(q * 7.0 + 12.0));
    face += vec3(0.30, 0.38, 0.38) * (1.0 - smoothstep(0.0, 0.09, inner)) * lit; // the broken faces are paler
    c = vec4(face, 1.0) * cover;
  }
  // Dust and grit along the trail
  vec2 g = p - vec2(1.05, 0.10);
  float trail = exp(-dot(g * vec2(0.9, 1.3), g * vec2(0.9, 1.3)) * 1.6);
  float grit = 0.0;
  for (int i = 0; i < 2; i++) {
    float scale = i == 0 ? 4.3 : 9.7;
    vec2 at = mat2(0.8, 0.6, -0.6, 0.8) * p * scale + float(i) * 13.0;
    at += 0.8 * vec2(noise(at * 0.7), noise(at * 0.7 + 30.0));
    vec2 cell = floor(at);
    vec2 f = fract(at) - 0.25 - 0.5 * vec2(hash(cell + 2.0), hash(cell + 5.0));
    f *= vec2(1.0, 0.6 + 0.9 * hash(cell + 6.0));
    float size = 0.03 + 0.12 * pow(hash(cell + 8.0), 3.0);
    grit += step(hash(cell), 0.42 * trail) * (1.0 - smoothstep(size, size + soft * scale, length(f))) * (0.25 + 0.4 * hash(cell + 4.0));
  }
  vec4 dust = vec4(vec3(0.60, 0.68, 0.68), 1.0) * min(grit + 0.05 * trail * fbm(p * 3.0), 1.0);
  c += dust * (1.0 - c.a);
  return c * mix(0.62, 1.0, lost.w);
}

// The crack in the glass: a torn opening with the clouds of the open Ezz behind it, hairlines that
// catch the light in places, and a faint sheen where the glass beside them leans.
vec3 crack(vec2 px, vec3 c) {
  vec2 inward = px - rift.xy;
  float near = length(inward) / rift.z;
  if (rift.w <= 0.0 || near > 6.5) return c;
  // Everything in the crack is measured from its root, so its light and torn edges travel with it.
  vec2 s = inward / closer;
  // Broken glass is never quite straight.
  vec2 q = px + closer * (2.4 * (vec2(noise(s * 0.11 + 200.0), noise(s * 0.11 + 250.0)) - 0.5) + 1.0 * (vec2(noise(s * 0.42 + 209.0), noise(s * 0.42 + 270.0)) - 0.5));
  float inside = -99.0, hair = 0.0, sheen = 0.0, bloom = 0.0;
  for (int i = 0; i < ${SHARDS}; i++) {
    vec2 a = shards[i].xy, ab = shards[i].zw - a;
    float t = clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0);
    vec2 away = q - a - ab * t;
    float r = length(away), w = mix(widths[i].x, widths[i].y, t);
    float faces = dot(away / max(r, 0.01), normalize(vec2(-0.45, -0.9)));
    float shown = smoothstep(0.0, 0.30, w);
    if (w > 0.5) inside = max(inside, w - r);
    float line = max(r - max(w - 0.5, 0.0), 0.0) / 0.55;
    hair = max(hair, exp(-line * line) * shown * step(w - 0.9, r) * (0.55 + 0.45 * faces));
    sheen = max(sheen, exp(-r / 16.0) * shown * smoothstep(0.0, 0.8, faces));
    bloom = max(bloom, exp(-max(r - w, 0.0) / (3.0 + w * 2.2)) * min(w / 2.5, 1.0));
  }
  float breath = 0.94 + 0.06 * sin(time * 0.5) + 0.65 * rim;
  vec2 bend = vec2(fbm(s * 0.018 + 60.0 + time * 0.03), fbm(s * 0.018 + 77.0 - time * 0.025));
  float a = fbm(s * 0.03 + bend * 2.4), b = fbm(s * 0.03 - bend * 2.0 + 9.0);
  vec3 ezz = vec3(0.075, 0.085, 0.120) + vec3(0.20, 0.42, 0.46) * smoothstep(0.32, 0.72, a) + vec3(0.62, 0.33, 0.32) * smoothstep(0.36, 0.74, b);
  hair *= 1.0 - smoothstep(0.6, 1.4, inside); // no lines across the opening itself
  ezz *= mix(1.0, 0.62, smoothstep(5.0, 16.0, inside)); // calmer where it is wide
  float glimmer = smoothstep(0.30, 0.72, noise(s * 0.045 + 103.0));
  float open = clamp(inside * ratio + 0.5, 0.0, 1.0) * rift.w;
  vec3 lit = c + rift.w * vec3(0.55, 0.62, 0.72) * sheen * 0.05;
  lit += rift.w * breath * (ezz * bloom * 0.30 + ezz * 0.20 * exp(-near * near * 9.0));
  // Darker just inside the lip, so the glass has a thickness
  lit = mix(lit, ezz * breath * (0.55 + 0.45 * smoothstep(0.0, 3.0, inside)), open);
  lit += rift.w * hair * vec3(0.74, 0.77, 0.82) * (0.10 + 0.34 * glimmer) * mix(1.0, 1.35, rim);
  return lit;
}

// The edge of the stack is the window's edge. It shows only while the crack is named.
vec3 edgeGlow(vec2 px) {
  if (rim <= 0.0) return vec3(0);
  vec2 side = min(px, view - px);
  float depth = min(side.x, side.y);
  float round = -14.0 * log(exp(-side.x / 14.0) + exp(-side.y / 14.0)); // no crease in the corners
  if (depth > 150.0) return vec3(0);
  vec2 from = clamp(rift.xy, vec2(0), view);
  float along = length(px - from) / length(max(from, view - from));
  float reached = 1.0 - smoothstep(rim * 1.45 - 0.45, rim * 1.45, along);
  float cloud = fbm(px * 0.006 + vec2(time * 0.03, -time * 0.02));
  float hue = smoothstep(0.30, 0.70, fbm(px * 0.0035 + 40.0 - time * 0.015));
  vec3 tint = mix(vec3(0.30, 0.58, 0.64), vec3(0.86, 0.55, 0.56), hue);
  float wide = 10.0 + 34.0 * cloud;
  float glow = 0.25 * exp(-max(round, 0.0) / wide) + 0.13 * exp(-max(round, 0.0) / 5.0);
  return tint * glow * (0.35 + 1.0 * cloud) * reached * mix(1.0, 0.62, along) * rift.w * (1.0 - smoothstep(90.0, 150.0, depth));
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
  float block = mod(miles + CHECK_MILES * 0.5, CHECK_MILES * 2.0);
  float ink = stripe(v, 0.0, pen * 1.5, soft);
  ink = max(ink, measured * ends * stripe(v, 0.0, bar, soft) * stripe(block, 0.0, CHECK_MILES, 1.0 / mile));
  ink = max(ink, stripe(v, bar, bar + pen, soft));
  ink = max(ink, 0.55 * smoothstep(14.0, 24.0, border) * stripe(v, 0.80, 0.80 + pen * 0.7, soft));
  ink *= 0.90 + 0.25 * layers(p + 17.0, 3.0, pixel);
  c = mix(c, vec3(0.135, 0.075, 0.040), clamp(ink, 0.0, 0.96));
  return vec4(c, cover);
}`;

/**
 * Paints everything outside the world, and only the light and the night inside it. Output is
 * premultiplied and no channel may exceed alpha: colour-managed displays drop the excess, which
 * shows as a hard line where alpha reaches zero.
 */
export const SKY_FRAGMENT = `${SKY_SHARED}
void main() {
  vec2 px = vec2(gl_FragCoord.x, view.y * ratio - gl_FragCoord.y) / ratio;
  vec2 w = (px - world.xy) / world.z;
  vec2 past = max(max(-w, w - 1.0), 0.0);
  float d = length(past);
  vec3 edge = edgeGlow(px);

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
    float lit = max(edge.r, max(edge.g, edge.b));
    c = vec4(edge, lit) + c * (1.0 - lit);
    c += (hash(gl_FragCoord.xy) - 0.5) / 255.0 * c.a; // hides banding in the wide gradient
    color = vec4(min(c.rgb, c.a), c.a);
    return;
  }

  float beyond;
  vec4 paper = parchment(w, past, beyond);
  paper.rgb = mix(paper.rgb * 0.90, paper.rgb * vec3(0.44, 0.46, 0.60), night * light);
  if (paper.a >= 1.0) { color = vec4(min(paper.rgb + edge, 1.0), 1.0); return; }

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

  // The moons' paths, then the moons over them. The lost moon's path is in pieces.
  for (int i = 0; i < 3; i++) {
    vec2 q = px - world.xy - world.z * 0.5;
    vec2 k = q / orbits[i];
    float off = abs(dot(k, k) - 1.0) / max(length(2.0 * k / orbits[i]), 1e-6);
    float line = clamp(1.0 - off * 1.1, 0.0, 1.0);
    if (i < 2) {
      c += (i == 0 ? vec3(0.91, 0.83, 0.63) : vec3(0.69, 0.60, 0.89)) * 0.17 * line;
    } else if (line > 0.0) {
      float along = atan(k.y, k.x) * 14.0;
      float kept = smoothstep(0.42, 0.50, noise(vec2(along, 3.0))) * smoothstep(0.25, 0.40, noise(vec2(along * 5.0, 8.0)));
      c += vec3(0.60, 0.76, 0.78) * mix(0.15, 0.55, lost.w) * kept * line;
    }
  }
  vec4 pieces = brokenMoon(px);
  c = c * (1.0 - pieces.a) + pieces.rgb;
  for (int i = 1; i >= 0; i--) {
    vec3 halo;
    vec4 m = i == 0
      ? moon(px, moons[0], vec3(0.98, 0.96, 0.90), vec3(0.56, 0.58, 0.66), halo)
      : moon(px, moons[1], vec3(0.66, 0.56, 0.86), vec3(0.27, 0.19, 0.44), halo);
    c = (c + halo) * (1.0 - m.a) + m.rgb;
  }

  c = crack(px, c);
  c *= 1.0 - 0.60 * exp(-max(beyond, 0.0) / 7.0); // the sheet's shadow
  c = mix(c, paper.rgb, paper.a) + edge;
  c += (hash(gl_FragCoord.xy) - 0.5) / 160.0; // hides banding in the dark gradients
  color = vec4(max(c, 0.0), 1.0);
}`;

// Daemon stars: position in CSS pixels, size, and a number that varies each one. The day marks on
// the moons' paths are drawn with them; theirs is -1 for Auris and -2 for Nyxara.
// The Fornace's stars are 2 to 3, its fire 3 to 4, and the dawn choir is -3.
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
uniform float time;
uniform float choir; // how strongly the choir is singing
out vec4 color;
void main() {
  vec2 p = abs(gl_PointCoord * 2.0 - 1.0);
  float r = length(p);
  if (kind < -2.5) {
    // Rings of song, spreading from a small flame
    float song = 0.0;
    for (int i = 0; i < 3; i++) {
      float age = fract(time * 0.16 + float(i) / 3.0);
      float offset = (r - age * 0.92) * 34.0;
      song += exp(-offset * offset) * smoothstep(0.0, 0.12, age) * (1.0 - age) * 0.75;
    }
    float flame = exp(-r * r * 260.0) + 0.42 * exp(-r * r * 26.0);
    vec3 c = (vec3(1.0, 0.78, 0.40) * song + vec3(1.0, 0.86, 0.56) * flame) * choir * (1.0 - smoothstep(0.85, 1.0, r));
    color = vec4(min(c, 1.0), min(max(c.r, max(c.g, c.b)), 1.0));
    return;
  }
  if (kind < 0.0) {
    float dot = 0.5 * (1.0 - smoothstep(0.45, 1.0, r));
    color = vec4((kind > -1.5 ? vec3(0.91, 0.83, 0.63) : vec3(0.69, 0.60, 0.89)) * dot, dot);
    return;
  }
  float core = exp(-r * r * 130.0);
  float halo = 0.26 * exp(-r * r * 16.0);
  float rays = 0.55 * (exp(-p.y * 48.0) * exp(-p.x * 5.0) + exp(-p.x * 48.0) * exp(-p.y * 5.0));
  vec3 tint = kind < 2.0 ? vec3(1.0, 0.80, 0.42) : kind < 3.0 ? vec3(0.62, 0.78, 1.0) : vec3(1.0, 0.42, 0.14);
  vec3 c = mix(tint, vec3(1.0, 0.96, 0.90), 0.8) * core + tint * (halo + rays);
  c *= glow * (1.0 - smoothstep(0.75, 1.0, r));
  color = vec4(c, min(max(c.r, max(c.g, c.b)), 1.0));
}`;
