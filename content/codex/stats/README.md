# Monster statblock authoring contract

This directory holds **sidecar statblock files** — the structured, per-system mechanics layer for
monster entities. One statblock per file. The lore body of an entity stays prose-first and
rules-agnostic; the numbers live here, one hop away, and are loaded only when needed. This is the
deliberate anti-bloat move: an agent reading `creature-galebound.md` sees ~3 lines of refs, never
three full statblocks.

If you are authoring monsters at scale, this file is your spec. Read it once, then copy the worked
example and adapt. The authoritative TypeScript types are in `src/types/codex.ts` (`Statblock`,
`StatblockRef`, `MonsterRole`); this document is the human-readable contract for them.

---

## The two things you author

1. **A statblock file** per `(entity, system, variant)` — `content/codex/stats/<id>.yaml`.
   The **filename (sans `.yaml`) MUST equal the `id`** inside it, or the build warns and the ref
   won't resolve.
2. **Frontmatter refs** on each entity that uses a statblock — a top-level `role:` plus a
   `statblocks:` list of lightweight pointers. You do **not** copy the block into the entity.

The build (`scripts/build-codex.mts`) loads every `*.yaml` here, resolves each entity's refs to the
full blocks, groups them by `system`, derives `xp` + `proficiencyBonus` from `cr`, computes the
many-to-many reverse (`alsoUsedBy`), and attaches it all to the compiled entity. **Never hand-edit
the generated outputs** (`data/codex/compiled.json` et al.) — edit the YAML / entity file and re-run
the build.

---

## Statblock YAML schema (`system: dnd5e`)

The file is **pure YAML** — no `---` fences (the build wraps it internally). Field reference. Fields
marked **yes** in *Req?* are now lint-checked for **presence** — a missing one warns by name (block id
+ field), so the *Req?* column is enforced, not just documented (see [What it enforces](#what-it-enforces-every-authored-number-must-be-internally-consistent)).

| Field | Req? | Type | Notes |
|-------|------|------|-------|
| `id` | **yes** | string | Unique. **Must equal the filename** sans `.yaml`. Convention: `<creature>-<system>-<variant>` (the shared block drops the variant, e.g. `black-dragon-dnd5e`). |
| `system` | **yes** | `"dnd5e"` | The only system today. A key, never a rewrite — pf2e files will live here too later. |
| `variant` | **yes** | string | Switcher key, one per `(entity, system, variant)` — e.g. `standard`, `storm`, `elite`. |
| `label` | **yes** | string | Card display name (may differ from the entity name), e.g. `"Black Dragon"`, `"Storm-fed"`. |
| `subtitle` | no | string | The 5e size/type/alignment line, e.g. `"Huge dragon (chromatic), chaotic evil"`. **Strongly recommended** — load-bearing 5e content (like `hitDice`). |
| `defense` | **yes** | object | See below. |
| `defense.ac` | **yes** | number | Armor Class (not lint-checked against DEX — natural armor, etc.). |
| `defense.acSource` | no | string | e.g. `"natural armor"`, `"plate, shield"`. |
| `defense.hp` | **yes** | number | Average hit points. **Lint-checked against `hitDice`.** |
| `defense.hitDice` | no | string | e.g. `"17d12 + 85"`. Strongly recommended — drives the HP lint. |
| `defense.speed` | **yes** | object | Any of `walk, fly, swim, burrow, climb` (numbers, ft) + `hover` (bool). A walker should author `walk:` explicitly — an **omitted** walk renders nothing (no "0 ft."); an explicit `walk: 0` reads as "can't walk" and still shows "0 ft." (e.g. the galebound flyer). |
| `abilities` | **yes** | object | All six: `str, dex, con, int, wis, cha` (numbers). |
| `saves` | no | object | Final bonuses keyed by ability, e.g. `{ con: 10 }`. **Lint-checked.** Omit non-proficient saves. |
| `skills` | no | object | Final bonuses keyed by skill name (lowercase), e.g. `{ perception: 11 }`. **Lint-checked.** |
| `damageVulnerabilities` | no | string[] | Damage types. Joined with `; `. Comma-combine plain types into ONE element — see the array rule below — e.g. `["fire"]` or `["fire, cold"]`. |
| `damageResistances` | no | string[] | Joined with `; `. One *clause* per element; comma-combine plain types within an element. Multi-type example: `["lightning, thunder", "bludgeoning, piercing, and slashing from nonmagical attacks"]` → "lightning, thunder; bludgeoning, piercing, and slashing from nonmagical attacks". Use the **canonical nonmagical phrase verbatim** (below). |
| `damageImmunities` | no | string[] | Joined with `; `. Same array rule, e.g. `["acid"]` or `["poison, psychic"]`. |
| `conditionImmunities` | no | string[] | Joined with `, ` — **one condition per element**, e.g. `["poisoned", "prone"]` → "poisoned, prone". |
| `senses` | no | object | Any of `darkvision, blindsight, tremorsense, truesight` (numbers, ft) + `passivePerception` (number). |
| `languages` | no | string[] | e.g. `["Common", "Draconic"]`. Use `["—"]` for none. |
| `cr` | **yes** | number | Challenge rating. **Drives `xp` + `proficiencyBonus`; lint-checked.** Fractions: write the **decimal** — `cr: 0.125  # CR 1/8`, `0.25` for 1/4, `0.5` for 1/2. ⚠️ A bare `cr: 1/8` is parsed by js-yaml as the **string** `"1/8"`, not a fraction. The string form `cr: "1/8"` is also accepted (normalized), but the decimal is the safe form. An unrecognized CR warns and emits no `xp`/`proficiencyBonus` (never a wrong/fallback row). |
| `traits` | no | `{name,text}[]` | Passive features. `text` is freeform markdown. |
| `actions` | no | `{name,text}[]` | Multiattack first by convention. |
| `bonusActions` | no | `{name,text}[]` | |
| `reactions` | no | `{name,text}[]` | |
| `legendary` | no | `{name,text}[]` | Put per-action cost **in the text**, e.g. `"Wing Attack (Costs 2 Actions)"`. |
| `legendaryCount` | if `legendary` | number | "can take N legendary actions". **Required when `legendary` is present** — omitting it makes the card silently render "can take 3" (lint warns). |
| `lair` | no | `{name,text}[]` | Lair actions. |
| `lairIntro` | no | string | Lair Actions **section intro** — the "On initiative count 20…" lead. Rendered above the lair entries (mirrors the legendary intro); keep the per-effect timing out of the individual entries. |
| `regionalEffects` | no | `{name,text}[]` | **Regional Effects** — canon for every legendary lair monster. Rendered as its own section below Lair Actions. Fold the "effects fade over 1d10 days" closer into the last entry. |

**Every `traits`/`actions`/`legendary`/`lair` item is `{ name, text }`.** `text` is freeform
markdown — use `*italics*` for the 5e attack idiom (`*Melee Weapon Attack:*`, `*Hit:*`). This is the
"structure meets prose" seam: the renderer gets a real statblock card *and* you get one line of
voice where it matters.

**Conventions.** Put **Multiattack first** in `actions`. Encode a **recharge in the action name** —
`Acid Breath (Recharge 5–6)` or `Frost Breath (Recharge 6)` — and a legendary action's **cost in its
name**, e.g. `Wing Attack (Costs 2 Actions)`. **Omit empty sections entirely** — do not author
`bonusActions: []` / `reactions: []` / `lair: []`; an absent key and an empty list render identically
(nothing), so prefer omission.

**Damage & condition arrays — the `;` vs `,` rule.** The renderer joins every `damage*` array with
`; ` and `conditionImmunities` with `, `. So put **one clause per array element**, and
**comma-combine plain damage types inside a single element**. A list of bare types like lightning +
thunder is ONE element — `["lightning, thunder"]` renders "lightning, thunder" — not two
(`["lightning", "thunder"]` would misrender as "lightning; thunder"). Separate *clauses* are separate
elements: `["lightning, thunder", "bludgeoning, piercing, and slashing from nonmagical attacks"]` →
"lightning, thunder; bludgeoning, piercing, and slashing from nonmagical attacks". The **canonical
nonmagical-attacks phrase**, used verbatim everywhere, is **"bludgeoning, piercing, and slashing from
nonmagical attacks"**.

**Passive Perception.** Always author `senses.passivePerception` when the monster has a Perception
skill. The card falls back to `10 + (skills.perception ?? wisMod)` (now aligned with the lint), so an
omitted value still renders correctly — but only the *authored* value is lint-checked, so set it
explicitly to keep the number honest.

**Variant card titles.** Sibling variants of one monster may carry **different card-title `label`s**
(e.g. galebound `"Galebound"` vs `"Storm-fed"`), so switching variants in the reader changes the card
title — this is **intended**. It is distinct from the *switcher* label (the entity-frontmatter ref
`label`, surfaced as `variantLabel`); the card title comes from the statblock file's own `label`.

### Worked example — `black-dragon-dnd5e.yaml`

This file is real, in this directory, and lints at **0 warnings**. It is the shared block referenced
by both dragon-brother entities (`creature-rothogomos`, `creature-tepheranos`). Note: the block is
kept generically "black dragon" because two entities share it — **brother-specific flavor lives in
the lore bodies, not here**; only shared, generic-to-black-dragons flavor (acid, drowned dwarven
deep-roads) is reflavored into the lair text.

```yaml
id: black-dragon-dnd5e
system: dnd5e
variant: standard
label: "Black Dragon"
subtitle: "Huge dragon (chromatic), chaotic evil"
defense:
  ac: 19
  acSource: "natural armor"
  hp: 195
  hitDice: "17d12 + 85"
  speed: { walk: 40, fly: 80, swim: 40 }
abilities: { str: 23, dex: 14, con: 21, int: 14, wis: 13, cha: 17 }
saves: { dex: 7, con: 10, wis: 6, cha: 8 }
skills: { perception: 11, stealth: 7 }
damageImmunities:
  - "acid"
senses: { blindsight: 60, darkvision: 120, passivePerception: 21 }
languages: ["Common", "Draconic"]
cr: 14
traits:
  - name: "Amphibious"
    text: "The dragon can breathe air and water — equally at home in the flooded deep-roads of a drowned dwarven hold as on the wing above it."
  - name: "Legendary Resistance (3/Day)"
    text: "If the dragon fails a saving throw, it can choose to succeed instead."
actions:
  - name: "Multiattack"
    text: "The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its claws."
  - name: "Bite"
    text: "*Melee Weapon Attack:* +11 to hit, reach 10 ft., one target. *Hit:* 17 (2d10 + 6) piercing damage plus 4 (1d8) acid damage."
  # ... Claw, Tail, Frightful Presence, Acid Breath (Recharge 5–6) ...
legendaryCount: 3
legendary:
  - name: "Detect"
    text: "The dragon makes a Wisdom (Perception) check."
  - name: "Wing Attack (Costs 2 Actions)"
    text: "The dragon beats its wings. Each creature within 10 feet ... DC 19 Dexterity saving throw or take 13 (2d6 + 6) bludgeoning damage and be knocked prone. The dragon can then fly up to half its flying speed."
lairIntro: "On initiative count 20 (losing initiative ties), the dragon takes a lair action to cause one of the following effects; the dragon can't use the same effect two rounds in a row:"
lair:
  - name: "Sumpwater Surge"
    text: "The dragon calls up the black standing water of the drowned deep-roads ..."  # NO timing prefix — the lead lives in lairIntro
  # ... Cavefly Swarm, Mantle of the Dead Hold ...
regionalEffects:
  - name: "Fouled Waters"
    text: "Water sources within 1 mile of the lair are supernaturally fouled ..."
  - name: "Drowned Murk"
    text: "Fog lightly obscures the land within 6 miles of the lair ... Should the dragon die, these regional effects fade over the course of 1d10 days."
```

(The full file in this directory carries every action, legendary, lair, and regional-effect entry —
read it end-to-end as the canonical template.)

### Spellcasting & Innate Spellcasting

There is **no spellcasting schema field**. A spellcaster (whether Spellcasting or Innate Spellcasting)
is authored as a single `traits` entry — a `{ name, text }` — like every other feature. The spell list
is markdown inside `text`.

> ⚠️ **The lint does NOT validate spell save DC or spell attack bonus.** They are free text. By the
> rules, **spell save DC = `8 + PB + abilityMod`** and **spell attack bonus = `PB + abilityMod`** (PB
> is derived from `cr`; `abilityMod` is the casting ability's modifier). Compute them by hand and
> double-check — a wrong DC will ship silently.

Innate Spellcasting (an at-will / N-per-day list keyed by frequency):

```yaml
traits:
  - name: "Innate Spellcasting"
    text: |
      The dragon's innate spellcasting ability is Charisma (spell save DC 16, +8 to hit with spell
      attacks). It can innately cast the following spells, requiring no material components:

      - At will: *detect magic*, *fog cloud*
      - 3/day each: *darkness*, *water breathing*
      - 1/day: *contagion*
```

Leveled Spellcasting (a class-style caster) follows the same shape — open with the
`is an Nth-level spellcaster … spell save DC X, +Y to hit` line, then a markdown list of slots and
spells by level. For a *concentration*/at-will note, keep it in the prose.

### More worked snippets (the long tail)

The common shapes beyond the legendary solo. Illustrative (not files in this directory).

**A low-CR minion with a Reaction** (CR 1/4 — note the **decimal `cr`** and the `reactions` entry):

```yaml
id: ridge-sentry-dnd5e
system: dnd5e
variant: standard
label: "Ridge Sentry"
subtitle: "Medium humanoid (guard), lawful neutral"
defense: { ac: 16, acSource: "chain shirt, shield", hp: 11, hitDice: "2d8 + 2", speed: { walk: 30 } }
abilities: { str: 13, dex: 12, con: 12, int: 10, wis: 11, cha: 10 }
skills: { perception: 2 }
senses: { passivePerception: 12 }
languages: ["Common"]
cr: 0.25                       # CR 1/4 → 50 XP, PB +2
actions:
  - name: "Spear"
    text: "*Melee or Ranged Weapon Attack:* +3 to hit, reach 5 ft. or range 20/60 ft., one target. *Hit:* 4 (1d6 + 1) piercing damage."
reactions:
  - name: "Parry"
    text: "The sentry adds 2 to its AC against one melee attack that would hit it. To do so, the sentry must see the attacker and be wielding a melee weapon."
```

**A swarm** (the Swarm trait + the standard swarm condition-immunity set; resistances comma-combined):

```yaml
id: cavefly-swarm-dnd5e
system: dnd5e
variant: standard
label: "Swarm of Caveflies"
subtitle: "Medium swarm of Tiny beasts, unaligned"
defense: { ac: 12, hp: 22, hitDice: "5d8", speed: { walk: 5, fly: 30 } }
abilities: { str: 3, dex: 13, con: 10, int: 1, wis: 7, cha: 1 }
damageResistances:
  - "bludgeoning, piercing, slashing"
conditionImmunities:
  - "charmed"
  - "frightened"
  - "grappled"
  - "paralyzed"
  - "petrified"
  - "prone"
  - "restrained"
  - "stunned"
senses: { blindsight: 10, passivePerception: 8 }
cr: 0.5                        # CR 1/2 → 100 XP, PB +2
traits:
  - name: "Swarm"
    text: "The swarm can occupy another creature's space and vice versa, and can move through any opening large enough for a Tiny insect. The swarm can't regain hit points or gain temporary hit points."
actions:
  - name: "Bites"
    text: "*Melee Weapon Attack:* +3 to hit, reach 0 ft., one creature in the swarm's space. *Hit:* 7 (2d6) piercing damage, or 3 (1d6) if the swarm has half its hit points or fewer."
```

---

## Entity frontmatter — `role:` + `statblocks:`

On each entity that has stats, add exactly two top-level frontmatter keys. **Do not** alter the lore
body or other frontmatter; `role` and `statblocks` are reserved keys the build reads.

### `role:` — the always-present Neutral descriptor

A single value from the **closed enum** below. It is intrinsic to the monster and resolves **without
loading any system block** — the Neutral reader view (no statblock shown) still renders a role chip.

```
brute | skirmisher | artillery | controller | lurker | leader | soldier | minion
```

### `statblocks:` — lightweight refs (NOT the full block)

A list of `{ id, system, label, cr? }` (pf2e will use `level?` instead of `cr`). Order is
preserved → it is the **variant-switcher order** in the reader. `label` here is the *variant* label
shown in the switcher (e.g. `"Standard"`, `"Storm-fed"`); it may differ from the statblock file's
`label`.

**The statblock file is canonical.** The ref's `system` and `cr` are display/consistency hints —
they do **not** drive behavior (grouping is by the block's `system`; the card shows the block's
`cr`). The build **validates them for consistency**: if a ref's `cr` or `system` disagrees with the
resolved block, it emits a `[statlint]` warn. Keep them in sync, or bump the block (the source of
truth) — don't rely on the ref to change a displayed number.

**Case 1 — multiple variants of one monster** (`creature-galebound.md`):

```yaml
role: skirmisher
statblocks:
  - { id: galebound-dnd5e-standard, system: dnd5e, label: "Standard",  cr: 2 }
  - { id: galebound-dnd5e-storm,    system: dnd5e, label: "Storm-fed", cr: 5 }
```

**Case 2 — many entities sharing one block** (`creature-rothogomos.md` **and**
`creature-tepheranos.md`, identical ref):

```yaml
role: lurker
statblocks:
  - { id: black-dragon-dnd5e, system: dnd5e, label: "Black Dragon", cr: 14 }
```

---

## Many-to-many linkage (how a shared block works)

Linkage is **many-to-many** and lives only in entity frontmatter (entity → statblock `id`). A
statblock file declares **no owner**.

- One entity may list **many** statblocks (variants and, later, multiple systems).
- One statblock `id` may be referenced by **many** entities (a shared "black dragon" block reused by
  several specific dragons).

The build computes the **reverse** automatically: for each block, the set of entities that reference
it, minus self, is attached to that entity's resolved copy as `alsoUsedBy: EntityRef[]`. The reader
renders it as an "Also represents: …" cross-link. You author the forward ref only — never maintain
the reverse by hand. (For `black-dragon-dnd5e`, rothogomos's resolved copy gets
`alsoUsedBy: [tepheranos]` and vice-versa.)

---

## Validation lint

The lint is **warn-only** — it never fails the build or gates anything. Aim for **0 warnings**; a
warning means an authored number drifted.

```bash
node scripts/codex.mts report statlint            # standalone: { ok, warnings, findings[] }, exit 0 always
node scripts/codex.mts report statlint --strict   # CI gate: exit 1 when warnings > 0 (default stays exit 0)
node scripts/build-codex.mts                      # also prints visible [statlint] WARN lines during build
```

The **build path never gates** on stat warnings (locked decision); `report statlint` is exit-0 by
default. The `--strict` flag is for the writer effort's CI — it exits non-zero when any warning
exists so a bad number can't merge unnoticed.

### What it enforces (every authored number must be internally consistent)

- **Required-field presence (B1/H1):** `system`, `variant`, `label`, `defense` (+ `defense.ac` /
  `defense.hp` / `defense.speed`), `abilities`, and `cr` must all be present — a missing one warns
  **by name** (block id + field), backing the schema's *Req? yes* column. A missing field also makes
  the dependent arithmetic check **skip** rather than dereference, so the lint **never throws and
  never fails the build** even on a half-written block.
- **Ability modifier** = `floor((score − 10) / 2)`.
- **Proficiency bonus** is derived from `cr` (table below) — you don't author it.
- **Saves:** each `saves[x]` must equal `mod(x)` **or** `mod(x) + PB` (we don't author a proficiency
  list, so the lint accepts either — it catches arithmetic drift). Omit non-proficient saves.
- **Skills:** each `skills[s]` must equal `mod(governing ability)`, `mod + PB` (proficient), or
  `mod + 2·PB` (expertise). Governing ability follows 5e (perception/insight→wis, stealth→dex, …).
- **HP vs hit dice:** for `hitDice` = `"NdS + F"`, average = `N·((S+1)/2) + F`. `hp` must match that
  average (within ~1, for the `dieAvg` rounding). Additionally the flat `F` should equal
  `conMod · N`. Warn on mismatch.
- **CR resolvable:** `cr` must be in the CR→XP table; the build emits the derived `xp`.

- **passive Perception** (`senses.passivePerception`) must equal `10 + (skills.perception ?? wisMod)`.
  Warn on mismatch.
- **legendaryCount** must be set whenever `legendary` actions are present (else the card defaults to
  "can take 3"). Warn when missing.

The `flat ≈ conMod·N` hit-dice check is an **advisory secondary note** (the SRD average-HP
convention), distinct from the hard `hp ≈ average` check — a legit SRD block can carry a printed
flat that differs, so treat it as a soft hint, not an error.

### CR → XP

Fractional CRs show their **decimal form** — that is the value you author (`cr: 0.125`, not `cr: 1/8`).

| CR | XP | CR | XP | CR | XP |
|----|-----|----|------|----|-------|
| 0 | 10 | 8 | 3900 | 19 | 22000 |
| 1/8 (0.125) | 25 | 9 | 5000 | 20 | 25000 |
| 1/4 (0.25) | 50 | 10 | 5900 | 21 | 33000 |
| 1/2 (0.5) | 100 | 11 | 7200 | 22 | 41000 |
| 1 | 200 | 12 | 8400 | 23 | 50000 |
| 2 | 450 | 13 | 10000 | 24 | 62000 |
| 3 | 700 | 14 | 11500 | 25 | 75000 |
| 4 | 1100 | 15 | 13000 | 26 | 90000 |
| 5 | 1800 | 16 | 15000 | 27 | 105000 |
| 6 | 2300 | 17 | 18000 | 28 | 120000 |
| 7 | 2900 | 18 | 20000 | 29 | 135000 |
|   |     |    |      | 30 | 155000 |

### CR → Proficiency Bonus

| CR range | PB |
|----------|-----|
| 0–4 | +2 |
| 5–8 | +3 |
| 9–12 | +4 |
| 13–16 | +5 |
| 17–20 | +6 |
| 21–24 | +7 |
| 25–28 | +8 |
| 29–30 | +9 |

---

## Sourcing & reflavoring (5e fidelity)

Base statblocks on **SRD 5.1 analogs** and reflavor to Alaria — SRD 5.1 is CC-BY-4.0, so reuse with
reflavoring is fine. Author fresh only when the monster is genuinely novel, and author **lazily**
(only monsters that actually appear in adventures / the bestiary). Keep a **shared** block (one
referenced by several entities) generic to its kind; put the entity-specific flavor in the lore body,
not the shared block.
