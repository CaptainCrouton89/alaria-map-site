---
id: "creature-cindershard"
name: "Cindershard"
entityType: creature
blurb: "A slag-mutation vermin that nests inside cooled forge-spill, lying still as fused slag until something warm passes within reach of its glassy bite."
tags: ["creature", "aberration", "ruins", "ashen", "lurker"]
weight: standard
atmosphere: cursed
role: lurker
statblocks:
  - { id: cindershard-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
relations:
  - { rel: cosmology, kind: inhabits, target: "2501", note: "breeds in the cooled fire-geyser spill and Cinder-Swarm fall of the Fleimrut Mountains, where slag-heaps stay warm enough to incubate its broods" }
review:
  aiWritten: false
  action: keep
---
Cindershards are knee-high vermin, mutated by slag and crusted in it, that nest inside cooled spill in burnt places and bite warm prey that comes close. They first bred in the Fleimrut Mountains, where the fire-geysers throw out slag and the Cinder Swarms leave heaps of it that stay warm. From there they spread into ashen ruins, nesting wherever forge-spill cools slowly enough to hide a brood. A resting Cindershard folds its glassy plates down and stops moving. It is the color of the slag around it and just as warm, so a salvager picking through a heap for metal can put a hand on one before it moves. Its teeth are glass, and it goes for the face.

### How it hunts

A Cindershard hunts by ambush. It lies in a slag-heap and waits, sometimes for a long time, until it feels the footsteps of something warm through the slag. Then it bites before its prey knows it is there. It does not chase prey or swarm in the open.

Its jaws are fused with hot slag, so the bite cuts and burns at the same time. Most of the harm comes in that first moment, while the victim is still surprised. A Cindershard that has shown itself is still dangerous to touch, because its plates hold the heat of the spill it nests in and will scorch a bare hand.

### In the food web

Cindershards eat the smaller vermin that creep through the slag, along with any warm-blooded scavenger careless enough to climb into their heap. Larger scavengers eat them in turn. Scrapclout packs dig the broods out of cooling slag and crack them open for the meat, and when carrion runs short, Coalcrows take the ones caught in the open.

The largest nests are in the wreckage left by two bigger monsters. One is the Ironfettle, a hulk of leaking pact-iron that crushes whatever it grips, and Cindershards nest in the seams of what it has crushed. The other is the Pyresmelt, a walking furnace in a slag shell. When one dies, its slag pools and cools, and Cindershards move in. They follow both creatures at a safe distance and settle in the warm wreckage once the monster has gone.

<!-- author-notes -->
GM answer: no mystery — it is the ambush-vermin layer of the batch-E ruins cluster. Live lever: the False Appearance / surprise-ambush in slag-heaps turns any "search the spoil for salvage" beat into a trap the GM can spring, and a nest of them makes a slag-field a hazard rather than loot.

CANON: ordinary creation-scarred vermin (aberration), no planar/strand/magic claim beyond fire-adaptation. Fleimrut Mountains (2501) is canonically the Yolus fire-geyser range with Cinder Swarms pouring from the breach — a heat-incubated slag-vermin breeding in its cooled spill fits exactly. "Creation-scarred" is descriptive (warped by proximity to failed forge-castings), not a daemon or Deoric claim.

DEDUP: distinct from the existing shard-prefixed creatures (shardroach/shardscout/shardwarden) — those use "shard" as a place-prefix from the desert-of-shards/Shardspires region; this is "-shard" as a compound naming head on a forge-slag vermin, a different etymology (glassy slag fragment) and a different biome. No residue section (lurker vermin; when killed it is a dead bug in slag, nothing harvestable).

Food-web cross-references all four siblings + existing fauna: Scrapclout (E5) and starving Coalcrows prey on it; it follows Ironfettle (E3) and Pyresmelt (E2) into their wreckage; nests alongside the same cooling slag the Thornchar (E1) roots in.

EDGE: cosmology/inhabits → 2501 (Fleimrut Mountains, verified). One direction. Batch spread: E4 takes Fleimrut.

NAMING-HEAD: "-shard" used once in batch (Cindershard). Grep-clean as a compound suffix head (existing files use "shard" only as a prefix). Prefix "Cinder-" is not a reserved head; A3/F1 use cinder-family heads (-cinder, -cinderling), distinct from a Cinder- prefix, and no head repeats within batch E.

STATBLOCK: cindershard-dnd5e-standard, CR 2, PB +2. Lurker: AC 14, HP 44 (8d6+16, flat 16 = conMod 2 × 8). Save dex 5 (3+2); stealth 5 (dex 3+2), perception 3 (wis 1+2), passive 13; tremorsense 30 (feels tread through slag). Two Shard Bites +5 (dex 3+2), 1d8+3 piercing + 1d6 fire each. False Appearance + Ambusher (advantage vs surprised) + Heated Carapace; fire resistance. statlint --strict: 0 warnings.

FACT CHANGED: the birds that eat Cindershards are Coalcrows (creature-coalcrow). The page used to call them ash-ravens.
