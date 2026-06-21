---
id: "creature-slagslough"
name: "Slagslough"
entityType: creature
blurb: "A corroding labor construct wanders the open slab, shedding hot metal sheets as it limps forward and maps every route it has walked."
tags: ["creature", "construct", "slab", "astral", "celestial-forges", "brute", "standard"]
atmosphere: ancient
weight: standard
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-fire", note: "its forge-core keeps a banked fire in its body, and that heat now turns every move into rotting flake and burning residue" }
role: brute
statblocks:
  - { id: slagslough-dnd5e-standard, system: dnd5e, label: "Standard", cr: 8 }
review:
  aiWritten: false
  action: keep
---
A Slagslough is a tall labor-frame that should have ended when the forges cooled and now has not. Its seam lines have opened into rust seams, and each movement lets loose hot metal sheets that drop behind it like old bark from a felled tree.

It does not hunt by plan. It hunts by contact. A thing with enough heat to melt its own plate around its joints is, by default, a threat if it is close; the Slagslough answers by pressing forward until the pressure wave carries it around your line.

### What it sheds
The shedding is its only clear food logic. The Slagslough spends itself like any old worker: it eats old deck-iron and old anchor-metal, turns those loads into flaking armor, and then throws the waste out in hot strips. Those strips can be gathered for trade, but only after the heat drops and only if the field around them is not still warm enough to skin a hand.

The nearby ecology reads the strips like a weather warning. Wracklimb and Clinkerswab crews respect the hot fall, and the fastest salvagers only cross in the moments it has just passed, before the next layer of shed metal starts to sing.

It is not a directional miner, and not a threshold sentinel. The Overburden is driven by a fixed seam project and keeps widening a cavity in its work rhythm; the Slagslough is a drifting machine with no fixed target once its shell starts peeling.

### Hooks

*The hot path.* A mine-road from the old forges has three crossings nobody uses, because each one has fresh slough on it. A route that crosses during the first minute after a Slagslough pass is still walkable, but a second party will lose boots and ankles to hot flakes if the route stays open.

*The trade on the drift.* A cartographer and a scavenger agree to meet inside the strip corridor the Slagslough just crossed. The strips are a short-term commodity for fuel-smithers in the slab ports, and every extra minute the scavenger waits makes the corridor another map line for someone else.

*The wrong core.* A repair crew claims the Slagslough carries an intact cast-core and can be stilled long enough for two teams to pass. It is true once, then false: a second cut at the wrong seam only starts a fresh peel, and every extra unit of cast-metal makes the route collapse into one hot strip wider than before.

<!-- author-notes -->
GM answers:

WHAT IT IS / SLOT: CR8 brute for Batch C, the wandering decay construct that creates environmental consequence through shedding.

CANON COHERENCE: Uses the known dead-cold-forge premise and `magic-fire` attunement as the reason its body still holds banked heat, with all heat presented as remnant thermal mechanics rather than active world-shaping forge output.

ECOLOGICAL LOGIC: It consumes old metal loads and creates hot cast-sheets as refuse; those sheets become a salvage resource and a hazard. People who can cross in the fresh window gain profit; people who lag get scalded. This is the live lever.

RESIDUE / RESIDUAL MARKING: A residue-like section is earned by CR8 role and lore need: hot-shed sheets are findable, finite, and map-like. The strips are not permanent curse-haunts; they are mechanical weather and immediate trade bait.

DISTINCTNESS CHECK: Not Overburden, which is a repeatable seam project with wide extraction and little shedding; not Roadwright, which bores a fixed survey line through stone and does not peel a hot trail. The Slagslough is defined by drift and shedding behavior, not destination.

EDGE CHOICE: one outgoing edge, one direction, cosmology/attunedTo magic-fire (supported by the seed and by the remnant-core premise). No createdBy daemon edge.

STAT-CHECK STATUS: `slagslough-dnd5e-standard` prepared for CR8. No spellcasting text, so no DC/attack caster checks.