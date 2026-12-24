---
id: "creature-loftsear"
name: "Loftsear"
entityType: creature
blurb: "An ash-feathered flyer that lives in the dead forges' hot updrafts, riding the thermal columns and dropping on whatever the heat lifts to it."
tags: ["creature", "flyer", "astral", "fire", "skirmisher"]
weight: standard
atmosphere: ancient
role: skirmisher
statblocks:
  - { id: loftsear-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-air", note: "a wind-riding scavenger-flyer attuned to the air-current, living on the thermal columns the abandoned forges still throw up" }
review:
  aiWritten: false
  action: keep
---
Loftsears are lean ash-grey flyers that have made a living from the dead forges' last warmth. The galleries are cold, but the cold changes by shaft; banked residue and the Eldcrucible's deep heat still throw slow thermal columns upward, and the birds ride them. Built for it, all wing and light hollow body, a Loftsear can hang in a rising column for an hour without a wingbeat, watching the gallery floor far below for anything worth a stoop.

It eats what the heat lifts. Cinder-moths and the small things that breed in the warm cracks, scraps a salvage crew leaves, the loose ash-life that drifts the upper shafts — a Loftsear takes them on the wing in a single searing pass and is gone before the catch knows it was hunted. It does not fight what it cannot carry. A party crossing a gallery is beneath its notice unless they corner it or threaten a nest, and then it answers the way a small fast thing does, with a raking stoop and a spat ember and an immediate retreat back up the column where nothing heavy can follow. The heat is its country. Drive it down to the cold floor and it loses the one advantage it has.

It is the same stock as the cinder-ravens that range the broken gallery-mouths and the open lanes beyond, the loftsear being the one that never left, content to ride a single shaft its whole life rather than chase the forges' warmth out into the astral dark the way the larger flocks do. Where a Driftscorch is loose forge-heat with no mind, a Loftsear is a mind that has learned to live on exactly that heat, and it knows long before any salvager does when a thermal is changing — a gallery full of Loftsears spiralling suddenly higher and tighter is the surest sign that something below has changed the way the forge breathes.

### Hooks

*The birds that knew first.* A salvage crew working an upper gallery notices the Loftsears that always hung in the shaft above them climbing all at once, abandoning a column they have ridden for as long as anyone has worked the place. The thermal is shifting because the heat that feeds it has grown. Far below, in the deepest hall, the Eldcrucible has woken. It is the largest of the haunts in the forges. It never leaves that hall, but its heat is climbing through the floors above, and the birds felt the breath of the forge change a full day before the crew will feel the floor warm under their boots.

<!-- author-notes -->
GM answer / what it is: the CR 2 skirmisher flyer of Batch C — the "small ash-raven cousin / updraft-rider that rides the forge's thermal columns." Live lever: it is a living early-warning system — Loftsears climbing en masse means a thermal is changing, i.e. the Eldcrucible (C2, now part of Forgewraith) has woken and its heat is climbing. It never leaves its hall. That makes a CR 2 footnote-flyer a GM instrument, not just an encounter (ties C5→C2). Resolution beat = none.

CANON: magic-air = the air current / element of wind and sky (verified). It is a beast/flyer (not a haunt, not elemental) attuned to the air-current it rides; thermal columns off the cold Vyko forges (plane-celestial-forges) + the cinder-raven flocks of the broken gallery-mouths and open astral lanes (the wider A3/F2 ash-raven flock named in the batch plan) are referenced in prose only. No soul/strand/death claim, so no "not undead" disclaimer (correctly omitted — it is a living animal). No daemon mechanic.

EDGE DECISION: cosmology/attunedTo → magic-air (verified), NOT inhabits → plane-celestial-forges. Chosen for two reasons: (1) truest tie — it is defined by the rising air-current it rides, a genuine wind-servant; (2) edge spread — this is the second off-plane variation in Batch C, giving the batch inhabits-plane ×3 (Hearthember, Eldcrucible, Musterbellows), attunedTo magic-fire ×1 (Driftscorch), attunedTo magic-air ×1 (Loftsear): three edge targets across two edge kinds, satisfying "spread edge types, do not make all 5 the same target." The batch-plan default for C5 was inhabits-plane; I varied it truthfully (a wind-rider's truest tie is the wind) and log the deviation here.

DEDUP: distinct from Driftscorch (C3, mindless loose forge-heat) — the positive distinction "loose heat with no mind vs a mind that lives on the heat" is woven into the body, not a contrast section. Distinct from the wider cinder-raven flocks (A3/F2) as the sedentary single-shaft variant that never left — positive framing. No residue-on-death section (an ordinary bird-carcass; footnote-weight, skipped per the rule).

NAMING-HEAD: "-sear", assigned C5, grep-0 as a name-ending (existing "sear" hits — charnjamb etc. — are body substrings). Prefix "Loft-" (to rise on air) grep-0 as a creature name. Non-banned.

STATBLOCK: loftsear-dnd5e-standard.yaml, CR 2, PB +2. Skirmisher: AC 14, 40 hp, fly 60 (walk 10), Flyby + Thermal Rider, Searing Talons multiattack (slash + 1d4 fire) + Cinder-Spit ranged (Recharge 5–6, DC 13). Fire resistance (lives on heat) not immunity — it is a living flyer, not elemental. statlint --strict: 0 warnings.
