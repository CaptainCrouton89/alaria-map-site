---
id: "creature-coldwane"
name: "Coldwane"
entityType: creature
blurb: "A moving front of Nilus on the underside, Coldwane erases warmth in broad sheets and drifts toward the rock like weather with no mercy."
tags: ["creature", "wastes", "slab-underside", "void", "wild-elemental", "major", "brute"]
weight: major
atmosphere: cursed
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-void", note: "born from open Nilus bleed where the seam stays open and absence moves through the Wastes as a front" }
role: brute
statblocks:
  - { id: creature-coldwane-dnd5e-standard, system: dnd5e, label: "Standard", cr: 12 }
review:
  aiWritten: false
  action: keep
---
Coldwane is no animal with a home route. It is a front of moving absence, wide and low and dead, that slides across the underside where the stone is oldest and the air keeps giving way toward the rock. In inverted gravity it drifts that way on purpose, so its path reads like weather and every warm body on its wake reads like a signal.

### Why it moves this way
A warm fissure, a lamp line, even a line of heated plate can pull Coldwane toward the surface of the front. As it passes, torches die, heated metal sings down into black, and the hard cold that follows eats the comfort from a party faster than any claw. A crew learns to treat it as terrain: a route that was warm at the start of a watch can be an ambush corridor by the end of it.

### What it does to ecology
Heatvent and Cinderspark both lose their edge inside the front, and Sumpdampen spends longer to spread when the absence is already pulling the heat away from the cracks. The big effect is not a single kill, it is a corridor denial: beasts and scouts disappear first because every warm breath turns into a bad trail and nothing tracks the front reliably.


### Hooks

*The relay that should have waited.* A relay team has mapped a crossing in a spell of calm weather and sent the first run. Coldwane was not on the map when they planned it, and the first return pair comes back with only one torch still lit and no useful map left in either voice line. They need a replacement route now, and the only usable one starts where the front ends, which is controlled by a hostile crew on a ridge they thought was empty.

*The missing heatstones.* Three heatstones used for signal relays vanished from a known cache with no noise and no track; each disappeared during the same cold spell. The last engineer says the stones were taken by no hands because the ground between cache and ridge had gone too flat to carry sound. If Coldwane passes, those missing stones become the next dead zone marker, and only a hard cold-carrying line holds.

*The impossible rescue.* A forgemaker still breathes in a sealed rig at the edge of a cold front and is not yet dead, but every aid call from inside the pocket loses the same rhythm. A rescue has only one chance: enter from the cold side and drag the rig under a dead-warm line, where the front thins before it hits the ridge. If they do it from the wrong flank, the rig becomes part of the front, and the party will see one heat signature in and another after the fact.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):
- Core claim: Coldwane is a CR12 slab-underside wild-elemental (void) that functions as a moving absence front, created by permanent Nilus bleed and permanent seam behavior. It is not a named predator with one kill tactic; it is terrain-scale control with lethal edges.
- Canon coherence: uses `magic-void` directly and `region-the-wastes` dynamics of inverted gravity and seam behavior; no daemon owner is introduced because `magic-void` in this partition is not daemon-owned.
- Food web and ecology: it suppresses and redirects heat signatures that Heatvent and Cinderspark use, while Sumpdampen and warm life get forced into colder channels. Its role in local behavior is a moving choke in heat-corridor planning.
- Dedup and distinctness: compared to Rimedam, from the Void cluster, and Sallowdrift, from Malstaris. Rimedam is a small-volume aberration with brood and heat-drain touch; Sallowdrift (now part of Effacer, as its small form) is a gray patch that takes feeling and does not move as a single front. Coldwane is the moving sheet of void-cold. This is explicit against both.
- Edge choice: one outward edge, cosmology/attunedTo -> magic-void. This is the true single fact that makes the ecology distinct; inhabitants in the Wastes remain in `region-the-wastes`, but inhabits would duplicate the place relation and overstate movement semantics.
- No residue section included by design for this batch: Coldwane is a moving front, not a lingering remnant on death, and its operational answer is reroute planning under exposure, not corpse management.