---
id: "creature-spitneedle"
name: "Spitneedle"
entityType: creature
blurb: "A Sandreach cactus that fires barbed seedpods at anything warm-blooded, planting a seed in the wound that grows until it is cut out."
tags: ["creature", "desert", "plant", "artillery"]
weight: standard
atmosphere: cursed
relations:
  - { rel: cosmology, kind: inhabits, target: "3662", note: "stands singly across the open Sandreach flats, spacing itself by the range of its own volleys so that a stand of spitneedle covers a wide crossing in overlapping fire" }
role: artillery
statblocks:
  - { id: spitneedle-dnd5e, system: dnd5e, label: "Standard", cr: 4 }
review:
  aiWritten: false
  action: keep
---
A spitneedle is a cactus that disperses its seed by shooting it into living flesh. Most desert plants spend a season coaxing a bird or a beast to carry a fruit off and drop it somewhere new. The spitneedle skips the bargain. It swells barbed pods under hard internal pressure all through the growing season, and when something warm crosses the reach of its roots it fires — a volley of pods flung far enough that a thing on foot takes the first hit well before it can close the distance to the plant. The pod is the seed's vehicle, and the wound is where the seed wants to be.

### The seed in the wound

A pod that strikes does more than cut. It lodges, barbs holding it in the meat, and unless it is dug out it does what a seed does. It roots. Over the following days a seedling drives into the wound, taking moisture and meat from the host, and the host bleeds and weakens and carries the growing thing with them until someone cuts it free or it kills them. A traveler shot crossing a spitneedle flat and not properly treated will reach the next camp with a barb still in the leg, and the barb will be greener and deeper than it was, and the longer it waits the worse the cutting-out. A host who dies of it does the plant the favor it was built for: a new spitneedle sprouts from the body, wherever the dying carried it, which is how a single plant seeds a crossing it could never have walked.

### How a flat covers itself

A spitneedle cannot move, so it solves range by spacing. The plants stand apart at roughly the throw of their own pods, and a mature stand on the open Sandreach lays down overlapping fire across a wide stretch of flat — cross one plant's reach and you are already in the next one's. There is no cover out there worth the name, which is the point; the spitneedle is a desert artillery piece that chose flat killing ground on purpose. Cisternback herds and the broad-bodied sandshroud both carry pods stuck in hide for miles, so the stand creeps outward along the migration lines, seeding wherever the wounded went. Where a snarespine has sealed a defile, spitneedle often roots on the open ground just past it: the vine holds what comes through, and the cactus shoots what bunches up waiting to get through.

### Hooks

*The crossing that shoots back.* A short-cut across an open Sandreach pan has started maiming the parties that take it — drovers and animals reaching the far side with barbed pods sunk in them, and two who later died of wounds that "would not close." The pan has grown a stand of spitneedle, and the map still sells it as the fast way. Clearing a lane means burning the plants without bunching the party in another one's reach, on open ground with no cover and a long way to the far side.

*The green wound.* A caravan guard took a pod in the shoulder a week back and would not let the surgeon dig deep, and now the shoulder is hard and greening and he is feverish and strange. There is a seedling in him, well rooted, and taking it out cleanly is past what a camp surgeon can do alone. He has perhaps days before it is in too deep to cut without killing him.

<!-- author-notes -->
GM answer / mystery: none hidden — both hooks resolve plainly (burn a lane; cut the seed out in time). Resolution beat = (iv) corpse-seeds-the-next: a host who dies sprouts a new spitneedle. This is the ONLY corpse-seeds-next beat in batch C. (The green-wound hook is a rescue-clock for ONE victim but the creature's defining resolution beat is the corpse-sprouts mechanic; the rescue framing belongs to C2, so I kept C4's emphasis and closer on the seeding, not on a rescue clock — checked against the rotation.)

Canon coherence: inhabits 3662 (Sandreach, verified content/codex/entities/sandreach.md) — the massive open desert whose flats give the plant the unobstructed killing ground its spacing-by-volley-range strategy needs. No cosmological/planar/strand/magic claim; a mundane ballistic-dispersal carnivorous cactus (real-world squirting-cucumber / sandbox-tree pressure-dispersal pushed to predation). inhabits validly targets a place.

Dedup vs extant: the only existing desert "artillery" is creature-welldredge (a salt-and-bone necropolis thing, daemon-Asha residue, Al G'hesh) and creature-sunscald (cohered light) — both ranged but neither a plant and neither a seed-implanter. No existing creature plants young in a living wound. Distinct from creature-blightauger (a buried PARASITE that bores into megafauna and rides it draining) — the auger is an animal that enters the body itself; the spitneedle FIRES a seed from range and the seed is the offspring, a botanical dispersal, not a parasite riding a host. Stated by mechanism, no negation-section.

Food-web cross-links (prose, by name, no edge): cisternback and sandshroud (existing desert fauna) carry lodged pods and disperse the stand along migration lines; snarespine (C3) — spitneedle roots just past a sealed defile, the controller-holds/artillery-shoots pairing (reciprocal to snarespine's note).

Edge decision: cosmology/inhabits → 3662 (place). One outward edge, one direction, reverse not authored. Chose inhabits over originatedIn because the spitneedle is defined by occupying and covering open flat ground (its whole tactic is the terrain it stands on); it dwells the Sandreach flats rather than being merely native to them.

Naming head: -needle (grep-verified 0 prior name-SUFFIX uses across content/codex/entities/ name frontmatter; "Spitneedle" 0 entity collisions). RENAMED from the original "-seed" submission: -seed collided with the existing creature-wanderseed.md ("Wanderseed"), so the head was swapped to -needle from the Batch C exclusive pool (concept/CR/role unchanged — still the barbed-pod artillery cactus). Corpus-names.txt carries Needlekelp / Needlereed / Needleknot, all of which use needle as a PREFIX (head -kelp / -reed / -knot), so -needle as a suffix-head remains fresh. Spit- prefix names the firing; distinct from existing "Wanspit" (head -spit).
