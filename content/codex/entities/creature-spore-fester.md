---
id: "creature-spore-fester"
name: "Spore-Fester"
entityType: creature
blurb: "A blind fungal controller that grows from black walls in Nykthos and turns a single living body into the instrument it needs."
tags: ["creature", "cave", "fungal", "subterranean", "controller"]
weight: standard
atmosphere: cursed
relations:
  - { rel: culture, kind: originatedIn, target: "916", note: "the long, dark seams beneath the canceled leyline, where this spore-mat can stay hidden while living prey remains in one place" }
role: controller
statblocks:
  - { id: spore-fester-dnd5e-standard, system: dnd5e, label: "Standard", cr: 3 }
review:
  aiWritten: false
  action: keep
---
Spore-Fester is a blind fungal mat with a single long bloom and no true body, and it uses living breath as a cable.

### The way it works

A Spore-Fester grows on a wall like a dark lung. Most creatures hear the breath-hum first, then the first twitch of a neighbor, then the first wrong move from themselves. It is not magic. It is pressure that finds nerve and a feeding rhythm that copies intent.

Its spores do not drift for show. They coat the face, the tongue, and the seam of a wound. A host can feel its muscles become someone else’s instructions before it can name the voice giving them. That is the feeding trick: it does not eat through flesh, it eats through decision.

### Not the pale congregation, not wendmold

A spore-fester is not pale-congregation. Pale-congregation rebuilds dead bodies as walking masks through corpse-spawned flesh. Spore-Fester does not raise the dead and does not need the dead at all. It takes live minds and bends them into a narrow route.

It is also not wendmold. Wendmold disturbs direction in oozed air, and that disorientation scatters prey. Spore-Fester gives prey a single narrow instruction, like an invisible leash. You still know what direction you are moving. You may not know why.

### Who pays for this wrongness

The first answer is the one thing it does to people. Infected prey are still alive, still strong, and very useful to the thing that infected them. A hunter can be turned against a teammate, and the warning is often a familiar voice asking one last question.

Its second answer is to the cave’s food-web. Spore-Fester feeds on the heat from active minds and the stress of the living pack itself; it does not keep itself with prey corpses. It can weaken local hunting lines without touching prey numbers directly by forcing one body to drag another where the thing can feed again.

### Hooks

*The wrong direction call.* A patrol from Nykthos reaches a collapsed junction and finds one of their own kneeling and giving an impossible route through a flooded pit where the passage is already known to be dead. The voice is theirs, and each command sounds normal.

*The dead camp in the right place.* A dead camp appears untouched from a hundred feet, with one body still upright and one body moving all the time. The moving body keeps no memory of what it does, but it still has the reflex pattern to carry water, food, and signal flares into the wrong side of the shaft.

*The bargain of return.* The party can take back an infected ally, but not at speed. The host can still be used once as a lure before it forgets the wrong route itself, and that is the only safe window to cut the infection chain without losing the whole descent.

<!-- author-notes -->
GM answers: the control effect is precise and local. It is a living puppet chain, not mass mind control. Kill the Spore-Fester and the host remains alive, but the chain breaks on the creature’s next breath and the host can be pulled back by normal care before it commits its next act.

CANON PROOF: 916 is the unique dark seam where blind and pressure-sensitive predation is already a core feature, and a fungal controller has a clear niche under the same signature conditions. The edge is to 916, not to any daemon or cursed plane.

DEDUP / WHAT IT IS NOT: pale-congregation (`creature-pale-congregation`) is excluded because it is a dead-body command ecology. Its feeding is corpse reuse. Spore-Fester is a live-host command ecology and feeds by decision capture. Wendmold (`creature-wendmold`) is excluded because its effect is disorientation through widespread fungal clouding. Spore-Fester gives command hooks to specific targets by directed spore injection and does not operate as directional-spill.

FEEDING / FOOD-WEB: Spore-Fester is prey to no major cave predator because it has no heavy body, but it is a key pressure node for existing fauna. Its puppet chains target cave packs, then those packs get hunted by blind-fang (`creature-blind-fang`) and silt-mire (`creature-silt-mire`) more often than by random predators.

EDGE: one outward edge only, culture/originatedIn -> 916. Reverse relation not authored.

NAME / ID / FILES: id creature-spore-fester and stat id spore-fester-dnd5e-standard are new. Head `-fester` is used once for this batch.

BEAT: none; no futile-clearing, no corpse-seed, no rescue-clock, no corpse-to-next-thing closure.
