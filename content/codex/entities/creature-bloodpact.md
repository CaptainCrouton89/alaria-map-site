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
### Debt architecture
A bloodpact is a wound in the seam economy. When a blood-mark is made and never paid, the mark gathers, then the creature gathers back.

A bloodpact keeps one visible debt-line on each marked body. It uses that mark to pull that body toward places where the bargain is already corrupt: choke points, dead watch changes, and the first vault gate behind the crossing. It feeds on the unresolved residue itself, then uses that residue as a map.

### Chain role
Bloodpact begins the blood-debt chain. Seamleeches inherit its residue. Seamstalkers ride the rising marks it leaves behind. Debtpurges are called only after one or more marks stack into an unclean pattern. If they fail, Blooddebt rises, and the corridor becomes a tax law made of teeth.

### Why it exists here
The creature appears only where Phlethageros pressure, Zylogmus pathing, and Malstaris waste all touch. It is tied to seam-corridors where unpaid contract marks gather.

### Encounters
One crossing city wakes the creature by missing two witness checks in the same corridor over one watch. A blood ledger then appears in a side gallery, and guards vanish when they try to cross the same tunnel twice without re-witnessing the debt.

A treaty-break between two houses can trigger a second bloodpact before dawn; the two knots compete. One knot stays near the old oath site. The other shifts toward the new claim. Only a clean payment and a reopened witness ring can keep them from becoming two independent prey chains.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. creature-bloodpact is the CR8 pact-source for the requested blood-debt ecology. It is the lore seed, not a random corridor beast.

CANON SAFETY. It anchors to canonical anchors only: `plane-phlethageros` for setting, `region-zylogmus-eternus` for local geography, and `daemon-hrugobbi` for the maker edge required by the brief. No daemon inheritance mechanics beyond `origin/createdBy` are claimed.

DEDUP CHECK. Not equivalent to hushbloom/wanspit/gloamharrow/mirkspeck/gravepall, which live on secret-shade ecology. Not equivalent to tithereave/tithewarden/falsethurible, which are prayer-current parasites.

ROLE/STAT. frontmatter role leader with `creature-bloodpact-dnd5e-standard` CR8.

EDGE DECISION. Three outward canonical edges above are intentional and non-redundant: createdBy -> daemon-hrugobbi, cosmology/inhabits -> plane-phlethageros, culture/originatedIn -> region-zylogmus-eternus.
