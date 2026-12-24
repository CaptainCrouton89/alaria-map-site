---
id: "creature-debtpurge"
name: "Debtpurge"
entityType: creature
blurb: "A corridor enforcer that hunts the debtors marked in a shrine's ledger, chains them and drags them away."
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
### How it catches a debtor

A sealed signal from a shrine summons a Debtpurge into the passages of Zylogmus Eternus. The construct hunts a person whose unpaid debt is marked in the shrine's ledger. It catches the debtor in a chain and pulls them toward a dead end, where a trap waits. While the mark holds, the debtor cannot escape by teleporting.

A tithewarden drives condemned people to a brazier. The Debtpurge follows only the mark in the ledger, regardless of who has been condemned. It ignores the scent that a seamleech's bite or a Bloodpact's lash leaves on a traveler, because the scent is not a debt.

### Counterplay
Cutting the string that carries the shrine's signal buys time to move a debtor down a different passage. To stop the pursuit, free a captive and restore the checkpoint before the Debtpurge reaches the next marker.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. creature-debtpurge is the CR7 enforcement soldier and construct-leaning node in the chain.

CANON SAFETY. Made-by edge uses `daemon-kuzvarakt` only, preserving the daemon-lineage defer rule. Habitat is `plane-phlethageros` plus `region-zylogmus-eternus`.

DEDUP CHECK. The public text compares Debtpurge only with the tithewarden, a demon that drives condemned people to the braziers, and says that it ignores the scent a seamleech or a Bloodpact leaves. Not said there: it differs from hushbloom/wanspit/gloamharrow/mirkspeck/gravepall by behavior (it only enforces corridor routes), and from tithereave/falsethurible by target (debt marks, not prayers).

EDGE DECISION. Three canonical outward edges encode creation and habitat.

HEAD ACCOUNTING. Ledger delta consumed: -purge. ROLE/STAT. frontmatter role soldier with `creature-debtpurge-dnd5e-standard` CR7.

FACT CHANGED. There are two kinds of mark. A bite or a lash leaves the scent of a blood debt, which fades and draws hunters. The mark in a shrine's ledger names a debtor, and it is the only one a Debtpurge follows. No bite puts anyone in debt. The statblock used to need a mark that none of its actions made.
