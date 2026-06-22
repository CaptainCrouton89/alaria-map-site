id: "creature-steamspore"
name: "Steamspore"
entityType: creature
blurb: "A vent-spawning artillery fiend of Argysis that gathers toxic mist into one hard burst and marks deep-road traffic in the same breath."
tags: ["creature", "subterranean", "artillery", "ablative", "phlethageros"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-phlethageros", note: "a wet-vent denizen of the Phlethageros underside, where deep pressure pulses feed its spore jets" }
role: artillery
statblocks:
  - { id: creature-steamspore-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
Steamspore is a squat, pale-throated denizen of deep-gas pockets that lives where pressure drops into a dead shaft and everything else goes blind for a breath. It gathers rot in a wet chest of sacs, then fires a hard jet of spore-dense steam where the seams stay warm. One cast marks a corridor like a painted line on wet stone: whoever survives it goes where the shaft does.

### What it throws
Its body does not chase. It does not follow tracks or search for cover. It waits for vibration, opens a seam-sac, and throws out a burst that is both fog and stone grit bound together by pressure. Even when the shot does not hit, it settles under lip edges and in broken lungs.

A creature marked by Steamspore does not become afraid. It becomes expensive. The spore jet sticks in warm blood, forces shallow breaths, and leaves the victim looking for a second wound it does not yet have. The same line where the blast lands is often the same line where a predator behind it arrives within moments.

It is not a boltstope, though it is also an artillery hunter. Boltstopes compress air in the dead deep and fire a clean force line. Steamspore carries chemistry in the same breath, and the line from a Steamspore strike stays in the air for rounds; a creature can still be found by it after the blast. It is also not a crustgnaw; a crustgnaw changes the rock itself and leaves bare crust, while this one makes a dangerous haze over a corridor.

The deeper a vent is, the steadier the creature gets. That is why old crews call it a weather sign: a single burst from the same seam in a shift means another pulse from the same seam. Kill one and the dark water around that seam runs clearer for a day. Leave it alone and the next map line reads one line deeper toward a deeper river.

*The wrong weather.* Two teams race the same deep channel to reach a sinked cargo crate and start in different places of the same shaft. One team reaches the turn first and finds a clear shaft with no spore mist. The other team is still two turns behind when the shaft blooms. The first team has three breaths left to cross a still-clean seam, the second has six minutes of choices before the next line in that same shaft marks where the next ambush waits.

<!-- author-notes -->
GM answers (mysteries must-have-answers):

WHAT IT IS — slot 2, CR2 artillery, a line-capable vent specialist on plane-phlethageros. It trades in ranged control by terrain-marking mists and a persistent respiratory effect so a party can read ambush arcs from the blast pattern.

CANON — inhabits `plane-phlethageros` per assignment. Phlethageros supports inverted gravity and underside habitats. The creature adds a volatile ecological layer without altering plane physics.

DEDUP — explicit in-body:
- NOT boltstope. Boltstope is a dead-deep pressure cannon. Steamspore is a vent chemist that loads, fires, and leaves residue haze.
- NOT crustgnaw. Crustgnaws graze mineral crust and leave bare rock paths; Steamspore marks wet corridors with lingering venom and does not alter the crust.

EDGE — one relation only. `cosmology/inhabits -> plane-phlethageros` is target-verified.

NAMING/STATBLOCK — descriptive name with no reserved head, statblock id `creature-steamspore-dnd5e-standard`, role `artillery`, CR2.

STATBLOCK consistency: CR2 gives PB +2; hit dice `5d8+10` yields hp 33 with flat bonus +2, matching `con` +2; `+5` to hit from `dex` +3 and PB +2; `perception` 3 gives `passivePerception 13`.