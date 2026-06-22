---
id: "creature-driftglyph"
name: "Driftglyph"
entityType: creature
blurb: "A near-mindless mote of the archive-haze that eats one memory at a touch; harmless alone, a haze of them strips a mind blank."
tags: ["creature", "zylogmus", "mind-psychic", "minion", "vermin"]
weight: footnote
atmosphere: cursed
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-psy-magic", note: "a driftglyph is a fleck of the dead thinking the archive sheds into the Psywinds; it grazes one memory out of the thought-current at a time" }
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "collects where the record-halls of the labyrinth leak their stored thinking into the dead air of the deep stacks" }
role: minion
statblocks:
  - { id: driftglyph-dnd5e, system: dnd5e, label: "Standard", cr: 0.125 }
review:
  aiWritten: false
  action: keep
---
A driftglyph is a mote of stray recollection that feeds on one memory and wants nothing else. They collect where the archive of Zylogmus Eternus leaks its stored thinking into the air, drifting in slow lightless hazes through the record-halls, each one a fleck of borrowed light no brighter than a candle seen through fog. Brush against a single driftglyph and you lose one small thing: the face of the clerk who waved you through, say, or which turn you took two halls back. One is a nuisance. A haze of them works inward — the errand first, then the way you came in, and in the end the reason you came at all — until you are turning slow circles in the stacks with no memory that you ever had a purpose, and no sense that anything has been taken. They do not bite, and they cannot be driven off by anything you could say to them, because there is almost nothing in a driftglyph to speak to. It is closer to weather than to a beast. Where one of these takes a single memory, a [[creature-strayrune|strayrune]] takes the whole road out.

*The blanked archivist.* A records-keeper deep in the labyrinth has gone strange — she reports for a shift she finished hours ago, turns away visitors she already turned away that morning, and cannot say which hall her own office sits on. A haze has been nesting in her vault and grazing her a memory at a time. Clear the drift and she stops losing ground, but the weeks it has already eaten do not come back, and whoever wants her testimony has perhaps a day before there is nothing left of it to give.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / ROLE. B5-1 of Wave 9 Batch 5 (false permanence & the mind), CR 1/8 minion, footnote weight, the bottom of the mind-psychic spectrum. A near-mindless drifting memory-eater that takes ONE memory per touch; harmless alone, lethal-by-attrition as a haze. Written tight per brief (no section headers, no residue section, footnote length) — one paragraph of body + one italic hook embedding the live GM lever (a clerk being blanked a memory at a time; rescue-window framing without it being a rescue-CLOCK beat).

CANON. magic-psy-magic.md: the Psywinds are "the swirling mass of thought every living being sheds," and psy-practitioners "read thoughts and memories out of the currents." Memory IS thought-current, so a memory-grazer is canon-attuned to the Psywinds (magic-psy-magic), NOT faesong (emotion) — the brief flagged faesong as a guess; psy-magic is the truer source for memory/thought and is what I used across all four mind-psychic entries in this batch. The driftglyph eats the residue the archive sheds into that current. NOT undead, no necromancy — deliberately not even raised as a disclaimer here (footnote; the "not undead" note is rotated onto the entries that need it, per anti-convergence). No daemon, no lineage, no new strand. No claim about the death-grid's cause.

CROSS-LINK (required spectrum, rung 1 → 2): closes by pointing UP the scale to the strayrune ("one takes a single memory, a strayrune takes the whole road out"). The driftglyph's loss is PERMANENT (it eats the memory) — deliberately contrasted in strayrune's body, where the strayrune only SUPPRESSES the route while it lives. Distinct scale + distinct permanence.

EDGES (two, one direction; reverses compute): cosmology/attunedTo → magic-psy-magic (verified) + culture/originatedIn → region-zylogmus-eternus (verified region; drovenomen precedent for anchoring a Zylogmus endemic via originatedIn). Two edges are light enough for a footnote and both load-bearing (what it grazes / where it exists).

NAME. "Driftglyph" — drift (it floats, near-mindless, weather-like) + -glyph (a single inscribed mark = the one memory it carries off). Head `-glyph` locked in both naming ledgers under W9 Batch 5; grep-0 prior corpus use; no sibling Wave-9 clash; not retired/at-2. Slug + stat id grep-clean.

STATBLOCK. driftglyph-dnd5e, CR 1/8 (PB +2). WIS 10 → mod 0; Glean save DC = 8+2+0 = 10; spell-attack +2 = PB2+0. hp 7 = 3d4 avg 7.5 (flat 0 = conMod0·3). passivePerception 10 = 10 + wisMod 0 (no perception skill). Haze trait makes the swarm-danger work RAW (separate Glean per mote) without statting a swarm. Statlint clean (0 warnings).
