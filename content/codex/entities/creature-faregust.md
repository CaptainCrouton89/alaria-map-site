---
id: "creature-faregust"
name: "Faregust"
entityType: creature
blurb: "A long-legged, horned grazer that migrates between the Sandreach and the Giant Lands steppe. The direction it runs warns herders which side is about to run dry."
tags: ["creature", "desert", "grass", "skirmisher"]
weight: minor
atmosphere: nature
role: skirmisher
statblocks:
  - { id: creature-faregust-dnd5e, system: dnd5e, label: "Standard", cr: 2 }
relations:
  - { rel: cosmology, kind: inhabits, target: "3844", note: "ranges seasonally onto the Giant Lands grassland, across the Hills of Gezzeri from the Sandreach dunes; one half of its two-biome life" }
review:
  aiWritten: false
  action: keep
---
A faregust is a long-legged, horned grazer that lives only along the border between the grass of the Giant Lands and the southwest edge of the Sandreach. The Hills of Gezzeri lie between the two, and the faregusts cross them whenever food runs short. When the grass-springs of the steppe fail, they run northeast to the edge of the dunes and browse deep-rooted desert scrub that the herds cannot reach. They turn back southwest to the grass when a rare wet season has greened the desert margin, because the bloom is brief.

Faregusts are fast and shy, and they travel in loose strings. A string surprised on a waterless stretch scatters at a flat gallop, each animal breaking in a different direction so that a predator has to pick one to chase. A cornered faregust drops its head and charges. Its horns are long enough to gut a hunting cat, and it has the weight in its shoulders to break a man's hip. It strikes once and bounds clear, since the open country gives it nowhere to hide.

Each crossing also spreads disease. A faregust's coat picks up burrs, seed-heads and ticks on the steppe, and rot and vermin at the edge of the dunes. Strings arriving in the desert bring grassland blight to ground that has never had it. On the way back they carry desert parasites to grazing herds that have no resistance. Cisternbacks, the water-hoarding grazers whose migrations the desert peoples use as a calendar, lose more of their range to sickness carried by faregusts than to any danger they can see coming.

The people who work the border watch which way the faregusts run. When strings pour onto the edge of the dunes, the grass-springs behind them have gone dry. A steppe herder who sees his faregusts leave knows that a hard season has begun, whatever the sky looks like. When they run southwest, the desert has bloomed and the green will not last, and the desert peoples plan for the dry ground that follows. Herders and caravan-masters who can read the sign know about a drought a season before the wells fail.

*The wrong-way crossing.* A border camp reports faregusts running both ways at once, with strings passing each other in the hills. It has never happened before, and the old herders find it more frightening than a raid. Something is killing the ground on both sides of the border at the same time. The obvious suspect is the Long Noon, an elemental that holds part of the Sandreach in unending midday heat and dries up the water around it. Its drought is creeping out from the deep desert, where wells have been failing in a pattern that no ordinary dry spell explains.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / SLOT. F2, Wave 14 Batch F: CR2 skirmisher, CROSS-BIOME (desert + grass). Minor weight — three body paragraphs + one hook. The live GM lever: it is a living drought-forecast (its travel DIRECTION reliably signals which adjacent biome is dying a season ahead of the wells) AND a disease/seed VECTOR that links two ecologies that would otherwise stay separate. The hook ties it straight to F5 (the Long Noon's dry dominion) as the wrong-way-crossing alarm.

CANON GEOGRAPHY. The Giant Lands (3844) lie southwest of the Sandreach (3662). On the painted map the Hills of Gezzeri (3832) lie between them, so the two share no border and the faregust crosses the hills to get from one to the other. The cisternback (existing desert herd/megafauna, water-calendar) is named in prose as the herd that suffers faregust-borne sickness — food-web link, no edge needed.

DEDUP (anti-clone vs §4):
- creature-cisternback (desert herd/megafauna, "migration sets the calendar"): a WATER-HOARDING grazer whose herd-migration is the calendar. Faregust is a lean SKIRMISHER courser, not a water-hoarder, and its signal is DIRECTION-of-crossing (which biome is dying), a different lever than a fixed seasonal calendar; named alongside cisternback to keep them distinct, not merged.
- creature-saltharrier (CR4 skirmisher, wastes): a PACK that herds prey onto salt-crust to kill. Faregust is prey-leaning (a courser that strikes only when cornered), travels in loose scattering strings not a hunting pack, and is cross-biome desert↔grass not wastes. Both skirmisher but opposite ecological role (hunted vs hunter).
- Not a clone of any flyer/elemental; a mundane migratory ungulate, a niche the desert roster lacked.

EDGE (one, one direction; reverse computes): cosmology/inhabits → "3844" (verified on disk: content/codex/entities/giant-lands.md). Chose inhabits the GRASS side (Giant Lands) rather than originatedIn the desert, precisely to make the cross-biome claim load-bearing on the edge: the faregust genuinely dwells across the border, and anchoring the grass half is what makes it a bridge rather than a desert beast that wanders. inhabits validly targets a place (entity-relations.md). The Sandreach dune-edge is named richly in prose. Reverse NOT authored. No daemon/magic edge — a mundane beast, no cosmological claim would be true.

CANON. No planar/death/magic claims. Drought, herd sickness, and the crossing between desert and grass are mundane ecology. Not undead, not daemon-touched; no disclaimer needed.

FOOD-WEB CROSS-LINKS (prose, by name): the cisternback herds (existing) foul their range against faregust-borne sickness; within Batch F, faregusts flee and founder at the Long Noon's dry dominion (hook) and at the rim of a drownsand's sink (see those notes). One reekbask-style scavenger trails desert kills but faregust is too fast to be common reekbask prey — left unstated to avoid forcing a link.

NAME. "Faregust" — fare (to journey/travel) + gust (the seasonal wind it crosses ahead of). Head -gust: grep-verified 0 prior uses as name or suffix in creature-*.md and corpus-names.txt (Batch F exclusive head, fresh). Slug creature-faregust collision-checked clean.

ROLE/STATBLOCK. role skirmisher; creature-faregust-dnd5e.yaml CR2, PB+2. SRD analog: a swift ungulate (axe-beak/elk hybrid) chassis. Border-Runner (ignores dune/grass difficult terrain — the cross-biome + vector lever); Reads the Drought (the forecast lever); Charge (DC 13 STR = 8+PB2+STR3) + Bounding Retreat bonus-action Disengage = the skirmisher hit-and-run signature. HP 45 (6d10+12, flat 12 = CON+2 × 6 ✓). passivePerception 13 = 10 + perception 3 (WIS+1 +PB2). Horns +5 = PB2+STR3. Hand-verified.

PROSE PASS. Directions corrected to the painted map: the Giant Lands lie south and southwest of the Mendari, so faregusts run northeast to the desert and southwest to the grass (the page said east and west). The map also shows the Hills of Gezzeri between the grass and the dunes, so the crossing now goes over them; the page had the two grounds touching. The hook names the Long Noon, which it previously described only as "the dry dominion"; `creature-the-long-noon.md` says publicly that it withers the grass at the desert's fringe. The season's warning ahead of the wells comes from the old blurb and the Reads the Drought trait.
