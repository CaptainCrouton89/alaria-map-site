---
id: "creature-seamstalker"
name: "Seamstalker"
entityType: creature
blurb: "A corridor predator that hunts travelers who carry the scent of a blood debt, driving them back to the same bend to feed."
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
A seamstalker waits beside a bend in a corridor of Zylogmus Eternus. A traveler carrying the scent of a blood debt feels compelled to take the same turn again. On the second pass the seamstalker attacks. Its bite leaves the same scent on anyone who tries to help.

### What it follows

A Bloodpact leaves a mark in blood at a crossing when someone breaks a promise made in blood. Seamleeches feed there and leave the scent on travelers they bite. It fades after a minute and puts nobody in debt. Until then the seamstalker hunts whoever carries it, in the open bends between cracks in the stone. A tithewarden drives the condemned to the braziers. The seamstalker drives its prey back to the same bend to feed.

### Counterplay
Put a false seal on the wall of a side passage to draw the seamstalker away from the main corridor. Get the travelers who carry the scent past the bend before the hunter doubles back. If a low tunnel connects the two passages, bringing down its roof will force the hunter to go the long way around.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. creature-seamstalker is the CR5 predator in the requested chain, with skirmisher ecology.

CANON SAFETY. Canon targets are `plane-phlethageros` and `region-zylogmus-eternus` only. No doctrine about new transport planes is introduced.

DEDUP CHECK. Distinctions in public text are ecological and behavioral: hushbloom-line forms live in shadow-thin environments and scale to fungal spread, while seamstalker hunts marked movement inside active seams. Not said in the public text: prayer parasites reroute devotion flows, while this creature closes route geometry.

EDGE DECISION. Two outward edges to canonical targets encode predator habitat and origin.

HEAD ACCOUNTING. Ledger delta consumed: -stalker. ROLE/STAT. frontmatter role skirmisher with `creature-seamstalker-dnd5e-standard` CR5.

FACT CHANGED. There are two kinds of mark. A bite or a lash leaves the scent of a blood debt, which fades and draws hunters. The mark in a shrine's ledger names a debtor, and it is the only one a Debtpurge follows. No bite puts anyone in debt.
