---
id: "creature-dustkeep"
name: "Dustkeep"
entityType: creature
blurb: "A pale, paper-eating scavenger that nests in a ruin's records-room; its kind bred in Zylogmus's archives and rode out in shipped crates."
tags: ["creature", "scavenger", "ruins", "vermin", "lurker"]
weight: footnote
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "bred in the labyrinth's endless cut-record archives; rides up out of the underside in shipped crates of registry books" }
role: lurker
statblocks:
  - { id: creature-dustkeep-dnd5e, system: dnd5e, label: "Standard", cr: 0.125 }
review:
  aiWritten: false
  action: keep
---
A dustkeep is a flat, parchment-pale scavenger about the size of a house-cat that lives in the records-rooms of dead places and eats the archive a page at a time. It wants the moldering paper and the glue in the bindings and nothing else, and it will flatten itself between two shelves and hold so still that you walk the length of a ruined registry without ever knowing one watched you pass. Cornered, it plays dead among the shredded vellum it has made, and a careless boot takes it for debris. Its kind are not native to the surface ruins they haunt: they bred in the great cut-record archives of Zylogmus Eternus and rode up out of the labyrinth in crates of registry books carried off to be stored or sold in the light. So a colony of them is worth noticing — a dustkeep does not infest an empty room, only one where an intact archive survived long enough to feed it, which is exactly the room a scholar hunting a lost registry wants to find.

<!-- author-notes -->
GM answers / authoring record:

WHAT IT IS / ROLE. B1 of Batch 6 (exported bureaucratic hazards), the batch's CR ≤1 floor — a footnote scavenger that satisfies the spread gate's "≥1 at CR ≤1." Role lurker (it hides among shelving and plays dead — False Stillness in the statblock). Pure ecology, no cosmology beyond the export thread. Per method §5 footnote rule: 2–3 tight sentences, NO section headers, NO residue section, NO Hooks block. The live GM lever is woven into the last clause: a dustkeep colony is an INDICATOR SPECIES — it only nests where an intact, still-legible archive survived, so finding one is a sign a lost registry is near. That is the thing a GM can pull (treasure-hunters and lost-registry scholars track the nests).

WHY HERE / EXPORT THREAD (required by brief — every B6 creature threads back to Zylogmus as the source of the record-pathology). The dustkeep is the smallest, dumbest expression of "the labyrinth's records got out": an actual animal that lived in Zylogmus's archives and physically rode out in the shipped crates, seeding any surface ruin that holds a rotting archive. It is the literal vector image of the whole batch's premise.

CROSS-LINKS (intra-batch). It nests in the same outlying registry-ruins the Fallowchronicle (B2) herds graze around, and in the outbuildings of the great ruined complex that is The Indenture (B5) — a dustkeep is the harmless scavenger version of the pathology whose apex is The Indenture. Named the link generically in prose (surface ruins holding rotting archives) rather than forcing a second edge; the Zylogmus origin edge carries the connective tissue.

DEDUP / "WHAT IT IS NOT." No near-neighbor to retire — there is no other paper-eating scavenger in the corpus (grep-clean), and at footnote weight the dedup obligation is the naming check, satisfied below. It is plainly an animal, not a record-spirit; the distinction from the batch's record-horrors (Scriveon, The Foxing, The Indenture) is that it eats paper as FOOD and does nothing to the writing as writing — it cannot read, edit, or bind a name. Kept off any record-magic register entirely.

EDGE. One outward edge (footnote needs only one): culture/originatedIn → region-zylogmus-eternus (verified; entityType region; used widely by sibling Zylogmus fauna). Reverse computes; region file not edited. No daemon edge (no daemon involved — honors the no-new-daemon rule and the daemon-lineage defer).

CANON SAFETY. No planar/strand/death/magic claim made at all (it's a beast). The Zylogmus death-grid, braziers, and three-strand death are untouched. No daemon, no lineage.

NAME. "Dustkeep" — dust (the pale, dry, shed-paper register of a ruined records-room) + -keep (head per the B6 pool; keeper/archive-keeper — ironic for a thing that DESTROYS the archive it keeps to). Head -keep grep-clean across content/codex/entities + stats (corpus-0); single-use in batch; not retired/at-2. Locked in both naming-head ledgers under Wave 9 / Batch 6. Slug creature-dustkeep collision-checked clean.

STATBLOCK. creature-dustkeep-dnd5e, CR 1/8 (PB +2, XP 25). Tiny beast. SRD analog: a giant-rat/centipede-class vermin reflavored to a flat, silverfish-like archive scavenger. Computed by hand: bite +4 = dex(+2)+PB2; stealth +4 = dex2+PB2; perception +3 = wis(+1)+PB2; passivePerception 13 = 10+3; HP 7 = 2d4+2 (avg 5+2=7; flat 2 = conMod+1·2). No spell DC (no casting). Statlint target 0.
