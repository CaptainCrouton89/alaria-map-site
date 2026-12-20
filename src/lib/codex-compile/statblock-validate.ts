/**
 * Pure, dependency-free statblock validation — the single source of truth shared by the
 * codex compile function (./compile.ts) and the lint CLI (scripts/codex.mts). Owns the
 * CR→XP / CR→PB tables, the canonical `normalizeCR` coercer, and the ability/PB/XP helpers
 * the build imports to derive each resolved block's `xp` + `proficiencyBonus`. Also owns the
 * shared YAML-fence loader normalizer (`wrapStatblockYaml`) so the build and the lint parse
 * sidecar files identically. Every check is WARN-only (spec §7): the findings catch arithmetic
 * drift in authored numbers; they NEVER gate a build or a lint.
 */
import type { Statblock, AbilityKey } from '../../types/codex.ts';

/** A single warn-level statblock finding. */
export interface StatFinding {
  blockId: string;
  field: string;
  severity: 'warn';
  message: string;
}

/**
 * Normalize a sidecar statblock file's text into a single gray-matter-parseable document.
 * Canonical authoring form is BARE YAML (no `---` fences) — the build wraps it. But a writer who
 * out of habit adds their own `---` fences would otherwise produce a NESTED document → empty
 * `.data` → an empty block surfaced only as cryptic "id undefined" / "missing statblock" warns.
 * So: strip a single leading and/or trailing `---` fence if present, then re-wrap exactly once.
 * Bare YAML and fenced YAML therefore parse to the same block. Pure string transform (no deps).
 */
export function wrapStatblockYaml(fileText: string): string {
  let text = fileText.replace(/^\uFEFF/, '').trim();
  text = text.replace(/^---[ \t]*\r?\n/, '');   // strip a leading fence if the writer added one
  text = text.replace(/\r?\n---[ \t]*$/, '');    // strip a matching trailing fence
  return `---\n${text}\n---\n`;
}

/** CR → XP (5e DMG). Keyed by numeric CR (fractions: 1/8 = 0.125, 1/4 = 0.25, 1/2 = 0.5). */
export const CR_XP: Record<number, number> = {
  0: 10, 0.125: 25, 0.25: 50, 0.5: 100,
  1: 200, 2: 450, 3: 700, 4: 1100, 5: 1800, 6: 2300, 7: 2900, 8: 3900,
  9: 5000, 10: 5900, 11: 7200, 12: 8400, 13: 10000, 14: 11500, 15: 13000,
  16: 15000, 17: 18000, 18: 20000, 19: 22000, 20: 25000, 21: 33000, 22: 41000,
  23: 50000, 24: 62000, 25: 75000, 26: 90000, 27: 105000, 28: 120000,
  29: 135000, 30: 155000,
};

/** 5e ability modifier: floor((score - 10) / 2). */
export const abilityMod = (score: number): number => Math.floor((score - 10) / 2);

/**
 * Canonical CR normalizer — the single place a raw authored `cr` (number OR string) becomes a
 * numeric CR. js-yaml parses a bare `1/8` as the STRING "1/8" (not a fraction), so without this a
 * fractional CR would never resolve and could silently fall through to a wrong row. Maps the
 * standard 5e fractional rungs + integers; returns `undefined` for anything unrecognized so
 * callers can fail LOUD instead of picking a max/fallback row.
 *   "1/8" | "0.125" → 0.125 ; "1/4" → 0.25 ; "1/2" → 0.5 ; 0 → 0 ; integers/numeric strings 1..30
 *   → that number ; any in-range (0..30) number → passthrough ; else → undefined.
 */
export function normalizeCR(cr: number | string): number | undefined {
  if (typeof cr === 'string') {
    const s = cr.trim();
    if (s === '1/8') return 0.125;
    if (s === '1/4') return 0.25;
    if (s === '1/2') return 0.5;
    if (s === '') return undefined;
    const n = Number(s);
    return Number.isFinite(n) ? normalizeCR(n) : undefined;
  }
  if (typeof cr === 'number' && Number.isFinite(cr) && cr >= 0 && cr <= 30) return cr;
  return undefined;
}

/** XP for a CR (number or "1/8"-style string); undefined when it doesn't resolve to a table row. */
export const xpForCR = (cr: number | string): number | undefined => {
  const n = normalizeCR(cr);
  return n === undefined ? undefined : CR_XP[n];
};

/** Proficiency bonus derived from CR (5e DMG brackets). Returns `undefined` for an unparseable CR
 *  — NEVER a fallback max, so a bad/fractional-string CR can't silently ship PB +9. */
export function proficiencyBonusForCR(cr: number | string): number | undefined {
  const n = normalizeCR(cr);
  if (n === undefined) return undefined;
  if (n < 5) return 2;
  if (n < 9) return 3;
  if (n < 13) return 4;
  if (n < 17) return 5;
  if (n < 21) return 6;
  if (n < 25) return 7;
  if (n < 29) return 8;
  return 9;
}

/** Skill → governing ability (the standard 5e 18 skills). Keys are normalized (lowercased,
 *  non-alphanumerics stripped) so "Animal Handling" / "animalHandling" / "animal-handling"
 *  all resolve to the same entry. */
const SKILL_ABILITY: Record<string, AbilityKey> = {
  athletics: 'str',
  acrobatics: 'dex', sleightofhand: 'dex', stealth: 'dex',
  arcana: 'int', history: 'int', investigation: 'int', nature: 'int', religion: 'int',
  animalhandling: 'wis', insight: 'wis', medicine: 'wis', perception: 'wis', survival: 'wis',
  deception: 'cha', intimidation: 'cha', performance: 'cha', persuasion: 'cha',
};
const normSkill = (s: string): string => s.toLowerCase().replace(/[^a-z0-9]/g, '');

const ABILITY_KEYS: AbilityKey[] = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
const fmt = (n: number): string => (n >= 0 ? `+${n}` : `${n}`);

/** Parse a 5e hit-dice expression like "17d12 + 85" → { count, die, flat }; null if unparseable. */
function parseHitDice(s: string): { count: number; die: number; flat: number } | null {
  const m = s.match(/^\s*(\d+)\s*d\s*(\d+)\s*(?:([+-])\s*(\d+))?\s*$/i);
  if (!m) return null;
  const flat = m[3] ? (m[3] === '-' ? -1 : 1) * Number(m[4]) : 0;
  return { count: Number(m[1]), die: Number(m[2]), flat };
}

/** Required top-level fields (spec §7). Presence is linted (warn-only) so the README's
 *  "Req? yes" column is actually backed — a missing one is the single most-likely authoring
 *  mistake at 500-monster scale, and (crucially) the arithmetic checks below SKIP rather than
 *  dereference an absent field, so an omitted `abilities`/`defense` can never throw. */
const REQUIRED_FIELDS: { key: keyof Statblock; label: string }[] = [
  { key: 'system', label: '`system`' },
  { key: 'variant', label: '`variant`' },
  { key: 'label', label: '`label`' },
  { key: 'defense', label: '`defense`' },
  { key: 'abilities', label: '`abilities`' },
  { key: 'cr', label: '`cr`' },
];

/**
 * Validate a set of statblocks. WARN-only AND crash-proof (spec §7 / B1): every finding flags
 * either a MISSING required field or likely arithmetic drift in authored numbers (save/skill
 * bonuses, HP vs hit dice, CR resolvability). It NEVER throws — each block's checks run inside a
 * try/catch, so one malformed block degrades to a single named warning instead of killing the
 * whole build or the lint. When a field an arithmetic check needs is absent, that check is SKIPPED
 * (not dereferenced), so an omitted `abilities` surfaces as a presence warning, not a TypeError.
 */
export function validateStatblocks(blocks: Statblock[]): StatFinding[] {
  const findings: StatFinding[] = [];
  for (const b of blocks) {
    // Safe block id for findings even if `id` itself is missing/non-string (so a presence/throw
    // warning is still attributable rather than anonymous — the whole point of B1).
    const blockId = b && typeof b.id === 'string' && b.id ? b.id : '(unknown id)';
    try {
      // ── B1(a): required-field PRESENCE — warn by name, then SKIP the dependent arithmetic. ──
      for (const { key, label } of REQUIRED_FIELDS) {
        if (b?.[key] === undefined) {
          findings.push({ blockId, field: String(key), severity: 'warn', message: `required field ${label} is missing` });
        }
      }
      const hasAbilities = b?.abilities !== undefined;
      const hasDefense = b?.defense !== undefined && typeof b.defense === 'object';
      const hasCr = b?.cr !== undefined;
      // defense sub-fields (only meaningful once `defense` itself is present)
      if (hasDefense) {
        if (b.defense.ac === undefined) findings.push({ blockId, field: 'defense.ac', severity: 'warn', message: 'required field `defense.ac` is missing' });
        if (b.defense.hp === undefined) findings.push({ blockId, field: 'defense.hp', severity: 'warn', message: 'required field `defense.hp` is missing' });
        if (b.defense.speed === undefined) findings.push({ blockId, field: 'defense.speed', severity: 'warn', message: 'required field `defense.speed` is missing' });
      }

      const pb = hasCr ? proficiencyBonusForCR(b.cr) : undefined;
      const mod = (a: AbilityKey): number => abilityMod(b.abilities[a]); // guarded by hasAbilities at every call site

      // cr must normalize to a known CR→XP table row — loud, never a silent wrong PB/XP
      if (hasCr) {
        const ncr = normalizeCR(b.cr);
        if (ncr === undefined || CR_XP[ncr] === undefined) {
          findings.push({ blockId, field: 'cr', severity: 'warn', message: `CR ${JSON.stringify(b.cr)} does not resolve to a known CR→XP table row — write a number (cr: 0.125 for CR 1/8, 0.25 for 1/4, 0.5 for 1/2, or an integer 0..30)` });
        }
      }

      // saves: each bonus must equal mod, or mod+PB (proficient). Needs abilities + a resolvable PB.
      if (b.saves && hasAbilities && pb !== undefined) {
        for (const a of ABILITY_KEYS) {
          const v = b.saves[a];
          if (v === undefined) continue;
          const m = mod(a);
          if (v !== m && v !== m + pb) {
            findings.push({ blockId, field: `saves.${a}`, severity: 'warn', message: `save ${fmt(v)} is neither mod ${fmt(m)} nor mod+PB ${fmt(m + pb)} (CR ${b.cr} → PB ${fmt(pb)})` });
          }
        }
      }

      // skills: each bonus must equal mod, mod+PB (proficient), or mod+2·PB (expertise). Needs PB + abilities.
      if (b.skills && hasAbilities && pb !== undefined) {
        for (const [skill, v] of Object.entries(b.skills)) {
          const gov = SKILL_ABILITY[normSkill(skill)];
          if (!gov) {
            findings.push({ blockId, field: `skills.${skill}`, severity: 'warn', message: `unknown skill "${skill}" — no governing ability in the 5e skill map` });
            continue;
          }
          const m = mod(gov);
          if (v !== m && v !== m + pb && v !== m + 2 * pb) {
            findings.push({ blockId, field: `skills.${skill}`, severity: 'warn', message: `skill ${fmt(v)} is none of mod ${fmt(m)}, mod+PB ${fmt(m + pb)}, mod+2·PB ${fmt(m + 2 * pb)} (gov ${gov}, CR ${b.cr} → PB ${fmt(pb)})` });
          }
        }
      }

      // passive Perception = 10 + (skills.perception ?? wisMod). Skip only if neither source exists.
      if (b.senses?.passivePerception !== undefined) {
        const perc = Object.entries(b.skills ?? {}).find(([k]) => normSkill(k) === 'perception');
        const base = perc ? perc[1] : hasAbilities ? mod('wis') : undefined;
        if (base !== undefined) {
          const expected = 10 + base;
          if (b.senses.passivePerception !== expected) {
            findings.push({ blockId, field: 'senses.passivePerception', severity: 'warn', message: `passive Perception ${b.senses.passivePerception} ≠ expected ${expected} (10 + ${perc ? `Perception ${fmt(base)}` : `WIS mod ${fmt(base)}`})` });
          }
        }
      }

      // legendaryCount must be authored when legendary actions are present — else the card silently
      // defaults to "can take 3".
      if (b.legendary && b.legendary.length > 0 && b.legendaryCount === undefined) {
        findings.push({ blockId, field: 'legendaryCount', severity: 'warn', message: `legendary actions present but legendaryCount is unset — the card will default to "can take 3 legendary actions"; set legendaryCount explicitly` });
      }

      // HP vs hit dice: avg = N·((die+1)/2) + flat  (the HARD check, spec §7: hp ≈ avg)
      if (hasDefense && b.defense.hitDice) {
        const hd = parseHitDice(b.defense.hitDice);
        if (!hd) {
          findings.push({ blockId, field: 'defense.hitDice', severity: 'warn', message: `could not parse hit dice "${b.defense.hitDice}"` });
        } else {
          const avg = hd.count * ((hd.die + 1) / 2) + hd.flat;
          if (b.defense.hp !== undefined && Math.abs(b.defense.hp - avg) > 1) {
            findings.push({ blockId, field: 'defense.hp', severity: 'warn', message: `hp ${b.defense.hp} differs from hit-dice average ${avg} ("${b.defense.hitDice}") by more than 1` });
          }
          // SECONDARY / soft note — the SRD average-HP convention (flat ≈ conMod·N). Spec §7 only
          // requires hp ≈ avg (the hard check above); a legit SRD block can carry flat ≠ conMod·N.
          // Distinct field so a writer reads this as advisory, not a hard HP error. Needs abilities.
          if (hasAbilities) {
            const expectedFlat = mod('con') * hd.count;
            if (Math.abs(hd.flat - expectedFlat) > 1) {
              findings.push({ blockId, field: 'defense.hitDice.flat (soft)', severity: 'warn', message: `secondary note: hit-dice flat ${fmt(hd.flat)} ≠ conMod·N ${fmt(expectedFlat)} (conMod ${fmt(mod('con'))} × ${hd.count}) — advisory only; the hp-vs-average check above is the hard one, safe to ignore if the printed flat is intentional` });
            }
          }
        }
      }
    } catch (err) {
      // B1(c): any unexpected throw becomes ONE named warning — never a thrown error that kills the
      // build or the lint. Names the block + the message so the author can find it.
      findings.push({ blockId, field: '(validation)', severity: 'warn', message: `unexpected error validating this block: ${err instanceof Error ? err.message : String(err)}` });
    }
  }
  return findings;
}
