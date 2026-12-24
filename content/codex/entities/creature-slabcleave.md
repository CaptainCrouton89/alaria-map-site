---
id: "creature-slabcleave"
name: "Slabcleave"
entityType: creature
blurb: "A fissure-fed aberration of the Wastes that rips stone, then keeps itself hunting by splitting into a second body."
tags: ["creature", "aberration", "wastes", "slab-underside", "threat"]
weight: minor
atmosphere: dangerous
role: brute
relations:
  - { rel: cosmology, kind: inhabits, target: "region-the-wastes", note: "it feeds from and remains in active Wastes faults where the crust keeps opening to the same pressure" }
statblocks:
  - { id: creature-slabcleave-dnd5e, system: dnd5e, label: "Standard", cr: 3 }
review:
  aiWritten: false
  action: keep
---
Where a fault in the Wastes wants to heal, a slabcleave arrives first and then keeps it open.
The body is a seam-heavy pile of stone with a living will, and it does not move quietly until it decides where the break should be made.
A person only notices it after the split starts: one crack, one pull, one new body pulling the same direction, and one more chance to fail.

A slabcleave is not Wracklimb, the blind motion-tracking debris construct, and it is not an Underrake, the ceiling-crawler that reaches down and pulls its prey up the rock. It does not wait for the tremor to pass; it makes itself part of that tremor.
It can do its most dangerous thing even after a lethal hit: the first split remains in the fight long enough for a second strike.

A slabcleave is fed by crossing crews, loose salvage lines, and anything that stays in the same fault for too long. It can be stalled by sealing the line and pulling people off the axis it wants, which makes the response tempo-heavy instead of a damage check.

*The road under the fault.* A survey team marked a Wastes skiff path with no one crossing twice, and still one day came back with six names crossed out. They had held the same route too long; the fault split, and the replacement split came through the same seam as the first casualty.

*The two-grain watch.* A foreman at an old well tried to answer one crack with torches and steel hooks. The first hook held, then the slabcleave split behind the next worker and kept hunting from that split. A second team won by leaving the fault line first, not by the hook.

*The court of one strike.* Two districts share one old route and now both avoid one section because one team tried to claim it as safe and the split moved toward their loudest fire. If they stay silent and split the route, the second body goes dull before the turn is out.

<!-- author-notes -->
GM answers:
- WHAT IT IS / WHAT IT DOES: `Slabcleave` is the CR3 Wastes brute assigned to Batch F-2. It is a mobile split-beast with a persistent fault behavior; killing one body is not guaranteed to end the threat.
- BEAT IV: yes, this is the batch's single corpse-seeds-the-next holder. In-play language is that the first dead split still keeps hunting pressure for a short moment unless the line is broken.
- CANON: sourced from `region-the-wastes` with no daemon-maker claim, no forge economy, and no contradiction with the slab-underside inversion pattern.
- DEDUP: not Wracklimb (passive debris tracker; no pressure-split persistence) and not Underrake (ceiling-hunt mode without this ground-split continuation).
- EDGE CHOICE: one outward edge only, cosmology/inhabits -> region-the-wastes.
- ROLE GATE: brute role stays unique for this batch and avoids duplicating another brute from this packet.

FACT CHANGED. The underrake used to be described here as falling on its prey. Its own page has it reach down and pull prey up.
