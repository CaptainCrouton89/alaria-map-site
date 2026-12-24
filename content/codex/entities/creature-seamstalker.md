---
id: "creature-seamstalker"
name: "Seamstalker"
entityType: creature
blurb: "A corridor predator of marked bodies, driving them toward debt lines until the chain itself can close on them."
tags: ["creature", "phlethageros", "zylogmus", "predator", "skirmisher"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-phlethageros", note: "native predator of seam-corridors and pressure turns" }
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "corridors and gallery breaks in Zylogmus route the blood-debt routes it hunts" }
role: skirmisher
statblocks:
  - { id: creature-seamstalker-dnd5e-standard, system: dnd5e, label: "Standard", cr: 5 }
review:
  aiWritten: false
  action: keep
---
### Definition
A seamstalker is a corridor predator that keeps marked prey on repeating wrong turns, then hunts them in a narrow seam corridor until route choices collapse.

A marked caravan can still trip one pattern. A seamstalker waits beside a familiar bend, and the second pass becomes a long, hard run into packed rock and narrow choice.

A seamstalker can keep a convoy from splitting by reading a single bad turn and then forcing repeated turns toward the same seam. That motion is what makes its predation work.

### Route logic
Bloodpact marks the route, then seamleeches carry residue into it. A seamstalker turns that movement into catch. Its trigger is pure motion through the seam: a prey body already close to a debt seam keeps choosing the same turn.

Hushbloom forms keep close to mold surfaces and shadow-thick surfaces. This hunter stays inside pressure geometry and keeps its action in open corridor bends.

The tithereave tracks worship routes and tithe currents, and the tithewarden drives condemned people to the braziers. This one tracks marked body movement and corridor bottlenecks.

### Counterplay
A sealed false marker laid on a neutral wall can lure a seamstalker into one chosen branch. If a scout drives all marked bodies into that branch, the remaining route can reopen before the second sweep.

A collapsed crawl segment also breaks the creature's line-logic. Teams that close one seam and leave the next one open can force repeated false marks to happen where guards can defend.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. creature-seamstalker is the CR5 predator in the requested chain, with skirmisher ecology.

CANON SAFETY. Canon targets are `plane-phlethageros` and `region-zylogmus-eternus` only. No doctrine about new transport planes is introduced.

DEDUP CHECK. Distinctions in public text are ecological and behavioral: hushbloom-line forms live in shadow-thin environments and scale to fungal spread, while seamstalker hunts marked movement inside active seams. Prayer parasites reroute devotion flows, while this creature closes route geometry.

EDGE DECISION. Two outward edges to canonical targets encode predator habitat and origin.

HEAD ACCOUNTING. Ledger delta consumed: -stalker. ROLE/STAT. frontmatter role skirmisher with `creature-seamstalker-dnd5e-standard` CR5.