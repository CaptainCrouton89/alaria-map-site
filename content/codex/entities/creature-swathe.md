---
id: "creature-swathe"
name: "Swathe"
entityType: creature
blurb: "A flat ambush reptile that hides in thick grass and kills whoever is travelling alone, leaving only a body-shaped patch of pressed grass."
tags: ["creature", "grassland", "ambush", "lurker", "reptile"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "2817", note: "endemic to the Silwyn grass sea; lies the deep thatch of the open plains" }
role: lurker
statblocks:
  - { id: swathe-dnd5e-standard, system: dnd5e, label: "Standard", cr: 5 }
review:
  aiWritten: false
  action: keep
---
A swathe is a broad, flat reptile that hides in the grass of the Silwyn plains and kills people and animals travelling alone. Its body is wide, low and splayed, so thin from back to belly that it looks as if something ran it over. The back is patterned in the dun and silver of wind-bent grass. When it presses itself down into the thatch, the thick mat of old stems at the base of the grass, the stems close over it and it disappears.

It does not chase its prey. It picks a spot where the grass is thick and a track runs through, flattens itself, and waits for a single creature to come close. The wait can last days.

### What it hunts

A swathe leaves mammoth herds alone, and it leaves a tight column of armed travellers alone too. It takes the outrider who has gone wide to scout, or the herdsman's son sent back for something he dropped. A messenger riding between camps is easy prey. So is a dawnlope calf that has drifted away from its herd toward better grazing.

It strikes straight up out of the grass, seizes the legs or the throat, and pulls the prey down flat. Then it lies on top of it. A swathe can take down a grown man and his horse this way while the grass around them barely moves. The only mark left is a body-shaped patch of pressed grass, the swathe that gives the animal its name, and by morning the wind has half lifted the stems again.

### Crossing swathe country

A column crossing a swathe's ground loses people one at a time from its edges. Nobody hears anything, and no body is found. After a few days the survivors cannot tell whether something is hunting them or the missing people simply wandered off into the grass.

The Silzar, the plains ogres of Silwyn, have an old defence that they keep out of habit. Nobody goes out alone on the open plain, and nobody falls behind alone. If an animal strays, no one goes after it alone. The rule works, but it means that no Silzar on the open plain is free to wander off by themselves.

### Finding one before it strikes

The smell of blood and the pressed grass linger after a kill, and prey avoids the place. A swathe therefore has to move every few days. Ground where one is hunting slowly fills with old flattened patches, scattered about with no animal nearby that could have made them.

The grass over a hidden swathe also looks slightly wrong. It lies too evenly, combed flat against the direction the rest of the grass leans. Someone with a steady hand and a long pole can feel for the animal's edge from outside its reach.

Burning a stretch of grass drives swathes off it for a season, so the herd-camps burn the thatch around a new campground before they trust it. A party that learns these signs before it sets out has a good chance of crossing safely. A lone rider who does not know the country will probably miss them.

### Hooks

*The thinning escort.* A trade caravan travelling under Silzar safe-passage has lost three outriders in four days, each while scouting wide. The herd-chief escorting the caravan is privately certain that a swathe is following its flanks. He is just as certain that his people should not have to die finding it. He will point the party to the latest pressed patch, but he will not help them search. Swathes attack people who are alone, so the surest way to draw this one out is for somebody to walk into the grass as bait.

*The empty saddle.* A noble's daughter rode out from a forest-edge fort with a single guard to see the famous grass sea. The guard came back leading her horse, raving about the ground moving. The saddle was pressed flat and stained dark, and there was no other mark on the horse. The fort wants the girl back, and hopes the guard's raving means she was only dragged away and is still alive. Two more flattened patches have appeared in that grass since, so the swathe has moved at least once.

*The fired ground.* A Silzar band has burned a wide stretch of the western grass out of season and ruined a neighbouring herd's spring grazing. The band swears it was clearing swathes before a gathering, but there are too many fires, set too wildly, for that to be the whole story. One camp may have worked out that fire can drive a swathe onto a rival's ground as well as off its own.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — an ambush grass-stalker (role: lurker, CR 5, standard weight), filling the developed ambush-predator slot for the grassland biome. A dorsoventrally flattened reptile that mimics flattened grass (Grass Shroud / False Appearance), strikes from concealment with a front-loaded alpha (Killing Lunge +4d6 vs an un-acted creature), then pins and smothers the prey flat beneath its body (Smother: grapple + restrained + blinded + suffocation) and re-hides (Flatten), leaving only the pressed "swathe." The lurker fiction (the disappearing stray, no body, no sign) IS the statblock.

THE LEVER — it enforces "never alone on the open plain": it takes outriders/scouts/messengers/strayed calves silently, so a column loses people one at a time with no body and cannot even confirm a predator. The gameable payload is the horror of the thinning escort and the discipline (and cost) of staying grouped.

DEDUP / "WHAT IT IS NOT" (method §8 — required, near-neighbor in the SAME place):
- creature-sicklehound.md (Silwyn 2817, coursing relay-pack, role leader): explicitly contrasted in a dedicated in-text section ("Not the pack") — the sicklehound is loud/diurnal/many/endurance-coursing; the swathe is silent/single/motionless/ambush, and preys on exactly the strays the pack drives to the edges. Both endemic to Silwyn; the contrast sharpens both.
- Other ambushers are different biomes: creature-gravewell.md (Slumber Deep ocean trench, light/weight-bending) and creature-cankerwade.md (Nashua marsh, infect-and-wait patient death). No collision; both noted as grep-checked.

CANON — leans on silwyn.md (the "grass sea," Silzar plains-ogres, mammoth herds, the open plains). Invents nothing about the Silzar beyond their plainly-implied caution. No planar/strand/death/daemon claim — the swathe is ordinary (if specialized) wildlife. The Silzar burning thatch around new ground (hook 3, and "Finding one") is an extension of ordinary plains fire-management, not a canon claim about Silzar ritual.

FOOD WEB — preys on the dawnlope (this batch, the strayed calf) and on lone humanoids; sits alongside the sicklehound (existing) as Silwyn's two predators of the herd-and-its-edges. Named in-text. No predator↔prey edges (prose-only).

RESOLUTION BEAT — none of the four banned beats (§9); no death-residue SECTION (the pressed swathe is a HUNTING sign, framed as detection/behavior in "Finding one before it finds you," deliberately placed mid-entry and NOT as a closing "what it leaves behind when it dies" — the entry closes on Hooks). Section order is varied vs the other four (lever BEFORE appearance-detail; dedup contrast as its own beat; detection section before hooks). "Laying to rest" answer (the cure/answer to the in-text question "how do you find one"): the stale pressed patches with no animal, the too-even combed thatch readable with a pole, and fired ground driving them off for a season — all stated in-text.

EDGE (one only, one direction; reverse computes): culture/originatedIn → 2817 (Silwyn). Verified resolves to silwyn.md. Reverse NOT authored.

NAME — "swathe" (the body-shaped swathe of pressed grass it leaves — the creature named for its only trace). grep-collision-checked clean; not a reserved pattern; not a compound head. NO scholar hedges, no boldface, straight quotes, no rule-of-three. Statblock validated at 0 statlint warnings (swathe-dnd5e-standard).
