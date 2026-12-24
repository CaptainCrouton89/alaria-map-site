---
id: "creature-stillreek"
name: "Stillreek"
entityType: creature
blurb: "A pocket of scalding gas from the Tethryn hot springs, harmless in moving air and lethal where it settles in a windless hollow."
tags: ["creature", "mountain", "wild-elemental", "gas"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "4466", note: "exhaled from the high hot springs of the Tethryn Mountains, where mineral steam vents into still alpine hollows" }
role: brute
statblocks:
  - { id: stillreek-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A stillreek is a pocket of scalding, unbreathable gas that collects in windless hollows near the high hot springs of the Tethryn Mountains. The springs vent mineral steam, and most of it thins out and blows away. Sometimes a pocket of it sinks into a sheltered dip in the rock, because it is heavier than the clean air above, and stays there. The longer it sits, the more gas it draws down out of the vent, until the hollow is filled deeper than a standing man. The gas is invisible, so the hollow still looks like good shelter.

In moving air a stillreek is harmless. A traveler crossing an open slope can walk straight through one and notice only a faint warmth and a smell of sulphur. It turns deadly where the air stops, such as in the lee of a boulder or just inside a cave mouth, and those are the places a cold traveler picks to rest. It also creeps slowly downhill and fills the lowest ground first. A party camped on the floor of a dip can be dead before the watch standing higher up the slope feels anything wrong.

A stillreek has no body and barely any will. It does not hunt, and there is nothing in the hollow to fight. Moving air is what gets rid of it. Disturbing the gas breaks it up, and a hard wind clears a hollow in minutes. A scourgale, which is a blizzard wind with a will of its own, can sweep a whole Tethryn basin clean in one night.

Mountain guides teach travelers never to camp in the lowest sheltered spot. They sleep where they can feel the air moving, even though it is colder, and they leave a warm, quiet hollow empty.

### Hooks

*The empty shepherds' hollow.* Herders have used a sheltered dip on the Tethryn shoulder as a windbreak camp for generations. Now it has started killing people who sleep there. The survivors swear there was no beast and no sound, and that the others simply did not wake. A new vent has opened uphill, and a stillreek pools in the old camp every windless night. The herders need to move the camp, and someone has to seal or divert the vent. That means working upslope in the cold, close to the source of the gas.

*The healing spring with the killing breath.* Pilgrims climb to a Tethryn hot spring for its waters, and their path runs through a hollow where a stillreek gathers when the wind dies. On a calm day the hollow looks like a good place to rest, and it kills anyone who stops there. Whoever guides the pilgrims has to watch the wind and turn them back when it falls. The faithful have walked this path for a century, and they do not take kindly to being told that the holy way is shut whenever the air goes quiet.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / SLOT. Batch W4-4-mountain creature #4: CR2 wild-elemental, role brute, biome mountain, weight minor. A bodiless pocket of scalding mineral vapour that pools in windless hollows and creeps downhill — harmless in motion, lethal where it banks. Live lever: a sheltered camp/path that kills only when the air is still, a hazard you defeat by reading the wind and refusing it the quiet, not by fighting. Reframed away from "predator" per niche ban — it is wild Kethic-adjacent breath, an area-denial brute, not a hunter.

WHY HERE / CANON. originatedIn 4466 (Tethryn Mountains — the pre-verified anchor: "hot springs in high valleys"). The hot springs vent mineral steam; a heavier-than-air pocket that pools in still hollows is ordinary volcanic/geothermal gas behaviour (real chokedamp/mofette physics), needing no invented cosmology — ecological/physical logic carries a minor-weight beast. No planar/strand/death claim made.

DEDUP (chokedamp contrast in-body):
- creature-chokedamp.md ("Nashua marsh-sludge that hunts inside its own cloud of choking gas, digests the drowned"): chokedamp is a swamp OOZE with a BODY that hunts in its gas; the stillreek is bodiless mountain mineral breath that hunts nothing and kills only by where you lie down. Explicitly stated — the obvious near-neighbor, the required "what it is NOT."
- creature-sunscald / magma-snails / volcanic fauna: checked; stillreek is alpine hot-spring gas, not lava/heat fauna; distinct, not contrasted in-body (kept tight for minor weight).

RESOLUTION-BEAT: none. Resolution is the knowable behaviour (do not camp in the lowest still place; disperse it with moving air; divert the vent). NO death-residue section (minor weight forbids it; and it simply disperses — said in one clause "disturb it and it disperses"). "Not undead" not invoked (irrelevant).

CROSS-LINK (mountain cluster, prose only): ties to creature-scourgale (sibling) — a scourgale's fall-wind scours a pooled stillreek out of a Tethryn basin in a night. Connects the CR14 keystone to the CR2 hazard (the storm's one upside).

EDGE (one, outward, verified, reverse computes): culture/originatedIn → 4466 (Tethryn Mountains). One clean edge (minor weight). No attunedTo magic-air authored — the vapour is mineral/geothermal, not moving air; claiming air-attunement would be a stretch, so kept to the place-origin edge only.

NAMING. "Stillreek" — head -reek (0 corpus slug-heads; not reserved by any in-flight wave). still (the windless hollow it needs) + reek (the exhalation). grep-clean as a slug; ledger-appended.

STATBLOCK. stillreek-dnd5e-standard.yaml, CR2, brute. Bespoke gas-hazard chassis: Scalding Vapour (start-of-turn CON save in its space, fire + poisoned), Pools and Sinks (heavier-than-air; fills low ground; the in-fiction mechanic), Dispersed by Wind (the lever — strong wind/disturbance scatters it, harmless when moving). Heavy condition-immunity set (a formless gas). PB +2. All numbers by hand; statlint-clean target.

PROSE PASS. The public paragraph contrasting the stillreek with the chokedamp was removed, because the style guide keeps "what it is not" passages out of public prose. The comparison stays in DEDUP above, and its facts about the stillreek (no body, does not hunt, cleared by moving air) are now stated directly.
