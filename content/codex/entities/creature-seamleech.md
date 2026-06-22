---
id: "creature-seamleech"
name: "Seamleech"
entityType: creature
blurb: "A tiny seam-feeder that follows fresh debt residue and marks the next victim for the chain."
tags: ["creature", "malstaris", "zylogmus", "minion", "feeder"]
weight: footnote
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-malstaris", note: "foraging in the gray wash beneath Malstaris faults where debt residue leaks" }
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "the lower corridors and fault seams provide the brood substrate" }
role: minion
statblocks:
  - { id: creature-seamleech-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
### Debt residue
Seamleeches are not hunters first. They are residue sentries. They appear where an unpaid mark drips into a corridor and wait for the body that can carry it away.

A seamleech latches, drains only a measured strip of ritual blood, and leaves a fresh mark on itself and nearby prey. The mark is debt-memory, not soul-memory. One marked wound can feed a brood line if it is not resolved before the next watch.

### Position in the chain
A bloodpact creates the source for the brood. Seamleeches cluster first, then feed into higher pressure events that a seamstalker can exploit. Debtpurge is called when the lines become dense enough that multiple marks move like one flow.

### What it is not
This creature is not a hushbloom. It does not bloom with secret-shade, does not thicken shadow-friction, and does not belong to the hushbloom/wanspit/gloamharrow/mirkspeck/gravepall ecology.

This creature is not a prayer economy parasite. Tithereave, tithewarden, and falsethurible scan devotion current, not blood residue on a corridor mark.

### Encounters
A single crossing witness can hide a missing oath under a weak ceremony. A seamleech appears by dawn and the watch loses two more men before the second mark can be traced.

An old vessel with one bad seal can seed dozens. Every unclosed transfer leaves more residue, and every residue becomes a brood point. The fix is not force alone; the chain only drops when the original debt is paid or erased by correct ritual witness.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. creature-seamleech is the CR1 feeder/minion in the required blood-debt chain.

CANON SAFETY. Inhabitant plane and region targets are canonical `plane-malstaris` and `region-zylogmus-eternus`. No new planes, no daemon transport claims.

DEDUP CHECK. Explicitly distinct from hushbloom/wanspit/gloamharrow/mirkspeck/gravepall (shade-sequence) and tithereave/tithewarden/falsethurible (prayer-sequence).

EDGE DECISION. Two canonical outward edges are used to ground origin and habitat.

ROLE/STAT. frontmatter role minion with `creature-seamleech-dnd5e-standard` CR1.