---
id: "creature-mutewelt"
name: "Mutewelt"
entityType: creature
blurb: "A seam-anchored ambusher where sensation peels away from a person in slow layers, and rescue is a race before the final layer is gone."
tags: ["creature", "void", "slab-underside", "aberration", "standard"]
atmosphere: cursed
weight: standard
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-void", note: "a point of active Nilus that removes sensation rather than unmaking the body outright" }
role: lurker
statblocks:
  - { id: mutewelt-dnd5e-standard, system: dnd5e, label: "Standard", cr: 7 }
review:
  aiWritten: false
  action: keep
---
A Mutewelt is an ambush node where the underside goes hollow around one body at a time, and the first thing gone is not life but sensation. In the first breath, hearing slides away. In the second, touch and balance fail together. On the third, a person still stands and still breathes and is already missing from the room.

### What it takes
A Mutewelt does not feed on blood. It feeds on contact with what is present. A touch from it first takes warmth from reaction, then removes the nervous lock that lets a person notice themselves being taken. The victim becomes an outline to everyone else, as if the room has kept them and forgotten what to call them. In that state, Mutewelt has a minute to close the seam around the prey and finish the removal.

### Rescue clock
The removal is not instant. A void-shaper can pull a victim out before the final layer lands, and that is the creature's one practical mercy: this is a rescue-clock with rounds, not a permanent curse. At first impact, the victim is dazed and takes no more than 6 rounds of active drag. If they are hauled out beyond 30 feet of the node before the fifth strike lands, they can be rebuilt by memory and care and survive. If no one gets them out, the seam takes the whole shape. What leaves is an absence with no corpse to identify.

### Why it is not elsewhere
It is not `creature-lacuna`, because a lacuna eats the spirit-strand directly and makes an entire name disappear by taking it. A Mutewelt works through layered sensation and body-hold, and can be countered with speed as much as with void craft. It is not `creature-sallowdrift` either; sallowdrift drains feeling out of people over distance, while this one strips one target in a still place.

### Who it serves
A Mutewelt is most dangerous when tied to a Hushknap seam-knot and one Nullrasp corridor. The knot gives the warning, the Nullrasp moves the crowd, and this point takes one, then another, in the same breath. It is why local salvage crews stop with one torch in one hand and three hands full of rope: in this cluster, rope can outwork blades.

### Hooks

*The silent hour.* A descent watch counted sixty minutes and found no change in ambient sound for a full minute, then suddenly the entire line forgot where one worker had been standing. The worker was never found after that watch, and the seam-map for the day points to one known Mutewelt with a Hushknap on its mouth.

*Count the rounds.* A void-shaper escort says they can pull one body through the seam if pulled to the mouth within five rounds of first contact. No one has done it with full panic because panic is the first thing a Mutewelt steals. The party must carry the map, the time, and one person who can watch a clock while everyone else loses confidence.

*The seam and the ledger.* A mine guild has six missing names over two seasons and two body bags. Neither is from combat. Both were from silent drills where no one reported danger in the order the way they thought they did. They want the seam-seals tied and the old Nullrasp lines blocked, or a full season of wages to families who now have no one to sign for the missing.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / concept:
- CR7 seeded lurker standard. Mutewelt is a point-ambush void aberration that deletes sensory presence in layers and creates a rescue clock for players who can act fast.

CANON COHERENCE:
- Anchored to the W6 seam-lore: seam pressure on the underside of the slab can produce active absence nodes, and Nilus works as an absence principle that un-makes without the full void-native finality. Mutewelt is a local node of that process, not a separate cosmology claim.
- Outward edge is `cosmology/attunedTo` -> `magic-void`.

DEDUP / WHAT IT IS NOT:
- Not `creature-lacuna` (the spirit-strand predator). A Mutewelt steals present sensation and presence, then collapses if a victim stays.
- Not `creature-sallowdrift` (slow field flattening, affects feeling at region scale). Mutewelt is immediate, local, and point-based.

FOOD-WEB / CLUSTER LINKS:
- `creature-hushknap` often appears ahead of its seam.
- `creature-nullrasp` funnels groups into mutewelt lanes.
- The node lies within the same Void-court range as `creature-voidtemper`, which can ignore normal patrol order.

BEAT DISCIPLINE:
- B3 is explicitly the one banned-beat user in this batch. Resolution is beat (iii) rescue-clock: a void-shaper can save a victim before the final layer lands.
- No other banned beat appears in this creature.
- No death-residue section used; mutewelt leaves nothing beyond immediate losses and route effects.
