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
### Apex consequence
Blooddebt is the final weight of a dead debt-line. It arrives after repeated failures stack and makes the corridor itself untradeable.

A blooddebt drags marked bodies together and turns every bypass into a funnel. Its mark is the scent of a blood debt, which lasts a minute and puts nobody in debt. The creature uses one broad corridor as if it were a lock and closes routes that should still be open.

### Difference from the pact node
Bloodpact makes the first tally and keeps marks moving. Blooddebt consumes marked movement at lair scale and turns a single crossing into a region-level hazard.

Hushbloom forms stay with secret-shade ecosystems and scale by fungal spread, while this one builds pressure on open seam corridors. Tithe-driven monsters reroute prayer routes; this one breaks transport geometry and body movement.

### Battlefield control
A ruined checkpoint anchored to three conduit pylons can hold one Blooddebt inside a corridor for a full campaign scene. If all three pylons are shattered, the creature loses its pressure anchor and withdraws before the next watch.

A debt map shows unresolved marks converging inward around the lair. Field crews can contain the encounter by sealing pylon lines and splitting the map into two active seams.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. creature-blooddebt is the required CR15 failure-consequence brute.

CANON SAFETY. Created-by is `daemon-hrugobbi`; habitat anchor is Zylogmus. This keeps the creature in the seam consequence frame and avoids daemon-tier mechanics.

DEDUP CHECK. Public checks compare Blooddebt to neighboring forms by scale and encounter shape: pact-seeded marking versus apex corridor collapse for this form; shadow-ecology forms and prayer parasites are differentiated by ecological substrate and behavior.

EDGE DECISION. Two canonical outward edges were authored: createdBy daemon-hrugobbi and originatedIn region-zylogmus-eternus.

HEAD ACCOUNTING. Ledger delta consumed: -debt. ROLE/STAT. frontmatter role brute with `creature-blooddebt-dnd5e-standard` CR15.