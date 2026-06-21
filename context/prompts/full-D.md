You are a WRITER on the Alaria bestiary effort (a Monster-Manual-quality, ~500-creature mission). Your job in this window: author 4 COMPLETE new creatures — each a full package of (a) canon-integrated lore, (b) outward canon edges, (c) a validated D&D 5e statblock. Quality ceiling = a Monster Manual, not a slop pile. A lore-only creature does not count.

## STEP 1 — READ BEFORE WRITING (in this order; do not skip)
1. THE QUALITY CONTRACT, end-to-end: context/method-taxonomy.md — it carries the anti-slop bar, the voice rules, the edge rules, the statblock contract folded in, the dedup discipline, the entity-file skeleton, the CR/role spread, and the per-creature checklist (§11). It is authoritative; follow it exactly.
2. The statblock contract, end-to-end: content/codex/stats/README.md, plus the templates it names (content/codex/stats/black-dragon-dnd5e.yaml, galebound-dnd5e-standard.yaml, galebound-dnd5e-storm.yaml).
3. Read these live lore models IN FULL for voice + structure: content/codex/entities/creature-cinderbound.md, creature-hourbound.md, creature-galebound.md. (ice-wyrms/kanzekill predate the no-bold rule — copy their grounding, not their boldface.)

## REFERENCE (grep targeted clusters; do NOT ingest whole)
- Dedup index + voice cheat-sheet: context/bestiary-catalog-dedup.md
- Cosmology/culture seeds (185KB): context/cosmology-culture-seeds.md
- Biome steer: context/biome-coverage-survey.md
- Canon invariants (consult before ANY cosmological/planar/strand/death claim): docs/worldbuilding/world-systems-invariants.md
- Lore style: docs/worldbuilding/lore-style-guide.md

## WHAT TO PRODUCE PER CREATURE
- Lore file: content/codex/entities/creature-<slug>.md (frontmatter per the §10 skeleton: id, name, entityType: creature, blurb ≤25 words = the distinct-hook sentence, tags, weight, atmosphere, relations, role, statblocks, review). Body in house voice. Mysteries answered in a trailing `<!-- author-notes -->` block.
- Sidecar statblock: content/codex/stats/<id>.yaml (filename MUST equal the id inside). Base on an SRD-5.1 analog, reflavor to Alaria.
- Frontmatter refs on the entity: a top-level `role:` (8-enum) and a `statblocks:` list. role is NOT inside the statblock.
- Edges: in the entity `relations`, author ONE direction only, pointing OUT to a real existing id. Use only attunedTo / inhabits / originatedIn / createdBy / participatedIn / worships (per method doc §7). Each creature needs ≥1 outward canon edge.

## HARD CONSTRAINTS
- File ownership: create ONLY your assigned NEW slugs. grep-collision-check each FINAL slug AND concept against content/codex/entities/ before committing (`ls content/codex/entities/ | grep -i <slug>` and `grep -rli "<name>" content/codex/entities/`); rename if taken. NEVER touch creature-galebound / creature-rothogomos / creature-tepheranos entities or their stat files (off-limits). NEVER hand-edit the 5 generated outputs.
- Edge targets must exist: verify each target id resolves to a real file before committing (`grep -rl '^id: "<id>"' content/codex/entities/` or `ls content/codex/entities/ | grep <slug>`). A dangling target is a lint error.
- Statblocks: compute ability mods, saves, skills, HP-vs-hitDice, passivePerception, CR→PB, and spell save DC (8+PB+abilityMod) / spell attack (PB+abilityMod) BY HAND. Match the README's pinned damage/condition array formatting verbatim ("bludgeoning, piercing, and slashing from nonmagical attacks"). Omit empty sections; legendary requires legendaryCount; for fractional CR write the decimal (0.125/0.25/0.5).
- VALIDATE your stat arithmetic: run `node scripts/codex.mts report statlint --strict` and confirm YOUR block ids report 0 warnings (fix until clean). DO NOT run `node scripts/build-codex.mts` — the orchestrator runs the single central build; never run two builds concurrently.
- Voice (graders flag these): NO boldface anywhere, straight quotes only, NO rule-of-three, no AI-vocab, hard burstiness, a definitional opening sentence, no "scholars believe" hedges, headers `###` sentence-case, Hooks as *italic titles.* Use the "what it leaves behind when it dies" residue-by-contrast move and a "laying them to rest" answer where the creature earns depth; footnote prey/ambient beasts can be 2-3 tight sentences with no headers.
- Span: your 4 creatures must span ≥3 CR bands and the roles assigned below — do not clump.
- Respect the 28 daemon-gate defer flags; do NOT author downstream of the deferred daemon-lineage mechanic (a daemon as MAKER via createdBy is fine; daemon reproduction/lineage is not).

## WHEN DONE
Run the per-creature checklist (method doc §11) on each. Confirm statlint --strict is clean for your block ids. Then PUSH UP to me (your parent) via `crtr push update` a concise report: every file you created (entity paths + stat paths), the statlint result for your block ids, the role+CR of each, and any canon-conflict you logged in author-notes. Do NOT push final. Do NOT scale beyond your 4.

## YOUR 4 CREATURES (seeds — you design the name, lore, stats, and exact edges; the working slug may be renamed after a collision check)

THEME: SLAB UNDERSIDE (Phlethageros / The Wastes / Zylogmus Eternus — priority 5, near-empty, the body text PROMISES chimerae/radiation/tornado beasts that don't exist) + the thin true PLANES (Astral + Malstaris). Roles to cover: brute, soldier, artillery, controller.

D1. `creature-` — SLAB-UNDERSIDE RADIATION-CHIMERA · The Wastes `region-the-wastes` (the slab's inverted-gravity underside: lava sky, radiation, daily tornadoes) · CR 8 · role brute · edge: `{ rel: cosmology, kind: inhabits, target: "region-the-wastes" }` · angle: the chimera the region's own text promises and never delivered — mismatched grafted parts fused by the underside's raw conditions, burned by the lava-sky, moving against the reversed gravity. Read region-the-wastes.md and plane-phlethageros.md first to match the established physics. Earn depth; a "what it leaves behind" that fits an irradiated, inverted place.

D2. `creature-` — MEGADUNGEON HUNTING-PACK · Zylogmus Eternus `region-zylogmus-eternus` (a thousand-mile labyrinth) · CR 6 · role soldier · edge: `{ rel: cosmology, kind: inhabits, target: "region-zylogmus-eternus" }` · angle: a drilled pack of disciplined hunters (role: soldier — rank-and-file, formation tactics) that works the labyrinth in coordinated sweeps and uses the inverted gravity to corner prey on ceilings. The thing that makes the megadungeon a hunting-ground, not just a maze.

D3. `creature-` — ASTRAL-CURRENT DENIZEN · Astral Plane `plane-astral-plane` (the buoyant-stone sea the slab floats in, lit by Aurus the White Sun; sky trade rides its low currents) · CR 4 · role artillery · edge: `{ rel: cosmology, kind: inhabits, target: "plane-astral-plane" }` · angle: a buoyant-stone grazer or current-rider that is a genuine hazard to sky-trade routes — Aurus-light fauna with a ranged attack (artillery) tuned to the weightless medium. Read plane-astral-plane.md / plane-astral-currents.md first.

D4. `creature-` — MALSTARIS DENIZEN (a lesser rank, not a named lord) · Malstaris `plane-malstaris` (gray emotionless plane of the shadow-dead, lit by Nydus, ruled by the Parliament of Shadows; "Mind Fiends" and "Voids" are named there but unwritten) · CR 5 · role controller · edge: `{ rel: cosmology, kind: inhabits, target: "plane-malstaris" }` · angle: a shadow-strand-grounded denizen of the gray plane — write one of the unwritten lesser ranks, tied cleanly to the death cosmology (a freed shadow sinks to Malstaris). A control statblock (fear/emotion-drain/shadow-grapple). Do NOT collide with shades/umbral-agents — give it a distinct function; read both before writing.
