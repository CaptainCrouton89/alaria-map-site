---
id: "creature-blooddebt"
name: "Blooddebt"
entityType: creature
blurb: "A colossal consequence-form that rises when multiple blood lines fail at once."
tags: ["creature", "zylogmus", "malstaris", "phlethageros", "daemon-lineage", "brute"]
weight: major
atmosphere: cursed
relations:
  - { rel: origin, kind: createdBy, target: "daemon-hrugobbi", note: "forged when debt-line failure accumulates beyond local enforcement in a single seam event" }
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "can break through only where corridor fractures reopen across the endless labyrinth" }
role: brute
statblocks:
  - { id: creature-blooddebt-dnd5e-standard, system: dnd5e, label: "Standard", cr: 15 }
review:
  aiWritten: false
  action: keep
---
### Failure consequence
Blooddebt is what the chain becomes when local fixes fail in sequence. It rises at seam fractures and turns every unresolved obligation into a field of weight and violence.

The creature is massive and direct. It drags marked prey together, then keeps the tunnel locked to every other crossing. It is the first consequence people see after every lower enforcer run ends in one more loss.

### Why it comes now
A bloodpact marks the line. Seamleeches spread it. Seamstalkers hunt its noise. Debtpurge tries to hold it. Blooddebt appears when those stages have already failed and the corridor cannot absorb another unresolved mark.

### Encounters
A city with two witness failures in one cycle may wake blooddebt at the oldest crossing. Trade halts, arbitration fails, and every marked rider becomes both witness and payment.

A debt map taken in the moment of rise shows all unresolved marks converging inward. Breaking one old pact does not end it. The chain resets only when the root seam line is corrected.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. creature-blooddebt is the required CR15 failure-consequence brute.

CANON SAFETY. Created-by is `daemon-hrugobbi`; habitat anchor is Zylogmus. This keeps the creature in the seam consequence frame and avoids daemon-tier mechanics.

DEDUP CHECK. Explicitly distinct from both hushbloom/wanspit/gloamharrow/mirkspeck/gravepall and tithereave/tithewarden/falsethurible.

EDGE DECISION. Two canonical outward edges were authored: createdBy daemon-hrugobbi and originatedIn region-zylogmus-eternus.

ROLE/STAT. frontmatter role brute with `creature-blooddebt-dnd5e-standard` CR15.