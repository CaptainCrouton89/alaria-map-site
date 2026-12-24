// Timekeeping for the sky around the map. Canon: plane-time-and-seasons, plane-stars-suns-and-moons.

const DAY_MS = 86_400_000;
// The codex gives cycle lengths but ties no real date to them, so this one is chosen: both moons
// were new (Hollownight) on 1 January 2026, and one day here is one day in Alaria.
const HOLLOWNIGHT = Date.UTC(2026, 0, 1);

const WEEK = ['Cautious', 'Wakeday', "Patrons' Day", 'Moil', 'Marketday', 'Merrynight', 'Brightlove', 'Lazyday', 'Farewell', 'Gather', 'Fireday'];

export const AURIS_DAYS = 11;
export const NYXARA_DAYS = 23;

/** How far a moon is through its cycle: 0 is new, 0.5 is full. */
export const moonPhase = (cycleDays: number, date = Date.now()) => {
  const cycles = (date - HOLLOWNIGHT) / DAY_MS / cycleDays;
  return cycles - Math.floor(cycles);
};

export const weekday = (date = Date.now()) => WEEK[Math.floor(moonPhase(AURIS_DAYS, date) * AURIS_DAYS)];

/** The moon's day in its cycle, from 1, and what its face is called. New is the first day and full the middle one. */
export function moonDay(cycleDays: number, date = Date.now()) {
  const day = Math.floor(moonPhase(cycleDays, date) * cycleDays) + 1;
  const full = (cycleDays + 1) / 2;
  const quarter = full / 2;
  let face = 'New';
  if (day === full) face = 'Full';
  else if (day > 1 && day < full) face = day <= quarter ? 'Waxing crescent' : 'Waxing gibbous';
  else if (day > full) face = day <= full + quarter ? 'Waning gibbous' : 'Waning crescent';
  return { day, face };
}

/**
 * The phase to draw, which matches the name of the moon's face. A true gibbous moon near full looks
 * full at this size, so the shadow is deeper than it would be: 0 is new, 0.5 is full.
 */
export function moonFace(cycleDays: number, date = Date.now()) {
  const { day, face } = moonDay(cycleDays, date);
  if (face === 'New') return 0;
  if (face === 'Full') return 0.5;
  const full = (cycleDays + 1) / 2;
  const fromFull = Math.abs(day - full);
  const last = day < full ? full - 2 : full - 1;
  const dark = 0.30 + 0.48 * ((fromFull - 1) / (last - 1));
  const shadow = face.endsWith('gibbous') ? Math.min(dark, 0.44) : Math.max(dark, 0.57);
  return day < full ? 0.5 - shadow / 2 : 0.5 + shadow / 2;
}

// Bryn crosses from east to west. The path is longer than the world, so night follows the light.
const BRYN_SECONDS = 240;
/** Length of the path in world widths. Longer than the widest view, so there is only ever one sun in it. */
export const brynPath = (viewWidths: number) => Math.max(2.8, viewWidths + 0.7);
/** Bryn's x position in world widths, where the world runs from 0 to 1. */
export const brynX = (seconds: number, path: number) => 0.62 - (((seconds / BRYN_SECONDS) % 1) * path);

/**
 * A moon's place on its path around the map, as an offset from the centre in world widths.
 * `room` is the space beside and above the world. The moon slows down where there is more of it
 * and hurries through the stretch hidden behind the map.
 */
export function moonOrbit(room: { x: number; y: number }, reach: number, narrow: number) {
  const wide = room.x >= room.y;
  const along = 0.5 + Math.max(room.x, room.y) * reach;
  // With little room on the other axis the moon goes behind the map instead of off the window.
  const across = Math.min(room.x, room.y) > 0.16 ? 0.5 + Math.min(room.x, room.y) * reach : narrow;
  return {
    rx: wide ? along : across,
    ry: wide ? across : along,
    at(turns: number) {
      const t = turns * Math.PI * 2;
      const angle = t - 0.32 * Math.sin(2 * t);
      const a = Math.cos(angle) * along;
      const b = Math.sin(angle) * across;
      return wide ? { x: a, y: b } : { x: b, y: a };
    },
  };
}

/** How strongly the dawn choir sings, from 0 to 1: it starts before Bryn reaches the map from the east and stops as the light passes over. */
export function choirSong(seconds: number, path: number) {
  const x = brynX(seconds, path);
  const sun = x < -0.4 ? x + path : x;
  const ramp = (from: number, to: number) => Math.min(Math.max((sun - from) / (to - from), 0), 1);
  return ramp(1.6, 1.25) * ramp(0.5, 0.8);
}
