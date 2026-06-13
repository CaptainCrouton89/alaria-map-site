---
id: "creature-coilshale"
name: "Coilshale"
entityType: creature
blurb: "A blind, plate-armored tunnel scavenger the Lyzine post as living gates: it eats the warren's leavings and curls into a passage to seal it shut."
tags: ["creature", "subterranean", "commensal", "soldier"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "nation-mez", note: "endemic to the Lyzine warrens of Mez, where the spider-queens herd them between passages as living gates and midden-cleaners" }
role: soldier
statblocks:
  - { id: coilshale-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A coilshale is a blind, plated thing the length of a man that eats what a Lyzine warren throws away and seals a tunnel shut with its own body when the spider-queens want it sealed. It has no eyes and no need of them. It reads the dark by tremor and scent, grinds through middens and carrion and the husks the warren leaves behind, and when something it does not know by smell comes down the wrong passage, it curls into the gap and becomes a wall.

### Why the spider-queens keep them

The Lyzine do not feed the coilshale and do not have to. It lives on the leavings of a society that runs on slaves and discards a great deal — the dead, the spoiled stores, the vermin that breed in the warren's deep middens, the ratlins that come for the same scraps. The coilshale eats all of it, and in exchange for nothing the queens get two things they value: a clean warren, and a gate that walks. Drive one into a side-tunnel and it sets, plates locking, an armored plug nothing short of a determined breaching gets past, and the queens move them between passages the way a surface hold moves doors. It is a commensal arrangement, not a tamed one. The coilshale would do the same in a wild cave; the Lyzine have only learned to put it where they want it.

What makes the arrangement a lever is the mark. A coilshale will not touch a creature carrying the pheromone-sign of the warren it keeps — that is the whole point, so the queens and their slaves can pass the gate it makes. It reacts to the Lyzine web-codes the way a good watchdog reacts to the household, which means it is exactly as reliable as the secret of the mark. Anyone who has stolen, bought, or counterfeited a warren's scent-sign walks past a coilshale untouched, and the spider-queens know it, and the question of who holds a current mark is the quiet currency that the security of a whole Mez warren turns on.

### Hooks

*The bought mark.* A prisoner being held deep in a Glik warren can be reached, a would-be rescuer is told, because someone is selling a vial of the warren's current pheromone-mark that walks the bearer straight past the coilshale gates unseen. The mark is real. The seller is also selling the rescuers' descriptions to the queen, and a mark gets changed the moment its theft is noticed — so the run has to happen before the scent the rescuers are wearing turns from a key into a death sentence in the dark.

*The gate that would not hold.* A Lyzine queen's warren was breached through a coilshale passage that should have been sealed, and the creature did not stop the intruders, which by everything the queens know should be impossible. Either someone is trading her warren's mark, or something has learned to fool a coilshale's nose, and she will pay an outsider she can later discard to find out which — because if her own gates can be walked through, every rival queen in Mez is about to learn it too.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CONCEPT. CR2 commensal soldier — a cave-tunnel commensal, the EMPTY niche the dedup scan flagged as clear (no cave commensal exists). A blind, plate-armored isopod-analogue detritivore the Lyzine of Mez herd as living gates + midden-cleaners. Live GM lever: it is a living door whose ONLY security is a pheromone-mark — steal/buy/forge the mark and you walk past it (both hooks turn on this). Role soldier (Set the Plug = curls into an immovable armored gate that holds a passage; it holds a LINE, the soldier function).

REASON IT EXISTS HERE / CANON. Edge originatedIn nation-mez. Consumed from nation-mez.md: Mez is "a claimed domain beneath the southwestern Widebarrow Mountains where the Lyzine spider-folk hold absolute sway," an anarchy of competing fallen-noble spider-queens; capital Glik under Queen Thessivara; warrens marked by pheromone/web-patterns; slaves are the currency; fungal forests light the depths. The coilshale slots into all of it: it eats a slave-economy's copious leavings, and the warren's pheromone-marks (canon) are precisely the key that lets it function as a gate and the hole an intruder exploits. I assert nothing new about Lyzine society beyond "they herd a commensal scavenger and use it as a gate," a reasonable extension of the pheromone-marked-warren canon.

DEDUP / NICHE. Nearest models per the dedup scan: grippet (slab-underside scavenger MATS, "the base everything larger feeds on") and wickbloom (cave-fungus colony). The coilshale is distinct: a discrete armored ANIMAL that is both scavenger and a deployable living gate, endemic to a specific society (the Lyzine), not a mat or a fungus. No "what it is NOT" paragraph in body — minor weight, and no near-neighbor a reader would actually confuse it with (logged here per discipline).

FOOD-WEB CROSS-LINKS. Eats the Lyzine warren's middens/carrion/dead and the ratlins that come for the same scraps (competes with ratlins, named in body). Itself prey for juvenile slerp / cirthikin in the wild (logged; not all crammed in-body — minor weight). The Lyzine do NOT eat it (commensal, not livestock-for-meat). BEAT: none. NO residue section (forbidden on minor-weight; an ordinary plated carcass).

EDGE (one direction; reverse computes): culture/originatedIn -> nation-mez — verified resolves (region). I used originatedIn (endemic-to-Mez) rather than cosmology/inhabits, because per .claude/rules/entity-relations.md inhabits reads as plane-dwelling (creature-lacuna.md's note confirms inhabits targets a plane); originatedIn is the rule-correct edge for a region-endemic species and avoids any type/lint concern. Prose names Lyzine / Glik / Queen Thessivara / ratlins for readability; no edges to those.

NAME. "Coilshale" — coil (it curls/rolls up like a pillbug to plug a passage) + -shale (its stony, layered plate-armor). Head -shale is unique in the corpus (grep-clean, 0 hits), distinct from the batch's other heads (-wright/-grike/-mason/-lick), not reserved, not -jack/-hound. Slug creature-coilshale grep-clean.

VOICE/STAT. No boldface; straight quotes; definitional opening; burstiness; no rule-of-three; no AI-vocab; hooks *italic*, quest-givers unnamed. Length follows weight (minor): definitional opening + one section + two hooks, tighter than the major entries — deliberately a different silhouette/skeleton for the read-five-in-a-row gate. Statblock coilshale-dnd5e-standard.yaml, CR2, PB +2: save CON +5 (3+2); skill perception +2 (0+2); HP 45 = 6d8+18 (avg 27+18, flat 3·6=18); passivePerception 12 = 10+2. Set the Plug = the soldier/hold-the-line gimmick. SRD analog: a giant-isopod/ankheg-ish beast chassis at CR2 reflavored to a blind armored detritivore + the curl-into-a-gate trait.
