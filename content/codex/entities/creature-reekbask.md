---
id: "creature-reekbask"
name: "Reekbask"
entityType: creature
blurb: "A scavenger that follows the band of bearable heat across the Bone Hills each day and carries rot from the Salt Flats into the desert."
tags: ["creature", "desert", "scavenger"]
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
A reekbask is a low, rangy scavenger that cannot survive the open desert at noon or the Salt Flats at night, so it spends its whole life in the band of bearable heat between them. The band moves. At night it lies to the south, on the sand of the Luquihn desert, which holds the day's warmth. By mid-morning it has drawn back north into the shaded defiles of the Bone Hills and the brine pools at the edge of the flats. The reekbask follows it across the hills and back every day.

It eats the dead. In the Bone Hills the killing is done by stooptalons diving from the crags, by snarespines in the defiles, and by flintdrouths at the desert's edge. The reekbask comes after, working the edges of a kill the bigger scavengers have left and cracking what they left whole. It is built for the margins, narrow enough to slip into a ribcage, patient enough to wait out the things that would drive it off. A lone one is no danger to a healthy adult, but they hunt in fives, and five will pull down a wounded traveller who has stopped moving the way they pull down anything that has stopped moving.

The gate-towns hate them for what the bite carries. On the Salt Flats a reekbask feeds on animals that broke through the crust and drowned in the brine pools, and it comes back into the desert with that rot and salt still in its mouth. Even a clean wound heals slowly on the flats, because the salt gets into it. A reekbask's bite puts the salt in directly. The wound weeps, refuses to close, and rots inward for days. A caravan that loses a man to a reekbask nip three days out has usually lost him to the sickness in the wound.

It is also, to anyone who can read it, a map. The reekbask follows the survivable heat-band by instinct, and the survivable heat-band is exactly the thing a desert guide most needs to know and cannot easily see. Watch where the reekbasks travel at dawn and you know where the day's crossing window has gone, and a guide who has lost the old landmarks to a shifting dune can still find the safe seam by following the things that live in it. The desert peoples leave reekbasks untouched and watch them the way a sailor watches birds.

*The festering caravan.* A trade party limps into a gate-town with three men down to weeping bites that no salve will close, and the healers know the sign: reekbask, fed on the Salt Flats, and the rot it carries is past what a town this size can treat. The party came in along a crossing that should have been clear, which means the heat-band has shifted and the reekbasks with it, and the next caravan due in is routed straight through the seam where the pack is now working.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / SLOT. F1, Wave 14 Batch F: CR1 minion, niche scavenger, living across the edge between desert and salt flat. Footnote weight — kept tight: four short paragraphs + one hook, no death-residue section (forbidden on footnote, and the honest residue is an ordinary picked carcass). The live GM lever, two ways: (1) it is a disease VECTOR carrying rot and salt from the Salt Flats into the desert — a festering bite with a body count that a small town can't treat; (2) it is an indicator species — its daily track marks the moving survivable-heat band, the thing a desert guide most needs and can't see, so reading the reekbask reads the safe crossing window.

CROSS-BIOME MECHANISM. It is genuinely a bridge creature: it physically cannot tolerate the desert noon (too hot) or the Salt Flats night (too cold), so it lives ONLY in the moving thermal seam and shuttles across the Bone Hills boundary twice a day. That constraint is the reason it carries one biome's sickness into the other.

DEDUP (anti-clone vs the 23 existing desert/wastes creatures, §4 canon-ids):
- creature-bonegorge (CR2 soldier, Al G'hesh): a carrion PACK that musters over fresh death. It lives elsewhere. The reekbask's levers are the heat-band map and the disease vector. Lower CR, minion not soldier.
- creature-duskseethe (CR1 minion, Al G'hesh): a carrion-VERMIN tide rising at dusk from the Al G'hesh crust, strips to bone in an hour. Reekbask is a single quadruped scavenger, not a swarm/tide, and is defined by thermal-seam migration + vector, not by mass stripping. Both CR1 minion but distinct creature-type (beast vs swarm) and distinct lever.
- creature-saltharrier (CR4, Al G'hesh): a pack hunter that kills by herding onto salt-crust. It does not live near the Bone Hills, and the reekbask kills nothing healthy on its own.

EDGE (one, one direction; reverse computes): culture/originatedIn → "3711" (verified on disk: content/codex/entities/bone-hills.md). Bone Hills is canonically the transition ridge salt-flat→true desert (canon-ids §1) — literally the band the reekbask lives in, so originatedIn-place is the truthful anchor for a creature whose whole existence is that boundary. Reverse NOT authored. No daemon/magic edge (it is a mundane beast, no cosmological claim). attunedTo/createdBy would be false here.

CANON. No planar/death/magic claims made. The brine pools and slow-healing wounds come from the Salt Flats, and the transition zone from the Bone Hills page. Not undead, not a daemon — an ordinary ecological scavenger; no disclaimer needed at footnote weight.

FOOD-WEB CROSS-LINKS (in prose, by name): scavenges behind stooptalons, snarespines and flintdrouths; within Batch F, it works the line behind the pallshimmers' dried kills and refuses the dead ground around a drownsand, and widens its range where the Long Noon's held noon stretches the heat-band (see those entries' notes).

NAME. "Reekbask" — reek (the carrion stink it tracks and the rot it carries) + bask (it lives in/by heat). Head -bask: grep-verified 0 prior uses as a name or suffix across content/codex/entities/creature-*.md and corpus-names.txt (Batch F exclusive head, fresh). Slug creature-reekbask collision-checked clean.

ROLE/STATBLOCK. role minion; creature-reekbask-dnd5e.yaml CR1, PB+2. SRD analog: jackal/hyena beast chassis reflavored. Pack Tactics; Reads the Band (blindsight 30 as thermal-seam sense — the indicator-species lever); Carrion Vector (DC 11 CON = 8+PB2+CON+1; festering no-heal + poisoned — the disease-vector lever). HP 33 (6d8+6, flat 6 = CON+1 × 6 ✓). passivePerception 14 = 10 + perception 4 (WIS+2 +PB2). Bite +4 = PB2+STR+2. Hand-verified.

The reekbask lives between the Salt Flats and the Luquihn desert. It never enters the Wastes, which are under the world.
