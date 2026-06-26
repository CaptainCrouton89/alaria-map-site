---
id: "creature-chasmshaper"
name: "Chasmshaper"
entityType: creature
blurb: "A daemon-shaped seam architect that rewrites corridors by pulling gravity and wall weight against itself"
tags: ["creature", "subterranean", "controller", "apex", "aberration", "abyssal"]
weight: major
atmosphere: dangerous
relations:
  - { rel: origin, kind: createdBy, target: "daemon-qhytheryx", note: "shaped under daemon-qhytheryx's echo-and-depth discipline for seam control" }
role: controller
statblocks:
  - { id: creature-chasmshaper-dnd5e-standard, system: dnd5e, label: "Standard", cr: 11 }
review:
  aiWritten: false
  action: keep
---
Chasmshaper is a pressure-shaping force in the Argysis underways. It steps along a seam, then drags on two opposite walls to shift a corridor alignment before prey can reorient.

Its body reads inversion like a language, turning pressure into route instructions. The creature seeks narrow pressure-lanes where movement itself becomes the trap.

A patrol enters one gallery. A lift opens; the old path closes before the watch turns twice. The wrong crew reaches a return that is no longer theirs.

Quakeburrow opens and stabilizes passages for a period of movement. Chasmshaper closes passages to enforce a new order and break predictable return routes.

Campaign planning around The Unmade drifts broad and impersonal. Chasmshaper keeps live seam strategy focused on one active crew and turns route changes into repeatable scene pressure.

### Hooks
- *Containment first.* Pick one choke point with a second team in reserve. The creature turns every return path into a decision, so the group that secures one temporary hold usually wins the encounter.
- *Route witness.* Mark two plausible exits before engagement. When the first closure lands, the second exit can be declared as the controlled retreat.
- *Counter-closure.* If the crew disrupts Chasmshaper's first pull with a controlled pull-back tactic, the corridor stays open long enough for a bargain with the next turn.
- *Time-bound hold.* A safe hold that relies only on morale fades fast when route pressure becomes predictable.

### Route lock
The first closure is often the encounter lever. The team that secures one fallback before the pull usually holds initiative; teams that wait for the next turn often inherit the worst seam.

<!-- author-notes -->
GM answers (mysteries must-have-answers):

WHAT IT IS — required slot 5, CR11 controller, aberration/megafauna. Chasmshaper is an apex pressure architect that rewrites which corridor exists, then defends that rewritten route.

CANON — edge is `origin/createdBy -> daemon-qhytheryx` per slot requirement. This is the required daemon touch and keeps the slot tied to an explicit origin without creating additional daemon dependency.

CANON COHERENCE — inverted-seam logic already supports corridor collapse and pressure pivots. Chasmshaper adds a creature-scale controller who can move those pivots in response to nearby life.

DEDUP — explicit in-body:
- Compared to The Unmade, Chasmshaper retains coherent agency and strategic movement control.
- Compared to quakeburrow, Chasmshaper closes and reroutes passages instead of creating stable travel ways.

EDGE — one relation only. `origin/createdBy` to `daemon-qhytheryx` is target-verified.

NAMING/STATBLOCK — descriptive non-reserved head, statblock id `creature-chasmshaper-dnd5e-standard`, role `controller`, CR11.

STATBLOCK consistency — CR11 gives PB +4; hp and action values are tuned for controller density, route-control traits, and terrain-control actions with PB-based checks.