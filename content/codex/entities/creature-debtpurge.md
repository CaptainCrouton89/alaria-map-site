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
### Enforcement pattern
Debtpurge is not a daemon and not a prophet. It is a pressure machine with a simple purpose: it finds a marked creature, pins it, and keeps the line moving toward the seam that generated the breach.

It does not chase every intruder. It hunts debt-marked bodies and dead routes. Its hold-and-shift behavior prevents people from buying time while the chain continues to fail.

### Role in the ecology
Seamleeches create the residue load, seamstalkers concentrate routes, and debtpurge removes the worst knots before a full consequence rises. If the chain keeps failing, this enforcement tier cannot hold it forever.

### What it is not
Debtpurge is not a hushbloom-form entity and not a part of the hushbloom/wanspit/gloamharrow/mirkspeck/gravepall shadow line.

Debtpurge is not a prayer-stream parasite. Tithereave, tithewarden, and falsethurible move through devotion geometry, while this creature acts on blood-debt marks and corridor contracts.

### Encounters
A tribunal may insist on witness process while the corridor collapses. Debtpurge ignores the tribunal and executes line correction unless the mark is released.

A sealed passage with repeated missing guards can trigger Debtpurge deployment by one local shrine signal. Marked caravan leaders must either feed the correct settlement witness and restore the line or force a full withdrawal through a different seam.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. creature-debtpurge is the CR7 enforcement soldier and construct-leaning node in the chain.

CANON SAFETY. Made-by edge uses `daemon-kuzvarakt` only, preserving the daemon-lineage defer rule. Habitat is `plane-phlethageros` plus `region-zylogmus-eternus`.

DEDUP CHECK. Explicit distinction from hushbloom/wanspit/gloamharrow/mirkspeck/gravepall and from tithereave/tithewarden/falsethurible.

EDGE DECISION. Three canonical outward edges encode creation and habitat.

ROLE/STAT. frontmatter role soldier with `creature-debtpurge-dnd5e-standard` CR7.