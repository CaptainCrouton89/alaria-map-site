---
id: "creature-ashknell"
name: "Ashknell"
entityType: creature
blurb: "A blind chimera of the Wastes that hunts heat-shadows and finishes prey by a concussive burst that breaks hearing before flesh."
tags: ["creature", "wastes", "slab-underside", "aberration", "lurker", "standard"]
weight: standard
atmosphere: cursed
relations:
  - { rel: cosmology, kind: inhabits, target: "region-the-wastes", note: "radiation-warped chimera bred in the burning-river banks where heat and void-wind shear every warm edge" }
role: lurker
statblocks:
  - { id: creature-ashknell-dnd5e-standard, system: dnd5e, label: "Standard", cr: 7 }
review:
  aiWritten: false
  action: keep
---
The Ashknell is a blind chimera from the Wastes banks that reads heat instead of sight, and it hunts the heat-shadow cast by living bodies the way a tracker reads a blade cut in cloth. It moves in a shallow curve toward that outline, then strikes in a burst of pressure that turns hearing into a crack at the edge of the body.

### The heat it tracks
Where a warm traveler, packhorse, or furnace-drift crosses a fissure margin, the Ashknell feels the shape that body leaves on the air and in stone. It cannot be fooled by color or motion; a calm person and a terrified person make the same heat pattern for too long if they stay warm. A party that crosses with cold packs and low heat signatures does not disappear, it becomes difficult to be found. The thing drifts off the heat-map and loses you.

### Why it hurts from farther away than the blade
A normal attack is not the end. When the Ashknell lunges, the air around it hammers itself inward and everything in the first ten feet must resist a pressure burst or be deafened and confused for a breath. A hit target can still stand, but not hear its own team in time to dodge the next pounce. This is the part players learn to fear after the second one because the second one is often the one that finishes the first.

### Not a shadow-ram of nearby beasts
It is not Underrake, the ceiling-clinging vibration hunter that follows the tremor and stays in the dark; the Ashknell uses heat-shadows and has no true upward-hunt shape. It is not the Wracklimb, which is a blind construct of wreckage that shambles by movement alone; the Ashknell is a wet-chimera of pressure and appetite, a low-noise stalker that punishes exposed heat.

### Hooks

*Cold first. Keep moving.* A caravan on the edge of a riverbank is still in a hot conversation, shouting orders and arguing while the heat map behind them stays loud. The Ashknell follows the shout-line, not the faces, and a single burst near the center of the group puts one handler out by the ear. The group learns to move in silence and in pairs with one man cold-carrying the water skin and one man carrying the rest of them.

*The dead corridor.* A salvage shaft beneath an old mine has burned its own ladders into weak glass. The crew says the corridor is haunted by a one-way blast from nowhere, and each alarm goes dead just before the next person tries to answer it. The source is an Ashknell crossing the heat line of the shaft's steam, and if they do not cross it in cold silence they lose one torch and one runner each pass.

*Heat for the hunt.* A village has started warming the crossing by putting charcoal in the only working pit at the river crossing, because it stops one kind of fog and one kind of beast. The Ashknell has made the pit into a hunting bell instead, and the old guard now asks for a different cure: a controlled cool-down route that makes the beast move through the empty corridor while the people move the other way.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):
- Core claim: the Ashknell is an aberration niche in slab-underside heatbank ecology that hunts heat-shadows for a live-body track and is strongest when heat is exposed.
- Canon proof: reasoned from `region-the-wastes.md` and the permanent burning-river pressure around the Wastes margins; no new planar or daemon mechanics, no death-strand mechanics.
- Food-web logic: the creature feeds on exposed warmth and movement, avoids cold packs, and competes with smaller foragers near heat corridors. It is a predator that forces route change rather than territory claims.
- Dedup and distinctness: contrasted directly with Underrake (vibration/ceiling-tracker) and Wracklimb (debris-construct tremor predator). This preserves the one-sense rule as the defining split.
- Edge: exactly one outward edge on this file, cosmology/inhabits -> region-the-wastes. Reverse computed by build.
- Bounded lore risks: no bound-family list in death residue; the entry has no death-residue section by design for this footprint.