---
id: "creature-bloodpact"
name: "Bloodpact"
entityType: creature
blurb: "A seam-born tally that hardens missed blood obligations into a predatory knot of flesh."
tags: ["creature", "zylogmus", "phlethageros", "malstaris", "blood-debt", "leader"]
weight: major
atmosphere: cursed
relations:
  - { rel: origin, kind: createdBy, target: "daemon-hrugobbi", note: "forged by Hrugobbi when a blood-lane fails, to keep the debt line enforceable without a witness court" }
  - { rel: cosmology, kind: inhabits, target: "plane-phlethageros" }
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "emerges where the slab-seam meets unpaid crossings in the endless corridors" }
role: leader
statblocks:
  - { id: creature-bloodpact-dnd5e-standard, system: dnd5e, label: "Standard", cr: 8 }
review:
  aiWritten: false
  action: keep
---
### Debt source
Bloodpact is a knot in the seam economy. It appears when an obligation is marked and abandoned, then makes that mark physically legible.

When a blood-pact is broken, the creature traces a pressure line from the mark to the old crossing gate. Clean routes drop out of its map, and debt geometry becomes its only field.

### Ecological function
Seamleeches feed on the blood of the mark and leave its scent on travelers they bite. Seamstalkers hunt whoever carries the scent. The Bloodpact's own lash leaves it for an hour. The scent puts nobody in debt. The debt belongs to the person who broke the promise, and a Debtpurge comes for that person only if the debt is marked in a shrine's ledger.

### Distinctive neighbors
Bloodpact is the pact ignition that starts the mark and keeps witness pressure in motion. Blooddebt is the later stage: it only appears when containment stacks and marked flow overflows the corridor.
Hushbloom chains feed from secret-shade pockets and shadow-thin bloom surfaces. Bloodpact tracks unresolved obligations in corridor faults and keeps the prey list moving until a crossing route becomes unstable.

Tithereaves and falsethuribles prey on prayers. Bloodpact follows sealed blood obligations and leaves worship untouched.

### Resolution edge
A bloodpact knot resists brute-force erasure. A counter-witness slate can split the creature's tally at a contested ritual station, and the creature retreats into a nearby seam for a short interval when the active witness ring is disrupted. Sealing that ring and then reopening it on a clean mark is how crews keep the crossing open.

### Encounters
One crossing city wakes the creature by missing two witness checks in one watch. A tally in blood appears in a side gallery, and guards vanish on repeated passes through the same tunnel.

A treaty break between two houses can spawn a second bloodpact overnight. The two knots drift apart and one stays near the old gate while the other claims the new claim site.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. creature-bloodpact is the CR8 pact-source for the required blood-debt ecology. It is the lore seed for the chain and sets the first public mark.

CANON SAFETY. It anchors to canonical anchors only: `plane-phlethageros` for setting, `region-zylogmus-eternus` for local geography, and `daemon-hrugobbi` for the maker edge required by the brief. No daemon inheritance mechanics beyond `origin/createdBy` are claimed.

DEDUP CHECK. The creature is adjacent to blood-debt ecology, so the public comparison now includes the nearest neighbor: Bloodpact is the pact ignition and first tally; Blooddebt is the consequence giant and corridor-collapse stage. It is also contrasted with hushbloom/wanspit/gloamharrow/mirkspeck/gravepall by behavior and habitat. Hushbloom neighbors stay in secret-shade pockets with fungal spread. Bloodpact stays in corridor faults and tracks unpaid marks. It is also contrasted with tithereave/tithewarden/falsethurible by route:
- hushbloom/wanspit/gloamharrow/mirkspeck/gravepall move through shadow systems
- tithereave/falsethurible read devotion currents.
- tithewardens drive condemned people to the braziers.


HEAD ACCOUNTING. Ledger delta consumed: -pact. ROLE/STAT. frontmatter role leader with `creature-bloodpact-dnd5e-standard` CR8.

EDGE DECISION. Three outward canonical edges above are intentional and non-redundant: createdBy -> daemon-hrugobbi, cosmology/inhabits -> plane-phlethageros, culture/originatedIn -> region-zylogmus-eternus.

FACT CHANGED. There are two kinds of mark. A bite or a lash leaves the scent of a blood debt, which fades and draws hunters. The mark in a shrine's ledger names a debtor, and it is the only one a Debtpurge follows. No bite puts anyone in debt. The Bloodpact's own record is called a tally, so that it is not confused with the shrine's ledger.
