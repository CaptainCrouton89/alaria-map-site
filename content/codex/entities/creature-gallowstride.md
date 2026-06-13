---
id: "creature-gallowstride"
name: "Gallowstride"
entityType: creature
blurb: "A solitary Zylogmus ceiling-hunter that works prey loose rather than chasing it — on the underside, anything torn off its footing falls up into nothing."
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
A gallowstride is a ceiling-hunter of Zylogmus Eternus that does not kill its prey so much as drop it. To the gallowstride there is no floor and no ceiling, only surfaces to grip, and the one direction that matters is the open drop — the way off the rock, down past the Wastes toward Malstaris, into nothing. It does not run prey down. It works prey loose. A gallowstride strikes to break your hold on the stone, and on the underside of the world a thing torn off its purchase does not drop to the ground, because the ground it stood on was a ceiling. It goes the other way. Up, by the reckoning of anything that still has its feet, away from the slab and into the dark, while the gallowstride hangs where it was and watches its meal fall toward the bottom of the world.

### What it looks like
Long-limbed and lean, bred pale by a hundred generations in the lightless corridors, built all wrong for the ground and exactly right for the walls. Its claws are hooks made for purchase and for tearing purchase away. The eyes are vestigial, sometimes skinned over entirely, because there has never been light here worth keeping them for; it hunts by the sound of a held breath and by the small frantic scuffle of a foot that has begun to lose its grip. On open level floor it moves in a wrong rolling crouch, a thing making do. On a wall or a ceiling it is suddenly graceful, head-down or sideways with no preference, choosing for itself which way is down.

### The unfooting
Everything about a gallowstride is built around one moment: the instant it breaks your hold. The pull inside Zylogmus does not run true. It points where it points, unevenly, hall to hall, and a gallowstride has learned its territory's bad stretches the way a fisher knows a current — the galleries where the grip is weakest and a single hard wrench is enough to send a thing off the rock for good. It herds toward those stretches. It will give ground, break contact, let a fleeing thing think it has found the open corridor, and take it at the one span where there is nothing underfoot to catch a creature that has just been pitched off the wall. A clean hook and the work is done. The fall does the killing, and the fall is very long.

### Not the pack
A gallowstride is not a skelhound, and mistaking the two gets people killed. The skelhounds are the labyrinth's pack soldiers; they run these same ceilings in drilled ranks and they corner prey against surfaces it cannot use, then come down off the roof in numbers. The gallowstride hunts alone and wants the opposite of a cornering. It does not pin you against a surface. It takes the surface out from under you. Where a pack drives a runner into a dead gallery, a gallowstride works the open spans where there is somewhere to fall, and where the two share a stretch of corridor the gallowstride keeps to the heights the skelhounds have not claimed and takes the stragglers the sweep flushes loose. It is the predator of the moment after you think you have gotten clear.

### What it eats, and what it does not leave
It takes lone travelers, the condemned wandering past curfew, and the grippet-mats it scrapes in sheets off the ceilings, and it rides the great Undermaul through the deep galleries to hunt the parasites crusting the titan's hide. It is not a careful eater. Much of what a gallowstride pitches off the rock it never recovers — the kill simply falls out of reach, down toward Malstaris, and is gone. A slain gallowstride goes the same way. There is no carcass to study and no remnant to find, because a thing that lives on a ceiling and dies in a fight on a ceiling does exactly what its prey does, and tumbles off into the dark where no one is going to follow it.

### Hooks
*The caravan that loses one a night.* A salvage train cutting across a deep gallery is down three of its number across three nights, and there is no blood, no body, no sign of a struggle — only a bedroll with no one in it by morning and a guard who swears the missing one was beside them at the watch. They are not being taken away. They are being taken up, pitched off the gallery ceiling one at a time by something that hunts the high stone, and the train will keep bleeding a person a night until someone goes up after it.

*The span nobody will cross.* A guide who knows a pack's territory cold will sell the timing to thread a relic-run through the skelhound sweep — and the route is good, and the timing is honest, and it runs straight through a high open gallery the guide has never lost anyone in because the guide has never sent anyone across it slowly. A gallowstride holds that span. The pack-timing accounts for the pack. It does not account for the thing waiting where the corridor opens out and the grip goes thin.

*The hunter on the titan's back.* A crew that harvests grippets and hide-grease off a hauling Undermaul has started coming back short-handed, and the survivors describe a pale long-limbed thing that works the titan's flank picking off whatever moves, themselves included. Killing it means fighting on a living, shifting surface that treats every footing as a suggestion, above a drop that has no bottom anyone has named.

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
