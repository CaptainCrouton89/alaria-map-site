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

THEME: COSMOLOGY KEYSTONE — fill the uncovered-element cells and the wide-open spirit/true-name strand, plus a daemon-spawned cross-biome beast. These are the highest-value cosmological hooks. Roles to cover: artillery, brute, lurker, skirmisher. Read creature-cinderbound.md, creature-stone-titans.md, creature-ice-wyrms.md, and creature-the-unmade.md before writing — you must place these by CONTRAST against the existing wave (the §5 death-residue axis is the whole point).

E1. `creature-` — WILD ELEMENTAL of an UNCOVERED element · pick ONE of Light / Fire / Force / Time / Dark (each has a `magic-<element>` entity and NO wild elemental yet; suggested: LIGHT) · CR 6 · role artillery · edge: `{ rel: cosmology, kind: attunedTo, target: "magic-<element>" }` · angle: raw <element> cohered into a hunting form where a leyline of it surfaces — the WILD-native end of the death axis: when destroyed it dissolves and leaves NOTHING (the element drains back to its plane), exactly as stone-titans / ice-wyrms do. State that contrast in prose. Build the statblock around what raw <element> does (for Light: blinding radiance, light-as-weapon, no shadow).

E2. `creature-` — EARTH-BOUND HAUNT (the open bound-element: heftbound=force, frostwalkers=water, cinderbound=fire, galebound=air, hourbound=time — EARTH is missing) · CR 4 · role brute · edge: `{ rel: cosmology, kind: attunedTo, target: "magic-earth" }` · angle: people into whom Golus (Earth) fused at an earth-leyline breach or a deep-mine collapse — animate but not living, stuck in the gap. Run the full §5 residue-by-contrast: against stone-titans (native, dissolves to nothing) and an earth-overlay LIVING person (dies the ordinary three-strand death), the earth-bound dies AMBIGUOUSLY and leaves a DISTINCT earth-remnant (you invent it — e.g. a fixed weight in the ground, a stone that won't be moved). Pair with a real "laying them to rest" cure. Do NOT use the `-bound` suffix unless this is a genuine bound-haunt (it is) — but check the dedup index and coin a fresh name; verify it does not collide with heftbound's territory.

E3. `creature-` — NAME-EATER (the wide-open spirit/true-name strand) · CR 7 · role lurker · edge: pick the truest single edge — `{ rel: cosmology, kind: attunedTo, target: "magic-void" }` OR an inhabits edge — justify in author-notes · angle: the third death-strand is the spirit/self/name that goes to Celestia and lasts ONLY while the true name is remembered. A name-eater devours that strand, so the dead it takes cannot persist in Celestia and the living it takes become people no one can remember (their name slips off the mind). Consult world-systems-invariants.md on the true-name mechanic before any claim. What it leaves behind: a forgotten name, a gap in every memory. A real cure in author-notes.

E4. `creature-` — DAEMON-SPAWNED PLAGUE-CARRION BEAST (cross-biome) · createdBy Ozravak (Golden-Age daemon of plague/contagion) · CR 3 · role skirmisher · edge: `{ rel: origin, kind: createdBy, target: "daemon-ozravak" }` (read daemon-ozravak.md first; if DEAD, frame as residue of the dead domain and log it) · angle: a scavenger / disease-vector the plague-daemon's domain breeds — it follows epidemics and battlefields, the carrion-ecology link the world lacks. Skirmisher mobility + a disease/poison transmission. The GM lever: where this beast gathers, a plague is coming or has come.
