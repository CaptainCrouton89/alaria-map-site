import { SKY_SHARED } from './shaders';

/** Order matches the `plane` uniform below. */
export const PLANE_NUMBER = { material: 0, celestia: 1, ethereal: 2, nethereal: 3, astral: 4, malstaris: 5, phlethageros: 6 } as const;

/** The other planes' skies, and the weather over their maps. The same premultiplied rule applies as in shaders.ts. */
export const PLANE_FRAGMENT = `${SKY_SHARED}
uniform int plane;
uniform vec4 sun;   // Aurus or Nydus: x, y and radius in CSS pixels, and 1 while it is named
uniform int moonAt; // which moon rides this plane, or -1

vec4 over(vec4 a, vec4 b) { return a + b * (1.0 - a.a); }
vec4 veilOf(vec3 c, float a) { return vec4(c, 1.0) * clamp(a, 0.0, 1.0); }

// Drifting cloud that folds over itself, so no part of it repeats or slides as a sheet
float drift(vec2 p, float speed) {
  vec2 bend = vec2(fbm(p * 0.7 + time * speed), fbm(p * 0.7 + 31.0 - time * speed * 0.8));
  return fbm(p + bend * 1.9);
}

vec4 weather(vec2 w) {
  float cloud = drift(w * 3.2 + 5.0, 0.012);
  float edge = max(abs(w.x - 0.5), abs(w.y - 0.5)) * 2.0;
  if (plane == 1) {
    vec4 c = veilOf(vec3(0.80, 0.80, 0.90), 0.15 + 0.62 * smoothstep(0.46, 0.82, cloud));
    return over(veilOf(vec3(0.93, 0.84, 0.86), 0.26 * smoothstep(0.55, 1.0, edge)), c);
  }
  if (plane == 2) return veilOf(vec3(0.34, 0.47, 0.62), 0.04 + 0.26 * smoothstep(0.42, 0.85, cloud));
  if (plane == 3) return veilOf(vec3(0.030, 0.018, 0.050), 0.20 + 0.60 * smoothstep(0.38, 0.75, cloud));
  if (plane == 4) return veilOf(vec3(0.93, 0.94, 0.96), 0.34 * smoothstep(0.50, 0.85, cloud));
  if (plane == 5) {
    float crowd = drift(w * 7.0 + 40.0, 0.02);
    vec4 c = veilOf(vec3(0.035, 0.035, 0.042), 0.62 * smoothstep(0.52, 0.80, crowd));
    return over(veilOf(vec3(0.020, 0.020, 0.028), 0.10 + 0.40 * smoothstep(0.45, 0.85, cloud)), c);
  }
  vec4 c = veilOf(vec3(0.085, 0.066, 0.060), 0.70 * smoothstep(0.48, 0.84, cloud));
  return over(veilOf(vec3(0.62, 0.25, 0.09), 0.10 * (0.6 + 0.4 * sin(time * 0.35 + cloud * 9.0)) * smoothstep(0.55, 0.30, cloud)), c);
}

// Embers falling off the underside of the world: short soft streaks, each with its own pace, length and gap
vec3 rain(vec2 p, float cell, float speed) {
  float id = floor(p.x / cell);
  float seed = hash(vec2(id, cell));
  float x = (fract(p.x / cell) - 0.3 - 0.4 * hash(vec2(id, 4.0))) * cell + 1.6 * sin(p.y * 0.013 + seed * 30.0);
  float span = 520.0 + 900.0 * seed;
  float y = fract((p.y - time * speed * (0.6 + 0.8 * seed)) / span + seed * 7.0);
  float tail = smoothstep(0.86, 0.985, y) * (1.0 - smoothstep(0.985, 1.0, y));
  float glow = 0.55 * exp(-x * x / 1.3) + 0.20 * exp(-x * x / 14.0);
  return vec3(0.62, 0.27, 0.12) * tail * tail * glow * step(0.45, hash(vec2(id, 9.0)));
}

vec3 heavens(vec2 px, vec2 w, float d) {
  vec2 s = px - (world.xy + world.z * 0.5) * 0.45;
  float cloud = drift(s * 0.0034 + 4.0, 0.010);
  float fine = fbm(s * 0.011 + cloud * 2.4);
  vec3 c;
  if (plane == 1) {
    c = mix(vec3(0.33, 0.34, 0.44), vec3(0.66, 0.62, 0.70), smoothstep(0.30, 0.78, cloud));
    c += vec3(0.12, 0.05, 0.04) * smoothstep(0.42, 0.80, fine);
    // The Material Plane seen across the edge, the right way round
    vec2 at = vec2(1.0 - w.x, w.y) + 0.008 * vec2(noise(w * 9.0 + time * 0.05), noise(w * 9.0 + 20.0)) * smoothstep(0.0, 0.2, d);
    vec3 image = textureLod(map, at, 2.2 + 3.0 * smoothstep(0.0, 0.42, d)).rgb;
    c = mix(c, image * 0.72 + 0.10, reflection * 0.55 * exp(-d * 6.0));
  } else if (plane == 2) {
    c = mix(vec3(0.045, 0.070, 0.105), vec3(0.135, 0.195, 0.260), smoothstep(0.30, 0.80, cloud));
    c += vec3(0.05, 0.07, 0.08) * smoothstep(0.45, 0.80, fine);
  } else if (plane == 3) {
    c = mix(vec3(0.010, 0.008, 0.018), vec3(0.060, 0.042, 0.085), smoothstep(0.35, 0.85, cloud));
    c += vec3(0.022, 0.012, 0.030) * smoothstep(0.45, 0.80, fine);
  } else if (plane == 4) {
    c = mix(vec3(0.33, 0.37, 0.44), vec3(0.60, 0.62, 0.66), smoothstep(0.28, 0.80, cloud));
    c += 0.09 * smoothstep(0.45, 0.80, fine);
    vec2 to = (px - sun.xy) / sun.z;
    float r = length(to);
    float ray = 0.70 + 0.55 * cloud;
    c += vec3(0.42, 0.40, 0.36) * (exp(-r * 0.55) * ray + 0.45 * exp(-r * 0.16));
    c = mix(c, vec3(1.0, 0.995, 0.97), (1.0 - smoothstep(0.70, 1.22, r)) * (0.90 + 0.10 * sun.w));
  } else if (plane == 5) {
    c = mix(vec3(0.050, 0.050, 0.056), vec3(0.185, 0.182, 0.186), smoothstep(0.28, 0.80, cloud));
    c += 0.03 * smoothstep(0.45, 0.80, fine);
    vec2 to = (px - sun.xy) / sun.z;
    float r = length(to);
    // Nydus sheds darkness. Only a thin ashen ring shows where its edge is.
    float ray = 0.7 + 0.6 * noise(vec2(atan(to.y, abs(to.x)) * 4.0, 3.0 + time * 0.05));
    c *= 1.0 - 0.93 * exp(-max(r - 1.0, 0.0) * 0.42 / ray);
    float ash = noise(to / max(r, 0.01) * 1.3 + vec2(time * 0.03, 5.0));
    float ring = max(r - 1.0, 0.0) * mix(9.0, 3.2, ash);
    c += vec3(0.44, 0.43, 0.47) * exp(-ring) * (0.10 + 0.55 * ash + 0.22 * sun.w);
    c *= smoothstep(0.90, 1.08, r);
  } else {
    float low = smoothstep(0.0, 1.0, px.y / view.y);
    c = mix(vec3(0.036, 0.026, 0.026), vec3(0.150, 0.092, 0.070), smoothstep(0.32, 0.82, cloud));
    c += vec3(0.20, 0.070, 0.020) * low * low * (0.35 + 0.8 * fine);
    c += (rain(px - world.xy * 0.45, 23.0, 60.0) * 0.55 + rain(px - world.xy * 0.7 + 9.0, 61.0, 110.0)) * (0.35 + 0.7 * cloud);
  }
  if (moonAt >= 0) {
    vec2 k = (px - world.xy - world.z * 0.5) / orbits[moonAt];
    float off = abs(dot(k, k) - 1.0) / max(length(2.0 * k / orbits[moonAt]), 1e-6);
    vec3 bright = moonAt == 0 ? vec3(0.98, 0.96, 0.90) : vec3(0.66, 0.56, 0.86);
    c += bright * 0.09 * clamp(1.0 - off * 1.1, 0.0, 1.0);
    vec3 halo;
    vec4 m = moon(px, moons[moonAt], bright, moonAt == 0 ? vec3(0.56, 0.58, 0.66) : vec3(0.27, 0.19, 0.44), halo);
    c = (c + halo) * (1.0 - m.a) + m.rgb;
  }
  return c;
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, view.y * ratio - gl_FragCoord.y) / ratio;
  vec2 w = (px - world.xy) / world.z;
  vec2 past = max(max(-w, w - 1.0), 0.0);
  float d = length(past);
  float dither = hash(gl_FragCoord.xy) - 0.5;
  if (d <= 0.0) {
    vec4 c = weather(w);
    c.rgb += dither / 200.0 * c.a;
    color = vec4(clamp(c.rgb, 0.0, c.a), c.a);
    return;
  }
  float beyond;
  vec4 paper = parchment(w, past, beyond);
  vec3 tints[7] = vec3[7](vec3(1), vec3(0.96, 0.95, 1.0), vec3(0.50, 0.58, 0.68), vec3(0.25, 0.22, 0.30),
    vec3(0.88, 0.91, 0.96), vec3(0.46, 0.46, 0.49), vec3(0.58, 0.44, 0.38));
  float grey = dot(paper.rgb, vec3(0.3, 0.59, 0.11));
  paper.rgb = mix(paper.rgb, vec3(grey), plane == 6 ? 0.1 : 0.42 * paper.a) * tints[plane];
  if (paper.a >= 1.0) { color = vec4(paper.rgb, 1.0); return; }
  vec3 c = heavens(px, w, d);
  c *= 1.0 - 0.50 * exp(-max(beyond, 0.0) / 7.0);
  c = mix(c, paper.rgb, paper.a) + dither / 160.0;
  color = vec4(clamp(c, 0.0, 1.0), 1.0);
}`;

/**
 * The cloud passed through on the way to another plane. It rolls in along the direction of travel
 * and rolls off the same way.
 */
export const CLOUD_FRAGMENT = `${SKY_SHARED}
uniform vec2 way;    // direction of travel on screen
uniform float cover; // 0 to 1 as it rolls in, 1 to 2 as it rolls off
uniform vec3 tint;
void main() {
  vec2 px = vec2(gl_FragCoord.x, view.y * ratio - gl_FragCoord.y) / ratio;
  float span = dot(abs(way), view);
  // The place being travelled toward comes into view first.
  float u = 0.5 - dot(px - view * 0.5, way) / span;
  vec2 p = px / 420.0 + way * time * 0.10;
  vec2 bend = vec2(fbm(p + 3.0), fbm(p + 17.0));
  float cloud = fbm(p * 1.3 + bend * 2.2);
  float ahead = u + 0.9 * (cloud - 0.47);
  float front = mix(-0.55, 1.95, fract(min(cover, 1.9999)));
  float a = cover < 1.0 ? smoothstep(ahead - 0.02, ahead + 0.5, front) : 1.0 - smoothstep(ahead - 0.02, ahead + 0.5, front);
  if (cover == 1.0) a = 1.0;
  vec3 c = tint * (0.62 + 0.72 * cloud) + (hash(gl_FragCoord.xy) - 0.5) / 160.0;
  color = vec4(clamp(c, 0.0, 1.0), 1.0) * a;
}`;

export const THREAD_STEPS = 22;

/**
 * One ribbon for each settlement. Seen from above, a thread that rises toward the viewer leans away
 * from the middle of the window and one that sinks leans toward it, so they shift as the map moves.
 */
export const THREAD_VERTEX = `#version 300 es
in vec4 thread; // place in world widths, a number that varies each one, and its strength
uniform vec2 view;
uniform vec3 world;
uniform float time;
uniform float sinks;
out float along;
out float side;
flat out vec2 kind;
vec2 path(vec2 base, float t) {
  float seed = thread.z;
  float reach = min(world.z * 0.16, 520.0) * (0.45 + 0.9 * seed) * (0.45 + 0.55 * thread.w);
  vec2 lean = (base - view * 0.5) / max(view.x, view.y);
  vec2 go = sinks > 0.5 ? vec2(0.0, 0.42) - lean * 1.5 : vec2(0.0, -0.62) + lean * 1.5;
  float sway = sin(time * (0.22 + 0.2 * seed) + seed * 40.0 + t * 3.2) + 0.5 * sin(time * 0.37 + seed * 90.0 + t * 6.5);
  return base + reach * (go * t + vec2(go.y, -go.x) * sway * 0.13 * t);
}
void main() {
  float t = float(gl_VertexID / 2) / ${THREAD_STEPS}.0;
  side = gl_VertexID % 2 == 0 ? -1.0 : 1.0;
  vec2 base = world.xy + thread.xy * world.z;
  vec2 p = path(base, t);
  vec2 dir = normalize(path(base, t + 0.02) - p + vec2(1e-4, 0.0));
  p += vec2(-dir.y, dir.x) * side * 3.2;
  gl_Position = vec4(p.x / view.x * 2.0 - 1.0, 1.0 - p.y / view.y * 2.0, 0.0, 1.0);
  along = t;
  kind = thread.zw;
}`;

export const THREAD_FRAGMENT = `#version 300 es
precision highp float;
in float along;
in float side;
flat in vec2 kind;
uniform float time;
uniform float sinks;
out vec4 color;
void main() {
  float r = abs(side) * 3.2;
  float fade = pow(1.0 - along, 1.4) * smoothstep(0.0, 0.03, along + 0.012);
  // What happens to the living travels along the thread.
  float beat = fract(time * (0.05 + 0.05 * kind.x) + kind.x * 17.0) * 1.6;
  float pulse = exp(-pow(abs(along - beat) * 13.0, 2.0));
  float strength = mix(0.30, 1.0, kind.y) * (0.62 + 0.38 * sin(kind.x * 60.0));
  float line = exp(-r * r / 0.42), halo = exp(-r * r / 3.4);
  float a;
  vec3 c;
  if (sinks > 0.5) {
    float edge = clamp((halo * 0.50 + pulse * halo * 0.45) * fade * strength, 0.0, 1.0);
    c = vec3(0.54, 0.44, 0.70) * edge;
    a = max(edge, line * fade * strength * 0.9);
    c *= 1.0 - 0.75 * line; // a dark strand with a faint edge
  } else {
    a = clamp((line * 0.62 + halo * 0.15 + pulse * (0.5 * halo + 0.4 * line)) * fade * strength, 0.0, 1.0);
    c = mix(vec3(0.70, 0.84, 0.98), vec3(1.0, 0.96, 0.86), pulse) * a;
  }
  color = vec4(min(c, vec3(a)), a);
}`;
