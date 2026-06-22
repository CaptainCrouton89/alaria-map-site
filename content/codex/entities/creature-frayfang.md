---
id: "creature-frayfang"
name: "Frayfang"
entityType: creature
blurb: "Frayfangs are fast Malstaris pack hunters that follow riftglean trails and tear the seam open for one kill."
tags: ["creature", "malstaris", "predator", "pack", "skirmisher"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: culture, kind: worships, target: "daemon-lethring", note: "Frayfang clans keep to daemon-guided ambush patience and feed in the dark where a meal can be steered into a crack" }
role: skirmisher
statblocks:
  - { id: creature-frayfang-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A Frayfang is a narrow-muscled hunter with a long jaw and a hunger for movement itself. It keeps itself in sightline only for a breath, then drops into the next seam and comes out of the dark where the prey expects nothing. They form around a riftglean bloom and test it in three directions, one to break, one to pull, one to vanish.

### What it hunts
The Frayfang's body is built for speed, and its pack is built for force. A trio can strip the seam around a live riftglean in moments and leave no body in one place; they never stand still long enough for a countercharge.

### What it is not
Frayfangs are not gloamharrow packs, even when the two move through the same black light. Gloamharrow packs use tracked scent markers from distant markers and then arrive as a pack of equal size and discipline. A Frayfang pack breaks a single seam, makes one narrow kill, and leaves before the basin settles.

### Why Lethring's patience matters
These hunters do not feed for a single meal. They move in the same rhythm as the one who waits in a long hunt, and that pattern is their true edge; they are strongest when the quarry tries to outrun the first attack and gets pulled into a second.

### Hooks
*The seam that kept moving.* A border caravan marks a fissure as safe each day because it has no deep cracks, then loses three people over one night after a Frayfang watch begins. The party must map where the riftglean bloom started, not where the hunters are standing now.

*The wrong lure.* A temple guard gives the wrong blood-oil and wakes a Frayfang brood from three different seams that do not share scent. One of the three is real; the other two are fake draws, and only one baited route lets a living body live long enough to escape.

*The sealed passage.* A local mine crew insists on passing through an old seam at dusk to keep the Frayfangs hunting a dead path. The route works, but one of the hunters returns with a Riftmangler-shaped wound from a bigger mouth deeper in, and the crew wants a cure for the pattern now feeding there.

<!-- author-notes -->
GM answers:

WHAT IT IS — Frayfang is a CR 2 skirmisher pack hunter unique to Malstaris seams. It exists to make riftglean swarms one-time prey and pass survivors toward higher predators.

CANON PROOF — `plane-malstaris` as primary habitat plus `daemon-lethring` as an affinity daemon through `culture/worships` is consistent with the deference gate: worship is allowed, parent-child daemon lineage is not used.

EDGE DECISIONS — one outward edge: `culture/worships -> daemon-lethring`, because the pack ritual behavior and timed hunt pattern is the reliable signature for this chain.

DEDUP / "WHAT IT IS NOT":
- `creature-gloamharrow`: gloamharrow is a CR9 pack ambush that rides wanspit marks and fights in open pursuit. Frayfang hunts with seam knowledge, no wanspit dependency, no mark trail.
- `creature-wanspit`: a wanspit is a parasite that marks and attracts. Frayfang is directly predatory and does not require a marker host.
- `creature-murkling`: the murkling is a blind little pack fighter. Frayfang packs are not cloud-form swarms and can carry a kill out of a crack.

FOOD-WEB LINKS (required for cross-links): Riftglean is explicit prey; Riftmangler is the next stop in the chain as Frayfang's regular kill target when they overfeed.

RESOLUTION BEAT — none. The closure is ecological: leave the Frayfang hunt alone and the chain remains balanced; push it off a seam and it pushes people into the Riftmangler's range.