---
id: "creature-coilshale"
name: "Coilshale"
entityType: creature
blurb: "A blind, plate-armored scavenger that eats a Lyzine warren's refuse. The spider-queens use it as a gate, because it curls up and blocks any tunnel a stranger enters."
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
A coilshale is a blind, armored scavenger about the length of a man. It lives in the warrens of Mez, beneath the Widebarrow Mountains, where it eats what the Lyzine spider-folk throw away. It finds its way by scent and by the tremors it feels through the rock. When something with an unfamiliar smell comes down its tunnel, the coilshale curls up in the passage and locks its plates together, and the tunnel is blocked. The Lyzine queens use it as a gate.

### Why the spider-queens keep them

The Lyzine keep large numbers of slaves and throw away a great deal, including their dead and their spoiled stores. The coilshale grinds through all of it, along with old husks, the vermin that breed in the deep middens, and the ratlins that come to scavenge the same scraps. The queens never have to feed it, and it keeps their warrens clean.

They also use it to close tunnels. The Lyzine drive a coilshale into a side passage, where it curls up and wedges itself in place. Intruders then have to break through its plates, which takes time and determined effort. When a queen wants a different passage closed, they move the animal there. Wild coilshales block cave tunnels in the same way. The Lyzine have never tamed them and have only learned where to put them.

### The warren's mark

Each warren has its own pheromone mark, a scent worn by the queen's people and her slaves. A coilshale will not attack anyone who carries the mark of the warren it keeps, and it lets them pass. It also recognizes the web-codes the Lyzine use, much as a watchdog knows its own household.

The animal cannot tell a rightful wearer from a thief. Anyone who steals, buys, or counterfeits a current mark can walk past it unharmed. The queens know this, so they change a mark as soon as they notice a theft, and they try to keep track of everyone who holds the current one. A queen who loses track cannot rely on any of her gates.

### Hooks

*The bought mark.* A prisoner is being held deep in a warren in Glik, the domain of the most powerful queen in Mez. Someone offers the would-be rescuers a vial of the warren's current mark, which will get them past the coilshale gates. The mark is real, but the seller is also selling the rescuers' descriptions to the queen. Once she learns of the theft she will change the mark, and the coilshales will treat anyone wearing the old one as an intruder. The rescuers have to get in and out before that happens.

*The gate that would not hold.* Intruders got into a Lyzine queen's warren through a passage that a coilshale should have sealed. The animal let them through, which the queen believed was impossible. Either someone is trading her mark or something has learned to fool a coilshale's sense of smell. She will pay an outsider to find out which, because an outsider is easy to get rid of afterward. She wants the answer before every rival queen in Mez learns that her gates can be passed.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CONCEPT. CR2 commensal soldier — a cave-tunnel commensal, the EMPTY niche the dedup scan flagged as clear (no cave commensal exists). A blind, plate-armored isopod-analogue detritivore the Lyzine of Mez herd as living gates + midden-cleaners. Live GM lever: it is a living door whose ONLY security is a pheromone-mark — steal/buy/forge the mark and you walk past it (both hooks turn on this). Role soldier (Set the Plug = curls into an immovable armored gate that holds a passage; it holds a LINE, the soldier function).

REASON IT EXISTS HERE / CANON. Edge originatedIn nation-mez. Consumed from nation-mez.md: Mez is "a claimed domain beneath the southwestern Widebarrow Mountains where the Lyzine spider-folk hold absolute sway," an anarchy of competing fallen-noble spider-queens; capital Glik under Queen Thessivara; warrens marked by pheromone/web-patterns; slaves are the currency; fungal forests light the depths. The coilshale slots into all of it: it eats a slave-economy's copious leavings, and the warren's pheromone-marks (canon) are precisely the key that lets it function as a gate and the hole an intruder exploits. I assert nothing new about Lyzine society beyond "they herd a commensal scavenger and use it as a gate," a reasonable extension of the pheromone-marked-warren canon.

DEDUP / NICHE. Nearest models per the dedup scan: grippet (slab-underside scavenger MATS, "the base everything larger feeds on") and wickbloom (cave-fungus colony). The coilshale is distinct: a discrete armored ANIMAL that is both scavenger and a deployable living gate, endemic to a specific society (the Lyzine), not a mat or a fungus. No "what it is NOT" paragraph in body — minor weight, and no near-neighbor a reader would actually confuse it with (logged here per discipline).

FOOD-WEB CROSS-LINKS. Eats the Lyzine warren's middens/carrion/dead and the ratlins that come for the same scraps (competes with ratlins, named in body). Itself prey for juvenile slerp / cirthikin in the wild (logged; not all crammed in-body — minor weight). The Lyzine do NOT eat it (commensal, not livestock-for-meat). BEAT: none. NO residue section (forbidden on minor-weight; an ordinary plated carcass).

EDGE (one direction; reverse computes): culture/originatedIn -> nation-mez — verified resolves (region). I used originatedIn (endemic-to-Mez) rather than cosmology/inhabits, because per .claude/rules/entity-relations.md inhabits reads as plane-dwelling (creature-lacuna.md's note confirms inhabits targets a plane); originatedIn is the rule-correct edge for a region-endemic species and avoids any type/lint concern. Prose names Lyzine / Glik / Queen Thessivara / ratlins for readability; no edges to those.

NAME. "Coilshale" — coil (it curls/rolls up like a pillbug to plug a passage) + -shale (its stony, layered plate-armor). Head -shale is unique in the corpus (grep-clean, 0 hits), distinct from the batch's other heads (-wright/-grike/-mason/-lick), not reserved, not -jack/-hound. Slug creature-coilshale grep-clean.

VOICE/STAT. No boldface; straight quotes; definitional opening; burstiness; no rule-of-three; no AI-vocab; hooks *italic*, quest-givers unnamed. Length follows weight (minor): definitional opening + one section + two hooks, tighter than the major entries — deliberately a different silhouette/skeleton for the read-five-in-a-row gate. Statblock coilshale-dnd5e-standard.yaml, CR2, PB +2: save CON +5 (3+2); skill perception +2 (0+2); HP 45 = 6d8+18 (avg 27+18, flat 3·6=18); passivePerception 12 = 10+2. Set the Plug = the soldier/hold-the-line gimmick. SRD analog: a giant-isopod/ankheg-ish beast chassis at CR2 reflavored to a blind armored detritivore + the curl-into-a-gate trait.
