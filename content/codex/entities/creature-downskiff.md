---
id: "creature-downskiff"
name: "Downskiff"
entityType: creature
blurb: "A near-weightless astral drifter that sinks on settled air to skim seed-fluff from thermals, harmless omen of clear weather."
tags: ["creature", "astral", "flyer", "omen", "lurker"]
weight: footnote
atmosphere: nature
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-astral-currents", note: "lives in the low astral currents and only sinks to the Material plains when the air below is settled enough to ride" }
role: lurker
statblocks:
  - { id: downskiff-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
A downskiff is a near-weightless thing of the low astral currents that comes down to the plains to feed on seed-fluff. It is a pale translucent sheet no wider than a cloak, flat and slack, riding the rising air over open grass and trailing fine filaments that comb thistle-down and grass-chaff out of the thermals to digest on the wing. It comes down only when the air below is settled and rising, which is why plainsfolk read a drift of them low over the steppe as a sign of a clear day or two — and read their sudden absence from a sky that had them as a sign the weather is about to turn, or that something on the ground has spooked everything aloft. It is no danger; cornered, it manages only a thread of static off its stored astral charge before it slips up and away. A downskiff is not a sunkite — it has no gizzard of milled stone and no appetite for the lift a sky-ship hangs from; it eats fluff, not rock, and the only thing it ever takes from anyone is a little of the seed the wind was carrying.

*The sky emptied.* A caravan that has learned to trust the downskiffs sees the whole drift of them lift off the grass and climb out of sight on a windless afternoon, and the old hand riding point goes quiet — because the little drifters leave like that for weather, and for one other thing, and there is no weather coming.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. The CR1 flyer LURKER, weight footnote, biome astral (a thin-biome filler the wave is told to feed). Seed spark: "an astral drifter that descends to skim the plains for seed-fluff carried up on thermals — a harmless omen of fair weather. Tight, footnote, no headers, no residue." Written as a tight headerless body (3-4 sentences) per the footnote length rule, with one inline *italic.* hook so it still hands a GM a lever. Lurker role = it hides in plain sight among drifting fluff (Astral Drift / Stealth) and is barely a combatant (Static Lash is a token escape attack).

THE LIVE LEVER. Fair-Weather Sign: the downskiff is a reliable weather-omen, so its PRESENCE reassures and its sudden ABSENCE warns — of a turning sky OR of something on the ground driving everything aloft (e.g. a creature-drovetide drive starting, or a predator moving). The hook makes the absence the signal: the drifters leave for weather and for one other thing, and there is no weather coming. A readable natural sign a GM drops with zero setup.

WHY HERE. inhabits plane-astral-currents (verified plane entity in compiled.json; entityType plane). Edge kind cosmology/inhabits targets a PLANE (the safe, proven use — cf. creature-sunkite inhabits plane-astral-plane); the downskiff dwells in the low astral currents and only visits the Material plains, so a plane is the right inhabits target, not a ground place. One edge, one direction; reverse computes. Prose names the currents implicitly; no second edge.

DEDUP / "WHAT IT IS NOT" (near-neighbor exists). creature-sunkite.md is the existing astral grazer and the explicit collision risk: also rides the low astral currents near the Material world, also a flat planing sheet-body. Retired in one clause in-body ("A downskiff is not a sunkite"): the sunkite is a stone-grazer that rasps astral rock — including a sky-ship's lift-stone — and carries a gizzard of milled filings worth poaching; the downskiff eats organic seed-fluff off thermals, has no gizzard, threatens no lift, and is a harmless weather-omen. Same medium, opposite diet and opposite threat profile. Distinct from other astral fauna (Astral Sentinels, ghosts, etc.).

CANON. Light, plane-native astral animal; no death-strand/soul claim (souls move through the Astral independently of the physical currents per plane-astral-currents.md — the downskiff has nothing to do with them; it rides the air, not the soul-roads). No daemon, no lineage. Resistance to psychic flavors its astral nature. Not undead; no disclaimer needed.

RESIDUE / BEAT. NO residue section (forbidden on footnote; a dead downskiff just goes slack and drifts off). No banned resolution beat — it is barely a combat creature at all; its value is as a sign, not a fight.

NAME. "Downskiff" = down (seed-down/thistledown, what it eats) + -skiff (a light glider; how it rides the air). Naming-head -skiff: grep-clean, 0 prior slug uses, ledger-checked across both waves. Full name + slug grep-clean; not a retired/at-2 head or reserved pattern.

STATBLOCK. downskiff-dnd5e-standard, CR1, PB+2. A light aberration flyer (fly 60, hover) with Astral Drift (hover + Stealth-in-fluff = the lurker bit), Fair-Weather Sign (the omen, flavor), and Static Lash (a feeble 1d4+3 lightning escape attack). All mods/skills(perception 4=wis2+PB2, stealth 5=dex3+PB2)/HP(4d8+4=22, flat4=con1*4)/passive(14) hand-computed; statlint --strict clean.
