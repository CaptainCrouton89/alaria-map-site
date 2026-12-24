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
  - { id: spitneedle-dnd5e, system: dnd5e, label: "Standard", cr: 3 }
review:
  aiWritten: false
  action: keep
---
A spitneedle is a cactus that spreads its seed by shooting it into living flesh. All through the growing season it swells barbed seedpods under pressure. When something warm-blooded walks within reach of its roots, it fires a volley of them. The pods fly so far that anyone on foot takes the first hit well before they can close the distance to the plant.

### The seed in the wound

The barbs hold a pod in the flesh, and unless it is dug out, the seed inside takes root. Over the following days a seedling grows deeper into the wound and feeds on the host's moisture and meat. The host bleeds and weakens until someone cuts the seedling out or it kills them. A traveler who is shot crossing a spitneedle flat and not properly treated reaches the next camp with the barb still in the leg, greener and deeper than before. The longer they wait, the worse the cutting will be.

If the host dies, a new spitneedle sprouts from the body. The host may have walked a long way by then, so a single plant can spread its young across a whole crossing without ever moving.

### How a flat covers itself

Spitneedles stand alone, each about as far from the next as its pods can fly. In a mature stand on the open Sandreach the plants' ranges overlap, and a traveler leaving one plant's reach is already inside another's. The stand can cover a wide stretch of flat this way, and there is almost no cover on it.

Cisternback herds and the broad-bodied sandshroud both carry pods stuck in their hides for miles. New plants come up wherever the wounded animals went, so the stand slowly spreads along the migration lines.

Where a snarespine, a barbed cactus-vine, has sealed a defile, a spitneedle often roots on the open ground just past it. The vine holds whatever enters the gap, and the spitneedle shoots the travelers and animals that bunch up waiting to get through.

### Hooks

*The crossing that shoots back.* A shortcut across an open Sandreach pan has started maiming the parties that take it. Drovers and animals reach the far side with barbed pods sunk in them, and two people have since died of wounds that "would not close." A stand of spitneedle has grown up on the pan, and the map still sells it as the fast way. Someone has to clear a lane by burning the plants. The party doing it will be on open ground with no cover and a long way to the far side, and if they bunch up around one plant they are easy targets for the next.

*The green wound.* A caravan guard took a pod in the shoulder two days ago and would not let the surgeon dig deep. Now the shoulder is hard and turning green, and he is feverish and behaving strangely. The seedling in him is well rooted, and a camp surgeon cannot take it out cleanly without help. He has perhaps a day before it is too deep to cut out without killing him.

<!-- author-notes -->
GM answer / mystery: none hidden — both hooks resolve plainly (burn a lane; cut the seed out in time). Resolution beat = (iv) corpse-seeds-the-next: a host who dies sprouts a new spitneedle. This is the ONLY corpse-seeds-next beat in batch C. (The green-wound hook is a rescue-clock for ONE victim but the creature's defining resolution beat is the corpse-sprouts mechanic; the rescue framing belongs to C2, so I kept C4's emphasis and closer on the seeding, not on a rescue clock — checked against the rotation.)

Canon coherence: inhabits 3662 (Sandreach, verified content/codex/entities/sandreach.md) — the massive open desert whose flats give the plant the unobstructed killing ground its spacing-by-volley-range strategy needs. No cosmological/planar/strand/magic claim; a mundane ballistic-dispersal carnivorous cactus (real-world squirting-cucumber / sandbox-tree pressure-dispersal pushed to predation). inhabits validly targets a place.

Dedup vs extant: the only existing desert "artillery" is creature-welldredge (a salt-and-bone necropolis thing, daemon-Asha residue, Al G'hesh) and creature-sunscald (cohered light) — both ranged but neither a plant and neither a seed-implanter. No existing creature plants young in a living wound. Distinct from creature-blightauger (a buried PARASITE that bores into megafauna and rides it draining) — the auger is an animal that enters the body itself; the spitneedle FIRES a seed from range and the seed is the offspring, a botanical dispersal, not a parasite riding a host. Stated by mechanism, no negation-section.

Food-web cross-links (prose, by name, no edge): cisternback and sandshroud (existing desert fauna) carry lodged pods and disperse the stand along migration lines; snarespine (C3) — spitneedle roots just past a sealed defile, the controller-holds/artillery-shoots pairing (reciprocal to snarespine's note).

Edge decision: cosmology/inhabits → 3662 (place). One outward edge, one direction, reverse not authored. Chose inhabits over originatedIn because the spitneedle is defined by occupying and covering open flat ground (its whole tactic is the terrain it stands on); it dwells the Sandreach flats rather than being merely native to them.

Naming head: -needle (grep-verified 0 prior name-SUFFIX uses across content/codex/entities/ name frontmatter; "Spitneedle" 0 entity collisions). RENAMED from the original "-seed" submission: -seed collided with the existing creature-wanderseed.md ("Wanderseed"), so the head was swapped to -needle from the Batch C exclusive pool (concept/CR/role unchanged — still the barbed-pod artillery cactus). Corpus-names.txt carries Needlekelp / Needlereed / Needleknot, all of which use needle as a PREFIX (head -kelp / -reed / -knot), so -needle as a suffix-head remains fresh. Spit- prefix names the firing; distinct from existing "Wanspit" (head -spit).

CHANGED FACTS. Challenge rating 3, was 4. The guard in the second hook was hit two days ago. His hit point maximum fell from 11 to 8 on the first day and to 6 on the second. He has rested and has 6 hit points. Cutting the seed out now deals 5 damage. Another day's loss of 5 would leave him at 1.
