# Task: seed the corpus manifest from the 20 pilot creatures

You are seeding the durable control surface for a 500-creature bestiary effort. Read the 20 pilot creature packages and emit one manifest row each, then report the starting distributions. This is a read-and-extract task — be precise, do not write any creature lore.

## The 20 pilot slugs (entity files at `content/codex/entities/creature-<slug>.md`)
cankerwade, cisternback, glasswake, gravewell, hollower, lacuna, lodebound, murrain-hound, pale-congregation, sandshroud, scoryn, sicklehound, skelhound, sodkin, stillhaul, sunkite, sunscald, sweetgill, welldredge, wracksexton

## What to read per creature
1. The entity file `content/codex/entities/creature-<slug>.md` — frontmatter (`blurb`, `tags`, `weight`, `role`, `statblocks[].cr`) AND the body (to classify biome, niche, and which resolution beat it lands on).
2. If the entity frontmatter lacks `role` or `statblocks[].cr`, read the referenced stat yaml in `content/codex/stats/` for `cr` and infer role.

## Emit `context/corpus-manifest.tsv` — TAB-separated, this exact header then 20 rows:
```
slug	biome	niche	cr	role	naming-head	primary-beat	weight
```
Column rules:
- **biome**: one token from {ocean, desert, grass, swamp, slab-underside, volcanic, malstaris, astral, subterranean, south-frozen, north-frozen, forest, elemental-plane, celestia, mountain, jungle, sky, cross-biome}. Pick the dominant one from the body.
- **niche**: one token from {ooze, fungal, daemon-spawned, prey, scavenger, predator, swarm-vermin, demon-planar, construct, mind-psychic, plant, flyer, bound-haunt, wild-elemental, aberration, megafauna, undead, dragon, true-name-spirit}. Pick the dominant ecological niche.
- **cr**: the numeric CR from `statblocks[].cr` (use decimals 0.125/0.25/0.5 for fractions).
- **role**: the frontmatter `role` value (one of brute|skirmisher|artillery|controller|lurker|leader|soldier|minion).
- **naming-head**: if the name ends in a reserved compound head, emit it: one of {-hound, -back, -wade, -wake, -maw, -kin}. Else emit `—`.
- **primary-beat**: which resolution beat the creature lands on, one of:
  - `i` = "killing is futile; clearing buys a season; deny it bodies/the source" (self-renews-from-the-dead)
  - `ii` = "holds its catch and disgorges everything on death"
  - `iii` = "rescue-clock: kill it in time to recover the victim/what it took"
  - `iv` = "the corpse seeds/becomes the next of its kind"
  - `none` = resolves on none of these four
- **weight**: the frontmatter `weight` value (footnote|minor|standard|major|legendary).

## Then report (push to me — your parent — via `crtr push final`):
A compact summary with these histograms computed from the 20 rows:
1. **CR bands**: count in each of CR 0–2 / CR 3–7 / CR 8–13 / CR 14+ (the whole-effort target is 35% / 35% / 20% / 10%).
2. **Roles**: count per role (of the 8).
3. **Naming-heads**: count per compound head used.
4. **Primary-beats**: count per beat (i/ii/iii/iv/none).
5. **Biomes**: count per biome token.
6. **Niches**: count per niche token.
7. **Weights**: count per weight.

Report the path you wrote and the seven histograms. Keep the prose tight — this feeds an orchestrator's planning, not a human reader.
