---
id: "creature-dampfelt"
name: "Dampfelt"
entityType: creature
blurb: "A creeping orange rust-fungus that travels as a living stain, eating half-rotted matter and rusting the gear of whoever sleeps in its path."
tags: ["creature", "fungal", "swamp", "decomposer"]
weight: minor
atmosphere: nature
relations:
  - { rel: culture, kind: inhabits, target: "993", note: "ranges the Plenjorn shallows as a slow-creeping stain, following the rot that bogsmut and the drowned dead leave it" }
role: skirmisher
statblocks:
  - { id: dampfelt-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A dampfelt is a fungus that crept up off the ground and learned to follow its food. It travels the Plenjorn shallows as a spreading orange stain the size of a cloak, a wet felt of rust-colored filament that flows over reed, root, and stone at a walking man's amble and feeds on the matter other rot has already broken open. It is a second mouth in the chain. Where a bogsmut has burst over a sunk carcass and softened it, the dampfelt arrives a day or two behind and takes the rest, dissolving the half-rotted flesh and the soft wood under it into the orange weep it leaves on everything it crosses.

### What it costs a camp

The dampfelt cannot tell a dead branch from a leather strap, and it does not hurry. A party that beds down on a dry hummock in the shallows can wake to find the stain has flowed up over the gear left on the ground in the night — and that the boot-soles, the belt, the bowstring, the waxed map-case have gone soft and orange and holed, eaten the same way the sunk wood gets eaten. It corrodes iron slower than it rots leather, but it corrodes it, and a sword left in its reach comes up pitted. Driven off, it retreats clumsily, throwing a stinging puff of rust-spore to cover its flight and flowing fast for the next patch of standing water, where it sinks below the surface and waits the disturbance out. Burning a sheet of it clears a camp for a night. It does not clear the shallows, because there is always more of it a channel over, following the dead the marsh keeps making.

<!-- author-notes -->
WHAT IT IS / NICHE. CR 2 skirmisher, minor weight, biome swamp, niche scavenger/decomposer. The mobile middle link of the swamp decomposer chain: a rust-fungus that crawls (skirmisher = it moves to its food and flees rather than holds ground). Minor weight = one short section beyond the opener, NO residue section. Live lever: it silently destroys a camp's dead-organic gear (leather/wood/bowstrings/map-cases, iron slowly) in the night, deep in a swamp where resupply is far.

FOOD WEB. Sits one rung above bogsmut (CR0.5, this batch): bogsmut bursts over and softens a fresh small carcass; dampfelt arrives behind it and takes the half-rotted remainder. Named explicitly as following bogsmut's leavings. Below sallowstool (CR5, this batch), the ring-controller that networks and STEERS where the creeping mats and puffballs go. Co-resident with needlereed and the Plenjorn fauna; no conflict (it eats dead matter, not the living).

EDGE (one only, one direction; reverse computes): culture/inhabits → "993" (Plenjorn Swamp). Used inhabits (range/home) rather than originatedIn to vary edge-kind within the batch and because the dampfelt is defined by its ROAMING the shallows, not a fixed origin. Target verified. Reverse NOT authored; prose names Plenjorn for auto-link.

CANON. Biological — a rust-fungus / Puccinia analogue scaled to a mobile mat (cf. the gear-eating conceit shared with mulchsop's forest-floor ooze, but distinct: mulchsop is a sessile sheet that parts around LIVING wood in the Elder Wilds; dampfelt is a MOBILE skirmisher that pursues its food across the Plenjorn shallows and corrodes iron too). No death/daemon/magic claim — deferred gates untouched. Animates nothing; no undead disclaimer needed.

DEDUP. Distinct from mulchsop (Elder Wilds, sessile, footnote ooze), bogsmut (sessile puffball burster), pale-congregation (corpse puppeteer). Name/slug grep-clean. Head "-felt" 0 prior creature-name uses; not retired/at-cap and distinct from W15/W16 heads.

BEAT none. RESIDUE none (minor). VOICE: definitional opener, straight quotes, no boldface, no rule-of-three, burstiness; the dedup vs mulchsop lives here in notes, not the body. STATBLOCK dampfelt-dnd5e-standard, CR2, PB+2: HP 33 (6d8+6; flat 6 = conMod1·6); AC 13; speed walk 30 / climb 30 (skirmisher mobility); finesse Rasping Creep +4 (dex2+PB2); stealth +4 (dex2+PB2); passive 10 (10+wisMod0); statlint --strict target 0w.
