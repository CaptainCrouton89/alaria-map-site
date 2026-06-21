---
id: "creature-limbsnare"
name: "Limbsnare"
entityType: creature
blurb: "A canopy ambusher of the Forest of Avarice that hangs as a dead bough over a trail and drops on whatever walks beneath it."
tags: ["creature", "monstrosity", "forest", "ambush", "lurker"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "1563", note: "endemic to the Forest of Avarice canopy, where the dark, trail-dense old wood gives it a steady traffic of game and prospectors to drop on" }
role: lurker
statblocks:
  - { id: limbsnare-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A limbsnare is an ambush predator that spends nearly its whole life pretending to be a dead branch over a trail. It hauls itself out along a real bough above a game-path or a prospector's track, hooks fast, and goes still, and what hangs there reads as exactly what it imitates: a snag too rotten to trust, grey-barked, hung with a little dead leaf. It can hold the pose for days. The hunting is all in the wait and the one short fall.

### The drop
When something passes underneath at the right distance, the limbsnare lets go. It comes down across the back and shoulders of whatever it landed on, and the moment it lands it is already gripping, because its whole underside is gluey enough to hold a struggling deer to the spot. Then the maw that hid along the false branch opens and starts to feed while the prey is still pinned and still trying to understand what hit it. A thing dropped on cannot easily run, because the limbsnare's grip is hard to break and gets harder the more you fight it, and the limbsnare does not have to chase what it has already caught. It is patient and it is local. One will work a single stretch of trail for years, dropping on the careless and starving slowly between, until the path it haunts gets a quiet reputation and the people who know the wood stop walking directly under dead boughs.

### Not the greenwing stalker
The Forest of Avarice already has a famous log-mimic, and the limbsnare is not it. The greenwing stalkers are six-legged ground ambushers that lie on the floor as fallen timber and grab what steps close, hunting at boot level along the open ground. The limbsnare hunts the third dimension instead. It is a thing of the canopy, posing as deadwood overhead and killing by the drop, so the two predators carve the same forest into floor and air without competing — and a traveler who has learned to give the fallen logs a wide berth is exactly the traveler who walks confidently down the middle of a clear trail and gets taken from above. The two are not kin and do not hunt together. They simply make the wood dangerous at two heights, which is part of why the canopy and the floor of Avarice are each their own killing-ground.

### Hooks
*The trail with the reputation.* A trade-track skirting the Forest of Avarice has lost three travelers in a season, all on the same shaded half-mile, all taken cleanly with no sign of a fight on the ground. The merchant company that uses the track wants the half-mile made safe and assumes a bandit. It is a limbsnare working the boughs over the path, and finding it means looking up at a hundred dead branches and guessing which one is breathing.

*Driven down the wrong path.* A party deep in the wood notices it is being herded, the open trails closing and the going steered, and the route they are left is a corridor of low boughs that any local would call a death-march. Something else in Avarice drives prey toward where the limbsnares wait. Whoever realizes the herding and the dropping are connected has found the shape of how this forest hunts as a system, and a reason to stop trusting the easy path.

<!-- author-notes -->
WHAT IT IS / NICHE. A CR2 lurker ambush-mimic, filling the THIN "plant/mobile flora" and lurker-ecology gaps from a fresh angle: an ARBOREAL drop-mimic (poses as a dead overhead bough), as opposed to every existing ground-level log/object mimic. Statblock = SRD Mimic chassis reflavored: False Appearance (dead bough), Adhesive (grip that hardens the more you fight — escape DC 13 with disadvantage), and a Deadfall Drop trait (advantage + 2d6 on the first attack after dropping from concealment) that mechanizes the one-fall hunting style. No Shapechanger (it is fixed as deadwood, not a free-form mimic).

WHY HERE / FOOD WEB. Forest of Avarice (id 1563, wilderness — "dense predator woodland, voice/deep-forest weirdness," verified byId). Canon integration is load-bearing: forest-of-avarice.md states the forest hosts "Greenwing stalkers: six-legged ambush predators that mimic fallen logs until prey steps close enough to grab." The REQUIRED "what it is NOT" paragraph (§8 dedup) names the greenwing stalker explicitly and states the axis of difference — greenwing = six-legged GROUND log-mimic at boot level; limbsnare = CANOPY dead-bough drop-mimic; they partition the forest into floor and air without competing, and the floor-wary traveler is exactly the one the limbsnare takes from above. Cross-link to the batch: the second hook ties the limbsnare to the echomoss (this batch) — the echomoss herds travelers off the open trails into the low-bough corridors where limbsnares wait, so the forest 'hunts as a system' (echomoss as beater, limbsnare as the trap). This is the canon Forest-of-Avarice 'something herds you / paths close' weirdness made concrete.

EDGE (one only, one direction; reverse computes): culture/originatedIn → 1563 (Forest of Avarice). Target verified in compiled.json byId (wilderness/place). No daemon, no death-strand, no cosmology claim — a mundane (if uncanny) predator, daemon-gate defers untouched. I deliberately did NOT claim the limbsnare IS the forest's fae 'avarice' lure or the 'voices' — those are separate canon phenomena (the treasure-bait fae pull; the echomoss voices). The limbsnare is just the canopy predator that benefits from them.

DEDUP. Slug + name "Limbsnare" grep-clean across content/codex/entities/. Naming head "-snare": one existing corpus creature uses it (creature-lanternsnare, an AQUATIC reef light-lure controller of the Sea of Fools) — no concept collision (aquatic light-lure vs arboreal drop-mimic; different biome, body plan, and hunting mode), and only ONE "-snare" in THIS batch, satisfying the ≤1-per-batch head rule. Greenwing-stalker non-collision handled in-body (above).

BEAT = none (resolution is simply: find it among the boughs and kill it / stop walking under dead branches — no self-renew, disgorge, rescue-clock, or corpse-becomes-kind closer). RESIDUE = none. VOICE: definitional opener, straight quotes, no boldface, no rule-of-three, burstiness (short "The hunting is all in the wait and the one short fall." against long grip sentence). Quest-givers unnamed. STATBLOCK: limbsnare-dnd5e-standard, CR2, role lurker. hp 58 = 9d8+18 (flat 18 = conMod+2 ×9); AC 12 natural; Stealth +5 (expertise, mod+2PB = 1+4); passive 11 (10 + wisMod +1); +5 attacks (STR+3 +PB2); 1d8+3 = 7, acid 1d8 = 4. statlint target 0w.
