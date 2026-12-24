---
id: "creature-steamspore"
name: "Steamspore"
entityType: creature
blurb: "A vent-spawning artillery specialist that turns toxic steam into a living line marker across Argysis channels"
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
Steamspore is a squat, pale-throated denizen of broken gas pockets. It waits in pressure pockets where walls drip and air thins, then sends a single burst of spore steam into the shaft that still feels warm.

The burst is both a strike and a marker. A clean jet can punish one body, and the remaining residue lingers long enough for follow-up hunters to position around the same seam.

Boltstope line-clearance is pure force through still pockets. Steamspore adds corrosive chemistry to that same geometry, so one hit can collapse breathing for a full minute while the corridor stays usable for the same pack.

### Hooks
- *Air debt.* Steamspore turns respiration into a shared resource. The first party to burn through masks pays the real cost, and a later squad inherits the penalty in the same shaft.
- *Cloud bargaining.* When two groups need to cross the same cavity, the side that triggers the first bloom can force the other side into a delayed move by simply owning the last safe breath in that pocket.
- *Hazard pairing.* Place a second threat in the same vent after the bloom and watch enemies force a route choice between toxin or cover; one mistake usually opens a second encounter.
- *Vent patience.* If the group refuses to enter the haze, each quiet round increases the chance that a cleaner pattern repeats on the same pressure beat.

### Air budget
Steamspore hands GM levers to a campaign budget. The party that burns its breathing on the first cross pays the toll in the same shaft, and the second party inherits that fatigue as planned risk.

<!-- author-notes -->
GM answers (mysteries must-have-answers):

WHAT IT IS — slot 2, CR2 artillery, a vent-spreading pressure specialist on plane-phlethageros. It gives GM read-out leverage by marking short corridors with a predictable residue phase.

CANON — inhabits `plane-phlethageros` per assignment. Phlethageros supports inverted gravity and underside habitats. The creature adds a volatile ecological layer without changing plane physics.

DEDUP — explicit in-body:
- Compared to Boltstope, Steamspore layers toxic residue with force and forces breath-pressure checks.
- Compared to Crustgnaw, Steamspore alters fog and airspace rather than carving mineral crust.

EDGE — one relation only. `cosmology/inhabits -> plane-phlethageros` is target-verified.

NAMING/STATBLOCK — descriptive name with no reserved head, statblock id `creature-steamspore-dnd5e-standard`, role `artillery`, CR2.

STATBLOCK consistency: CR2 gives PB +2; hit dice `6d6+12` yields hp 33 with flat bonus +2, matching `con` +2; `+5` to hit from `dex` +3 and PB +2; `perception` 3 gives `passivePerception 13`.