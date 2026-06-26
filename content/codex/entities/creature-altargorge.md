---
id: "creature-altargorge"
name: "Altargorge"
entityType: creature
blurb: "A carrion-creep that waits for the smoke to clear, then reads every wound the rite leaves behind."
tags: ["creature", "zylogmus", "carrion", "lurker"]
weight: standard
atmosphere: cursed
relations:
  - { rel: cosmology, kind: inhabits, target: "region-zylogmus-eternus", note: "it runs the dead corridors and altar-floors where sacrifices fail, spill, and leave a residue for scavengers" }
role: lurker
statblocks:
  - { id: altargorge-dnd5e-standard, system: dnd5e, label: "Standard", cr: 5 }
review:
  aiWritten: false
  action: keep
---
An altargorge is the cleaner that comes after everyone has already paid. It does not strike at the living altar-goer; it arrives when the smoke drops and the guards go quiet. Its tongue is a blunt plate, made for lifting what the rite missed: the blood film under fingernails, the cloth soaked at the lip, the cracked bone and wet hide the sacrifice leaves.

It feeds on leavings as a ledger. Each mark it reads tells it whether a victim was spared, sold, or dragged from a higher price than the corridor deserved. A creature that has eaten this feed becomes part of the altar memory. A survivor who can smell it feels the same dread as if someone had read their debt.

The danger is its hunger for pattern. It can stay in the corridor for a week on the same altar ring and not move if no new flesh arrives. Once a fresh rite starts nearby, it follows the exact line of the blooddrain to the carcass, and all that follows are smaller predators and the people who learn to follow a body where no one still lives. Prayer passes beyond it. Only dead matter and still corridors call it.

### What it is not

The Tithewarden is a demon that herds the living toward the fire under demon-host authority. The altargorge has no rank and herds nothing; it cleans the remains and reads what the fire missed. The Goreflense strips the offering spray before the blood cools. The altargorge waits until the corridor is empty and the rite is finished. It cannot touch prayer and does not feed on anything that is still alive.

### What comes after
A party that kills the first altargorge in a district will often find a second one in the adjacent dead lane within an hour. That second one has already learned where the next altar keeps its leftovers. This is a food-web lever and a social problem: if the rites keep moving and the waste keeps gathering, carrion grows faster than the guards can burn it.

*The ledger of small leftovers.* A shrine district has started missing its unfit workers. No one is taken in combat. They are only the ones found with clean cuts and clean prayers, but the scraps are gone before dawn. A fresh altargorge is under the altar-furrow, and every corpse has a long trail of bite-halo behind it before anyone ever sees a predator.

*The long corridor game.* A squad clears one altar line, seals the floor drains, and moves the remains at once. A second squad does neither, and the altargorge chain teaches them what that means when the third altar burns: every cleaner from the region arrives with memory and feed. One clean lane or none are the options.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. CR5 lurker and carrion-scavenger in the blood-residue chain. It stays off active combatants, enters when the rite is over, and extracts value from altar leavings. Its ecology is stable where offerings are frequent and unremoved spill is common.

CANON CHECK. Uses `region-zylogmus-eternus.md` for sacrificial infrastructure and the corridor/curfew behavior. No prayer-system claims; this creature exists only in the physical aftermath of sacrifice.

DEDUP / "WHAT IT IS NOT". Distinct from `creature-tithewarden.md` and `creature-undermaul.md` by action type: one enforces condemned flow, the other is an impact force. Altargorge is a leavings-reader and carcass-consumer with no demon-host behavior. Also distinct from `creature-falsethurible.md`; there is no live prayer theft and no reroute behavior.

EDGE CHOICE. `cosmology/inhabits → region-zylogmus-eternus` because this is site-bound carrion ecology and not a current-facing worship network. `originatedIn` would under-express the layer for an underface resident; `inhabits` is canonical for corridor fauna.

FOOD-WEB CROSSING. Eats leavings from ritual failures and the victims the goreflense has pre-scored. Its scavenging cleans the zone but spreads pressure to bloodglut and ventbloat cycles by stripping the remains quickly, which keeps the skimmer population predictable. Inversely, removing altargorge bodies lets the whole residue chain keep feeding and compounds the next loss.

RESOLUTION BEAT = NONE. The live lever is investigation: follow the altargorge's feeding trail to find what the rite actually left behind — a body that was not burned, a victim who was sold instead of sacrificed, a corridor that paid its grid-debt with the wrong blood. The creature is a cleanly killable lurker, but killing it destroys the reading it carried, and a party that tracks one instead of killing it learns the district's real ledger. This is an intelligence lever, distinct from the goreflense's cadence-change and the ventbloat's bait-and-relocate.

NAME: `Altargorge` carries head `-gorge` and ties directly to the slot's assigned role.
