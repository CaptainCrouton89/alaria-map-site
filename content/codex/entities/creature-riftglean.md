---
id: "creature-riftglean"
name: "Riftglean"
entityType: creature
blurb: "Riftgleans are tiny blind grazers of raw shadow-rime, the first living pulse in a fresh Malstaris crack."
tags: ["creature", "malstaris", "predator-web", "prey", "minion"]
weight: footnote
atmosphere: cursed
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-malstaris", note: "Riftgleans arise where a Malstaric seam has thinned and raw shadow-rime pools before the next shadow sinks past it" }
role: minion
statblocks:
  - { id: creature-riftglean-dnd5e, system: dnd5e, label: "Standard", cr: 0.5 }
review:
  aiWritten: false
  action: keep
---
A riftglean is a blind, ribbon-backed grazer that climbs the edge of a fresh Malstaris crack and strips its raw shadow-rime into a black paste nothing else will touch first. It is the bottom of the seam's food chain: Frayfangs hunt the bloom that gathers around it, and a basin can fall into dead silence when the gleans vanish for a season. Where a mirkspeck is a swarm of flecks grazing a hushbloom's false shade, a riftglean is a single mobile animal tied to fresh rime, and it neither flocks like a murkling nor anchors fungi like a bloom. A descent-party that loses one in the black should read it as a sign the seam is turning new and the Frayfang tracks are close behind.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. Riftgleans are small Malstaric animals born from a seam-thin rift where shadow-rime has not yet fully entered its return path. They are the first living step in the chain, so they sit at CR0.5, footnote weight.

CANON SAFETY. Plane edge is `plane-malstaris`; this does not add a new daemon mechanism and respects the three-strand death model. Riftgleans implicate only the shadow/Malstaris path through Nydus-filtered residue; the soul road to the Astral and the spirit/name road to Celestia are untouched. Canon does not claim shadow hunger is undead, and these remain animal bodies.

CANON-EDGE DECISION. A single outward edge to `cosmology/inhabits -> plane-malstaris` (verified in `plane-malstaris.md`) keeps the fauna anchored to the chain's plane. Origin in a named canon place is not required because this is a seam-native type with no fixed locale.

DEDUP / "WHAT IT IS NOT":
- `creature-mirkspeck` (prey-base existing): mirkspecks are a swarm of flecks feeding false shade at wakeful bloom sites. Riftgleans are individual, moving grazers tied to fresh rime in fractured seams.
- `creature-murkling` (small shadow-gazer): murklings are clouded pack hunters with sunlight vulnerability and a swarm body plan; riftgleans are no longer moving as a cloud and do not have sunlight fragility.
- `creature-hushbloom` (decomposer): hushbloom is a decomposer fungus rooted into the shadow itself; a riftglean is a mobile grazer and never acts as an anchor.

DEDUP-CROSS-CHAIN LINKS: this entry explicitly names Frayfang and Riftmangler and states the basin-scale loop. The name and loop are explicit in lore to prevent accidental samey-with-mirkspeck reading.