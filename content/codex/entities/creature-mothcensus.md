---
id: "creature-mothcensus"
name: "Mothcensus"
entityType: creature
blurb: "Pale paper-vermin that breed wherever a tally is kept — count them and the number climbs, because the counting itself is what feeds them."
banner: https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/creature-mothcensus/banner.webp
tags: ["creature", "zylogmus", "swarm", "vermin", "minion"]
weight: footnote
atmosphere: dangerous
role: minion
statblocks:
  - { id: mothcensus-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.25 }
relations:
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "endemic to the labyrinth's grid-rolls; breeds on the act of keeping the count" }
review:
  aiWritten: false
  action: keep
---
A mothcensus is a swarm of pale, soft-winged vermin that lives in the rolls where Zylogmus keeps its count, and it breeds on the act of counting itself. They gather wherever a tally is kept — the grid-rolls that record each square's monthly dead, a quartermaster's manifest, a sacrifice-pool register — and a clerk who sits to number them finds the figure climbing as he works, because the lamp he counts by and the marks he sets down are the two things a mothcensus feeds on. Singly they are nothing, a flutter of grey wings and a dust of shed scale; in their thousands they choke a lamp to a coal, foul a page past reading, and pour down a counting-house gallery in a dry rustling sheet that gets into the mouth and the eyes. They are the floor of the labyrinth's record-ecology: a [[creature-reckling|reckling]] sets its brand-marks where the swarm runs thick and lets the vermin carry them, the thing the uncounted call [[creature-the-quorum|the Quorum]] pads its false rolls with clouds of them so an empty count reads full, and a [[creature-tellchart|tellchart]] walking its circuit will stop and enter even these in its tally. You do not exterminate a mothcensus; you would have to stop keeping the roll, and no government of the grid has ever once dared leave its dead uncounted.

<!-- author-notes -->
WHAT IT IS / ROLE. Batch-2 #1, the footnote swarm-vermin minion at the bottom of the census food web (CR 1/4, role minion). Per the brief: footnote weight, 2-4 tight sentences, NO headers, NO residue section, NO Hooks header — the GM lever is folded into the closing clause (the swarm cannot be cleared without abandoning the count, which the grid-governments will never do). Kept deliberately short so the batch's read-five rhythm opens on a tight entry before the longer ones.

THE HOOK / "COUNT THEM AND THEY MULTIPLY." The wrongness is that counting feeds them: the swarm breeds on tally-light and fresh marks, so the very labor of keeping the death-grid's rolls current is what sustains the infestation. This is folk-real (the bookkeepers' experience: the number rises as you count) and ecologically literal in-world (they eat the lamp-light clerks count by and the wet ink of new entries). No name-death claim — these are ordinary paper-vermin, NOT a true-name/spirit mechanic (that cluster is owned by graywrit/lacuna/unsaying; a mothcensus touches marks and lamplight, never the spirit-strand).

CROSS-LINKS (required web). counted-swarm ← infests → census-rolls (the grid-rolls): stated. "the tally-spitter and binder both depend on it" (brief): the reckling (#4) seeds its brand-marks in swarm-thick rolls and the swarm spreads them; the Quorum (#5) pads its phantom count with mothcensus clouds. Named the census-taker too: a tellchart (#3) enters them in its count (census-taker counts both swarm and prey). All three are my own batch-mates; prose [[ ]] links resolve at build.

CANON. region-zylogmus-eternus consumed as backdrop (the invisible monthly death-grid; grid-squares; sacrifice-pool registers; the braziers' bookkeeping). No daemon, no lineage, no new region cosmology asserted — the grid-rolls are the ordinary bureaucratic record the region already implies, not a new metaphysical organ.

EDGE (one, one direction; reverse computes): culture/originatedIn → region-zylogmus-eternus (verified id, entityType region). Brief: "Prey/swarm → region alone fine." Reverse NOT authored.

NAME. "Mothcensus" = moth (the soft-winged paper-vermin form; drawn to the lamp/census-light like a moth to flame) + -census (assigned head, scout-fresh; first creature use, corpus-0, no sibling-batch clash). grep-clean across entities/stats. Not a reserved/retired/at-2 head.

STATLINT (by hand) — CR 1/4, PB +2. Swarm of Tiny beasts. dex 14 (+2) → Bites +4 (2+2); HP 3d8 = 13.5 → 13 (con 0, no flat). passivePerception 9 = 10 + wisMod(-1), no Perception skill. Standard swarm condition-immunity set + b/p/s resistance. No saves/skills to drift. RESOLUTION BEAT: none (footnote vermin; the "can't clear it" clause is ecological fact, deliberately NOT framed as the banned beat-i self-renews-from-the-dead closer). VOICE: definitional opener, no boldface, straight quotes, no rule-of-three, burstiness across the five sentences.
