---
id: "creature-dawnlope"
name: "Dawnlope"
entityType: creature
blurb: "The migratory grass-antelope the plains predators live on; it drops every calf in one week to swamp them, and a blocked route starves a region."
tags: ["creature", "grassland", "prey", "grazer"]
weight: footnote
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "440", note: "the great Azawahasi herds; the migration loops the wider southern grass belt" }
role: minion
statblocks:
  - { id: dawnlope-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.5 }
review:
  aiWritten: false
  action: keep
---
A dawnlope is the long-legged tan grass-antelope whose migrating herds are the larder the whole plains predator-guild draws on — the grass-antelope a sicklehound pack runs to ruin, the stray a swathe takes from the thatch, the meat under every coursing kill. It is not the sodkin, the burrowing colony-grazer of the same savanna; the dawnlope never digs, only walks, following the green-up in herds tens of thousands strong and dropping nearly every calf inside a single week so the predators eat their fill in those few days and cannot make a dent in the rest. The lever is the route, not the animal: dam a ford, burn a corridor, or break a migration any other way, and within a season the predators that timed their whole year to the herd turn instead on the herds of cattle and the people who keep them.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — a footnote-weight prey/herd grazer (role: minion, CR 1/2), the migratory grass-antelope that forms the base of the grassland food web. No cosmological grounding claimed or wanted (method §5: ecological logic alone carries a footnote beast). Deliberately written as 2–3 tight sentences, NO headers, NO death-residue section (per the batch brief: footnote grazer, no residue), closing on the migration-collapse lever rather than any "what it leaves behind."

THE LEVER — predator-swamping synchronized calving (real ecology: wildebeest/saiga drop calves in a narrow window to overwhelm predators) plus the migration route. The gameable payload: collapse the route (a dam, a drought, a burned corridor, a blocked ford) and the predator guild that lives on the herd turns onto livestock and people. A migration whose collapse starves a region.

CANON / SEASONS — keyed to "the green-up / the rains," NOT to a moon or a fixed-length season, because per world-systems-invariants.md seasons are variable-length and the calendar is a political treaty (Solar Accord), not physics. So the calving is tied to the grass greening, which is canon-safe. No planar/strand/daemon claim of any kind.

DEDUP / "WHAT IT IS NOT":
- creature-sodkin.md (Azawahasi 440, colony BURROWING grazer whose warren collapses under cavalry, role minion): the dawnlope is the MIGRATORY HERD antelope, never a burrower — stated in-text ("It is not the sodkin... the dawnlope never digs, only walks"). Different body plan, different niche, complementary prey species, same homeland. The sicklehound file (creature-sicklehound) already names "a grass-antelope" as coursing prey; the dawnlope IS that named species, so this is canon-supportive, not colliding.
- creature-cisternback.md (Kunagi DESERT water-hoarding herd grazer whose migration sets the desert calendar, role soldier): parallel but different biome (grass vs desert) and different mechanic (predator-swamping calving vs water-wall defense). Confusion risk low (different region); noted here rather than in the footnote body.

FOOD WEB (method §8, required within the biome cluster) — the dawnlope is the prey-base for the batch and for existing fauna: eaten by the sicklehound (existing, Silwyn relay-courser), the swathe (this batch, Silwyn ambush-lurker), the reaverjack (this batch, Shiverplains scavenger-skirmisher, takes calves/fallen), and the highstrider (this batch, Rakite apex). Its migration-collapse is the inverse of the skirlwing's brood-strip (this batch, Steppe of Aziirn) — two different ways the grass belt starves.

EDGE (one only, one direction; reverse computes): culture/originatedIn → 440 (Azawahasi). Verified target resolves to azawahasi.md (canon Sharabha savanna, "herds of antelope and wildebeest... number in the thousands"). Reverse NOT authored on Azawahasi. Prose names sicklehound/swathe/sodkin for the food-web cross-reference (being↔being links are prose-only; no edge-kind fits predator↔prey).

NAME — "dawnlope" (dawn, when the herds move and graze + -lope from antelope). grep-collision-checked clean across content/codex/entities/. Not a reserved naming pattern; -lope is not a reserved compound head. NO scholar hedges, no boldface, straight quotes, no rule-of-three. Statblock validated at 0 statlint warnings (dawnlope-dnd5e-standard).
