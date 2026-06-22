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
### Hunting logic
A seamstalker is a lean predator that reads marked movement and closes gaps in route geometry. It does not make a wide claim. It takes one line, one mark, one kill when the body cannot choose a safer turn.

In an active corridor, a marked creature moves toward the wrong side of the route. That wrong movement is what the seamstalker uses. It does not create marks, it does not create debt. It forces prey to move where the debt can be paid.

### Food web
Seamleech clusters make the first alert. A seamstalker appears where those clusters bloom, then converts marked clutter into huntable weight. Debtpurge enters only when the corridor is already noisy and the marks are too many for one cleanup band.

### What it is not
This is not a hushbloom web-creature, and it is not part of the hushbloom/wanspit/gloamharrow/mirkspeck/gravepall chain.

This is not a prayer parasite. Tithereave, tithewarden, and falsethurible handle worship-current mechanics, while this creature responds to blood-debt marks and corridor structure.

### Encounters
A convoy may find itself marked by a seamleech and then blocked by one seamstalker at a turn where every alternate route loops back into the first breach. The survivors must either reset the mark trail or clear the stalkers before the next turn, when a purged line closes behind them.

A tunnel crew can clear one dead-end only to find a second tunnel marked the same hour. Seamstalkers move in pairs by geometry, not by number. Removing every leech without resolving the oath line leaves prey on repeat routes and guarantees a second return.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. creature-seamstalker is the CR5 predator in the requested chain, with skirmisher ecology.

CANON SAFETY. Canon targets are `plane-phlethageros` and `region-zylogmus-eternus` only. No doctrine about new transport planes is introduced.

DEDUP CHECK. Not shadow-chain equivalent (hushbloom/wanspit/gloamharrow/mirkspeck/gravepall), not prayer-cycle equivalent (tithereave/tithewarden/falsethurible).

EDGE DECISION. Two outward edges to canonical targets encode predator habitat and origin.

ROLE/STAT. frontmatter role skirmisher with `creature-seamstalker-dnd5e-standard` CR5.