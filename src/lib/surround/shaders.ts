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
uniform vec2 view;        // CSS pixels
uniform float ratio;      // device pixels per CSS pixel
uniform vec3 world;       // left, top, size in CSS pixels
uniform float time;
uniform float bryn;
uniform float brynPath;
uniform float light;      // strength of day and night on the map
uniform float reflection; // 0 until the mirror image has loaded
uniform sampler2D map;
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
    float shade = night * 0.60 * light;
    float warm = 0.13 * day * day * light;
    float glow = 0.10 * dusk * light;
    vec4 c = vec4(vec3(0.020, 0.030, 0.085), 1.0) * shade;
    c = vec4(vec3(1.0, 0.45, 0.14), 1.0) * glow + c * (1.0 - glow);
    c = vec4(vec3(1.0, 0.80, 0.42), 1.0) * warm + c * (1.0 - warm);
    c += (hash(gl_FragCoord.xy) - 0.5) / 255.0 * c.a; // hides banding in the wide gradient
    color = vec4(min(c.rgb, c.a), c.a);
    return;
  }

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
  image = mix(vec3(lum), image, 0.62) * vec3(0.80, 0.86, 1.16);
  float seen = reflection * (0.60 * exp(-d * 4.6) + 0.10 * exp(-d * 1.2)) * (0.80 + 0.40 * cloud);
  vec3 c = sky + image * seen * (0.55 + 0.75 * smoothstep(0.1, 0.9, day));
  c += field * dim * (1.0 - 0.72 * smoothstep(0.10, 0.45, seen));

  // Bryn. The disc shows beside the world; above it only the light does.
  float r = length(sun);
  float clear = smoothstep(0.0, 0.07, d);
  c += vec3(0.30, 0.165, 0.055) * exp(-r * 5.2) + vec3(0.11, 0.055, 0.020) * exp(-r * 1.9);
  c += clear * (vec3(1.0, 0.62, 0.24) * exp(-r * 26.0) * 0.9 + vec3(1.0, 0.90, 0.68) * smoothstep(0.031, 0.027, r));

  for (int i = 1; i >= 0; i--) {
    vec3 halo;
    vec4 m = i == 0
      ? moon(px, moons[0], vec3(0.98, 0.96, 0.90), vec3(0.56, 0.58, 0.66), halo)
      : moon(px, moons[1], vec3(0.66, 0.56, 0.86), vec3(0.27, 0.19, 0.44), halo);
    c = (c + halo) * (1.0 - m.a) + m.rgb;
  }

  c += (hash(gl_FragCoord.xy) - 0.5) / 160.0; // hides banding in the dark gradients
  color = vec4(max(c, 0.0), 1.0);
}`;

// Daemon stars: position in CSS pixels, size, and a number that varies each one.
export const STAR_VERTEX = `#version 300 es
in vec4 star;
uniform vec2 view;
uniform float ratio;
uniform float time;
uniform float lit;
out float glow;
void main() {
  gl_Position = vec4(star.x / view.x * 2.0 - 1.0, 1.0 - star.y / view.y * 2.0, 0.0, 1.0);
  bool on = float(gl_VertexID) == lit;
  glow = on ? 1.5 : 0.80 + 0.20 * sin(time * (0.5 + star.w * 0.7) + star.w * 60.0);
  gl_PointSize = star.z * (on ? 1.5 : 1.0) * ratio;
}`;

export const STAR_FRAGMENT = `#version 300 es
precision highp float;
in float glow;
out vec4 color;
void main() {
  vec2 p = abs(gl_PointCoord * 2.0 - 1.0);
  float r = length(p);
  float core = exp(-r * r * 130.0);
  float halo = 0.26 * exp(-r * r * 16.0);
  float rays = 0.55 * (exp(-p.y * 48.0) * exp(-p.x * 5.0) + exp(-p.x * 48.0) * exp(-p.y * 5.0));
  vec3 c = vec3(1.0, 0.96, 0.86) * core + vec3(1.0, 0.80, 0.42) * (halo + rays);
  c *= glow * smoothstep(1.0, 0.75, r);
  color = vec4(c, min(max(c.r, max(c.g, c.b)), 1.0));
}`;
