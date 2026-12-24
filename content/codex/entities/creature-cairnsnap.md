---
id: "creature-cairnsnap"
name: "Cairnsnap"
entityType: creature
blurb: "A rooted plant that feeds on the buried dead in grave-meadows and snaps its husk shut on animals that graze the rich grass above."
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
A cairnsnap is a rooted plant that grows in mass graves and eats the animals that come to graze there. From above it looks like a low, fat tangle of grave-grass and bracken, lusher than the meadow around it because its roots run straight down into the buried dead and feed on them. The thin steppe soil could never grow grass that rich on its own. Grazing animals prefer the deep green, so they crop their way across the meadow toward the lushest patch, where the cairnsnap's husk lies open and flat against the ground. When an animal puts its muzzle down to feed, the husk closes on it faster than the animal can pull its head back.

A cairnsnap can never leave the spot where it grew, so it depends on stillness and good grass to bring prey within reach. Once the husk has closed, it is fibrous and strong enough to hold a beast that is thrashing itself bloody. The plant slowly tightens until it has crushed its catch, then draws the body down to rot among its roots. Each kill puts another body into the ground to feed the next bloom, which is why the richest fields over the oldest battles have the most cairnsnaps. In the Meadow of Laughing, where the dead lie close as cordwood under the grass, they grow by the hundred.

People who work these fields treat a cairnsnap the way they treat a covered well. They learn what it looks like and step around it. Herders keep their animals off the richest, flattest, greenest patch in a grave-meadow and graze them on the thinner grass. A cairnsnap can be killed for good by burning it out or cutting it at the crown. The people it catches are mostly strangers who do not know that the best grass on an old battlefield is the most dangerous.

*The good grass over the grave.* A drover crossing the Meadow of Laughing has lost three beasts to the lush ground and means to burn a path of safe grazing through the field. The meadow is a war-grave, and the local people still tend the dead in it. They will answer a fire set across their ancestors the way they would answer grave-robbing.

*The richest acre.* A grain factor wants the deep soil under a cairnsnap field broken for planting, having worked out that ground which grows grass that good would grow a fortune in barley. He has not understood that the soil is rich because it is full of the dead, or that the blooms feeding on them will snap at anyone who comes to clear it. Breaking the field means pulling a hundred husks off a hundred buried soldiers.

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
