---
id: "creature-debtpurge"
name: "Debtpurge"
entityType: creature
blurb: "A corridor enforcer that locks debt-marked prey in place and enforces payment through forceful extraction."
tags: ["creature", "phlethageros", "zylogmus", "enforcer", "soldier", "construct"]
weight: standard
atmosphere: cursed
relations:
  - { rel: origin, kind: createdBy, target: "daemon-kuzvarakt", note: "forged in Kuzvarakt-linked enforcement doctrine as a debt-line correction construct" }
  - { rel: cosmology, kind: inhabits, target: "plane-phlethageros", note: "patrols seam corridors where contract marks become physical force" }
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "built around the long seam routes and dead-ends where corridor law breaks" }
role: soldier
statblocks:
  - { id: creature-debtpurge-dnd5e-standard, system: dnd5e, label: "Standard", cr: 7 }
review:
  aiWritten: false
  action: keep
---
### Deployment signal
A sealed shrine call summons a Debtpurge whenever a seamline goes hot. The construct arrives through the same fault, takes one route, and pulls marked offenders toward dead-end deadfalls.

A marked rider cannot stall the correction. Debtpurge holds the current line for one full cycle and keeps the route from settling.

### Enforcement loop
Debtpurge behaves like a moving correction detail, not a free predator. It pins marked riders, then moves them through designated dead-ends before releasing control.

A hushbloom web makes silence by spread and shadow drift, and its shape stays close to shadowed mats while Debtpurge enforces marked debt and corridor pressure. A tithewarden drives condemned people to the braziers, while this one targets a ledger mark and leaves shrine-prayer routes untouched.

### Counterplay
A short relay can be broken by cutting a marker string and restoring a neutral checkpoint. The marked route resets for that passage when one marked creature is released before the next tide marker.

A sealed shrine signal can summon a Debtpurge without ceremony. Interference at that signal buys time to move marked people into a fresh route and end the extraction sweep without a full slaughter run.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. creature-debtpurge is the CR7 enforcement soldier and construct-leaning node in the chain.

CANON SAFETY. Made-by edge uses `daemon-kuzvarakt` only, preserving the daemon-lineage defer rule. Habitat is `plane-phlethageros` plus `region-zylogmus-eternus`.

DEDUP CHECK. Public text distinguishes Debtpurge from hushbloom/wanspit/gloamharrow/mirkspeck/gravepall by behavior (enforcement-only corridor correction) and from tithereave/tithewarden/falsethurible by target domain (debt marks vs devotion flow).

EDGE DECISION. Three canonical outward edges encode creation and habitat.

HEAD ACCOUNTING. Ledger delta consumed: -purge. ROLE/STAT. frontmatter role soldier with `creature-debtpurge-dnd5e-standard` CR7.