---
id: "creature-reekbask"
name: "Reekbask"
entityType: creature
blurb: "A scavenger bound to the moving seam of survivable heat, shuttling daily across the Bone Hills and carrying the necropolis rot into clean desert."
tags: ["creature", "desert", "the-wastes", "scavenger"]
weight: footnote
atmosphere: dangerous
role: minion
statblocks:
  - { id: creature-reekbask-dnd5e, system: dnd5e, label: "Standard", cr: 1 }
relations:
  - { rel: culture, kind: originatedIn, target: "3711", note: "endemic to the Bone Hills, the transition ridge where salt-flat meets true desert and the survivable heat-band lives" }
review:
  aiWritten: false
  action: keep
---
A reekbask is a low, rangy scavenger that cannot survive the open desert at noon or the salt-flats at night, and so spends its whole life in the thin band of ground between them where the heat is bearable. That band moves. It walks west into the Wastes as the day cools and back east into the desert as the day climbs, and the reekbask walks with it, a creature that has made a living out of the one seam of the world where neither extreme can kill it.

It eats the dead. Out in the Bone Hills the killing is done by the big pack-hunters and crust-runners of the Wastes, and the reekbask comes after, working the edges of a kill the bigger scavengers have left and cracking what they left whole. It is built for the margins, narrow enough to slip into a ribcage, patient enough to wait out the things that would drive it off. A lone one is no danger to a healthy adult, but they hunt in fives, and five will pull down a wounded traveller who has stopped moving the way they pull down anything that has stopped moving.

The gate-towns hate them for what the bite carries. A reekbask that has fed in the Wastes comes back into the desert with the necropolis still in its mouth — salt-blight, grave-rot, the slow poison the dead-cities breathe into everything that scavenges them. A wound from one festers: it weeps, refuses to close, and rots inward for days. A caravan that loses a man to a reekbask nip three days out has usually lost him to the sickness that bloomed in the wound. The reekbask is a courier of the Wastes' rot into the clean desert, and it makes that delivery every time it crosses.

It is also, to anyone who can read it, a map. The reekbask follows the survivable heat-band by instinct, and the survivable heat-band is exactly the thing a desert guide most needs to know and cannot easily see. Watch where the reekbasks travel at dawn and you know where the day's crossing window has gone, and a guide who has lost the old landmarks to a shifting dune can still find the safe seam by following the things that live in it. The desert peoples leave reekbasks untouched and watch them the way a sailor watches birds.

*The festering caravan.* A trade party limps into a gate-town with three men down to weeping bites that no salve will close, and the healers know the sign: reekbask, fed in the Wastes, and the rot it carries is past what a town this size can treat. The party came in along a crossing that should have been clear, which means the heat-band has shifted and the reekbasks with it, and the next caravan due in is routed straight through the seam where the pack is now working.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / SLOT. F1, Wave 14 Batch F: CR1 minion, niche scavenger, CROSS-BIOME (desert + the-wastes). Footnote weight — kept tight: four short paragraphs + one hook, no death-residue section (forbidden on footnote, and the honest residue is an ordinary picked carcass). The live GM lever, two ways: (1) it is a disease VECTOR carrying Wastes-rot/salt-blight into the desert — a festering bite with a body count that a small town can't treat; (2) it is an indicator species — its daily track marks the moving survivable-heat band, the thing a desert guide most needs and can't see, so reading the reekbask reads the safe crossing window.

CROSS-BIOME MECHANISM. It is genuinely a bridge creature: it physically cannot tolerate the desert noon (too hot) or the salt-flats night (radiation-cold per the Wastes canon), so it lives ONLY in the moving thermal seam and shuttles across the Bone Hills boundary twice a day. That biological constraint IS the cross-biome tag (desert + the-wastes) and the reason it carries one biome's sickness into the other.

DEDUP (anti-clone vs the 23 existing desert/wastes creatures, §4 canon-ids):
- creature-bonegorge (CR2 soldier, wastes): a carrion PACK that musters over fresh death; "where they gather something died within a day." Reekbask is DOWNSTREAM of bonegorge — it works the edges of kills bonegorge/saltharrier leave, named in prose. Different lever (heat-band map + cross-biome disease vector, NOT a death-detector pack). Lower CR, minion not soldier.
- creature-duskseethe (CR1 minion, wastes): a carrion-VERMIN tide rising at dusk from the Al G'hesh crust, strips to bone in an hour. Reekbask is a single quadruped scavenger, not a swarm/tide, and is defined by thermal-seam migration + vector, not by mass stripping. Both CR1 minion but distinct creature-type (beast vs swarm) and distinct lever.
- creature-saltharrier (CR4, wastes): pack HUNTER that kills by herding onto salt-crust. Reekbask kills nothing on its own; named in prose as one of the hunters it scavenges behind.

EDGE (one, one direction; reverse computes): culture/originatedIn → "3711" (verified on disk: content/codex/entities/bone-hills.md). Bone Hills is canonically the transition ridge salt-flat→true desert (canon-ids §1) — literally the band the reekbask lives in, so originatedIn-place is the truthful anchor for a creature whose whole existence is that boundary. Reverse NOT authored. No daemon/magic edge (it is a mundane beast, no cosmological claim). attunedTo/createdBy would be false here.

CANON. No planar/death/magic claims made. The Wastes' salt-blight and grave-rot and the Bone Hills transition zone are taken from the canon-ids doc / existing Wastes creatures (duskseethe, bonegorge, saltharrier, barrowtusk's buried radiation-poison); I assert nothing new about the necropolis. Not undead, not a daemon — an ordinary ecological scavenger; no disclaimer needed at footnote weight.

FOOD-WEB CROSS-LINKS (in prose, by name): scavenges behind bonegorge packs and saltharrier hunts (existing wastes fauna); within Batch F, it works the line behind the pallshimmers' dried kills and refuses the dead ground around a drownsand, and widens its range where the Long Noon's held noon stretches the heat-band (see those entries' notes).

NAME. "Reekbask" — reek (the carrion stink it tracks and the rot it carries) + bask (it lives in/by heat). Head -bask: grep-verified 0 prior uses as a name or suffix across content/codex/entities/creature-*.md and corpus-names.txt (Batch F exclusive head, fresh). Slug creature-reekbask collision-checked clean.

ROLE/STATBLOCK. role minion; creature-reekbask-dnd5e.yaml CR1, PB+2. SRD analog: jackal/hyena beast chassis reflavored. Pack Tactics; Reads the Band (blindsight 30 as thermal-seam sense — the indicator-species lever); Carrion Vector (DC 11 CON = 8+PB2+CON+1; festering no-heal + poisoned — the disease-vector lever). HP 33 (6d8+6, flat 6 = CON+1 × 6 ✓). passivePerception 14 = 10 + perception 4 (WIS+2 +PB2). Bite +4 = PB2+STR+2. Hand-verified.
