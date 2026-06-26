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
Cindershards are knee-high creation-scarred vermin crusted in fused slag, nesting inside the cooled spill of burnt places until warm prey comes close enough to bite. They bred first where the Fleimrut fire-geysers throw their slag, in the warm heaps the Cinder Swarms leave, and from there crept into ashen ruins where forge-spill cools slowly enough to hide a brood. They are built for the wait. At rest a Cindershard folds its glassy plates down and goes still, slag-colored and dead-warm, so a salvager picking through a heap for metal puts a hand down on what looks like spoil and gets a faceful of glass teeth.

### How it hunts

The whole of a Cindershard's method is patience and the bite. It does not chase and it does not swarm in the open; it lies in the heaps where prey has to come to it, feels the warm tread coming through the slag with the sense it has for that, and takes the first strike before anything knows it is alive. The bite is glass and fire both — slag-fused jaws that open a wound and scald it at once — and a thing surprised by a Cindershard usually takes the worst of the exchange in the first instant. Touch one carelessly even after it has shown itself and the crust scorches: its plates hold the heat of the spill it nests in.

### In the food web

A Cindershard eats small — the lesser vermin of the ruins, the things that creep the slag, whatever warm-blooded scavenger is unwary in its heap. It is itself prey to bigger things. The Scrapclout packs dig the broods out of cooling slag and crack them for the meat; the ash-ravens take the ones caught in the open. It nests heaviest in the seams of whatever the Ironfettle has crushed and where the slag from a dying Pyresmelt has pooled and cooled, which is to say it follows the larger horrors at a safe distance and moves into the warm wreckage they leave once they have gone.

<!-- author-notes -->
GM answer: no mystery — it is the ambush-vermin layer of the batch-E ruins cluster. Live lever: the False Appearance / surprise-ambush in slag-heaps turns any "search the spoil for salvage" beat into a trap the GM can spring, and a nest of them makes a slag-field a hazard rather than loot.

CANON: ordinary creation-scarred vermin (aberration), no planar/strand/magic claim beyond fire-adaptation. Fleimrut Mountains (2501) is canonically the Yolus fire-geyser range with Cinder Swarms pouring from the breach — a heat-incubated slag-vermin breeding in its cooled spill fits exactly. "Creation-scarred" is descriptive (warped by proximity to failed forge-castings), not a daemon or Deoric claim.

DEDUP: distinct from the existing shard-prefixed creatures (shardroach/shardscout/shardwarden) — those use "shard" as a place-prefix from the desert-of-shards/Shardspires region; this is "-shard" as a compound naming head on a forge-slag vermin, a different etymology (glassy slag fragment) and a different biome. No residue section (lurker vermin; when killed it is a dead bug in slag, nothing harvestable).

Food-web cross-references all four siblings + existing fauna: Scrapclout (E5) and ash-ravens prey on it; it follows Ironfettle (E3) and Pyresmelt (E2) into their wreckage; nests alongside the same cooling slag the Thornchar (E1) roots in.

EDGE: cosmology/inhabits → 2501 (Fleimrut Mountains, verified). One direction. Batch spread: E4 takes Fleimrut.

NAMING-HEAD: "-shard" used once in batch (Cindershard). Grep-clean as a compound suffix head (existing files use "shard" only as a prefix). Prefix "Cinder-" is not a reserved head; A3/F1 use cinder-family heads (-cinder, -cinderling), distinct from a Cinder- prefix, and no head repeats within batch E.

STATBLOCK: cindershard-dnd5e-standard, CR 2, PB +2. Lurker: AC 14, HP 44 (8d6+16, flat 16 = conMod 2 × 8). Save dex 5 (3+2); stealth 5 (dex 3+2), perception 3 (wis 1+2), passive 13; tremorsense 30 (feels tread through slag). Two Shard Bites +5 (dex 3+2), 1d8+3 piercing + 1d6 fire each. False Appearance + Ambusher (advantage vs surprised) + Heated Carapace; fire resistance. statlint --strict: 0 warnings.
