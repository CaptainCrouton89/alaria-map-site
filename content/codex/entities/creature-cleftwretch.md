id: "creature-cleftwretch"
name: "Cleftwretch"
entityType: creature
blurb: "A tiny seam-scavenger that follows fresh deep-road tears in Argysis and strips the weak flesh before the long fall takes it."
tags: ["creature", "subterranean", "scavenger", "minion", "seam-road"]
weight: footnote
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "918", note: "a deep-road follower in the Argysis collapses, scavenging right behind larger seam hunters" }
role: minion
statblocks:
  - { id: creature-cleftwretch-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
A cleftwretch is a thumb-length scavenger that appears only where a seam has torn open a fresh kill. It follows the smell of wet stone and the bright sheen of blood to the place where the first predator has already spent its first moment, and it strips the parts that can be carried while leaving the ruin. Nothing about its body is dramatic. Most of its work is silent, narrow, repetitive, and always too late for the thing that did the killing.

The Argysis deep-roads are always changing, and this creature tracks those changes with a cruel thrift: when the next gallery collapses inward, it goes there first, then returns from the seam with whatever is still enough to feed on before the long pull drags it out of reach. It is not hunting the world, it is tending the aftermath. A caved gallery that has one clean seam and no cleftwretch in it is probably older than one day, because the quick flesh is still there and this one has not had to come.

It is not a soldier. A Charnjamb claims a seam and holds a line for the length of a corridor. A cleftwretch has no line, no post of its own. It is not a crustgnaw, either. Crustgnaws follow fixed mineral film and leave bare tracks for the season. A cleftwretch follows wounds, then vanishes after the blood dries.

Its role in the deep roads is practical leverage for the living. A cleftwretch shows where recent kills happen. A party that sees them can read the nearest seam-cleaning and the likely direction of predators waiting there. A chamber free of cleftwretch tracks but warm in fresh debris is usually where another thing learned to kill without leaving residue, and that is often worse than a fresh carcass.

*The wrong map.* A deep-road survey party maps a run through ruined catacombs by marks that should show where a collapse opened. They find one gallery with a clean bodyline but no cleftwretches. The missing scavengers are as loud as a shout in Argysis because no one in that sector can afford to waste three days re-cutting old routes now that the clean line came from a different larder and was never meant for them.

<!-- author-notes -->
GM answers (mysteries must-have-answers):

WHAT IT IS — required slot 1 and CR 1 minion, role MINION. The cleftwretch is the deep-road scavenger for this batch: it does not hunt primary, does not hold a seam, and turns fresh seam residue into readable traffic information. A surviving cleftwretch line means recent predator movement there; no line means a cleaner corridor or a lure. Both are player-facing questions.

CANON — culture/originatedIn is `"918"` (Argysis collapsed deep-roads), matching the anchor requirement. The creature sits in the inverted-seam ecology as a tiny aftermath cleaner; the seam-capture model is already present in existing Argysis and slab fauna and requires no extra cosmology invention.

DEDUP — explicit in-body vs nearest neighbors:
- NOT Charnjamb: the Charnjamb is a seam-holder and does not forage beyond its chosen crack. A cleftwretch has no hold and can cross multiple tears.
- NOT crustgnaw: the crustgnaw is a mineral film grazer and tracks stable crust. A cleftwretch follows fresh carcass trauma and cannot replace the crust layer.

EDGE — one relation only. `culture/originatedIn` to `"918"` is target-verified in the referenced entity.

NAMING/STATBLOCK — head `-wretch` (`Cleftwretch`) is unique in creature names. Statblock: `creature-cleftwretch-dnd5e-standard`, role `minion`, CR1.

STATBLOCK consistency (by hand): CR1 gives PB +2; AC 14/HP 11 from 2d8+2 matches `con` +1; primary bite +5 with `dex` basis; skills/senses keep `passivePerception 13` with `perception 3`. 