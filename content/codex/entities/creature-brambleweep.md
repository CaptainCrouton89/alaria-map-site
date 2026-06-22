---
id: "creature-brambleweep"
name: "Brambleweep"
entityType: creature
blurb: "A broad-shouldered predator that claims one route in brush and makes every crossing pay for the right to pass."
tags: ["creature", "forest", "predator", "beast", "soldier", "gaeic-melodies"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "Brambleweep patrols along old root-rut lines where forest echo and old sap channels gather game traffic" }
  - { rel: culture, kind: originatedIn, target: "91", note: "Observed only where Dappled routes close around hard undergrowth and force repeated corridor movement" }
role: soldier
statblocks:
  - { id: brambleweep-dnd5e-standard, system: dnd5e, label: "Standard", cr: 3 }
review:
  aiWritten: false
  action: keep
---
Brambleweep is a broad-shouldered predator that claims one route in brush and makes every crossing pay for the right to pass.

### The lane it owns
Brambleweep hunts in a controlled circle around roots and old deer falls. It does not spend time roaming wide. It sets itself where movement compresses, then waits for prey to choose whether to stop or give up one animal to make passage for the rest.

In daylight it appears calm. At dusk, when paths thicken and noise changes shape, its patience turns loud. It is not fast like a Mirethaw and does not trade itself for a short gain. It makes everyone else pay, then spends that payment across the lane.

Brambleweep is often confused with Fangfern by hunters who only saw brush move. Fangfern shifts the fight through repeated loops. Brambleweep stands on one claimed route and holds it with force. Snagheap confusion ends at the same point: a Snagheap is deadfall and rot-song, while Brambleweep chooses with muscle and scent.

### Lane law and prey
It uses a deep barked call before it commits, then advances with two bites. A wound behind the shoulder drops a runner to slower ground. Once a creature is down, Brambleweep and any allies in the lane can pin it without giving much room to escape.

The creature is a soldier in the strict field sense. It makes the same route dangerous every night and pushes away outsiders until that route returns to an unbroken pattern.

### Hooks
*The old game lane.* A hunting crew keeps a path clear through the same dead log for a month, then finds every deer down and one scout missing. The lane is expensive and the lane remembers.

*The ambush that arrives on purpose.* A messenger hears one deep bark and heavy paces. The messenger assumes the beast is visible. It is at the lane edge and already choosing who gets cut off.

*The patrol trade-off.* A patrol that split into a search ring made no movement mistake and still lost its rear scout. Brambleweep never chased, only owned, and the patrol never crossed again while it waited in Dappled twilight.

<!-- author-notes -->
GM answers (mystery):
- Brambleweep is a CR3 soldier with route-control behavior and multiattack pressure.
- It is not purely a chaser. It wins by forcing movement through constrained terrain.
- The creature can be disrupted by removing pressure points on its route, such as felling an anchor log or flooding a rut.

Canon and edges:
- `cosmology/attunedTo -> magic-gaeic-melodies` is valid for forest route behavior and keeps this in the gaeic-melodies ecology band.
- `culture/originatedIn -> 91` ties it directly to Dappled in the required biome roster.

Food web and chain:
- Prefers: injured game and overreached scouts.
- Supports predator chain: Fernmaw and The Deepgrove Gloampress patrol nearby after Brambleweep's kills.
- Shares corridors with Loamheave routes but does not replace them.

Dedup notes:
- Not Fangfern: no loop-based lane shifting and no fern-rake flight behavior.
- Not Snagheap: no deadfall mechanics, no mindless drag, no rot-song dependence.

Cross-batch links:
- Explicitly linked through `creature-mirethaw` toward `creature-fernmaw` and `creature-deepgrove-gloampress` so route progression reads as one ecological sequence.

Constraint checks:
- The `-weep` head is used once in this batch.
- Voice constraint passed: contrast phrases avoid the banned pattern in public prose.