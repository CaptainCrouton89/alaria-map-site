# Alaria Bestiary — Method & Taxonomy (the writer army's quality contract)

This is THE bar. Read it end-to-end before writing a single creature. It is the shared contract for every writer child on the ~500-creature effort: what to make, where to aim it, how to write it, how to stat it, and what disqualifies it. Quality ceiling is a Monster Manual, not a slop pile. If a creature does not clear the ANTI-SLOP BAR below, it does not ship.

Repo: `/Users/silasrhyneer/Code/alaria-map-site`. Entities: `content/codex/entities/creature-<slug>.md`. Statblocks: `content/codex/stats/<id>.yaml`.

## Reference docs (read / grep these — do NOT re-survey)

- Canon invariants (consult before ANY cosmological/planar/strand/death claim): `docs/worldbuilding/world-systems-invariants.md`
- Lore style (authoritative voice standard): `docs/worldbuilding/lore-style-guide.md`
- Entity-file + edge rules: `.claude/rules/entity-files.md`, `.claude/rules/entity-relations.md`; per-type guidance auto-loads from `.pi/rules/creature.md`
- Statblock contract (read end-to-end before statting): `content/codex/stats/README.md`; templates `content/codex/stats/black-dragon-dnd5e.yaml`, `galebound-dnd5e-standard.yaml`, `galebound-dnd5e-storm.yaml`
- BIOME steer (where to aim): `context/biome-coverage-survey.md`
- BESTIARY catalog + DEDUP index + voice cheat-sheet: `context/bestiary-catalog-dedup.md`
- COSMOLOGY + CULTURE seeds (1351 lines, 185KB — grep targeted clusters, never ingest whole): `context/cosmology-culture-seeds.md`
- Live lore models to read in full before writing: `content/codex/entities/creature-cinderbound.md`, `creature-hourbound.md`, `creature-galebound.md`, `creature-ice-wyrms.md`. (ice-wyrms/kanzekill use the OLD bold style — copy their structure and grounding, NOT their boldface.)

---

## 1. THE ANTI-SLOP BAR (the heart — every creature must clear all of it)

A creature ships only if it has all of these. Miss one and it is filler; cut or rebuild it.

1. **A distinct hook in one sentence.** What is the single wrong/dangerous/strange thing this creature is? If the hook could describe three other entries, it fails. The blurb (≤25 words) is this sentence.
2. **Ecological logic.** What does it eat, what eats it, what it does to people, what people do back. It sits in a food web — it is not "a thing that exists to be fought." Prey feed the apex predators that already exist; scavengers clean up after them; name the link.
3. **A reason it exists HERE.** Tie it to a specific named place (with id) or a specific cosmological condition. "Why this biome / this leyline / this daemon / this event and nowhere else?" must have an answer in the text. Endemism is good (Ve's isolation justifies many endemics); generic global fauna is weak.
4. **Canon-consistent placement.** Every planar/strand/death/magic-source claim checks out against `world-systems-invariants.md`. Conflicts go in `<!-- author-notes -->`, never papered over. Respect the 28 daemon-gate defer flags in the cosmology doc — do NOT author downstream of the deferred daemon-lineage mechanic.
5. **No two samey.** Collision-check name AND concept against the DEDUP index before writing. Two oozes must differ in more than color. The death-residue and the "what it reaches for" must be distinct from neighbors.
6. **Voice compliance** (§5): no boldface, straight quotes, no rule-of-three, no AI-vocab, burstiness, definitional opening, mysteries answered in author-notes.
7. **A validated statblock** (§6) that expresses the fiction. CR feels right for the lore. The numbers lint clean. A lore-only creature is incomplete.
8. **Edges** (§7): at least one outward edge tying it into canon (attunedTo / originatedIn / createdBy / participatedIn / worships), authored one-direction on the new file.

The single best diagnostic: **does this entry hand a GM a live lever they can pull this session?** A predator that closes a trade route, a harvested material with a body count, a behavior that changed and no one knows why, a haunt that destroying only makes worse. If not, raise the bar until it does.

---

## 2. BIOME / REGION COVERAGE MATRIX (aim the bulk at the THIN biomes)

The existing bestiary is dragon-heavy and biome-poor: ~120-130 true distinct fauna, concentrated in the frozen north, jungles, and undead. Four-fifths of Alaria — water, sand, grass, swamp, the slab-underside — is empty. **Stop adding dragons and northern ice-beasts.** Soft target counts toward ~500 (a weighting, not a quota); each row names anchor places (with ids) that beg for signature fauna and have none.

| Priority | Biome | Target | Aim at (named places w/ ids) | Needs |
|---|---|---|---|---|
| 1 | Open ocean / coastal / abyssal / reef | ~90 | Sea of Fools `manual-mph53941-93a8z`, Slumber Deep `3126`, Alrock Ocean `6`, Shattered Sea `4166`, Gindrik Sea `3177`, Tarkhon Strait `2460`, Dragon's Teeth `4208`, Frozen Sea `4116`, reefs of Greenwater `4363`/Starfish `3454` | pelagic predators, reef swarms, abyssal/trench horrors, coral-symbiotes, leviathans, coastal ambushers, chokepoint predators |
| 2 | Hot desert / dune sea / badlands | ~65 | Sandreach `3662`, Dunes of Kunagi `2651`, Luquihn `3689`, Piktiniti `1114`, Wastes of Al G'hesh `manual-mpkmfw20-zmzyd` (necropolis dunes), Dunes of Evioli `108`, Kazül `652`, Sequestria `3674` | dune-burrowers, sand-swimmers, heat-leeches, mirage-predators, scavengers, salt/necropolis fauna |
| 3 | Steppe / plains / savanna / grassland | ~65 | Azawahasi `440`, Silwyn `2817`, Shiverplains `759`, Steppe of Aziirn `1141`, Rakite `3604`, Ta Minn `801`, Edari `129`, centaur plains by Lyagnadarr `3835` | herd megafauna, pack hunters, ambush grass-stalkers, burrowing colony beasts, raptor analogues |
| 4 | Swamp / marsh / bog / fen | ~55 | Plenjorn `993` (states `1022`/`1036`/`1150`; scholar Vraxuni owns its ecology), Phirexes `3087`, Nashua `2921` (toxic), Shykasas `3300` (saltwater), Ogzwad `3104`, Lethos `3250` | disease-vectors, gas/rot horrors, ambush amphibians, drowning-lure fae, parasitic swarms |
| 5 | Phlethageros / Wastes / Zylogmus (slab underside) | ~40 | The Wastes `region-the-wastes`, Zylogmus Eternus `region-zylogmus-eternus`, Phlethageros `plane-phlethageros`, Stalactites of Geth environs | radiation-chimerae, lava-sky fliers, gravity-inverted hunters, megadungeon ambush-predators, lesser demons under Volganor (body text PROMISES these and they don't exist) |
| 6 | Volcanic / fire / ash | ~30 | Ember Isles `4210`, Smokestack `4445`, Pelaria `4418`, Strymün `3314`, Aknimchuk `1361`, Crags of Geth `591` | lava-dwellers, ash-revenants, obsidian fauna, sulfur-vent ecosystems |
| 7 | Malstaris + Astral (whole planes, thin) | ~30 | Malstaris `plane-malstaris` (Breakneck Canyons, Black Citadel; "Mind Fiends"/"Voids" named, unwritten), Astral `plane-astral-plane`/`plane-astral-currents` | astral-current predators, buoyant-stone grazers, Aurus-light fauna, sky-trade hazards, shadow-plane denizens |
| 8 | Subterranean / Underrealms | ~25 | Caves of Nykthos `916`, Dwexes underground river, Mez `nation-mez`, Argysis `918`, Emphathum deep | sunless ecosystems, cave-oozes, blind hunters, deep-seam fauna |
| 9 | Sun-forsaken SOUTH / far-south frozen | ~20 | Sun-Forsaken South `region-sun-forsaken-south`, Venalthier `4085`, Dragon's Spine `2201`, Pale Peaks `2298` | south-polar relict megafauna, glacier-ruin guardians (the NORTH is dense — only the south is open) |
| 10 | Temperate forest | ~20 | M'Svyla `1623`, Iylovia `607`, Cherry Blossom Valley `2869`, Ryunimir `1179`, Wildwood `1195` | fae-haunted woods fauna, monster-groves, mobile flora |
| 11 | Elemental Planes (leyline-gated) | ~15 | `plane-elemental-planes` (9-layer stack) | wild elementals/constructs for the uncovered elements — niche, leyline-gated |
| 12 | Celestia (belief-shaped) | ~10 | `plane-celestia` | belief-born / mirror-twin entities — sparingly |
| — | Mountain/alpine, The Skies, tropical jungle, frozen NORTH | ~10 each | (SATURATED or medium) | only a SHARP new angle — prey/scavenger/fungal/parasite is the way in, not another apex dragon |

**Ve continent (`region-ve` / `1`) is isolated** → it justifies many endemics; lean on it for "exists only here." Use `culture/originatedIn` to anchor an endemic to its home region.

---

## 3. MONSTER-TYPE NICHE SPREAD (aim at the EMPTY rows first)

Saturated (avoid unless a genuinely new angle): dragons, undead/death-strand, the element-bound "-bound" haunts (cinder/gale/heft/hour/frost), classic giants. The EMPTY and THIN rows below are the highest-value targets. Soft targets toward ~500.

| Status | Niche | Target | Notes |
|---|---|---|---|
| EMPTY | Ooze / slime / jelly | ~25 | ZERO exist. Acid-digesters, leyline-coagulate, swamp-sludge that remembers, abyssal gel, cave-ooze. Make each differ in feeding + residue, not color. |
| EMPTY | Fungal / spore / mycelial | ~25 | ZERO exist. Spore-puppeteers, mycelial network minds, fruiting-body colonies, rot-gardens, cordyceps-analogues that re-animate. |
| EMPTY | Daemon-spawned beast (`origin/createdBy` → a daemon id) | ~40 | ZERO despite 140 daemons. A beast a daemon made/shed/cursed-into-being. Pick a daemon from the roster (cosmology doc Part B), tie its domain to the beast's nature. The single richest untouched hook. |
| THIN | Prey / herd / ambient / ordinary animals (bottom of food chain) | ~60 | The world is nearly all monsters and lacks the base of the food web. These feed the existing apex predators — name that link. A herd, a burrower colony, a reef-grazer, a carrion-bird, a pack-prey. NOT every one needs cosmology; ecological logic alone can carry a footnote-weight beast. |
| THIN | Scavenger / carrion | ~25 | Barely 2 exist. Carrion-ecology is wide open across every biome. |
| THIN→EMPTY | Wild elementals + bound-haunts for UNCOVERED elements | ~40 | Wild elementals done: earth/air/void/water. MISSING wild: **Fire, Force, Time, Light, Lightning, Dark.** Bound-haunts done: fire/air/force/time/water. MISSING bound: **earth, void (only the-unmade singleton), dark, light, lightning.** The death-residue framework (§5) is reusable. Also the 3×9 grid empties + the spirit/true-name strand (name-eaters, name-keepers) — see §4. |
| THIN | Subterranean / vermin / insectoid / swarm | ~30 | All footnote stubs today. Expand to developed; surround with prey/predator. |
| THIN | Demon / planar-intruder | ~20 | Mostly footnote (volganor, plathk, red-devils, celestial-ripper). The Wastes/Malstaris want lesser ranks. |
| THIN | Construct / clockwork / golem | ~15 | Only elemental-knight developed. Gnome aether-tech (mechwurm line), ruin-guardians, bound-fragment war-machines. |
| THIN | Mind / dream / psychic | ~15 | Only issoroth developed. Psywinds-touched, dream-predators, thought-parasites. |
| THIN | Plant — carnivorous / mobile flora | ~15 | Only ents. Lure-flora, ambush-vines, drifting seed-predators. |
| THIN | Pure-flyer ecology | ~15 | Aerial is draconic+fae heavy; ordinary sky fauna thin. |
| OK | Apex predator (non-ape: big-cat/wolf/reptile), aberration/cosmic horror, megafauna | ~35 | Room for bespoke ones with a fresh angle. |

### The 3×9 grid (cosmology KEYSTONE — high value, see cosmology doc Part A)

The 5 existing bound-undead reveal a 3×9 matrix: **(native / affinity-overlay / strand-bound) × the 9 Elemental Planes**. Most cells are EMPTY. This is a structured generator: pick an element × a death-relationship and the residue logic writes itself by contrast. Seeds the 4 missing strand-bound (Earth/Light/Dark/Void + true-Water), leyline-native fauna, convergence-chimerae (two leylines crossing), and the three death-strands — especially the wide-open **spirit/true-name strand**: name-eaters (devour the spirit so the dead cannot persist in Celestia), name-keepers (hold a true name to keep something un-dead). Grep the cosmology doc for `grid`, `bound`, `true-name`, `name-eater` clusters.

---

## 4. COSMOLOGICAL TIE-IN FAMILIES (scout-3 Part A — grep the seed doc for the cluster)

Eight families seed cosmologically-grounded creatures. Grep `cosmology-culture-seeds.md` for the named cluster rather than ingesting it. Use these to earn DEPTH (multi-section ★ entries); a footnote prey-beast needs only ecology.

1. **Bound-undead 3×9 grid** (above) — the keystone generator.
2. **Leyline-native fauna** — beasts born where a magic source bleeds through a leyline (Kethic/Elemental); attune with `cosmology/attunedTo` → the magic source.
3. **Convergence-chimerae** — where two leylines cross (e.g. Force+Void at Lady's lair); hybrid physics.
4. **Three death-strands** — soul→Astral (Aurus), shadow→Malstaris (Nydus), spirit→Celestia (lasts only while the true name is remembered). The spirit/true-name strand is wide open.
5. **Plane-crossers** — Faesummer/Shadowrift spillover, Celestia mirror-twins, Wastes/Zylogmus underside denizens; use `cosmology/inhabits` → the plane.
6. **Magic-source beasts** — creatures embodying Deoric (life-cost) / Psywinds (thought) / Faesong (emotion/harmony) / Kethic (caster-emotion via Elemental Planes).
7. **Daemon prayer-economy parasites** — tithe-leeches (steal the life-tithe), blood-altar carrion, dead-god residue, miracle-scar fauna. Ties to the worship economy without invoking the deferred daemon-lineage mechanic.
8. **Titan-corpse / raw-Ezz spawn + sun/moon relict wildlife** — beasts birthed from a titan's body, raw Ezz substrate, or sun/moon relics.

**Canon spine (consult invariants before claiming):** Azus(order/Deoric)+Melera(chaos/Faesong)→Ezz substrate; Melera imprisoned, Ezz Rift 12 Mya. Bryn = spotlight-sun (NOT a daemon); poles cold because the warmth-band never reaches them; seasons variable-length. Daemons live in Celestia on a prayer/life-tithe economy. **Golden-Age daemons died in the God War / Long Winter (~75,000 ya); any "N years since the daemon died" figure in body text is computed from now = 3376 SD (≈75,000 years after that death), never guessed** — the pilot's murrain-hound shipped a stale "twenty thousand years" while welldredge correctly says "seventy thousand" for the same event. Do NOT author downstream of the DEFERRED daemon-lineage mechanic (28 flags in the seed doc).

---

## 5. VOICE — house style (these are what graders flag; non-negotiable)

The live model is the element-being wave (cinderbound, hourbound, galebound, heftbound, shades, specters, wights). Read 2-3 in full before writing. ice-wyrms/kanzekill predate the no-bold rule — copy their grounding, NOT their boldface.

### Hard formatting rules
- **NO BOLDFACE anywhere.** Not section lead-ins, not first-use terms, not proper nouns.
- **Straight quotes only** (`"`). No curly quotes, no emoji.
- **Headers `###`/`####` only, sentence-case** ("When one is destroyed," not Title Case). Body opens at `###`.
- **No rule-of-three.** Tidy triads ("X, Y, and Z") are the #1 machine tell. Use one example or two, or break symmetry with a fourth. Watch triple parallel clauses, not just triple nouns.
- **No AI-vocab:** delve, tapestry, intricate, testament, vibrant, landscape (abstract), showcase, underscore, foster, garner, interplay, crucial, enduring, enhance, highlight, pivotal. No "serves as"/"stands as" (write "is"/"has"). No "not just X but Y." Max one em-dash per sentence.
- **No copula-avoidance.** Use "is"/"has" directly.
- **No "scholars believe/note"** or unnamed-collective hedges. Assert directly. Scholar attribution is approval-gated — do NOT invent it (leave quest-giver NPCs unnamed, as cinderbound's hooks do).
- **Third person; present tense for standing facts, past for history.** No first person, no editorializing.

### Burstiness (the headline rule)
Vary sentence length hard. Short declarative. Then a long one that winds through a subordinate clause, circles back, picks up a qualifier before it lands. A fragment. The gear-change is the point — uniform subject-verb-object sentences are the primary machine signal.

### The opening
A definitional first sentence stating what the thing IS and its core wrongness, immediately — no warm-up. Then the cosmological/ecological hook before description. The blurb usually seeds the opening line. (Cinderbound: "The Cinderbound are what the World Fire made of the people who stood closest to it when the Yolus seam tore.")

### The signature moves (use where the creature earns depth — NOT a fixed template every creature fills)
- **"What it leaves behind when it dies" is OPTIONAL, and the default is to SKIP it.** The CTO is explicit: *"I don't necessarily ALWAYS want a 'what it leaves behind' section if it doesn't make sense for that monster."* Write a death-residue section ONLY when the residue is BOTH (a) findable / mechanically distinct AND (b) a live GM lever — a remnant a faction wants, a contagion you must burn rather than bury, a press-stone with a face in it. It is FORBIDDEN on footnote/minor-weight creatures. If the honest answer is "an ordinary carcass" or "it drifts away on the current," do NOT give it a section — say it in one clause and move on. The pilot turned this optional move into a near-universal closer (16 of 18 standard entries), stretching it onto creatures that just sink, just drift, or just carry their dead off; across 500, a residue section on every entry is the single biggest monotony risk. When the creature DOES earn one, define the residue by CONTRAST with how a neighbor ends — but obey the two rules below on HOW.
  - The legible axis (when it applies): element-native dissolves and leaves NOTHING; affinity-overlay dies a normal death (three strands take their roads); element-bound dies AMBIGUOUSLY, leaving a distinct REMNANT. A new creature's residue must be DISTINCT from every neighbor's, stated in prose.
  - **BAN the bound-family litany.** Do NOT define a residue by reciting the cinderbound-leaves-heat / galebound-scatters-on-the-wind / heftbound-goes-off-in-a-concussion / lodebound-leaves-a-stone comparison list. That four-item recitation is banned — it appeared verbatim in 5 of the 20 pilot creatures and reads as a single recognizable paragraph shape. If a contrast genuinely sharpens the residue, contrast against exactly ONE named neighbor, once. The full bound-family recitation may appear in at most ONE creature per batch.
- **Rotate the "not undead" disclaimer.** "It is not undead / no necromancer reads it / turning it does nothing / no road runs beneath it" is canon-hygiene, not a lead. State it ONCE, briefly, NEVER as the opening move, and vary the wording every time — it hardened into a repeated lead rhythm across 5 pilot creatures.
- **"Laying them to rest"** — a real, knowable cure/resolution. Mysteries MUST have answers; the hidden answer goes in `<!-- author-notes -->`.
- **Hooks** — 3-4 under `### Hooks`, each an *italic title.* (period inside the italics, NOT bold) then 2-4 sentences pointing outward to a faction/person/decision a GM can pull.
- **Lore-complication** (for load-bearing cluster entries, not footnotes): state a rule, then invert it with a grounded, named exception; leave the tension unresolved. Depth comes from contradiction, not accumulation.

### Length by importance
Footnote prey/ambient species = 2-3 tight sentences, no headers. A cosmologically-grounded species or a campaign-hook singleton = multi-section depth (★ entries run 40-100 lines). Earn each section; two paragraphs with one live hook beat four padded sections. Don't restate a place's lore inside the creature — point outward via edges.

---

## 6. STATBLOCK — authoring contract (UNLOCKED, final; every creature gets one)

Author against `content/codex/stats/README.md` (read end-to-end). One statblock per file at `content/codex/stats/<id>.yaml`, **filename MUST equal the `id` inside**. Convention: `<creature>-<system>-<variant>`, e.g. `dune-leech-dnd5e-standard` (a single-variant block may drop the variant, like `black-dragon-dnd5e`). Base on SRD-5.1 analogs and reflavor; author fresh only when genuinely novel. Pure YAML, no `---` fences.

### Required fields (lint warns by name if missing)
`id`, `system: dnd5e`, `variant`, `label`, `defense` (+ `defense.ac`, `defense.hp`, `defense.speed`), `abilities` (all six), `cr`. Strongly recommended: `subtitle` (the 5e size/type/alignment line), `defense.hitDice` (drives the HP lint), `senses.passivePerception`.

### Skeleton (copy a template, adapt)
```yaml
id: <creature>-dnd5e-standard
system: dnd5e
variant: standard
label: "<Card Name>"
subtitle: "<Size type (subtype), alignment>"
defense:
  ac: <n>
  acSource: "<natural armor / etc.>"
  hp: <avg>
  hitDice: "<NdS + F>"
  speed: { walk: <n>, swim: <n>, burrow: <n> }   # author walk explicitly for a walker
abilities: { str: <n>, dex: <n>, con: <n>, int: <n>, wis: <n>, cha: <n> }
saves: { con: <n> }            # only proficient saves; final bonuses; lint-checked
skills: { perception: <n> }    # final bonuses; lint-checked
damageResistances:
  - "bludgeoning, piercing, and slashing from nonmagical attacks"   # canonical phrase VERBATIM
conditionImmunities: ["poisoned", "prone"]    # one condition per element
senses: { darkvision: 60, passivePerception: <10 + perception or wisMod> }
languages: ["—"]
cr: <decimal for fractions: 0.125 / 0.25 / 0.5>
traits:
  - { name: "<Trait>", text: "<freeform markdown; *italics* allowed>" }
actions:
  - { name: "Multiattack", text: "..." }        # Multiattack FIRST by convention
  - { name: "Bite", text: "*Melee Weapon Attack:* +<n> to hit, reach 5 ft., one target. *Hit:* <avg> (<NdS + mod>) piercing damage." }
# bonusActions / reactions / legendary / lair — OMIT entirely if empty (no empty arrays)
# legendary requires legendaryCount; lair pairs with lairIntro + regionalEffects (canon for legendary lair monsters)
```

### Compute by hand — the lint does NOT check these
- **Ability mod** = `floor((score − 10) / 2)`.
- **Saves/skills** = mod (+PB if proficient; +2·PB for skill expertise). PB derived from CR (README table): CR 0-4→+2, 5-8→+3, 9-12→+4, 13-16→+5, 17-20→+6, 21-24→+7, 25-28→+8, 29-30→+9.
- **HP** must ≈ hitDice average: `N·((S+1)/2) + F`, and the flat `F` should ≈ `conMod·N`.
- **passivePerception** must = `10 + (skills.perception ?? wisMod)`.
- **Spell save DC** = `8 + PB + abilityMod`; **spell attack** = `PB + abilityMod` (free text, lint blind — get these right). Spellcasting/Innate Spellcasting is authored as ONE `traits` entry with a markdown spell list — there is no spellcasting field.
- **CR feel:** pick CR from the fiction first, then build to it. Prey/ambient/minion = CR 0–1; common predator/swarm = CR 1/4–2; regional threat = CR 3–7; major horror/apex = CR 8–13; legendary singleton/leviathan/plane-lord = CR 14+ (legendary + lair + regional effects).

### Array formatting (pinned in README — match verbatim)
- Damage arrays join with `; `, condition arrays with `, `. **One clause per array element; comma-combine plain damage types inside one element** (`["lightning, thunder"]` not `["lightning","thunder"]`).
- The nonmagical phrase is exactly **"bludgeoning, piercing, and slashing from nonmagical attacks"**.
- Encode recharge in the action name (`Acid Breath (Recharge 5–6)`), legendary cost in its name (`Wing Attack (Costs 2 Actions)`).

### Frontmatter refs (on the entity file)
Add exactly two top-level keys to the creature frontmatter (do not copy the block in):
```yaml
role: <brute|skirmisher|artillery|controller|lurker|leader|soldier|minion>   # closed enum of 8; intrinsic; NOT inside the statblock
statblocks:
  - { id: <creature>-dnd5e-standard, system: dnd5e, label: "Standard", cr: <n> }
```
Keep the ref `cr`/`system` in sync with the block (the block is canonical; mismatch warns). Variants → multiple list entries in switcher order (see galebound's pair).

### Gate (run before reporting — target clean)
```bash
node scripts/codex.mts report statlint --strict   # 0 warnings (exit 1 on any)
node scripts/build-codex.mts                       # exit 0
node scripts/codex.mts report lint                 # errors: 0 (warnings non-gating)
```

---

## 7. EDGES (tie every creature into canon; one direction only)

Author edges in the new file's `relations` frontmatter, pointing OUT to existing entities. `target` is always an `id`, never a name. Reverse computes at build — never author both ends. **Do NOT use `culture/inhabitedBy`** (that is authored on the PLACE, which we cannot edit). Creature-relevant outward edges:

- `cosmology/attunedTo` → a magic source / plane (leyline- or plane-native beasts). e.g. `{ rel: cosmology, kind: attunedTo, target: "magic-fire" }`
- `cosmology/inhabits` → a plane (plane-dwellers).
- `culture/originatedIn` → a region/place of geographic origin (endemics).
- `origin/createdBy` → a daemon/creator id (crafted or daemon-spawned beasts) — e.g. `{ rel: origin, kind: createdBy, target: "daemon-ozravak" }`. Look up the daemon's frontmatter `id` first (`grep -rl "Ozravak" content/codex/entities/`).
- `history/participatedIn` → an event/era (creatures made by or present at a cataclysm).
- `culture/worships` → a daemon (beasts in a worship relation).

Verify every `target` id exists before committing (a dangling target is a lint error). Resolve name→id via `grep -rl "<Name>" content/codex/entities/` then read the frontmatter `id:`.

---

## 8. DEDUP DISCIPLINE (no collisions, no sameyness)

1. **Collision-check name AND concept** in the DEDUP index (`bestiary-catalog-dedup.md` §4) before writing. If it exists, pick another or extend the existing entry. **When a near-neighbor exists, retire it with an explicit "what it is NOT" paragraph in the body** — name the neighbor and state the axis of difference in prose (sandshroud hunts MASS where the Kunagi sand wurm hunts rhythm; the cisternback is a water-hump herd, not the Desert Mammoth). This is REQUIRED wherever a reader could mistake the new creature for an existing one — it is the standard, auditable way to prove a non-collision.
2. **Avoid reserved naming patterns:** the `-bound` suffix (reserved for element-bound haunts — only coin one for a genuine bound-haunt of an open element); daemon-title style "The [X]-er/Witness/Lender/Blesser"; "[Name] the [Adjective]" dragon epithets (overused); the onomastic clusters `Ix'-`, `Vr-/Kr-/-okh/-akh` (orc/goblin/lizardfolk), `-eth/-óth/-úneth` (Golden-Age daemons). Coined names get a `grep -rli "<name>" content/codex/entities/` collision check before commit. **Compound-head diversity:** add the compound HEAD a coinage ends on — `-hound`, `-back`, `-wade`, `-wake`, `-maw`, `-kin` — to this reserved check. At most ONE creature per batch may use any single head, and `grep -rli "<head>" content/codex/entities/` the corpus before coining it (the pilot shipped three `-hound` coinages plus a "Hollow Hound" folk-name in one batch).
3. **Across a batch, vary the axes:** no two creatures share hook + residue + role + CR band. A batch of five must span biomes, niches, CR bands, and roles — not five brutes in one swamp.
4. **Onomastics:** if the creature belongs to a named race/culture with a sheet in `docs/worldbuilding/onomastics/`, match it exactly; do not blend families. Flag provisional coinages in author-notes.
5. **Food-web cross-referencing (required within a biome cluster).** When a batch shares a biome, the new creatures must name their links to each other and to the existing fauna — what eats what, what scavenges whose kills, which apex the prey feeds. The pilot's ocean four (sweetgill grazes → tolerant predators eat it → wracksexton scavenges the kill and reads it as an early warning) is the model. Five unconnected beasts dropped in one biome is a missed obligation.

---

## 9. CR + ROLE SPREAD + BEAT ROTATION (the anti-convergence gates — a batch that clumps is REJECTED)

**Role enum (top-level frontmatter key, exactly 8):** `brute | skirmisher | artillery | controller | lurker | leader | soldier | minion`. Map ecological function to role: ambush predator → lurker; pack hunter → skirmisher/soldier; herd bull / hive queen → leader; spore-cloud / swarm / prey → minion; ranged spitter / gas-vent → artillery; lure / debuffer / web-layer → controller; megafauna apex → brute.

**CR + role spread is a HARD BATCH GATE, not a guideline.** Whole-effort CR target (the world lacks the bottom of the curve — weight low/mid): ~35% CR 0–2, ~35% CR 3–7, ~20% CR 8–13, ~10% CR 14+. Enforce it batch by batch:
- Every batch of ~5 MUST include ≥1 creature at CR ≤1 AND ≥1 at CR ≥8. A batch skewed into the CR 3–7 middle is REJECTED and rebuilt. (The pilot shipped 20/70/10/0 against the target — mid-heavy, missing both the cheap bottom of the food web and any apex.)
- No more than TWO of any single role per batch. (The pilot leaned lurker + controller, 8 of 20.)
- Track a corpus-wide CR histogram against 35/35/20/10 and aim each new batch at the current DEFICIT — while the corpus is short on CR ≤2 and CR 14+, over-weight those bands until the curve recovers.

**BANNED-BEAT ROTATION + running tally** (the scale-critical fix — the pilot's resolution beats converged). Within any batch of ~5, AT MOST ONE creature may resolve on each of these beats:
- (i) "killing is futile; clearing buys a season; deny it bodies / the source" — the self-renews-from-the-dead closer (5 of 20 in the pilot).
- (ii) "holds its catch and disgorges everything on death" (2 of 20).
- (iii) "kill it in time to recover the victim / what it took" — the rescue-clock (3 of 20).
- (iv) "the corpse seeds / becomes the next of its kind."
Keep a corpus-wide tally of which beat each creature resolves on; flag and steer away from any beat exceeding ~15% of the whole corpus. These beats are strong — that is WHY they converge — so spend each one deliberately, never as the reflex close.

---

## 10. ENTITY-FILE FORMAT (the exact skeleton)

```markdown
---
id: "creature-<slug>"            # immutable; creature-<slug> style for new non-pinned creatures
name: "<Name>"
entityType: creature
blurb: "<≤25 words; the distinct-hook sentence; plain text>"
tags: ["creature", "<biome/element/behavior tags>"]
weight: footnote|minor|standard|major|legendary   # match story weight
atmosphere: cursed|nature|dangerous|sacred|...     # optional codex tint
relations:
  - { rel: cosmology, kind: attunedTo, target: "<id>", note: "<why>" }
role: <one of the 8>             # only if it has a statblock
statblocks:
  - { id: <creature>-dnd5e-standard, system: dnd5e, label: "Standard", cr: <n> }
review:
  aiWritten: false
  action: keep
---
<definitional opening sentence — what it IS and its wrongness>

### <section> …
<lore body: appearance → ecology/behavior/habitat → danger & how people deal with it; depth via cosmology where earned; "what it leaves behind" + "laying to rest" + complication where it fits>

### Hooks
*<Hook title>.* <2-4 sentences pointing outward to a GM lever.>

<!-- mechanics -->
<OPTIONAL: encounter/rules text that stays public but separated. Most creatures need none; the statblock lives in the sidecar YAML, not here. Only add prose encounter notes if they earn their place.>

<!-- author-notes -->
<PRIVATE, stripped at build, MUST be last — and NON-NEGOTIABLE: every creature logs the GM answer to any in-text mystery, the canon-coherence proof, every dedup / "what it is NOT" check, and every edge decision (+ provisional-name flags). This discipline is what made the pilot auditable; a creature shipped without it is incomplete. Model on cinderbound.md / lacuna.md.>
```

- Most creatures are NOT pinned (not places) — no `coordinates`/`zoomLevel`. Pin ONLY a creature with a fixed lair/location (rare).
- `<!-- mechanics -->` separates lore (above) from public rules (below); `<!-- author-notes -->` strips to EOF and must be last. Omitting `<!-- mechanics -->` leaks any mechanics prose into the public codex.
- Never hand-edit the 5 generated outputs (`data/locations.json`, `public/locations.json`, `public/codex-edges.json`, `data/codex/compiled.json`, `public/codex-search.json`) — edit the entity/stat file and re-run the build.

---

## 11. PER-CREATURE CHECKLIST (a writer runs this on each one)

- [ ] Collision-checked name + concept in the dedup index; not a reserved pattern or an over-used compound head (grep the corpus for the head); coined name grep-clean; "what it is NOT" paragraph present if a near-neighbor could be confused with it.
- [ ] Blurb = the distinct-hook sentence, ≤25 words.
- [ ] Ecological logic present (eats / eaten-by / does-to-people / people-do-back).
- [ ] A reason it exists HERE (named place id or cosmological condition).
- [ ] Canon checked against invariants; conflicts → author-notes; no daemon-lineage downstream.
- [ ] Voice clean: no bold, straight quotes, no rule-of-three, no AI-vocab, burstiness, definitional opening.
- [ ] Death-residue section ONLY if it earns one (findable + mechanically distinct + a live lever; never on footnote/minor) — else one clause and move on; no bound-family litany; "not undead" disclaimer rotated and never the opener; cure/answer in author-notes.
- [ ] 3-4 Hooks as *italic titles*, each a live GM lever.
- [ ] ≥1 outward edge into canon; target id verified to exist; one direction only.
- [ ] author-notes block present and complete (REQUIRED, non-negotiable): GM answer to every in-text mystery, canon-coherence proof, dedup / "what it is NOT" checks, and edge decisions all logged.
- [ ] Statblock authored to README; required fields present; mods/saves/skills/HP/passive/CR computed by hand; DC/attack right; role + statblocks ref on frontmatter.
- [ ] `statlint --strict` clean, `build-codex` exit 0, `report lint` errors 0.

### Per-batch structural gate (READ-FIVE-IN-A-ROW — required before any batch of ~5 ships)

The per-creature checklist above cannot catch convergence: every creature passes it alone, and the failure is the RELATIONSHIP between five entries. So before a batch ships, ONE reviewer reads all ~5 back-to-back and answers:

- [ ] Section ORDER — do all five march definitional-opener → ecology → danger → residue → hooks in lockstep? Vary it.
- [ ] RHYTHM — same paragraph shapes, same burstiness pattern, same closer length across all five?
- [ ] CLOSER — does every entry end on a "what it leaves behind" residue section? (Most should NOT — see §5.)
- [ ] REPEATED BEATS — any of the four banned resolution beats (§9), the bound-family litany (§5), or the "not undead" lead (§5) appearing in more than one of the five?
- [ ] SPREAD GATE (§9, §8) — ≥1 creature at CR ≤1 and ≥1 at CR ≥8? ≤2 of any role? ≤1 of any naming head?

If the five converge on any axis, the batch is REJECTED — vary the section order, drop the templated closers, rebuild the offenders. Structural sameness read five-in-a-row is the failure §11 cannot see one creature at a time, and it is the dominant failure mode at 500.

---

## 12. PILOT NOTE (current phase)

The pilot is ~15-25 creatures deliberately spanning the EMPTY niches × THIN biomes: at minimum an ooze, a fungal/spore beast, a daemon-spawned beast (`origin/createdBy` a real daemon id), a prey/herd megafauna, a scavenger, an uncovered-element wild elemental or bound-haunt (or a 3×9 empty cell), a sea/abyssal predator, a desert burrower, a grassland pack-hunter, a swamp horror, a slab-underside (Wastes/Zylogmus) chimera, and an astral/malstaris denizen. Each is a COMPLETE package — lore + edges + validated statblock. The pilot is the quality gate; a lore-only creature does not count. After the pilot clears the gate, the same bar scales to ~500 via heavy fan-out, batched by biome/niche.
