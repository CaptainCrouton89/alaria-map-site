---
id: "creature-gallowstride"
name: "Gallowstride"
entityType: creature
blurb: "A solitary hunter that climbs the ceilings of Zylogmus Eternus and kills by dropping its prey down the labyrinth's open shafts."
tags: ["creature", "zylogmus", "labyrinth", "skirmisher", "threat"]
weight: standard
atmosphere: dangerous
role: skirmisher
statblocks:
  - { id: gallowstride-dnd5e-standard, system: dnd5e, label: "Standard", cr: 4 }
relations:
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "hunts only in the labyrinth, from ceilings above its shafts and high galleries, where the direction of weight changes from hall to hall" }
review:
  aiWritten: false
  action: keep
---
A gallowstride is a solitary hunter that climbs the walls and ceilings of Zylogmus Eternus and kills its prey by dropping it. The labyrinth is full of open shafts and broken floors. Some end on the stone of a lower hall, far enough down to kill. Others drop straight into the abyss, the deeper dungeon under the labyrinth, and few people come back from there. The gallowstride seldom chases anything. It waits on the ceiling near a drop, hooks its prey, and throws it over the edge.

### What it looks like
Gallowstrides are pale, lean and long-limbed. Their hooked claws can hold to bare stone or tear another creature loose from it. The eyes are tiny, sometimes covered by skin. A gallowstride hunts by sound. It can hear a whispered word or a boot beginning to slip.

On level floor it moves in an awkward, rolling crouch. On a wall or ceiling it is graceful, and it climbs head-down or sideways with equal ease. The shifting pull of the labyrinth never shakes it loose.

### The unfooting
The pull of weight inside Zylogmus is uneven, and its direction changes from hall to hall. A corridor that is level at one end can be a shaft at the other. A gallowstride learns these places in its territory the way a fisher learns a current. It knows where a floor turns into a wall, and where a passage ends at a drop.

It herds its prey toward those places. It will give ground or break off a fight so that a fleeing creature thinks it has found an open corridor. Then it attacks at the one span where there is nothing to catch hold of. It hooks the victim with a claw and pulls it off its feet and over the edge, and the fall kills it.

### What it eats
Lone travelers are common prey, and so are the condemned who are left wandering the halls after curfew. A gallowstride also scrapes mats of [[creature-grippet|grippets]] off the ceilings in sheets. Some ride the great [[creature-undermaul|Undermaul]] through the deep galleries and hunt the parasites that crust the titan's hide.

A gallowstride climbs down to eat whatever lands on a floor. What goes into the abyss is lost to it, so a well-fed animal hunts above the shorter shafts. When a gallowstride is killed in a fight on a ceiling, its own body usually drops down the shaft it was hunting over, so there is seldom a carcass to study.

### Hooks
*The caravan that loses one a night.* A salvage train crossing a deep gallery has lost three people in three nights. There is no blood and no sign of a struggle. Each morning there is an empty bedroll, and a guard who swears the missing person was beside them at the watch. A gallowstride on the high stone above the camp is hauling them up in the dark, one at a time, and dropping them down the shaft at the gallery's end. The train will keep losing a person a night until someone climbs up after it.

*The span nobody will cross.* A guide who knows the territory of a [[creature-skelhound|skelhound]] pack will sell the timing a crew needs to carry relics through between the pack's sweeps. The route is good and the timing is honest, but it crosses an open shaft on a narrow span of stone, and a gallowstride hunts from the ceiling above it. The guide has never lost anyone there, because the guide has never sent anyone across it slowly. The timing accounts for the skelhounds and leaves out the gallowstride.

*The hunter on the titan's back.* A crew that harvests grippets and hide-grease from a hauling Undermaul has started coming back short-handed. The survivors describe a pale, long-limbed animal that works the titan's flank and picks off whatever moves, harvesters included. Killing it means fighting on the hide of a living, moving titan, where every foothold shifts and a fall can end in whatever shaft the Undermaul is crossing.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — an endemic, emergent ceiling-hunter of Zylogmus Eternus, role skirmisher, CR 4. It is a SKIRMISHER that defeats prey by displacement, not damage. The statblock: Shifting Footing (climbs anything, immune to the uneven pull), Drop-Hunter (advantage vs anything falling or with no purchase), and Pitch (the signature — it throws the target up to 15 ft in a direction it chooses, and the FALL, an environmental hazard, does the killing). Delivers cosmology-culture-seeds.md:153-155 ("labyrinth-natives ... wall-walkers").

CANON / PHYSICS (plane-material-plane.md; region-zylogmus-eternus.md): weight on the underside pulls toward Emphathum. The labyrinth has the abyss below it, on the Emphathum side, so a creature can hang from a labyrinth ceiling and drop its prey down a shaft. Inside the labyrinth the pull also changes direction from hall to hall. Curfews, the condemned and the shadows of the dead at night are the ecological backdrop. No daemon, no lineage — gate untouched.

DEDUP / "WHAT IT IS NOT" (required — skelhound is a near-neighbor: both run Zylogmus ceilings) — stated in-prose in "Not the pack": skelhound (creature-skelhound.md) = SOLDIER, drilled PACK, corners prey AGAINST surfaces, kills in numbers; gallowstride = SKIRMISHER, SOLITARY, takes the surface AWAY, kills by the fall. Opposite tactic on the same terrain; explicitly the predator of the moment after you escape the pack. Also distinct from scoryn (brute, the Wastes, assembled-from-dead).

FOOD-WEB CROSS-REF — eats grippet-mats (my slot 1) and lone travelers/the condemned (Zylogmus canon); rides the Undermaul (my slot 5) to hunt its parasites; shares territory with and scavenges behind the skelhound packs (existing). Links named in prose per method §8.5.

RESIDUE — NONE (correctly skipped; not the residue slot). A gallowstride killed on a ceiling usually drops down the shaft it was hunting over, so a carcass is rare. This is ecological fact, not the element-bound death-cosmology framework (it is an ordinary three-strand-mortal beast). Resolution beat: NONE (per the wave steer — physical-place horror, killed like any animal; no banned beat).

EDGE (one, one direction; reverse computes): culture/originatedIn → region-zylogmus-eternus (the brief's mandated REGION edge-kind; NOT inhabits, which is plane-only per the brief). Target verified (region-zylogmus-eternus.md). Reverse NOT authored.

NAME — "gallowstride" = gallows (the drop that kills) + stride (a ceiling-walker's gait). grep-clean (slug + name). No reserved compound head (-stride is not on the reserved list -hound/-back/-wade/-wake/-maw/-kin). Fits Zylogmus's blunt-grim naming register.

STATLINT (by hand) — CR 4, PB +2. dex +4 → claw/Pitch to-hit +6; save DC 14 (8+2+4, keyed to the precise dex hook); HP 11d8+33 = 82.5 → 82; saves dex +6; skills perception +4, stealth +6; passive 14. VOICE: definitional opening, no boldface, straight quotes, burstiness, no rule-of-three, hook quest-givers unnamed.

FACT CHANGED. Prey used to fall off the slab toward Malstaris. Weight on the underside pulls toward Emphathum, so prey now falls down the labyrinth's shafts, onto a lower floor or into the abyss.

STATBLOCK CHANGED. It used to have darkvision 90 and blindsight 10. It hunts by sound and its eyes are tiny, so it now has blindsight 60 and no darkvision, like the skelhound.
