---
id: "creature-faregust"
name: "Faregust"
entityType: creature
blurb: "A migratory dune-courser crossing between Sandreach and the Giant Lands steppe only when one side is dying — its heading a season's warning of which."
tags: ["creature", "desert", "grass", "skirmisher"]
weight: minor
atmosphere: nature
role: skirmisher
statblocks:
  - { id: creature-faregust-dnd5e, system: dnd5e, label: "Standard", cr: 2 }
relations:
  - { rel: cosmology, kind: inhabits, target: "3844", note: "ranges seasonally onto the Giant Lands grassland fringe that borders the Sandreach dune-edge; one half of its two-biome life" }
review:
  aiWritten: false
  action: keep
---
A faregust is a long-legged courser of the border itself, at home in the crossing where the southwest edge of the Sandreach breaks into the grass of the Giant Lands and nowhere else. It runs that seam on a schedule nothing but hunger sets. When the grass-springs of the steppe fail it pours east onto the dune-edge to browse the deep-rooted desert scrub the herds cannot reach; when a rare wet season greens the desert margin it turns and runs back west into the grass.

On the move it is fast and shy, built to outrun what hunts the open. It travels in loose strings rather than tight herds, and a string surprised at a waterless stretch scatters at a flat gallop, the whole group breaking in different directions to split a predator's choice. Cornered, a faregust drops its head and drives: the horns are long enough and the shoulders heavy enough to gut a hunting cat or break a man's hip in one pass before it bounds clear. It is a one-strike fighter, hitting hard and gone again, which is exactly how it survives a country with no cover.

What rides with it matters more than what it does. A faregust carries the two biomes' small life back and forth in its coat — grassland burrs and seed-heads, the ticks of the steppe, the rot and vermin of the dune-edge — and seeds each into the other every time it crosses. A string arriving on the desert margin brings grassland blight to ground that never knew it; a string returning to the steppe brings desert parasites the grass-herds have no resistance to. The cisternback herds that keep the desert's water-calendar foul their range against faregust-borne sickness more often than against anything they could see coming. The bridge beast is also the bridge for everything small enough to ride it.

To the people who work the border, the faregust is a forecast. Because it crosses only when one side is failing, the direction it runs tells you which side. Faregusts pouring onto the dune-edge mean the grass-springs behind them have gone dry, and a herder on the steppe who sees his faregusts leave knows a hard season is already on him whatever the sky says. Faregusts running west mean the desert has briefly bloomed and will not stay bloomed, and the desert peoples read that too. The animal cannot lie about it. It goes where the dying is not, and a watcher only has to note which way.

*The wrong-way crossing.* A border-camp reports faregusts running both directions at once, strings passing each other on the seam, which has no precedent and which the old herders find more frightening than a raid. Something is killing the ground on both sides of the border at the same time — and the obvious suspect is the dry dominion creeping out from deep Sandreach, where the wells have been failing in a pattern no drought explains.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / SLOT. F2, Wave 14 Batch F: CR2 skirmisher, CROSS-BIOME (desert + grass). Minor weight — three body paragraphs + one hook. The live GM lever: it is a living drought-forecast (its travel DIRECTION reliably signals which adjacent biome is dying a season ahead of the wells) AND a disease/seed VECTOR that links two ecologies that would otherwise stay separate. The hook ties it straight to F5 (the Long Noon's dry dominion) as the wrong-way-crossing alarm.

CANON GEOGRAPHY. Sandreach (3662) borders the Giant Lands (3844) to the SW per the canon-ids doc §1/§5 — the one real desert↔grass border in the palette, so the faregust's two-biome life sits on verified geography. The cisternback (existing desert herd/megafauna, water-calendar) is named in prose as the herd that suffers faregust-borne sickness — food-web link, no edge needed.

DEDUP (anti-clone vs §4):
- creature-cisternback (desert herd/megafauna, "migration sets the calendar"): a WATER-HOARDING grazer whose herd-migration is the calendar. Faregust is a lean SKIRMISHER courser, not a water-hoarder, and its signal is DIRECTION-of-crossing (which biome is dying), a different lever than a fixed seasonal calendar; named alongside cisternback to keep them distinct, not merged.
- creature-saltharrier (CR4 skirmisher, wastes): a PACK that herds prey onto salt-crust to kill. Faregust is prey-leaning (a courser that strikes only when cornered), travels in loose scattering strings not a hunting pack, and is cross-biome desert↔grass not wastes. Both skirmisher but opposite ecological role (hunted vs hunter).
- Not a clone of any flyer/elemental; a mundane migratory ungulate, a niche the desert roster lacked.

EDGE (one, one direction; reverse computes): cosmology/inhabits → "3844" (verified on disk: content/codex/entities/giant-lands.md). Chose inhabits the GRASS side (Giant Lands) rather than originatedIn the desert, precisely to make the cross-biome claim load-bearing on the edge: the faregust genuinely dwells across the border, and anchoring the grass half is what makes it a bridge rather than a desert beast that wanders. inhabits validly targets a place (entity-relations.md). The Sandreach dune-edge is named richly in prose. Reverse NOT authored. No daemon/magic edge — a mundane beast, no cosmological claim would be true.

CANON. No planar/death/magic claims. Drought, herd sickness, and the desert/grass border are mundane ecology. Not undead, not daemon-touched; no disclaimer needed.

FOOD-WEB CROSS-LINKS (prose, by name): the cisternback herds (existing) foul their range against faregust-borne sickness; within Batch F, faregusts flee and founder at the Long Noon's dry dominion (hook) and at the rim of a drownsand's sink (see those notes). One reekbask-style scavenger trails desert kills but faregust is too fast to be common reekbask prey — left unstated to avoid forcing a link.

NAME. "Faregust" — fare (to journey/travel) + gust (the seasonal wind it crosses ahead of). Head -gust: grep-verified 0 prior uses as name or suffix in creature-*.md and corpus-names.txt (Batch F exclusive head, fresh). Slug creature-faregust collision-checked clean.

ROLE/STATBLOCK. role skirmisher; creature-faregust-dnd5e.yaml CR2, PB+2. SRD analog: a swift ungulate (axe-beak/elk hybrid) chassis. Border-Runner (ignores dune/grass difficult terrain — the cross-biome + vector lever); Reads the Drought (the forecast lever); Charge (DC 13 STR = 8+PB2+STR3) + Bounding Retreat bonus-action Disengage = the skirmisher hit-and-run signature. HP 45 (6d10+12, flat 12 = CON+2 × 6 ✓). passivePerception 13 = 10 + perception 3 (WIS+1 +PB2). Horns +5 = PB2+STR3. Hand-verified.
