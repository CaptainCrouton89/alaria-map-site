---
id: "creature-heatflux"
name: "Heatflux"
entityType: creature
blurb: "A heat vortex that rose from a ruptured star-core in the cold forges, now gathering fire-tenders and punishing every line that ignores its draw."
tags: ["creature", "elemental", "fire", "astral", "celestial-forges", "leader"]
weight: standard
atmosphere: dangerous
role: leader
statblocks:
  - { id: creature-heatflux-dnd5e-standard, system: dnd5e, label: "Standard", cr: 9 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-fire", note: "a live remnant of the Fleimrut Yolus rupture, fed by an old core that still leaks and never seals" }
review:
  aiWritten: false
  action: keep
---
Heatflux is not a single beast so much as a room rule made visible: a standing updraft of banked forge-fire with two cracked hands that keep pulling the same old order back into shape. It rose around a star-core that should have gone dead with the forges, and the seam that fed that core stayed open.

### Why it gathers a hall instead of an enemy
A Heatflux starts by pulling at things that still carry forge residue. Emberwicks drift toward it as if returning to a bell, Slagkilns drift into it as if the shell had finally found a wall to cook on, and any loose salvage in the chamber gets dragged into the same ring. What looks like hunger is mostly gravity, not mind: the vortex creates its own weather and then enforces it with heat. If you can keep the chamber empty for one full round, it loses interest. If you cannot, each round makes the next one easier for it to read.

### Why this chamber changes every season
Once one round is cleared, the first ring cools, the forges go still, and crews can move. Then the second ring forms from the same broken core in three hours. The third does not fail. If Heatflux is driven from the updraft, the forges become usable for a narrow window, but the seam has not been closed and the same pressure returns with a cold, patient force when the season turns. The clearance buys time only, never peace.

### What it is not
Heatflux is not a Sunscour. Sunscour is a dune-scale storm and uses broad weather; Heatflux is forge-room architecture and never leaves its underbelly shelf unless the room breaks it.
It is not a Forgestoker. The Forgestoker still sorts tools and stock with a frozen memory of a command; Heatflux does not sort anything, and it does not care whether what it lifts is a maker or a trespasser.

### Hooks

*The season you are not allowed to lose.*
A route through the underbelly is open only while one of two cold hearth-lines stays clear. Heatflux will settle both lines each night until one cycle is interrupted by force or fire suppression. A salvage guild has promised to run two crews before the next long rain cycle, but the crews can only get through if they clear the ring at the exact moment it blooms and keep anyone warm enough to stay out of the center for a full minute.

*The recipe written in heat.*
A skypoint captain claims the old salvage maps mark Heatflux as a room hazard, not a creature to be fought. That captain has a second claim too: every time the chamber is cleared and settled, a different seam-rattle starts in the next room, and that shift opens one hour of trade and closes one hour of access for a full district. The captain wants a team that can read the bloom and treat it as schedule, not a duel.

*The ember line from the forges.*
A party is sent to recover one living ember-line that can hold a half-forged pattern. Heatflux has gathered it with three Emberwicks and two Slagkilns, and the forges are still too hot to pull apart. The party can either fight a hall full of moving heat that re-forms each hour, or force the room into its quiet pattern long enough to cut a narrow path under it.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHY THIS IS HERE: Heatflux exists because Fleimrut’s chain-opening at the Yolus seam is permanent, with ongoing heat pressure into the cosmic underbelly. That is why a hot construct can keep forming in a dead forge ecosystem and why it can reappear after being scattered.

DEDUCTION OF BEAT (required, once): This creature carries the season-buys-a-season closure-beat only one time in this batch. Clear Heatflux at the right moment and the forges are harvestable briefly; ignore it and it reforms in the next natural window. This is a deliberate convergence choice and must remain single-use.

DEDUP & DISTINCTNESS:
- Slagmote and Drossfilm: both are low-profile foraging/façade forms in the same biome. Heatflux is the room-scale source of the flare and the pull.
- Sunscour and other broad wild-elementals: this is shelf-sized and forge-topology-limited, not terrain-level storm ecology.
- Forgestoker: command-lore sorter of workers; Heatflux is no worker and no foreman logic, only a heat-loop.

FOOD-WEB + LEVERS: It binds Emberwicks and Slagkilns into the same ring and punishes crews that leave Drossanvil and Clinkerswab corridors open. It also creates a planning lever for any district that depends on stable underbelly schedules.

EDGE (single, one direction):
- cosmology/attunedTo -> magic-fire.

STAT NOTES: CR9, `hitDice: 12d12 + 60`, `conMod 5`, and `pb +4`.

CURE/RESOLUTION: It has no single restorative ending. A room-level intervention that clears the active ring buys seasonal access, then the seam reclaims the room.