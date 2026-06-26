---
id: "creature-silt-mire"
name: "Silt-Mire"
entityType: creature
blurb: "A blind, low-sound ambush predator that waits in Dwexes mud-corridors until a pack or miner steps where the floor begins to lie."
banner: https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/creature-silt-mire/banner.webp
tags: ["creature", "cave", "subterranean", "lurker", "predator"]
weight: major
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "creature-dwexes", note: "the drowned bends of Dwexes, where moving silt and old channel-cuts give it blind corridors it can close without warning" }
role: lurker
statblocks:
  - { id: silt-mire-dnd5e-standard, system: dnd5e, label: "Standard", cr: 6 }
review:
  aiWritten: false
  action: keep
---
Silt-Mire is the under-rush of Dwexes, a crouching and patient creature that keeps the floor's lie for itself and then uses it against prey.

### How it reaches for prey

Silt-Mire is usually hidden in the channel seams of Dwexes. Most channels become too quiet in one lane before they become too loud in all lanes. It rests under a hard skin of water and dark sediment, then breaks that surface in a two-stage pull. First the corridor holds, then the corridor breaks, and either way the move carries prey toward the deeper channel.

Its hunting pattern follows vibration maps. A pair crossing in sequence makes the creature's read easier: it marks the lighter body and uses that rhythm to pull the stronger one into a narrower lane. A blind pack enters the same map and learns the center first, where the worst pressure collects.

### What it is not

Quakeburrow and boltstope move with different scales, so this distinction is in structure not in atmosphere. Quakeburrow shifts geology and builds long, forceful tunnels. Boltstope works through pressure-release pulses. Silt-Mire uses existing channels, then turns unstable floor into an ambush sequence.

### The corridor answer

When it catches a victim, it drags the body into a short channel and leaves that body half in mud and half in air. In those moments, the team must decide whether to hold one lane or abandon the channel entirely, because the corridor changes with each wave of shaking.

### Hooks

*The corridor that should be empty.* A Dwexes ferry lane has been shut for a season, but traders are told to reopen because a rival caravan found a faster cut. The lane opens clean once. By the third morning, it is a silent drag at the seam where the water should have stayed thick.

*The mirrored crossing order.* Dwexes crews send pairs and then solo lookouts. A Silt-Mire reads that order and hunts the watcher instead. If one person crosses alone in a lane mapped as safe, they cross into someone else's shadow and teach the corridor where to tighten next.

*The call from the shelf.* A team hears a clear shout from a person still alive beyond a collapsing shelf, then a second shout from the same person in repeated rhythm. The rhythm is deliberate, not random. The practical answer is to secure the shelf lip, then pull the lane in sequence and then map the next safe route after the channel shifts.

<!-- author-notes -->
GM answers: the creature's tactic is corridor denial. The meaningful lever is mapping discipline and team spacing, then removing one lane entirely when movement signatures start mirroring one another.

CANON PROOF: creature-dwexes exists as the river-like entity node in the same thin-biome region, and this creature requires Dwexes' old channel logic and channel-silt context to be believable. The relation is to creature-dwexes and stays one-way.

DEDUP / WHAT IT IS NOT: nearest neighbors are quakeburrow (`creature-quakeburrow`) and boltstope (`creature-boltstope`). Quakeburrow is a geological tunneler with sustained structural force; Silt-Mire is a corridor ambusher that uses mud cover and brief lunge mechanics. Boltstope works through pressure release pulses and static zones; Silt-Mire works through controlled floor instability and a two-stage pull.

ECOLOGICAL LOGIC: Silt-Mire is fed by blind-fang (`creature-blind-fang`) trails, which tend to stack into lane movement, and it occasionally takes Spore-Fester-influenced hosts that have been routed wrong by controlled targets. It is in turn a meal for large megafauna predators in deep galleries once it has failed to drag them into true sinkage.

EDGE: one outward edge, culture/originatedIn -> creature-dwexes, verified. Reverse relation not authored.

NAME / ID / FILES: id creature-silt-mire has head `-mire`, new and checked against corpus to avoid duplicate head use in this batch.

BEAT: none; encounter resolution is positional, not corpse-seeded.
