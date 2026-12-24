---
id: "creature-dunsquall"
name: "Dunsquall"
entityType: creature
blurb: "A huge, blind dust-storm that crosses the Sandreach each storm season, burying caravans and moving the dunes so that old routes can't be trusted."
tags: ["creature", "desert", "wild-elemental", "sandstorm"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: inhabits, target: "3662", note: "roams the open reaches of the Sandreach, recurring each storm season and redrawing whatever ground it crosses" }
role: controller
statblocks:
  - { id: dunsquall-dnd5e, system: dnd5e, label: "Standard", cr: 13 }
review:
  aiWritten: false
  action: keep
---
A dunsquall is a dust-storm that has grown large enough, and lasted long enough, to behave like a creature. It is a churning brown mountain of driven sand, a half-mile wide at the front and tall enough to blot out the sky. The heat and high wind of the Sandreach raise storms of this size every storm season. It has no eyes and wants nothing, and it rolls wherever the heat and the wind carry it.

As it passes, it picks up whole dune-fields and sets them down somewhere else. A crossing that was firm gravel in the morning, marked by a line of cairns, can be under thirty feet of new sand by dusk. The well is buried with it, and so is any caravan that was on the road.

### Buried trains and changed roads

The storm buries people by accident. If a caravan is in its path, the moving sand smothers the people and animals where they stand and buries them with their carts, wherever the storm happens to drop its load.

It kills more travelers after it has gone. The storm moves soft sand onto firm ground and leaves firm ground where the soft sand was, and it knocks down or buries many of the landmarks that guides steer by. The cairns that survive may now stand over sand that will sink a cart to its axles. Most caravans lost to a dunsquall are lost about a week later, when a guide who knew the old crossing leads them confidently onto ground that has changed.

### How the nomads live with it

The dune-nomads plan their year around the storm season. They watch the sky and smell the sand for signs of the first front, and they leave the open reaches well before it arrives. Once the storm has passed, they survey the desert again. They walk each changed crossing to find where the firm ground is now, and they set new cairns along it. Until that is done, nobody should trust the old marks.

### Hooks

*The rewritten crossing.* A dunsquall passed over the season's main Sandreach caravan-line a month ago. Three trains have vanished there since, all led by guides who swore they knew the ground. The storm moved the soft sand and left the old cairns standing, so the marked route now runs over ground that sinks a cart to its axles. A caravan-house has lost too much to put it down to chance. It wants the line surveyed again before the next train leaves, and it wants to know whether a rival has been steering trains wrong on purpose.

*Under the new dune.* A nomad who tracked the last dunsquall is certain that a rich train lies under a dune the storm raised a season ago. Deep, dry sand preserves what it buries, so the cargo should be intact. The nomad can find the dune and wants diggers. The calm season is the time to dig, but dunsquall fronts cross the same reach at roughly the same time each year, and no guide can promise that the next one is far enough off to finish the dig.

*The smell before the front.* A border-town that lives by the Sandreach trade used to rely on an old nomad who could smell a front a day before it came. The nomad has died without passing on the skill, and the town is now sending trains out with no warning of a storm that can bury a crossing in an afternoon. It will pay for a reliable way to predict when the season's dunsqualls will reach it. A dune-cult knows how, but the town has been crowding the cult's grazing land for a generation, and the cult has no reason to help.

<!-- author-notes -->
GM answers / canon-coherence:

WHAT IT IS / SLOT — Batch E #4: CR13 controller, wild-elemental niche, desert biome, standard weight. A great BLIND, will-less dust-storm that buries and, crucially, REDRAWS terrain. Live GM lever: it closes a crossing not by holding it but by erasing the map of it — caravans die a week later steering across ground the storm rewrote (the central distinctive mechanic and the controller fantasy: terrain/navigation control at landscape scale).

DEDUP — the load-bearing non-collision is vs SUNSCOUR (creature-sunscour.md, CR15 leader, a WILLFUL walking sandstorm of heat+dust that sits on one Kunagi road, KEEPS/tends what it buries as tithe, worships daemon-zarn-ik, fire-element-fed, a singleton). The Dunsquall is the deliberate inverse on every axis: will-LESS and blind (not a leader/custodian), it ROAMS the Sandreach and never sits a road, it buries INCIDENTALLY and keeps nothing (the burial is collateral, not custody), it is RECURRENT/seasonal (the waste lifts another each year, not a singleton), it serves no daemon, and its edge is inhabits-a-place (Sandreach) NOT attunedTo-fire — chosen specifically to differentiate the element-attunement from Sunscour. Its menace is CONTROLLER (terrain-erasure / navigation) vs Sunscour's LEADER (territorial custody + cult). Distinction surfaced in-prose POSITIVELY ("changes the road itself" / "what it does to a route is worse than holding it") — no contrast section, the Sunscour name never appears in the body. Also distinct from Scaldwhirl (spinning Wastes whirl, CR2) and Kilnblaze (this batch's E3, a fire heat-WALL that throws embers; Dunsquall is dust/burial, not heat-throwing).

ROLE — controller. Statblock: obscuring/blinding engulf, smothering-sand restrain-then-bury, lair actions that reshape terrain (move soft/firm ground, raise a dune, efface landmarks). Deliberately NO legendary actions — that is reserved for E5 (Gravesimoom) to keep the read-rhythm and the CR-tier distinct (CR13 controller vs CR16 legendary leader).

RESOLUTION BEAT — "killing one buys a season; the desert lifts another" (beat i, clearing-buys-a-season). This is the batch's single use of that beat (E1 = futility/re-forming flock is adjacent but framed as information-signal not resolution; E3 = self-dissipation; E5 = time-the-circuit, uncutdownable). Tally check: no two of my five share a resolution beat. No death-residue section.

CANON — recurrent desert weather-elemental at scale; no daemon, no death-strand, no person inside; the deep sand keeping a buried train "dry and intact" is the same desert fact Sunscour's burials use (preservation by deep dry sand), used here as a dig-hook not a custody mechanic.

EDGE (one, one direction) — cosmology/inhabits → "3662" (Sandreach, verified: sandreach.md). inhabits accepts a place; justified as the open desert it roams each season. Reverse not authored. (Chose inhabits-place over attunedTo-fire deliberately, per the Sunscour dedup above.)

VOICE — definitional opener, burstiness, straight quotes, no boldface, no rule-of-three, no negation construction, quest-givers unnamed (caravan-house, nomad, border-town, dune-cult). Lore-complication touch: the dune-cult holds the front-reading knowledge and won't give it to the town that crowded its grazing — a grounded, named-faction tension left unresolved.

NAMING — "Dunsquall": dun (dust-brown, the storm's color; also echoes dune) + squall (a storm). Head -squall fresh (0 prior). Single use in batch.
