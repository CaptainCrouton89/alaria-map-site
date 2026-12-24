---
id: "creature-crustgnaw"
name: "Crustgnaw"
entityType: creature
blurb: "A thumb-long grazer of the Wastes that rasps the mineral crust off the rock. Almost everything larger there eats it."
tags: ["creature", "slab-underside", "wastes", "prey", "footnote"]
weight: footnote
atmosphere: nature
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-phlethageros", note: "endemic to the Wastes; clings to the rock against the tornadoes and grazes the mineral crust that the fumes of the burning rivers leave there" }
role: minion
statblocks:
  - { id: crustgnaw-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.25 }
review:
  aiWritten: false
  action: keep
---
A crustgnaw is a grazer the length of a thumb, and the whole of its life is the mineral crust of the Wastes. The fumes of the burning rivers leave this dull skin on the rock, laid down in thin layers as the fumes cool. The crustgnaw rasps it to powder, swallows it, and grinds a track of bare stone behind it that no grazer will touch until the crust grows back the next season. It is the quiet bottom of the food web there. The grippet swarms the same country but eats the endless fall of debris: the grippet takes what drops, the crustgnaw takes what sticks, and between the two of them the rock is kept scraped and swept. The crustgnaw spends its life clinging to the stone so that the daily tornado does not take it, and it does nothing else to defend itself. Almost everything larger eats it. Searbrood compete with crustgnaws for the best feeding grounds near the warm seams. A thrallcyst can drive an infested crustgnaw there to die. A vaulthulk swallows thousands of crustgnaws without noticing them. The ones that nothing eats grow old and weak in the grip, and the wind carries them off.

<!-- author-notes -->
GM answers (no in-text mystery to resolve — this is a deliberately inert footnote prey beast):

WHAT IT IS — the base of the slab-underside food web for batch W10-3: a thumb-sized crust-grazer, CR 1/4 minion, niche prey. Its only "lever" is structural — it is what everything above it eats, and a stretch of underside scraped bare of crust is a sign a crustgnaw population has been grazing there (or that the crust itself has stopped forming, which is the worse news). No headers, no residue, single paragraph — house rule for footnote weight.

CANON COHERENCE (plane-material-plane.md; region-the-wastes.md): weight on the underside pulls toward Emphathum, so the crustgnaw lives on the ground of the Wastes, and the near-daily tornado is what it clings against. The burning rivers run across that ground. The mineral crust their fumes deposit is a small, plausible extension of that established condition, not a new cosmological claim. No daemon, no lineage — substrate gate untouched.

DEDUP / WHAT IT IS NOT (stated in-prose): the near-neighbor is creature-grippet (Tiny swarm-vermin, slab underside, "the base everything larger feeds on", eats the endless fall of DEBRIS). Distinguished explicitly: grippet eats what FALLS (loose debris, carrion), crustgnaw rasps what STICKS (the fixed mineral crust). Different food source, different feeding mode; they coexist and partition the base layer rather than compete. Role: grippet is also minion, but I carry only ONE minion in this batch (crustgnaw), so no batch role-cap issue.

FOOD-WEB CROSS-REFERENCE (named in-prose): complements grippet (debris vs crust); competitor of searbrood (#2), host-vehicle for thrallcyst (#4), bulk-grazed by vaulthulk (#5). This is the connective base the other four feed off.

EDGE (one only, one direction; reverse computes): cosmology/inhabits -> plane-phlethageros (the slab plane itself — the ⭐ under-anchored target the seed flagged). Verified entityType: plane. Chose plane-phlethageros over region-the-wastes (grippet/scoryn already use the-wastes) to spread anchors across the batch and to put a creature directly on the thin plane edge.

NAME: "crustgnaw" = crust (the mineral skin it eats) + gnaw (its rasping). Head -gnaw, fresh single-use (corpus 0 prior, confirmed by grep). Slug + name grep-clean. Not a reserved/retired/at-2 head. Appended to repo naming-head-ledger Wave 10.

VOICE: no boldface, straight quotes, definitional opening, deliberate burstiness, no rule-of-three, no scholar hedge, no death-residue (footnote-forbidden), no "not undead" disclaimer.

CHANGED FACTS.
- Grazed rock grows a new crust by the next season. creature-vaulthulk.md depends on the same rate.
- A crustgnaw that lost its grip used to fall away from the slab. Weight pulls toward Emphathum, so the tornado carries it off.
