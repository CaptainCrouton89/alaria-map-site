---
id: "creature-stillreek"
name: "Stillreek"
entityType: creature
blurb: "A pocket of the Tethryn hot springs' scalding mineral breath that gathers in a windless hollow and rolls downhill — harmless in motion, lethal where it pools."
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
A stillreek is a breath the mountain lets out and forgets to take back. Where the high hot springs of the Tethryn vent their scalding mineral steam, most of it thins and blows off and troubles no one. Some of it does not. A pocket settles into a windless hollow, heavier than the clean air above it, and instead of dispersing it pools, and the longer it pools the more of itself it draws down out of the vent, until a still dip in the rock that looked like good shelter is a basin of invisible scald deep enough to drown a standing man. It has no shape and barely a will. What it has is weight, and patience, and the lethal habit of gathering where the air goes quiet.

### Where it kills

The whole danger of a stillreek is the word still. In moving air it is nothing — a faint sulphur warmth on the wind, a smell, harmless. Walk through it on an open slope and you will not even slow. It only becomes deadly where the air stops: the lee of a boulder, the floor of a sheltered hollow, a cave-mouth out of the wind, exactly the places a cold traveler picks to rest. There it banks, scalding and unbreathable, and because it is heavier than air it creeps downhill in a slow invisible tongue and fills the low ground first, so a party camped on the floor of a dip can be dead before the watch standing higher up the slope feels anything wrong. Disturb it and it disperses; a hard enough wind clears a pooled stillreek out of a hollow in minutes, which is the one mercy of the high passes, where a scourgale's fall-wind will scour a Tethryn basin clean of the stuff in a single bad night. The trick the guides teach is plain and saves lives: do not make camp in the lowest still place. Sleep where the air moves, even if it is colder, and let the warm quiet hollow stay empty.

A stillreek is not a chokedamp. The chokedamp of the southern marshes is a thing that hunts — a sludge with a body that lurks inside its own gas, digesting what its cloud drops. The stillreek hunts nothing and wears no body. It is wild mineral breath with no more intent than a tide, and it kills not by reaching for you but by being where you chose to lie down. You cannot fight it and there is nothing to fight. You can only refuse it the still air it needs.

### Hooks

*The empty shepherds' hollow.* A sheltered dip on the Tethryn shoulder that herders used for generations as a windbreak camp has started killing whoever sleeps in it, and the survivors swear there was no beast and no sound — they simply did not wake. A new vent has opened uphill and a stillreek now pools in the old camp every windless night. The fix is to move the camp and seal or divert the vent, and the work is upslope, in the cold, in the one place no one wants to linger.

*The healing spring with the killing breath.* Pilgrims climb to a Tethryn hot spring for its waters, and the path to it runs through a hollow where a stillreek gathers when the wind dies. On a calm day the approach is a death-trap that looks exactly like a sheltered rest. Whoever guides the pilgrims has to read the wind for them and turn them back when it falls — and a faith that has walked this path for a century does not take kindly to being told the holy way is shut whenever the air goes quiet.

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
