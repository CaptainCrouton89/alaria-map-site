---
id: "creature-pallshimmer"
name: "Pallshimmer"
entityType: creature
blurb: "A moving patch of killing-dry desert air, left over from a dead goddess's domain. Pallshimmers advance in silent ranks and pull the water out of everything they cross."
tags: ["creature", "desert", "daemon-spawned"]
weight: standard
atmosphere: cursed
role: soldier
statblocks:
  - { id: creature-pallshimmer-dnd5e, system: dnd5e, label: "Standard", cr: 3 }
relations:
  - { rel: origin, kind: createdBy, target: "daemon-asha", note: "a mobile fragment of Asha's dead domain of dry-emptiness, condensed out of killing-dry noon air; residue of a goddess seventy thousand years gone, not an active miracle" }
review:
  aiWritten: false
  action: keep
---
A pallshimmer is a column of dead, perfectly dry air that moves across the desert with a will of its own. At noon on a desert flat the air boils and swims along the ground in a sheet of heat-haze. A pallshimmer is a patch of that haze that has thickened until it can hold a shape and choose a direction. Someone looking straight at one sees only the desert behind it, bending. Then the bent patch starts to come closer, and the air ahead of it has already begun to dry out. People who have walked into one say the world ahead simply closed.

Pallshimmers are left over from the domain of Asha, the Golden Age goddess of deserts and dry-emptiness. She died when the Long Winter froze her wells in a single season. The utterly dry, lifeless air she presided over still gathers in the worst noon stretches of the Sandreach, where nothing has lived for a long time. Where it gathers thickly enough, it sets into a pallshimmer. This happens without her, since she is dead and works no miracles. The creature is an elemental of dry air and has no soul or shadow, so magic that turns or commands the walking dead passes through it with no effect.

One pallshimmer is dangerous, and a rank of them is far worse. They drift side by side, evenly spaced, and the air between two of them dries out faster than the air around either one alone. A line of them crossing a flat leaves the ground behind it as dry as the deepest dune. By the time a caravan sees the haze ahead boiling in a straight, level line, it can no longer go forward. It has to turn and outpace the rank until it reaches broken ground. Pallshimmers do little well except hold formation, and once rough terrain splits the line they lose their quarry.

The line leaves dried corpses and dried scrub in its path. The desert peoples survive by reading the air and staying off the open flats at the worst hours. Reekbasks, scavengers that cross in from the Wastes, follow the strip of dried ground behind a rank to find the dead.

*The advancing noon.* A waystation on a Sandreach crossing sends word that a level, boiling line of haze has walked in from the deep desert at midday three days running. It falls back at dusk, and each day it comes a little nearer the wells. The pallshimmers are mustering, which they do only where the air has become exceptionally dry. The station needs someone to find out what has dried the deep desert so badly this season, and to reach the cause before the line reaches the wells.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / SLOT. F3, Wave 14 Batch F: CR3 soldier, niche daemon-spawned, biome desert. Standard weight. The live GM lever: a desiccating MOVING FRONT, not an ambusher — it advances in ranks and the formation itself is the threat (the air between two of them kills fastest), so the table-decision is positional (refuse the open flat / break for terrain it can't cross in line), and a mustering of them signals the deep desert has gone abnormally dry — which is the hook-thread to F5 (the Long Noon driving the drying).

DEAD-DAEMON COHERENCE (load-bearing, per canon constraint: daemon-asha is DEAD = createdBy RELIC/RESIDUE only). Asha (daemon-asha.md): Golden Age cohort, died ~75,000 ya in the Long Winter when her wells froze; per daemon-economics a dead daemon has no reserve, works no miracle. The pallshimmer is EXPLICITLY not an active miracle — the body states "No will authors a pallshimmer. The dead domain authors it." It is residue: the material condition she embodied (the column of utterly dry, lifeless air) persists in the worst Sandreach noon-stretches and condenses into the creature. createdBy is an ORIGIN/causal claim about her DEAD DOMAIN, identical in logic to welldredge (named in prose as the sibling residue that "sets out of salt and bone") and shardwarden. No daemon-lineage downstream, no breeding-by-lineage; it condenses from the ground/air. Coheres with daemon-asha.md's own note that her emptiness "was replaced by a different emptiness" — the pallshimmer is that emptiness still setting where it can.

WHY createdBy daemon-asha (not attunedTo magic-light, the brief's alternative). The brief offered createdBy daemon-asha OR attunedTo magic-light. Chose createdBy: the niche is daemon-spawned, and the pallshimmer's whole identity is Asha-residue (dry-emptiness given shape), which is a causal-origin claim, not a light-attunement. A heat-haze is optically a light-refraction, but its DANGER and ecology are desiccation/dry-emptiness (Asha's domain), not radiance — attunedTo magic-light would mis-aim the edge at the visual rather than the substance. magic-light is left out entirely (and person-bryn untouched — not a daemon, never createdBy). One clean truthful edge.

DEDUP (anti-clone vs §4):
- creature-glasswake (desert ooze controller): a heat-leech SHIMMER-OOZE that LURES with false water and dries prey to a husk. Pallshimmer does NOT lure and is not an ooze with a body — it is bodiless dry AIR that ADVANCES in formation. Different operation (advance-and-desiccate vs ambush-lure), different type (elemental air vs ooze), different role (soldier vs controller).
- creature-sunscald (desert artillery): LIGHT cohered into a blinding shadowless hunting shape, Kunus-native. Pallshimmer is DRY-EMPTINESS (Asha residue), not light, and works by water-removal not glare/blinding; soldier-front not ranged artillery.
- creature-welldredge (desert artillery, daemon-asha residue): the CLOSEST neighbor and named in prose as sibling. Welldredge is a salt-and-bone congealed BODY in dead wells, immobile-ish, RANGED brine-spit + grave-dust plume (artillery). Pallshimmer is bodiless mobile AIR, melee/aura, a SOLDIER that holds and advances a rank. Same maker (Asha residue), deliberately different form/role/mechanic — the two are presented as two ways her dead domain re-expresses (well-bottom salt vs noon-flat air). Logged explicitly so the read-five reviewer sees the divergence is intentional and earned.
- creature-glassbleach / lensglint (light/glass): unrelated (glass-peel shadow-thief / glare-construct); no overlap.

EDGE (one, one direction; reverse computes): origin/createdBy → "daemon-asha" (verified on disk: content/codex/entities/daemon-asha.md). Reverse NOT authored. Prose names Asha, the Long Winter, welldredge, reekbask for readability/auto-link.

CANON. Death-hygiene clause folded in mid-body (not undead / unturnable / no necromancer reads it), one varied clause, not the opener — per the rotate-the-disclaimer rule. No new cosmology about Asha beyond daemon-asha.md + the welldredge precedent. "Seventy thousand years gone" matches the locked ~75,000-ya Long Winter death (method §4), written in the entity blurb-note as "seventy thousand."

FOOD-WEB CROSS-LINKS (prose, by name): reekbask (F1) scavenges the dried kills behind a pallshimmer line; the deep-desert drying that musters them ties to the Long Noon (F5). Welldredge (existing) named as sibling Asha-residue. Not linked to drownsand directly in prose (different residue-form) but both are Asha-residue desert anomalies — noted across files.

NAME. "Pallshimmer" — pall (a funeral shroud; also the dull pallor of haze over a flat) + shimmer (the heat-haze it appears as). Head -shimmer: grep-verified 0 prior uses as name or suffix in creature-*.md and corpus-names.txt (Batch F exclusive head, fresh). Slug creature-pallshimmer collision-checked clean.

ROLE/STATBLOCK. role soldier; creature-pallshimmer-dnd5e.yaml CR3, PB+2. SRD analog: air-elemental chassis downscaled + specter touch. Desert Residue trait (not undead/construct — turn/command-undead/construct-repair all fail); Heat Shimmer (ranged attacks through it at disadvantage + Hide while lightly obscured — the "can't quite target it" lever); Holds the Rank (the SOLDIER signature: advantage on saves while paired + 2d4 necrotic to anything caught between two of them — the formation-front lever). Withering Touch +5 = PB2+DEX3 (finesse, a thing of air has no Strength to speak of), 2d6+3 necrotic. Drink the Wet cone DC 12 = 8+PB2+CON2, 4d6 necrotic + no-heal. HP 52 (8d8+16, flat 16 = CON+2 × 8 ✓). passivePerception 11 = 10 + WIS 1 (no perception skill). Hand-verified.

PROSE PASS. Lore unchanged. The DEAD-DAEMON COHERENCE note above quotes an older body line ("No will authors a pallshimmer"); the body now says that the creature forms without Asha, who is dead and works no miracles. The hook's cause remains the Long Noon (`creature-the-long-noon.md`). Unsettled: `creature-welldredge.md` says Al G'hesh is the one exception where Asha's dry-emptiness still gathers, while this page has it gathering in the Sandreach.
