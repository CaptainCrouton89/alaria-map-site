---
id: "creature-silt-mire"
name: "Silt-Mire"
entityType: creature
blurb: "A blind, low-sound ambush predator that waits in Dwexes mud-corridors until a pack or miner steps where the floor begins to lie."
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
Silt-Mire is the under-rush of Dwexes, a crouching and patient creature that keeps the floor’s lie for itself and then throws it at prey.

### How it reaches for prey

A Silt-Mire is not often seen at all. It is often only noticed because the mud goes too still in one lane and then too loud in all lanes at once. It holds still under a hard skin of water and dark sediment, then breaks that skin outward in two moments: the first to pin legs, the second to rip the same legs free. In both moments the quarry is already counted as lost territory.

It hunts with two loops. First it listens for grouped vibration, then it chooses the group’s edge. If the quarry is a miner pair, it tests the lighter one first so the remaining one must decide whether to stay or split. If the quarry is a blind pack, it takes the center one and makes all three sides feel that same prey.

### What it is not

Silt-Mire is not a quakeburrow. Quakeburrow shifts geology and builds long force tunnels with broad wall collapse; Silt-Mire keeps its whole strike inside pre-existing water channels and uses pre-existing silt shelves for a clean ambush. Silt-Mire is not a boltstope. Boltstope is pressure-release. Silt-Mire is pressure deception.

### The corridor answer

When it catches a victim, it can drag the body into a short channel and leave a body with one arm in mud and one arm in air. The body can sometimes be pulled free if the team acts before a second wave of shaking starts. If no one acts quickly, the second wave arrives from behind and the victim’s second panic becomes the Silt-Mire’s next meal.

### Hooks

*The corridor that should be empty.* A Dwexes ferry lane has been shut for a season, but traders are told to reopen because a rival caravan has found a faster cut. The lane opens clean. The third morning it does not. The third morning a silent drag happens at the seam where the water should have stayed thick.

*The wrong crossing order.* Dwexes crews send pairs and then solo lookouts. A Silt-Mire learns the order, then kills the one designed to watch the next line. If one person crosses alone in a lane that was mapped as safe, they cross into someone else’s shadow.

*The sink-and-call.* A team hears a clear shout from a person still alive beyond a collapsing shelf, and a second shout from the same person repeating it at the correct rhythm. The rhythm is wrong and it is deliberate. The nearest living answer is a heavy chain thrown to the wrong side while the lane is still open, then a hard pull in one go.

<!-- author-notes -->
GM answers: the creature’s tactic is not random damage but corridor denial. The meaningful leverage is mapping discipline and team spacing, then removing one lane entirely when movement signatures start mirroring. It does not have to win every roll; it only has to choose a place where split-second drag gives it two turns.

CANON PROOF: creature-dwexes exists as the river-like entity node in the same thin-biome region, and this creature requires Dwexes’ old channel logic and channel-silt context to be believable. The relation is to creature-dwexes and stays one-way.

DEDUP / WHAT IT IS NOT: nearest neighbors are quakeburrow (`creature-quakeburrow`) and boltstope (`creature-boltstope`). Quakeburrow is a geological tunneler with sustained structural force; Silt-Mire is a corridor ambusher that uses mud cover and brief lunge mechanics. Boltstope works through pressure release pulses and static zones; Silt-Mire works through deception of floor integrity and paired lure-pull ambush.

ECOLOGICAL LOGIC: Silt-Mire is fed by blind-fang (`creature-blind-fang`) trails, which tend to stack into lane movement, and it occasionally takes Spore-Fester-influenced hosts that have been routed wrong by controlled targets. It is in turn a meal for large megafauna predators in deep galleries once it has failed to drag them into true sinkage.

EDGE: one outward edge, culture/originatedIn -> creature-dwexes, verified. Reverse relation not authored.

NAME / ID / FILES: id creature-silt-mire has head `-mire`, new and checked against corpus to avoid duplicate head use in this batch.

BEAT: none; encounter resolution is positional, not corpse-seeded.
