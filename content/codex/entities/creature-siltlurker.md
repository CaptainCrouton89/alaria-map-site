---
id: "creature-siltlurker"
name: "Siltlurker"
entityType: creature
blurb: "A hidden ambush predator that rises from flooded seams and drags bold trespassers into still water pockets"
tags: ["creature", "subterranean", "lurker", "predator", "phlethageros"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: culture, kind: worships, target: "daemon-tromaran", note: "a deep-water ambush feeder that answers Daemon-Tromaran's blind-current call during flood turns" }
role: lurker
statblocks:
  - { id: creature-siltlurker-dnd5e-standard, system: dnd5e, label: "Standard", cr: 7 }
review:
  aiWritten: false
  action: keep
---
Siltlurker lives in wet shelves where Argysis pressure meets Dwexes runnels. It stays close to the seam edge, matching each target's rhythm and closing when a body loses balance.

Its move is measured in short arcs. The creature drifts with a weak current and then locks a limb on the moment distance collapses.

The creature keeps active agency and can repeat a narrow signature in the same pocket. Charnjamb holds seams; the Siltlurker turns one pocket into a recurring choke.

Its reach is local and deliberate, and it can force the same group through the same water pocket more than once if they do not change discipline.

The unmade leaves silent lanes behind. The Siltlurker tracks a living pocket and works a repeatable choke. Unlike the Dwexes current, it commits to a single pocket and one body in one channel, drags with grip instead of ranged force, and bends existing flow instead of carving a new one.

### Hooks
- *Extraction lock.* If a teammate is pulled into a dark pocket, rope discipline is a hard requirement before the next ambush phase starts.
- *Water-light inversion.* A torch break on the wrong side of a shelf exposes the timing window and lets the group force the creature into a shorter recovery loop.
- *Pace inversion.* Moving faster can make the pocket safer; the Siltlurker profits only when the line falls still.
- *Pocket rotation.* Breaking the crew into two lanes through fixed spill marks can force the creature to choose a target and expose one open seam instead of all seams.

### Pocket discipline
The Siltlurker is easiest to control through environmental preparation. A team that sets rope, tethers, and edge lights in advance turns repeated pulls into repeatable extraction windows.

<!-- author-notes -->
GM answers (mysteries must-have-answers):

WHAT IT IS — slot 4, CR7 lurker, predator, descriptive name (no reserved head). The Siltlurker is the deep ambush predator in this batch. It drags prey into controlled water pockets and makes route choices costly.

CANON — worship edge is `daemon-tromaran` per slot instruction. The creature remains in Phlethageros seam ecology through behavior and pressure timing, not exotic cosmology.

CANON COHERENCE — flooded seams and long narrow runs provide a dark-water ambush ecology that supports timing, drag, and choke control.

DEDUP — explicit in-body:
- Compared to The Unmade, the Siltlurker keeps hunting agency and can force repeated ambush beats.
- Compared to Dwexes, the Siltlurker is one localized hunter; the Dwexes current remains the whole channel.
- Compared to Charnjamb, it works one pocket under shifting flow.
- Compared to Boltstope, it drags with body pressure at close range.
- Compared to Quakeburrow, it reuses existing channels instead of carving new passages.

EDGE — one relation only. `culture/worships -> daemon-tromaran` is verified.

NAMING/STATBLOCK — descriptive name with no reserved head. Statblock: `creature-siltlurker-dnd5e-standard`, role `lurker`, CR7.