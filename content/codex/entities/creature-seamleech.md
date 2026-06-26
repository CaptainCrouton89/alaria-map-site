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
A seamleech appears in the minutes after a mark splits. It grips cloth and wet iron with a narrow jawline and settles where residue gathers fastest.

The mark on a seamleech acts as the first route cue. It works like a lantern that points to the next turn, and that marked body becomes the next anchor point for a brood. The creature prefers the first dark seam and stays there until an unpaid line starts moving again.

Hushblooms stay in shadow-friction and spread through silent mats. Tithewardens steer prayer flow and tithe traffic. A seamleech follows blood residue inside corridor faults, then drags bodies into narrow turns where marks are already dense.

A single bad transfer at a night watch can seed dozens. Sealing the seep line with cold salt and broken chalk keeps one brood from reaching a second turn, and two clean transfer rites in a row can empty an active seamleech cluster before dawn.

A market of marked riders with one bad seal often fails first at the same gate every few hours. The crew that burns the transfer line fails to find the creatures if it leaves the seep wet; only a dry substrate and scrubbed fault seams prevent another brood wave.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. creature-seamleech is the CR1 feeder/minion in the required blood-debt chain.

CANON SAFETY. Inhabitant plane and region targets are canonical `plane-malstaris` and `region-zylogmus-eternus`. No new planes, no daemon transport claims.

DEDUP CHECK. The creature is set apart from hushbloom/wanspit/gloamharrow/mirkspeck/gravepall through ecology: this one remains in debt residue corridors, while those forms occupy shade ecology. It is also set apart from tithereave/tithewarden/falsethurible by behavior: this one follows residue cues, they follow devotion channels.

EDGE DECISION. Two canonical edges ground origin and habitat.

HEAD ACCOUNTING. Ledger delta consumed: -leech. ROLE/STAT. frontmatter role minion with `creature-seamleech-dnd5e-standard` CR1.