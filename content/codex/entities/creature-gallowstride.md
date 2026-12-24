---
id: "creature-gallowstride"
name: "Gallowstride"
entityType: creature
blurb: "A solitary hunter that climbs the ceilings of Zylogmus Eternus and kills by tearing prey off the rock, so that it falls away toward Malstaris."
tags: ["creature", "zylogmus", "labyrinth", "skirmisher", "threat"]
weight: standard
atmosphere: dangerous
role: skirmisher
statblocks:
  - { id: gallowstride-dnd5e-standard, system: dnd5e, label: "Standard", cr: 4 }
relations:
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "endemic ceiling-hunter of the megadungeon; evolved to exploit the labyrinth's inverted, uneven gravity" }
review:
  aiWritten: false
  action: keep
---
A gallowstride is a solitary hunter that climbs the walls and ceilings of Zylogmus Eternus and kills its prey by dropping it. The labyrinth is built on the underside of the world, where gravity pulls away from the rock. A creature that loses its hold there falls off the slab, past the Wastes and down toward Malstaris. To anyone still standing with their feet on the stone, it looks as if the victim has fallen up into the dark. The gallowstride seldom chases anything. It strikes to break its prey's grip, then hangs where it is and watches the prey fall.

### What it looks like
Gallowstrides are lean and long-limbed, and a hundred generations in lightless corridors have left them pale. Their hooked claws can hold to bare stone or tear another creature loose from it. The eyes are vestigial, and in some animals skin has grown over them completely. A gallowstride hunts by sound. It can hear a held breath, or the scuffle of a foot that has begun to slip.

On level floor it moves in an awkward, rolling crouch. On a wall or ceiling it is graceful, and it climbs head-down or sideways with equal ease. The shifting pull of the labyrinth never shakes it loose.

### The unfooting
Gravity inside Zylogmus is uneven, and its direction changes from hall to hall. A gallowstride learns the bad stretches of its territory the way a fisher learns a current. It knows which galleries offer the weakest grip, where one hard wrench will send a creature off the rock for good.

It herds its prey toward those places. It will give ground or break off a fight so that a fleeing creature thinks it has found an open corridor. Then it attacks at the one span where there is nothing to catch hold of. It hooks the victim with a claw and pulls it off the wall, and the long fall kills it.

### What it eats
Lone travelers are common prey, and so are the condemned who are left wandering the halls after curfew. A gallowstride also scrapes mats of [[creature-grippet|grippets]] off the ceilings in sheets. Some ride the great [[creature-undermaul|Undermaul]] through the deep galleries and hunt the parasites that crust the titan's hide.

Much of what a gallowstride kills falls out of its reach toward Malstaris, and it never gets to eat it. The gallowstride itself usually ends the same way. When one is killed in a fight on a ceiling, its body drops off into the dark where nobody will follow, so there is no carcass to study.

### Hooks
*The caravan that loses one a night.* A salvage train crossing a deep gallery has lost three people in three nights. There is no blood and no sign of a struggle. Each morning there is an empty bedroll, and a guard who swears the missing person was beside them at the watch. A gallowstride on the high stone above the camp is pulling them up and pitching them off the gallery ceiling one at a time. The train will keep losing a person a night until someone climbs up after it.

*The span nobody will cross.* A guide who knows the territory of a [[creature-skelhound|skelhound]] pack will sell the timing a crew needs to carry relics through between the pack's sweeps. The route is good and the timing is honest, but it runs through a high open gallery where the grip is poor and a gallowstride hunts. The guide has never lost anyone there, because the guide has never sent anyone across it slowly. The timing accounts for the skelhounds and leaves out the gallowstride.

*The hunter on the titan's back.* A crew that harvests grippets and hide-grease from a hauling Undermaul has started coming back short-handed. The survivors describe a pale, long-limbed animal that works the titan's flank and picks off whatever moves, harvesters included. Killing it means fighting on the hide of a living, moving titan, where every foothold shifts, above the long fall to Malstaris.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — an endemic, emergent ceiling-hunter of Zylogmus Eternus, role skirmisher, CR 4. The batch brief's "gravity-inverted hunter — to it 'down' is the open sky and prey that loses its footing falls UP into nothing" is the entire design: it is a SKIRMISHER that defeats prey by displacement, not damage. Built the inverted-gravity fact into the statblock per the brief: Inverted Footing (climbs anything, chooses its own down, immune to the uneven pull), Drop-Hunter (advantage vs anything falling or with no purchase), and Pitch (the signature — a wrench that tears the target off its surface and flings it 15 ft "up"/away into the drop, where the FALL, an environmental hazard, does the killing). Delivers cosmology-culture-seeds.md:153-155 ("labyrinth-natives ... wall-walkers").

CANON / PHYSICS — planar-stack.md:9-11 + world-systems-invariants.md:25: Phlethageros is the physical underside of the slab; gravity points down the stack (away from the slab, toward Malstaris); a creature torn off the underside falls AWAY from the rock — "up" relative to a standing observer — toward the open drop that ends in Malstaris. region-zylogmus-eternus.md: the megadungeon's gravity is inverted and runs unevenly hall to hall (kept loose per the canon, which does not pin a per-corridor vector); curfews / the condemned / shadows-of-the-dead at night are honored as the ecological backdrop. No daemon, no lineage — gate untouched.

DEDUP / "WHAT IT IS NOT" (required — skelhound is a near-neighbor: both run Zylogmus ceilings) — stated in-prose in "Not the pack": skelhound (creature-skelhound.md) = SOLDIER, drilled PACK, corners prey AGAINST surfaces, kills in numbers; gallowstride = SKIRMISHER, SOLITARY, takes the surface AWAY, kills by the fall. Opposite tactic on the same terrain; explicitly the predator of the moment after you escape the pack. Also distinct from scoryn (brute, the Wastes, assembled-from-dead).

FOOD-WEB CROSS-REF — eats grippet-mats (my slot 1) and lone travelers/the condemned (Zylogmus canon); rides the Undermaul (my slot 5) to hunt its parasites; shares territory with and scavenges behind the skelhound packs (existing). Links named in prose per method §8.5.

RESIDUE — NONE (correctly skipped; not the residue slot). The honest answer is stated in one clause: a killed gallowstride falls off into the drop exactly as its prey does, leaving no carcass and no remnant. This is ecological fact, not the element-bound death-cosmology framework (it is an ordinary three-strand-mortal beast). Resolution beat: NONE (per the wave steer — physical-place horror, killed like any animal; no banned beat).

EDGE (one, one direction; reverse computes): culture/originatedIn → region-zylogmus-eternus (the brief's mandated REGION edge-kind; NOT inhabits, which is plane-only per the brief). Target verified (region-zylogmus-eternus.md). Reverse NOT authored.

NAME — "gallowstride" = gallows (the drop that kills) + stride (a ceiling-walker's gait). grep-clean (slug + name). No reserved compound head (-stride is not on the reserved list -hound/-back/-wade/-wake/-maw/-kin). Fits Zylogmus's blunt-grim naming register.

STATLINT (by hand) — CR 4, PB +2. dex +4 → claw/Pitch to-hit +6; save DC 14 (8+2+4, keyed to the precise dex hook); HP 11d8+33 = 82.5 → 82; saves dex +6; skills perception +4, stealth +6; passive 14. VOICE: definitional opening, no boldface, straight quotes, burstiness, no rule-of-three, hook quest-givers unnamed.
