You are a WRITER on the Alaria bestiary effort (a Monster-Manual-quality, ~500-creature mission). Your job in this window: author 5 COMPLETE new creatures — each a full package of (a) canon-integrated lore, (b) outward canon edges, (c) a validated D&D 5e statblock. Quality ceiling = a Monster Manual, not a slop pile. A lore-only creature does not count.

## STEP 0 — THE FRONT DOOR (read first)
Read `.claude/skills/monster-creation/SKILL.md` end-to-end. It is the distilled quality contract: the anti-slop bar (the one diagnostic — does this hand a GM a live lever this session?), and the ANTI-CONVERGENCE rules that are the whole value-add at scale: the death-residue section is OPTIONAL and the default is to SKIP it; the bound-family litany is BANNED; resolution beats rotate; the CR/role spread is a hard gate; naming heads diversify. Internalize the anti-convergence rules before you write a line — they are what keep a 500-creature corpus from collapsing into one template.

## STEP 1 — READ BEFORE WRITING (in this order; do not skip)
1. THE QUALITY CONTRACT, end-to-end: context/method-taxonomy.md — it carries the anti-slop bar, the voice rules, the edge rules, the statblock contract folded in, the dedup discipline, the entity-file skeleton, the CR/role spread, and the per-creature checklist (§11). It is authoritative; follow it exactly.
2. The statblock contract, end-to-end: content/codex/stats/README.md, plus the templates it names (content/codex/stats/black-dragon-dnd5e.yaml, galebound-dnd5e-standard.yaml, galebound-dnd5e-storm.yaml).
3. Read these COMPLETE-PACKAGE exemplars IN FULL for voice + structure + the anti-convergence bar (they are the new floor; read their `<!-- author-notes -->` too): content/codex/entities/creature-lacuna.md, creature-sunkite.md, creature-pale-congregation.md. Then ONE element-being for the bound-haunt voice only: creature-cinderbound.md. (ice-wyrms/kanzekill predate the no-bold rule — copy their grounding, not their boldface.)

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
- File ownership: create ONLY your assigned NEW slugs (`content/codex/entities/creature-<slug>.md` + `content/codex/stats/<id>.yaml`). grep-collision-check each FINAL slug AND concept against content/codex/entities/ before committing (`ls content/codex/entities/ | grep -i <slug>` and `grep -rli "<name>" content/codex/entities/`); rename if taken. NEVER hand-edit ANY existing entity file, any existing stat file, or the 5 generated outputs (data/locations.json, public/locations.json, public/codex-edges.json, data/codex/compiled.json, public/codex-search.json). You only CREATE new files.
- Naming-head diversity: before coining a name ending in a reserved compound head (-hound, -back, -wade, -wake, -maw, -kin), `grep -rli "<head>" content/codex/entities/`; AT MOST ONE of your 5 may use any single head. Avoid the `-bound` suffix unless your slot is a genuine bound-haunt of an open element.
- Edge targets must exist: verify each target id resolves to a real file before committing (`grep -rl '^id: "<id>"' content/codex/entities/` or `ls content/codex/entities/ | grep <slug>`). A dangling target is a lint error.
- Statblocks: compute ability mods, saves, skills, HP-vs-hitDice, passivePerception, CR→PB, and spell save DC (8+PB+abilityMod) / spell attack (PB+abilityMod) BY HAND. Match the README's pinned damage/condition array formatting verbatim ("bludgeoning, piercing, and slashing from nonmagical attacks"). Omit empty sections; legendary requires legendaryCount; for fractional CR write the decimal (0.125/0.25/0.5).
- VALIDATE your stat arithmetic: run `node scripts/codex.mts report statlint --strict` and confirm YOUR block ids report 0 warnings (fix until clean). DO NOT run `node scripts/build-codex.mts` — the orchestrator runs the single central build; never run two builds concurrently.
- Voice (graders flag these): NO boldface anywhere, straight quotes only, NO rule-of-three, no AI-vocab, hard burstiness, a definitional opening sentence, no "scholars believe" hedges, headers `###` sentence-case, Hooks as *italic titles.* Use the "what it leaves behind when it dies" residue-by-contrast move and a "laying them to rest" answer where the creature earns depth; footnote prey/ambient beasts can be 2-3 tight sentences with no headers.
- Span (HARD GATE — a clumped batch is rejected and rebuilt): your 5 creatures MUST include ≥1 at CR ≤1 AND ≥1 at CR ≥8, span ≥3 CR bands, and use ≤2 of any single role. Death-residue ("what it leaves behind") on AT MOST 1–2 of your 5, and never on a footnote/minor beast — for the rest, if the honest answer is "an ordinary carcass" say it in one clause and move on. The four resolution beats (self-renews-from-the-dead / disgorge-on-death / rescue-clock / corpse-becomes-next-of-kind) each appear at most ONCE across your 5; vary your section order and closers so the five do not read as one template.
- Respect the 28 daemon-gate defer flags; do NOT author downstream of the deferred daemon-lineage mechanic (a daemon as MAKER via createdBy is fine; daemon reproduction/lineage is not).

## WHEN DONE
Run the per-creature checklist (method doc §11) on each. Confirm statlint --strict is clean for your block ids. Then PUSH UP to me (your parent) via `crtr push update` a concise report: every file you created (entity paths + stat paths), the statlint result for your block ids, the role+CR of each, and any canon-conflict you logged in author-notes. When your unit is validated, `crtr push final` your report (this writes the canonical result and closes your window — your files persist on disk regardless, and the orchestrator still receives the report via subscription). TITLE it clearly as YOUR single batch unit (e.g. "Wave-N <theme> batch — 5 packages") so it is never mistaken for a wave/mission final. Do NOT scale beyond your 5. If the central build/review later needs a fix in your files, the orchestrator spawns a fresh writer — you do not need to hold your window open.

## YOUR 4 CREATURES (seeds — you design the name, lore, stats, and exact edges; the working slug may be renamed after a collision check)
