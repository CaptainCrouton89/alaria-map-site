id: "creature-siltlurker"
name: "Siltlurker"
entityType: creature
blurb: "A hidden ambush predator that rises from flooded seams and drags the bold into still pockets of dark water where the room closes behind them."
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
Siltlurker is the predator that does not wait to be seen and does not wait to be surprised. It lives beneath the dark-water sheets that form where the Dwexes and Argysis seams trade pressure, and it keeps every movement in that water one second behind the surface. The seam looks empty from ten feet away, then a body vanishes at the side of a turn.

### How it takes you
The creature learns where a body keeps its balance and where it panics, because in dark water there is no honest weight. A Siltlurker drifts with the black seam current and matches the victim's timing before it strikes, then locks a limb and drags the marked target down the wall of the seam. Its method is simple: one clean catch, one heavy pull, then one more catch from the same line before the water settles.

Its reach is not broad, but it is patient. A Siltlurker keeps itself near the one seam where many things pass and few things can run. In that place, one wrong choice is a long way from help.

It is not The Unmade, and there are no unanswered names in its mouth. It is not a Quakeburrow, either. The Quakeburker cannot feel a victim before it digs through rock. The Siltlurker needs only the victim's own rhythm to open a line, then its own rhythm to close it. It is alive. It kills. It does not keep corridors as dead silence.

This creature is also not Dwexes. The river is still there for miles, moving and swallowing on its own. A Siltlurker is a knot in that river and does not cover the whole loop. When you meet one, you met one place where the loop broke.

A party that learns this predator gets one clear promise from it: it is where the water turns and the noise goes flat. Go off that line and the deep-roads become routeable. Stay on it and the deep-roads become a throat.

*The throat crossing.* A convoy from the surface finds a maintenance lane near a flooded seam and sends four at once. Two reach a marker shelf that looks clear. A Siltlurker does not announce. The line at the third person's feet is wet with a false calm, and then two of them are out of hand for the same heartbeat. The convoy gets three choices: stay and fight each other with half their limbs, fall back to the nearest stable seam, or trust a pilot who knows to cut the current at its shoulder and go dark.

<!-- author-notes -->
GM answers (mysteries must-have-answers):

WHAT IT IS — slot 4, CR7 lurker, predator, descriptive name (no reserved head). The Siltlurker is the deep ambush predator for this batch. It is not a simple swimmer and not a passive ambush trigger; it uses timing and water-seam rhythm to drag prey into controlled dark-water pockets.

CANON — worship edge is `daemon-tromaran` per slot instruction. The creature remains in the Phlethageros seam ecology through behavior rather than changing plane geometry. Deep-water ambush from flooded seams is explicit in this slot's brief and aligns with existing Argysis/waste seam lore.

CANON COHERENCE — the anti-seam logic is local and physical: inverted-seam pressure, flooded pockets, and long, narrow runs create a predator that controls space through drag and timing, not vision.

DEDUP — explicit in-body:
- NOT The Unmade: it is not a remnant or a dying remnant-state; it has active predatory agency and predatory continuity.
- NOT creature-dwexes: Dwexes is a river body. Siltlurker is one hunting knot and one set of instincts, not the whole current.
- NOT Charnjamb: Charnjamb is a fixed seam-holder; Siltlurker hunts from water pressure and drag.
- NOT Boltstope: Boltstope fires force at range from dead-deep air. Siltlurker drags prey through existing water seams.
- NOT Quakeburrow: Quakeburrow is a blind tunneler. Siltlurker is a water ambusher with active timing-sense.

EDGE — one relation only. `culture/worships -> daemon-tromaran` is verified in `daemon-tromaran.md`.

NAMING/STATBLOCK — descriptive name with no reserved head. Statblock: `creature-siltlurker-dnd5e-standard`, role `lurker`, CR7.