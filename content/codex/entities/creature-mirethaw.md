---
id: "creature-mirethaw"
name: "Mirethaw"
entityType: creature
blurb: "A thin forest hunter that spends one sprint and vanishes through fern-thick cover before a fight can find shape."
tags: ["creature", "forest", "predator", "mammal", "skirmisher", "gaeic-melodies"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "Its ambush routes track the same old root-signal lines that thread Bloodwood's older glades" }
  - { rel: culture, kind: originatedIn, target: "60", note: "Most consistent in Bloodwood where old sap lines and old-game routes force repeated small-predator ambush paths" }
role: skirmisher
statblocks:
  - { id: mirethaw-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
Mirethaw is a small river-border predator that spends its whole advantage in a single pass.

### The thaw-line run
In Bloodwood it hunts along the edge where damp and dry ground trade places. The animal carries a dense hide and a stiff back spine that lets it launch from a low tree or log with almost no rise. It runs straight for one heartbeat, breaks sideways through the thicket, then refuses any chase that would pull it into open ground.

Its teeth are built for speed. A first hit warns the body that something has entered the fight. A second hit tells the rest of the group that the hunter is already gone.

A Mirethaw is often misread as Fangfern sign because both leave broken lanes around brush. Fangfern makes repeated turns and waits inside the pattern. Mirethaw chooses one line for the bite, then leaves that line empty.

### A short life chain
Mirethaw lives on wounded deer and trapped rabbits. It keeps the gap between small and large predators alive. A few scraps for the Mirethaw means one more hungry wolf-like creature does not have to spend a day searching for meat.

Bloodwood keeps old routes wet at dawn and hard by noon. The Mirethaw reads those routes, and if one is cut for easy travel it becomes more visible and easier to trap. The same hunters who clear a line for carts also clear this hunter's blind corners.

Stagtick confusion has a different answer. A Stagtick carries an unseen seed burden onto a passing host. A Mirethaw carries hunger and enough speed to stay away from the second blow.

### Hooks
*The route that changed.* A Bloodwood road boss shortens one trade line through a wet glade and loses two foresters in one week. The ambushes line up to the same log, and the log is marked by blood at shoulder height.

*The one-minute mistake.* A scout insists he can run the route blind with a hand bell. The Mirethaw does not wait for the bell. He misses the right turn by one stride and comes back with a torn arm.

*The cart that never learned to wait.* A trader insists the forest is safer if carts stop at night. In daylight, crews follow each other's prints and give the Mirethaw a train to read. When dusk closes and the run routes shift, so does the hunter.

<!-- author-notes -->
GM answers (mystery):
- The creature is a CR1 skirmisher with burst-and-vanish behavior. Combat outcome is usually decided in the first round before allies can form a counter-bite.
- It exists to convert injury corridors into active hunting lanes for larger predators.
- It does not gain strength by feeding on live hosts beyond ordinary bite damage; all long-fight persistence comes from the prey having already been wounded.

Canon and edges:
- `cosmology/attunedTo -> magic-gaeic-melodies` is valid for Bloodwood's corridor organisms.
- `culture/originatedIn -> 60` (Bloodwood Forest) is valid and explicitly marked in place source as dense and route-heavy.

Food web:
- Eats: carcass scraps and injured ground game already weakened by Loamheave pressure.
- Is eaten by: Brambleweep and Fernmaw during their boundary patrols.
- Shares no plane-edge behavior with itself; it is a local forest predator.

Dedup checks:
- Not Stagtick: does not carry eggs or maintain host-based spread.
- Not Fangfern: does not build repeated lane memory and does not hold a fixed ambush circuit.

Cross-batch links:
- Explicitly links by behavior from `creature-raggedvine` into `creature-brambleweep` and `creature-fernmaw`, so a live encounter can move from small ambush toward heavier predator pressure.

Naming constraints / voice:
- `-thaw` naming used once in batch.
- Public prose avoids tidy rule-of-three sequencing and the forbidden contrast pattern.