id: "creature-searrend"
name: "Searrend"
entityType: creature
blurb: "A ranked deep-road stalker of Argysis that drags wounds wider and turns each fresh kill into a hunting line for every jaw that follows."
tags: ["creature", "subterranean", "soldier", "predator", "seam-road"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: culture, kind: worships, target: "daemon-ixvranok", note: "bound by daemon-ixvranok's succession-hunt rite, where the first blood marks the next one in line" }
role: soldier
statblocks:
  - { id: creature-searrend-dnd5e-standard, system: dnd5e, label: "Standard", cr: 4 }
review:
  aiWritten: false
  action: keep
---
Searrend is a rank-and-file seam predator of Argysis, built for the long arc between a first kill and the next, and from that angle its strength is in method, not speed. It runs through broken galleries with broad shoulders and hooked forefeet, finding a body and turning it into a signal. Not much in the underdark is stronger than a long chain of certainty, and Searrend writes each certainty in two deep rips.

The creature does not hunt alone for glory. It hunts as a sequence. The first animal or raiding unit brings the first wound, and the first blood leaves a line. Searrend steps into that line, breaks the injured thing open, then moves to a position where the next predator can read the blood pattern and not wander. This is how one Searrend makes three and three becomes a corridor in one minute.

Its hide and muscles favor a clean rift through both flesh and timber. A clean cut on a corridor that should have held means a Searrend was there before you, and that means there was already a reason to move in the same hour again. It is one of the reasons the deep roads never feel random: the seam is not chaos, it is repetition with teeth.

It is not a Charnjamb. A Charnjamb grips one place and holds it against intrusion. A Searrend uses the entire seam as a ladder of blood. It is not a boltstope, and it is not a burrower. No tunnel-breaking force can make this thing move in its place, and no pressure blast makes it sit at range and wait.

It is eaten by larger things when they decide to, and it feeds smaller things when the blood dries. The party that learns this chain gets the one practical question right: where is the next line that closes? If there is no line, then someone else made one at another hour, and a team that does not hear it in time never hears the next knock.

*The blood relay.* A salvage crew comes down a sealed run toward a collapsed storehouse. Their first lantern dies at the same seam where a Searrend has already fed and then moved on. If they stay and fight where they are, they face that line alone. If they move against the direction of the blood-streak, they outrun the relay and break one tier of the chain.

<!-- author-notes -->
GM answers (mysteries must-have-answers):

WHAT IT IS — required slot 3: CR4 soldier-beast, predator, head `-rend`. The creature is a rank-order seam predator that turns first kills into repeatable hunting lanes. It provides a live GM lever by reading kill-lines and breaking open corridors that were already being reused by a chain of predators.

CANON — `culture/worships -> daemon-ixvranok` is a valid edge (daemon-ixvranok worship, succession-hunt behavior), and the target exists at `content/codex/entities/daemon-ixvranok.md`. Origin is Argysis deep-roads per slot constraints; no additional plane-level claim required because this slot's required edge is already a cultural daemon relation.

CANON COHERENCE — the chain behavior is ecological, not cosmological invention. The inverted-seam gravity of the deep roads explains why a long chain of opportunists dominates over broad battlefield maneuver. It is a predator of the broken-roads ecology and makes no claim beyond that.

DEDUP — explicit in-body:
- NOT Charnjamb: Charnjamb is a static seam-holder. Searrend is mobile and reads a sequence of fresh wounds.
- NOT quakeburrow: quakeburrow is a blind tunneler focused on reshaping rock. Searrend is a line-hunting racker with melee strike patterns and no bore behavior.

EDGE — one relation only. Worship relation `daemon-ixvranok` is target-verified and fits the slot requirement.

NAMING/STATBLOCK — `-rend` head is unique in current corpus and compliant with at-cap rules. Statblock: `creature-searrend-dnd5e-standard`, role `soldier`, CR4.