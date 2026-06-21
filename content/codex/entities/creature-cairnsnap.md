---
id: "creature-cairnsnap"
name: "Cairnsnap"
entityType: creature
blurb: "A rooted grave-meadow bloom that grows fat on the buried dead and snaps its husk shut on whatever comes to crop the too-rich grass above them."
tags: ["creature", "plant", "grass", "ambush", "brute"]
weight: minor
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "636", note: "endemic to the Meadow of Laughing, the mass-grave field whose dense buried dead feed the richest grass and the bloom rooted under it" }
role: brute
statblocks:
  - { id: cairnsnap-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A cairnsnap is a rooted plant that grows in mass-graves and eats the things that come to graze them. It looks like nothing — a low fat tangle of grave-grass and bracken, lusher than the meadow around it because its roots run straight down into the buried dead and draw up what no thin steppe soil could give. That richness is its lure. Grazing animals favor the deep green over a battlefield-meadow, crop their way toward the lushest patch, and reach the cairnsnap, whose husk has been lying open and flat as ground the whole time and which closes over a feeding muzzle faster than a thing can pull its head back.

It cannot move. A cairnsnap is rooted where it grew and will die where it grew; it has no ambush in it but stillness and the bait of better grass. What it has instead is hold and patience. The closed husk is fibrous and strong, and a caught beast thrashes itself bloody against it while the plant works tighter and crushes, in no hurry, drawing the body down to rot into the same root that lured it. A grave-meadow thick with cairnsnaps reseeds itself this way: the richest fields over the oldest battles carry the most of them, because every kill the husks make is another body fed into the ground that grows the next bloom. The Meadow of Laughing, where the dead lie close as cordwood under the grass, grows them by the hundred.

People who work such fields treat a cairnsnap the way they treat a covered well — a known hazard you learn the look of and step around. The richest, flattest, greenest patch in a grave-meadow is the one you do not let your animals into, and a herder who keeps to the thinner grass keeps his stock. Burned out it stays dead; cut at the crown it dies; the only people it reliably takes are the ones who do not know that the best grass on a killing-field is the most dangerous.

### Hooks

*The good grass over the grave.* A drover crossing the Meadow of Laughing has lost three beasts to the lush ground and means to burn a path of safe grazing through the field, but the meadow is a war-grave the local dead still tend, and the people who keep it answer a fire across their ancestors the way they would answer grave-robbing.

*The richest acre.* A grain factor wants the deep soil under a cairnsnap field broken for planting, having worked out that ground which grows grass that good would grow a fortune in barley — and has not understood that the soil is rich because it is full of the dead and guarded by the blooms that feed on them, and that clearing it means pulling a hundred husks off a hundred buried soldiers.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. The CR2 plant BRUTE, weight minor, biome grass — the tight grave-meadow entry of batch W4-5 (seed spark: "a grave-meadow bloom that roots in the buried dead and snaps shut on what comes to graze the unnaturally rich grass over a battlefield. Tight, minor, no residue"). Brute role = a rooted snap-trap that wins by grapple + crush, no finesse. Live lever: the lushest, flattest, greenest patch on a grave-field is the trap — a one-glance read a GM hands the party, and the hooks turn it into a fire-vs-grave-custom conflict.

ECOLOGY / FOOD-WEB. It lures grazers with better grass (drawn from the buried dead), kills by hold-and-crush, and feeds the corpse back into the root to seed the next bloom — a self-stocking field over old battles. Cross-reference within the grass batch: it shares the "too-rich grass marks death" tell with creature-lornsward, but is its small, sessile, single-bloom opposite — the lornsward is a whole field that is one animal; the cairnsnap is one rooted trap in an ordinary meadow, and its richness comes from the dead BELOW it, not from prey it digested itself. Distinct enough that they read as different creatures sharing a plains motif, not two of one thing.

WHY HERE. originatedIn 636 (Meadow of Laughing) — verified wilderness/mass-grave entity in compiled.json; its densely buried dead are exactly the substrate the bloom needs, so it exists there and in grave-fields like it and not on ordinary steppe. Edge kind culture/originatedIn accepts a place target. One edge, one direction; reverse computes. Prose names the Meadow of Laughing for auto-link.

CANON. Purely biological: a carnivorous rooted plant. No planar/strand/death-cosmology/daemon claim — the "buried dead" are ordinary corpses in a war-grave, not undead and not strand-bound, so nothing touches the death-strand model or the daemon-gate flags. NOT undead, and the text never needs to say so (no disclaimer used). The Meadow of Laughing's grave-custom (local dead are tended; fire across them reads as desecration) is used as the human-cost complication, not contradicted.

DEDUP. Distinct from creature-lornsward (above; field-vs-bloom), from creature-pale-congregation (a fungal corpse-puppeteer that makes the dead WALK — the cairnsnap animates nothing; it just eats grazers and rots them down), and from any existing ambush plant. Name/slug grep-clean.

RESIDUE / BEAT. NO death-residue section (FORBIDDEN on minor weight anyway; a burned bloom is ash, said in one clause). Resolution: burn it or cut the crown — a clean kill, not a banned beat. No bound-family litany.

NAME. "Cairnsnap" = cairn (a grave-marker/burial mound) + -snap (the husk closing). Naming-head -snap: grep-clean, 0 prior slug uses, ledger-checked across both waves. Full name + slug grep-clean; not a retired/at-2 head or reserved pattern.

STATBLOCK. cairnsnap-dnd5e-standard, CR2, PB+2. SRD analog: a rooted ambush plant (Ankheg-scale grapple/restrain) reflavored — False Appearance + Rooted (can't move/can't be shoved or proned) + Snap (grapple, escape DC 13 = 8+PB2+str3) + Crush (ongoing on a grappled target). Fire vulnerability = the kill. All mods/skills(perception 2=wis0+PB2)/HP(6d10+12=45, flat12=con2*6)/passive(12) hand-computed; statlint --strict clean.
