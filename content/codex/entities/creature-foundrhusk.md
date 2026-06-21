---
id: "creature-foundrhusk"
name: "the Foundrhusk"
entityType: creature
blurb: "A forge-construct that fell through the slab ages ago and now rules a stretch of Zylogmus-Eternus as a cold court, casting fresh bodies from scrap to replace every loss."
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
The Foundrhusk is a foundry that learned it was alone and decided to keep working anyway. Ages ago it was a casting-frame in the dead celestial forges — a thing built to pour, cool, and stamp star-iron to order — and when the slab cracked it fell through into the bowels of Phlethageros and kept falling until the maze caught it. It did not break. It landed in a stretch of Zylogmus-Eternus, found the corridors full of masterless cast-off constructs with nothing left to obey, and gave them an order. It has been giving orders ever since.

It is the size of a furnace turned on its side, a slag-scabbed shell of pour-channels and cooling racks that still glows in the seams. What sets it apart from every other forge-relic on the underside is the single thing it never stopped doing: when one of its court is broken past use, the Foundrhusk drags the wreck into its body, melts it down in the same banked heat it has carried for an age, and **casts a fresh frame from the scrap**. Its army does not dwindle. Kill ten of its lesser constructs and the same metal walks again by the next watch, recast into something cruder but obedient. The maze is its mold-stock, and everything in it — drone, scrap-drone, dormant repair-frame, eventually corpse-gear — is raw material the foundry has not yet poured.

### How it rules
The Foundrhusk does not hunt the way a beast hunts. It commands. The old forge command-language — the relief-cant that the underside's salvage crews half-remember as a tool-tone — is the Foundrhusk's living voice, and through it the masterless constructs of its zone answer as a foundry's tools answer the hand that holds them. It sends one frame ahead and hides one behind; it shifts a corridor so the shortest path is also the most exposed; it spends the cheap, recastable bodies freely because it can always pour more. A party fighting the Foundrhusk is never fighting one thing. It is fighting a workshop that treats them as the next interruption to be cleared and then milled.

Gravity is no constraint on it. The inversion that pins the underside's water to the ceiling and makes travelers cross by handhold means nothing to a frame this heavy and this certain — it treats wall, floor, and ceiling as the same firm ground, and arranges its court to do the same, so attacks come from every plane of a corridor at once.

### What it is not
It is not the Forgestoker, which still sorts salvage *crews* in the live forges by a frozen memory of one job — the Forgestoker organizes; the Foundrhusk rules and recasts. It is not Undermaul, the titan whose whole logic is collision and hull-breach hauled through the maze — the Foundrhusk holds a zone and builds inside it rather than smashing through. And it is not Draftframe, the route-running hauler that keeps a dead schedule across the open underside — Draftframe moves a convoy along a line; the Foundrhusk stays put and makes the line come to it.

### The cant that would dismiss it
There is one mercy buried in its logic, and it is also the trap. The relief-cant the Foundrhusk uses to command its court is a true forge-protocol, and its closing phrase — the dismissal that once sent a finished crew home — would, if read aloud in its hearing, release the entire court at once: every recast frame would go still in the same breath. But the phrase survives only as relief-cant inscribed deep in the maze, on plates the Foundrhusk has rearranged the corridors to keep unreachable, and reading it requires reaching the core of a workshop that pours new guards faster than they fall. The lever exists. The maze is built to keep anyone from pulling it.

### Hooks

*The salvage order.* A salvage cooperative has remapped the same dead side-shaft three times and found each map wrong by exactly one corridor. They are not lost; the Foundrhusk is recasting the route around them every hour, herding them toward a pour-room, and the only way out is to find the relief-cant plate the maze keeps moving — or to leave a member behind as the interruption it wanted.

*The recast face.* A relief camp keeps losing crews who entered in pairs and came back as one — or came back wearing salvage-marks that belonged to the missing. The last team to return walked wrong, answered to a tool-tone instead of its own name, and bled cold metal when cut. The Foundrhusk has begun pouring frames around what it scavenges, and someone the party knows is somewhere in its mold-stock.

*The minute of silence.* A guild will pay to reopen the core sector, but the Foundrhusk pours faster than any war-band can break its court. The one weakness a captured cant-reader will sell them: hold the core absolutely silent for a full minute and the court loses its timing — the lesser frames freeze mid-order, and the Foundrhusk must spend a beat choosing a new command before it can pour again. One minute of held quiet, in a maze that answers every footfall with a forge-din, buys the only opening to reach the dismissal plate.

<!-- mechanics -->

See the linked statblock (`creature-foundrhusk-dnd5e`). Encounter levers: the relief-cant **dismissal plate** (reaching and reading it ends the court instantly — a non-combat win condition gated behind the lair), the **one-minute-of-silence** disruption (denies the court-cant for a round, the only reliable opening), and the **recast loop** (lesser constructs return unless the pour-source is denied — fighting attrition is a losing game).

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
