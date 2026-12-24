---
id: "creature-crustgnaw"
name: "Crustgnaw"
entityType: creature
blurb: "A thumb-long grazer that clings to the slab's underside and rasps the mineral crust to powder — the quiet bottom of the inverted food web."
tags: ["creature", "slab-underside", "wastes", "prey", "footnote"]
weight: footnote
atmosphere: nature
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-phlethageros", note: "endemic to the slab's underside; clings against the inverted pull and grazes the mineral crust the burning rivers lay down on the rock" }
role: minion
statblocks:
  - { id: crustgnaw-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.25 }
review:
  aiWritten: false
  action: keep
---
A crustgnaw is a grazer the length of a thumb, and the whole of its life is the mineral crust. It rasps that crust — the dull skin the burning rivers sweat down onto the rock, cooled and laid in layers nothing else bothers with — to powder, swallows it, and grinds a track of bare stone behind it that no grazer will touch until the crust grows back the next season. It is the quiet bottom of the underside's food web, and it is not the grippet, which swarms the same country eating the endless fall of debris: the grippet takes what drops, the crustgnaw takes what sticks, and between the two of them the underside is kept scraped and swept. It lives upside down like everything down here, clinging to the rock against the pull that wants to drop it into the long fall, and it does nothing to defend itself. Almost everything larger eats it — searbrood graze them off the crust by the hundred, a thrallcyst will ride one toward the warm seams to die, a vaulthulk hauls them in by the thousand without noticing they were there. A crustgnaw rasps, it clings, and when its grip finally fails it falls up into the dark with no more fuss than a flake of the crust it spent its life eating.

<!-- author-notes -->
GM answers (no in-text mystery to resolve — this is a deliberately inert footnote prey beast):

WHAT IT IS — the base of the slab-underside food web for batch W10-3: a thumb-sized crust-grazer, CR 1/4 minion, niche prey. Its only "lever" is structural — it is what everything above it eats, and a stretch of underside scraped bare of crust is a sign a crustgnaw population has been grazing there (or that the crust itself has stopped forming, which is the worse news). No headers, no residue, single paragraph — house rule for footnote weight.

CANON COHERENCE (planar-stack.md:9-11; world-systems-invariants.md:25): Phlethageros is the physical underside of the Material slab; absolute gravity points down the stack (away from the slab, toward Malstaris), so underside fauna CLING and a thing that loses its grip "falls up" into the long fall — matches scoryn/grippet/gallowstride/undermaul's established physics exactly. The "burning rivers / lava-sky overhead" register is consumed from region-the-wastes.md and creature-scoryn.md. The mineral crust the burning rivers deposit is a small, plausible extension of that established condition (cooled mineral runoff), not a new cosmological claim. No daemon, no lineage — substrate gate untouched.

DEDUP / WHAT IT IS NOT (stated in-prose): the near-neighbor is creature-grippet (Tiny swarm-vermin, slab underside, "the base everything larger feeds on", eats the endless fall of DEBRIS). Distinguished explicitly: grippet eats what FALLS (loose debris, carrion), crustgnaw rasps what STICKS (the fixed mineral crust). Different food source, different feeding mode; they coexist and partition the base layer rather than compete. Role: grippet is also minion, but I carry only ONE minion in this batch (crustgnaw), so no batch role-cap issue.

FOOD-WEB CROSS-REFERENCE (named in-prose): complements grippet (debris vs crust); prey for searbrood (#2), host-vehicle for thrallcyst (#4), bulk-grazed by vaulthulk (#5). This is the connective base the other four feed off.

EDGE (one only, one direction; reverse computes): cosmology/inhabits -> plane-phlethageros (the slab plane itself — the ⭐ under-anchored target the seed flagged). Verified entityType: plane. Chose plane-phlethageros over region-the-wastes (grippet/scoryn already use the-wastes) to spread anchors across the batch and to put a creature directly on the thin plane edge.

NAME: "crustgnaw" = crust (the mineral skin it eats) + gnaw (its rasping). Head -gnaw, fresh single-use (corpus 0 prior, confirmed by grep). Slug + name grep-clean. Not a reserved/retired/at-2 head. Appended to repo naming-head-ledger Wave 10.

VOICE: no boldface, straight quotes, definitional opening, deliberate burstiness, no rule-of-three, no scholar hedge, no death-residue (footnote-forbidden), no "not undead" disclaimer.

CHANGED FACTS.
- Grazed rock grows a new crust by the next season. creature-vaulthulk.md depends on the same rate.
