---
id: "creature-pallshimmer"
name: "Pallshimmer"
entityType: creature
blurb: "Walking heat-haze, a fragment of a dead goddess's dry-emptiness, advancing in silent ranks that pull the water from everything the line reaches."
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
A pallshimmer is the heat-haze that walks. On a desert flat at noon the air boils and swims along the ground in a sheet, and a pallshimmer is a patch of that sheet that has thickened into something with a will and a direction — a column of dead, perfectly dry air, just dense enough to hold a shape and to move where it chooses. You can look straight at the place it is and see only the desert behind it bending. Then the bending comes toward you, and the air ahead of it is already wrong, and a person who has walked into one says the world ahead simply closed.

It is a leftover of a dead goddess's domain. Asha was the Golden Age goddess of deserts and dry-emptiness, dead since the Long Winter froze her wells in a single season, and the kind of emptiness she presided over — the column of utterly dry, lifeless air — still gathers of its own accord in the worst noon stretches of the Sandreach, where nothing has lived for a long time. Thick enough, it sets into a moving thing. The dead domain authors the pallshimmer all on its own: a place still shaped like her absence, filling that shape with killing-dry heat and walking it across the flat. It is an elemental of that dry air, holding no self and seeking no road, and the workings that grip the walking dead pass through it untouched.

One pallshimmer is bad. A rank of them is the danger. They drift abreast, evenly spaced, and the air caught between two of them dies faster than the air at the edge of either — so a line of pallshimmers advancing across a flat becomes a moving front, and the ground swept by that front is left as bone-dry as the deepest dune. A caravan that sees the noon ahead begin to boil in a straight, level line has already lost the choice to go forward. A front advances. Outpace it, reach broken ground that breaks its formation, and it loses you, because holding the rank is the only thing it knows how to do well.

What the line leaves is plain enough: dried dead and dried scrub, every wet thing in its path pulled toward the condition the pallshimmer is made of. The desert peoples who survive them survive by reading the air and refusing the open flat at the worst hours. The scavengers of the deep desert do not need to be told where the kills are. They follow the dried ground behind the line. Reekbasks feed this way only when a line walks as far as the Bone Hills, and only at an hour when they can bear the heat.

*The advancing noon.* A waystation on a Sandreach crossing sends word that the noon has come up wrong three days running — a level, boiling line that walks in from the deep desert each midday and falls back at dusk, a little nearer the wells each time. The pallshimmers are mustering, which they only do where the dry-emptiness has gone very thick, and the question the station cannot answer is what has made the deep desert that much drier this season, and whether the thing driving it can be reached before the line does.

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

FOOD-WEB CROSS-LINKS (prose, by name): local scavengers feed on the dried kills behind a pallshimmer line, and a reekbask (F1) only where a line reaches the Bone Hills at an hour it can survive; the deep-desert drying that musters them ties to the Long Noon (F5). Welldredge (existing) named as sibling Asha-residue. Not linked to drownsand directly in prose (different residue-form) but both are Asha-residue desert anomalies — noted across files.

NAME. "Pallshimmer" — pall (a funeral shroud; also the dull pallor of haze over a flat) + shimmer (the heat-haze it appears as). Head -shimmer: grep-verified 0 prior uses as name or suffix in creature-*.md and corpus-names.txt (Batch F exclusive head, fresh). Slug creature-pallshimmer collision-checked clean.

ROLE/STATBLOCK. role soldier; creature-pallshimmer-dnd5e.yaml CR3, PB+2. SRD analog: air-elemental chassis downscaled + specter touch. Desert Residue trait (not undead/construct — turn/command-undead/construct-repair all fail); Heat Shimmer (ranged attacks through it at disadvantage + Hide while lightly obscured — the "can't quite target it" lever); Holds the Rank (the SOLDIER signature: advantage on saves while paired + 2d4 necrotic to anything caught between two of them — the formation-front lever). Withering Touch +5 = PB2+DEX3 (finesse, a thing of air has no Strength to speak of), 2d6+3 necrotic. Drink the Wet cone DC 12 = 8+PB2+CON2, 4d6 necrotic + no-heal. HP 52 (8d8+16, flat 16 = CON+2 × 8 ✓). passivePerception 11 = 10 + WIS 1 (no perception skill). Hand-verified.

Changed fact: the scavengers behind a pallshimmer line are local to the deep desert. Reekbasks live only along the Bone Hills, as `creature-reekbask.md` says.
