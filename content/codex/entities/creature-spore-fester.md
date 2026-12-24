---
id: "creature-spore-fester"
name: "Spore-Fester"
entityType: creature
blurb: "A blind fungal controller that grows from black walls in Nykthos and turns a single living body into the instrument it needs."
banner: https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/creature-spore-fester/banner.webp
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

A Spore-Fester grows on a wall like a dark lung. Most creatures hear a breath-hum, then a twitch in nearby flesh. Its body follows pressure and nerve, then guides prey along a feeding rhythm that mirrors intent.

Its spores do not drift for show. They coat the face and tongue. A host can feel muscles become instructions before it can name the cue giving them. That is the feeding trick: it feeds through captured decision.

### Pale congregation and wendmold in contrast

The Pale Congregation is a single fungus that grows through drowned corpses and makes them walk. A spore-fester takes live minds and bends them into a narrow route. That keeps control clean, visible, and quickly gone.

A Wendmold's spores bend a person's path a few degrees at a step, so slowly that the victim never notices the drift. Spore-Fester gives prey one narrow instruction, like an invisible leash. You still know the direction you are moving, even if you cannot trust the reason.

### Who pays for this wrongness

The first answer is the thing it does to people. Infected prey stay alive and strong, useful to the thing that feeds through them. A hunter can be turned against a teammate, and the warning is often a familiar voice asking one last question.

Its second answer is to the cave's food-web. Spore-Fester feeds on the heat from active minds and the stress of the living pack itself; it does not keep itself with prey corpses. It can weaken local hunting lines without touching prey numbers directly by forcing one body to drag another where the thing can feed again.

### Hooks

*The mirrored route call.* A patrol from Nykthos reaches a collapsed junction and finds one of their own kneeling and giving an impossible route through a flooded pit where the passage is already known to be dead. The voice is theirs, and each command sounds normal.

*The still watchpost.* A dead camp appears untouched from a hundred feet, with one body still upright and one body moving all the time. The moving body keeps no memory of what it does, but it still has the reflex pattern to carry water and signal flares toward the far side of the shaft.

*The borrowed route.* The party can take back an infected ally only if the host cannot hold a stable route. The host can still map where command paths begin, then the chain can be severed at the source before a second order lands.

<!-- author-notes -->
GM answers: the control effect is precise and local. It works as a living puppet chain, and kill the Spore-Fester leaves the host alive. The chain breaks as soon as the command link is severed, and normal care can pull the host back before it gives another order.

CANON PROOF: 916 is the unique dark seam where blind and pressure-sensitive predation is already a core feature, and a fungal controller has a clear niche under the same signature conditions. The edge is to 916, not to any daemon or cursed plane.

DEDUP / WHAT IT IS NOT: pale-congregation (`creature-pale-congregation`) is excluded because it is a dead-body command ecology. Its feeding is corpse reuse. Spore-Fester is a live-host command ecology and feeds by decision capture. Wendmold (`creature-wendmold`) is excluded because its effect is a slow, unnoticed drift off course in anyone who breathes its spores. Spore-Fester gives command hooks to specific targets by directed spore injection and does not operate as directional-spill.

FEEDING / FOOD-WEB: Spore-Fester is prey to no major cave predator because it has no heavy body, but it is a key pressure node for existing fauna. Its puppet chains target cave packs, then those packs get hunted by blind-fang (`creature-blind-fang`) and silt-mire (`creature-silt-mire`) more often than by random predators.

EDGE: one outward edge only, culture/originatedIn -> 916. Reverse relation not authored.

NAME / ID / FILES: id creature-spore-fester and stat id spore-fester-dnd5e-standard are new. Head `-fester` is used once for this batch.

BEAT: none; no futile-clearing, no corpse-seed, no rescue-clock, no corpse-to-next-thing closure.
- The Wendmold's effect is a slow drift (creature-wendmold), where this page used to call it sudden disorientation.
