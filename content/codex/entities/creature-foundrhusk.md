---
id: "creature-foundrhusk"
name: "the Foundrhusk"
entityType: creature
blurb: "A furnace-sized forge-construct that fell through the slab ages ago. It now commands the masterless constructs in a stretch of Zylogmus-Eternus and recasts its losses from scrap."
tags: ["creature", "construct", "slab-underside", "leader", "threat", "forges"]
weight: legendary
atmosphere: cursed
role: leader
relations:
  - { rel: cosmology, kind: inhabits, target: "region-zylogmus-eternus", note: "a fallen forge-construct that rules a maze-zone, gathering its masterless constructs and casting new bodies from scrap" }
statblocks:
  - { id: creature-foundrhusk-dnd5e, system: dnd5e, label: "Standard", cr: 17 }
review:
  aiWritten: false
  action: keep
---
The Foundrhusk is a furnace-sized construct that commands every masterless machine in its stretch of Zylogmus-Eternus and rebuilds them from scrap when they are destroyed. It began as a casting-frame in the celestial forges, built to pour, cool, and stamp star-iron to order. The forges died and it went on working. Ages ago, when the slab cracked, it fell through into the bowels of Phlethageros and kept falling until the maze caught it. It landed intact, in corridors full of cast-off constructs that had nobody left to obey, and it began giving them orders.

It looks like a furnace turned on its side, a slag-scabbed shell of pour-channels and cooling racks that still glows in the seams. When one of its court is broken past use, the Foundrhusk drags the wreck into its body, melts it down in the heat it has kept banked since the forges, and casts a fresh frame from the scrap. Kill ten of its lesser constructs and the same metal is walking again by the next watch, cruder than before and just as obedient. It will melt down anything with metal in it: drones, scrap-drones, dormant repair-frames, and eventually the gear on a dead adventurer.

### How it rules

The Foundrhusk fights by giving orders. It gives them in relief-cant, the old command-language of the forges, which the underside's salvage crews half-remember as a tool-tone. Every masterless construct in its zone obeys. It sends one frame ahead where intruders will see it and hides another behind them. It shifts the corridors so that the shortest path is also the most exposed. It spends its cheaper constructs freely because it can always pour more, and it sees a party as an interruption to its work, to be cleared away and then milled for metal.

Gravity is inverted on the underside. Water pools on the ceiling there, and travelers cross by handhold. The Foundrhusk ignores this and moves over wall, floor, and ceiling as if all three were level ground. It positions its court the same way, so a party in one of its corridors is attacked from every side at once.

### The dismissal phrase

Relief-cant ends with a dismissal, the phrase that once sent a finished crew home. If someone reads it aloud where the Foundrhusk can hear, the entire court is released and every recast frame goes still at the same moment.

The phrase survives only on inscribed plates deep in the maze, and the Foundrhusk keeps rearranging the corridors so that nobody can reach them. To read one, a party has to get to the core of its workshop while it pours new guards faster than they can be destroyed.

### Hooks

*The salvage order.* A salvage cooperative has mapped the same dead side-shaft three times, and each map has turned out wrong by exactly one corridor. The Foundrhusk is changing the route around the crew every hour and herding them toward a pour-room. They can get out by finding the relief-cant plate that the maze keeps moving, or by leaving one of their own behind for it to take.

*The recast face.* A relief camp keeps losing crews. Some went in as a pair and one came back. Others returned wearing salvage-marks that belonged to the missing. The last team to return walked wrong, answered to a tool-tone instead of their own names, and bled cold metal when cut. The Foundrhusk has begun pouring frames around the bodies it scavenges, and someone the party knows is among those it has taken.

*The minute of silence.* A guild will pay to have the core sector reopened, but the Foundrhusk pours faster than any war-band can break its court. A captured cant-reader will sell the party its one weakness. If the core is held absolutely silent for a full minute, the court loses its timing. The lesser frames freeze in the middle of their orders, and the Foundrhusk has to choose a new command before it can pour again. That pause is the only opening to reach the dismissal plate, and the maze answers every footfall with a forge-din.

<!-- mechanics -->

Encounter levers: the relief-cant **dismissal plate** (reaching and reading it ends the court instantly — a non-combat win condition gated behind the lair), the **one-minute-of-silence** disruption (denies the court-cant for a round, the only reliable opening), and the **recast loop** (lesser constructs return unless the pour-source is denied — fighting attrition is a losing game).

<!-- author-notes -->
GM answers:
- WHAT IT IS / ROLE: `the Foundrhusk` is the CR17 legendary leader, Batch F-5 wave apex. Signature identity is the foundry that recasts its own court from scrap — its army does not deplete, so the encounter is a workshop, not a single monster.
- NAME: coined name on the reserved `-foundry` head per seed F5 (Foundrhusk), matching the cluster's coined-name convention (Emberwick/Drossanvil/Voidtemper/Draftframe/Namequench).
- WHAT IT DOES: commands masterless constructs via relief-cant, reshapes corridors, and recasts broken frames from melted scrap. Damage is secondary to court-control and attrition.
- CANON CHECKS: anchored to `region-zylogmus-eternus` (the maze in Phlethageros); fell through the slab from the dead celestial forges. No new forge-crafting economy asserted (the forges remain dead; the Foundrhusk only recasts salvage). Inverted-underside gravity handled correctly (it ignores it; matches the `Inverted burden` stat trait). No daemon `createdBy` edge.
- DEDUP CHECKS: not Forgestoker (CR15 crew-sorter in the live forges), not Undermaul (collision/hull-breach titan), not Draftframe (C5 route-hauler). All three named in body.
- BEAT: none (per seed F5; the batch's only banned-beat user is F2 Slabcleave).
- EDGE CHOICE: one outward edge only, cosmology/inhabits -> region-zylogmus-eternus.
- LEVERAGE: dismissal-plate win condition, silence-disruption opening, recast attrition trap — all three are GM-pullable and tie lore to the stat lair/legendary actions.
