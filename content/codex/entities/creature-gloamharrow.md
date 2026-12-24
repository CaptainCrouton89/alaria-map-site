---
id: "creature-gloamharrow"
name: "Gloamharrow"
entityType: creature
blurb: "A Malstaric pack predator that follows wanspit marks to hushblooms and takes whatever has gathered in the cold."
tags: ["creature", "malstaris", "predator", "skirmisher"]
weight: standard
atmosphere: cursed
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-malstaris", note: "a native pack hunter of the gray, ranging the sorting-zones and bloom-lees where the shade-ecology concentrates" }
  - { rel: history, kind: participatedIn, target: "event-shadowrift", note: "floods up behind the umbral agents when the Malstaris/Material wall thins, following marked prey into a surface suddenly full of it" }
role: skirmisher
statblocks:
  - { id: creature-gloamharrow-dnd5e, system: dnd5e, label: "Standard", cr: 9 }
review:
  aiWritten: false
  action: keep
---
A gloamharrow is a pack predator that hunts no quarry of its own — it hunts a beacon. It does not run prey the way a wolf does; it reads the cold mark a wanspit spits, runs the line of that mark to the prey, kills it, and goes on to the hushbloom the wanspit came from, because the bloom is where everything gathers and the gathering is the meal. That is the core of the thing: it never finds its own food, only follows the parasite that found it first. Follow a harrow-pack and you are following it to a hushbloom. So is a party that does not know what is reading the dark behind it.

### How the pack works

A gloamharrow is a long, low, fast thing built for the run and the cut, not the siege. It comes in a line, takes what it can reach, and is gone before the cold closes back over the place, and it does this on the strength of two senses: it can read a wanspit's mark at a distance no nose should manage, and it can feel the nearest hushbloom within about a mile, the way a vulture feels a thermal. The pack arrives at a bloom already crowded — mirkspeck swarms grazing the false shade, careless prey drawn in by the cold, sometimes a wanspit slow off its perch — and it takes whatever is softest first. It does not damage the bloom. The bloom is why the larder restocks, and a harrow-pack that fouls its own bloom goes hungry. Where a gravepall walks, the packs give up the search entirely and run at its flanks: a thing that carries permanent night never lacks a dark to hunt from, so the harrows trade the long hunt for the bloom for a place beside it. They often range well ahead of it, but it gives them no orders.

### The lever a tracker makes of it

A hunter who can read a harrow-pack's line has something valuable: a guide to thin ground, the places where Malstaris lies close under the surface of the living world and its dark leaks up. The packs run the marks to the blooms, and in the living world the blooms grow on that ground. Those are exactly the places a descent-party is paid to find or paid to avoid. Read the pack right and it walks you to the source. Read it wrong, or let it read you, and it walks you into a bloom's cold shade with a marked back and a pack at your heels, which is the same knowledge turned the other way. This is not an enforcer and herds nothing. It drives no strays back into place and keeps no border. The umbral agents do that work. A gloamharrow only hunts, and nobody commands it.

### Hooks

*The guide.* A salvage crew needs to find where Malstaris bleeds under an old necropolis before a rival does, and an old hand insists the fastest chart is a gloamharrow pack — find their line, pace it from cover, and they will run you to every bloom in the reach. The catch is staying the watcher and not the watched: a single wanspit's mark on anyone in the crew turns the guide into the hunt, and the old hand has done this exactly once before and will not say what happened to the rest of that crew.

*First through the rift.* A Shadowrift ended three nights ago. While it lasted, the umbral agents came up first into the fields of a holding near the world's edge, and the larger hunters came up behind them. Most have gone back down, but a gloamharrow pack is still loose on the surface, running marks the garrison cannot see. The marked keep being found at the treeline, taken clean. Someone has to work out who in the holding is carrying a wanspit's cold and get them to a good fire before the pack reaches them, and find what the packs are circling. It is a hushbloom, which was growing unnoticed somewhere in the holding's own ground before the rift opened.

*The led party.* A noble's expedition into the gray has not reported in, and the last runner said only that their hired tracker had them following "the dark dogs" to something he swore was treasure. The tracker was reading the pack correctly. He simply did not tell his employers that the thing the pack leads to is a hushbloom, that he meant to harvest its fruiting bodies, and that he had written the rest of the expedition off as the cost of standing in the cold long enough to cut.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CANON. The gloamharrow is the HUNTER (batch-W10-1 slot 3): a Malstaris-native pack predator (skirmisher, CR9) that follows the wanspits' marks, kills whoever is marked, and goes on to the hushbloom to take what has gathered. It does not harm the bloom. The live lever is that it FINDS the bloom (a tracker can be led to the source, or led into it). Scout's open lane (prey on the crowds / exploit the gathering), not generic shade behavior. Will-less predator — no agenda beyond the hunt; satisfies locked shade-canon.

DEDUP / "WHAT IT IS NOT" (explicit, para 3):
- NOT creature-umbral-agents (the native herder/enforcer that drives strays and is first through a Shadowrift; who commands the agents is undecided). The gloamharrow herds nothing, keeps no border, answers to no power — it only hunts. Stated in body, with the umbral agents named as the ones who DO that work. This is the load-bearing contrast (a pack predator in Malstaris must not read as the canonical herder).
- It also crosses during a Shadowrift "behind" the umbral agents — consistent with umbral-agents.md / event-shadowrift.md ("Umbral agents come first... behind them come its larger hunters"). The gloamharrow IS one of those larger hunters, edge participatedIn event-shadowrift.

CANON SAFETY. Native Malstaric predator, edge inhabits plane-malstaris (Nydus-substance register, NOT magic-dark/Vulus). Shadowrift crossing per event-shadowrift canon. No strand-eating (it kills by tooth, plain predation; the cold-damage rider is environmental shade, not a death-strand operation). No daemon (Malstaris entities not daemon-eligible).

RESOLUTION BEAT — none. It is a killable pack; the lever is its tracking value (follow it to the bloom) and its inversion (it leads you INTO one). Not a banned beat. No residue section.

FOOD-WEB CROSS-REFS (all four siblings by name in-body): wanspit (whose mark it follows), hushbloom (the source it runs to and won't foul), mirkspeck (the swarms it finds at the bloom), gravepall (the packs run beside it and hunt from its dark, and it gives them no orders) — plus umbral agents (the contrast: the herder it is NOT, and the Shadowrift order it follows behind).

EDGES: cosmology/inhabits -> plane-malstaris; history/participatedIn -> event-shadowrift. Both verified (plane / event). One direction each; reverses compute. This is the batch's one creature with the Shadowrift edge (edge-variety across the 5).

ROLE/STAT. skirmisher (Pack Tactics + Shade-Step bonus-action hide / no-OA mobility + Nimble Retreat hit-and-run; Follow-the-Mark is the lever trait), CR9 PB+4. SRD chassis: bespoke pack-hunter on a CR9 skirmisher frame (finesse attacker, high speed). Stat math in creature-gloamharrow-dnd5e.yaml: HP158=21d8+63 (flat63=conMod3x21); dex save+8/wis+6; attacks +8=dex4+PB4; perception+6/stealth+8/survival+6; passivePerception16=10+per6. statlint clean.

NAME. "Gloamharrow" — gloam (twilight/dark; the gray it runs) + harrow (to harry/raid, and to drag-rake a field — the line-cutting run). Head -harrow fresh (0 corpus hits). Grep-clean. Prefix gloam- distinct in the batch; note creature-gloam exists as a separate entity but the head differs and the grep for "gloamharrow" is clean.
