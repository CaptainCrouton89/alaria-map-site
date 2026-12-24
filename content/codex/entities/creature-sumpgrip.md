---
id: "creature-sumpgrip"
name: "Sumpgrip"
entityType: creature
blurb: "A cave-spring ooze lying as film over flooded rock, gripping what slips into the water and dissolving it where it holds."
tags: ["creature", "cave", "ooze", "ambush", "brute"]
weight: footnote
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-earth", note: "a leyline-coagulate of the wet seam-rock it lives on, clinging and creeping the flooded stone the way the Earth source binds and works soil and stone" }
role: brute
statblocks:
  - { id: sumpgrip-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
A sumpgrip is an ooze that lies as a film over wet rock in flooded caves and holds on to whatever touches it. It is a sheet of clear, heavy slime with no shape of its own, spread across the stone at the lip of a cave-spring, and it looks like standing water. When something wades in, the film grips the limb, flows over it, and begins to dissolve it. The acid eats straps and boot soles as readily as hands.

Sumpgrips form where Earth magic from a leyline seeps into wet stone. They live in leyline-fed caves such as the Crystal Caverns, wherever the water pools longest and the rock never dries. A sumpgrip moves only at a crawl, so it cannot chase prey. It lies still until something touches it, then holds its catch in place and digests it slowly.

People who work flooded caves learn to spot one before they step on it. They watch for a stretch of rock that is too evenly slick, or a pool whose edge looks furred, and they keep their hands and boots off both. Anyone who misses the signs is caught before they realize the water is alive, and pulling will not free them.

*The drowned cache.* A cave-diver hid a strongbox in a dry niche of a flooded cavern. On going back for it, the diver found that a sumpgrip had spread over the niche and eaten through the box's leather straps. The diver now needs someone who can tell the ooze from ordinary water to bring up the contents before the acid reaches them.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. The CR1 ooze BRUTE, weight footnote, biome cave — fills the low-CR ooze push alongside existing creature-seepcurd, as a thin-biome cave filler the wave is told to feed. Seed spark: "a cave-spring ooze that creeps the wet rock of a sinkhole, gripping and slow-dissolving what slips in. Tight, footnote, no headers, no residue." Written tight and headerless per the footnote rule, with one inline *italic.* hook. Brute role = it wins by grip + corrosion, no finesse and no speed.

THE LIVE LEVER. Wet-Stone Disguise: it is indistinguishable from standing water / wet film until it grips, so the danger is identifying it before you touch it — a perception/lore problem (rock too evenly slick, a pool edge "furred"). Corrosive Hold dissolves gear as well as flesh, which is the hook's whole engine (the strongbox's straps eaten through; a clock on recovering the contents).

WHY HERE. attunedTo magic-earth (verified magic entity in compiled.json; entityType magic). Edge kind cosmology/attunedTo accepts a magic source. Framed as a leyline-coagulate of the wet seam-rock — a creature condensed out of the Earth source bleeding through a cave leyline (method §4 family 2, leyline-native fauna; the Earth source binds/works stone and soil, magic-earth.md). I name the Crystal Caverns (id 3030, a leyline-fed water-filled cavern) in PROSE for auto-link and habitat grounding, but chose attunedTo magic-earth as the edge rather than inhabits 3030 because cosmology/inhabits is the proven PLANE-target use (cf. sunkite, downskiff) and a poi is not a plane — attunedTo a magic source is the clean, type-safe edge. One edge, one direction; reverse computes.

DEDUP. creature-seepcurd already exists as an ooze that hides as scum in upland springs/troughs and drowns drinking stock on a rescue clock. Sumpgrip is deliberately split away: Earth-attuned cave-seam film on flooded rock (Crystal Caverns-style sink habitat), sessile grip/corrosion, gear straps/soles as the clock, and identification/avoidance as the main play pattern — not a drinking-water drowning trap. Name/slug grep-clean.

CANON. A biological/leyline ooze; no death-strand/daemon claim. Not undead; no disclaimer needed. magic-earth as a leyline source for a coagulate-beast is consistent with the leyline-native-fauna family and makes no new cosmological assertion.

RESIDUE / BEAT. NO residue section (forbidden on footnote; a dead sumpgrip is a drying smear). No banned resolution beat — kill it or, better, just don't touch it; the encounter is avoidance/identification, not a renew/disgorge/rescue/seed beat.

NAME. "Sumpgrip" = sump (a water-filled hollow/sink — its habitat) + -grip (what it does). Naming-head -grip: grep-clean, 0 prior slug uses, ledger-checked across both waves. Full name + slug grep-clean; not a retired/at-2 head or reserved pattern.

STATBLOCK. sumpgrip-dnd5e-standard, CR1, PB+2. SRD analog: Gray Ooze reflavored to a flooded cave-spring ambusher — Amorphous + Wet-Stone Disguise (False Appearance as standing water) + Corrosive Hold (ongoing acid + gear destruction on a grappled target) + Pseudopod (grapple, escape DC 12 = 8+PB2+str2). Acid immunity, ooze condition-immunity set, blindsight (no eyes). All mods/skills(stealth 0=dex-2+PB2)/HP(4d8+12=30, flat12=con3*4)/passive(8=10+wis-2) hand-computed; statlint --strict clean.
