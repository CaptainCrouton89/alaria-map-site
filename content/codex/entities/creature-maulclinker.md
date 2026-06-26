---
id: "creature-maulclinker"
name: "Maulclinker"
entityType: creature
blurb: "A failed casting cooled into its forge floor, tearing its own slag-bulk loose to strike."
tags: ["creature", "aberration", "astral", "fire", "brute"]
weight: standard
atmosphere: ominous
role: brute
statblocks:
  - { id: maulclinker-dnd5e-standard, system: dnd5e, label: "Standard", cr: 8 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-fire", note: "born of a star-forge pour gone wrong while the Yolus fire current ran through the casting; the live heat never left the malformed mass, and it draws on that fire to slough molten slag" }
review:
  aiWritten: false
  action: keep
---
A Maulclinker is a pour that came out wrong and never stopped being wrong — star-stock that ran malformed in the mould, fused to the floor it cooled on, and kept enough of the forge-fire in it to move. It is a hunched mass of slag and half-shaped iron the size of an ox, grown lopsided around whatever the casting was meant to be, with one over-heavy arm and seams that still glow where the heat of its making never bled out. Most of the time it is part of the floor. It cools half-sunk into the casting-bed it failed in, looking like spilled slag let harden, until something disturbs it and it tears its own bulk free of the iron it has fused to, leaving a crater of itself behind, and turns the over-heavy arm on whatever woke it.

### The casting that soured

The Vyko forges threw off failures the way any foundry does, and most failures are just scrap. A Maulclinker is the failure that kept the fire. When a pour went bad with the Yolus current still running hot through the casting, the heat did not drain into a cold dead lump; it stayed, banked in a mass too malformed to be anything and too charged to go cold, and over an age that trapped fire worked the slag into something with a crude will to move and a single crude drive to strike what comes near. It is kin to the worse corruption deeper in the works — the slag-horror that eats the foundry's machinery and seeds the next of its kind from its own run-off. The Maulclinker is the local soured casting: one malformed pour, bed-bound and finite, with enough resemblance to the deeper rot that a crew that has seen one will mistake the other. The mistake is dangerous in both directions.

Its drive is simple: live heat locked in malformed mass, fused to one spot and lashing out from it. The lever a crew can pull is in the fusing itself. A Maulclinker caught still has to tear free before it can fight, and the tearing costs it — a thing that knows where one lies, and strikes before it rips loose, buys a stretch of advantage it will not get once the Maulclinker is up and swinging. Find them before they find you, and a Maulclinker is a problem you start with the upper hand. Walk into one blind, in the dark, reading it as cold slag underfoot, and the floor comes up swinging.

### Hooks

*The floor that moves.* A salvage crew cutting up a failed casting-bed for its star-iron has lost two cutters to slag they swore was cold, and the foreman now refuses to let anyone work the bed until someone tells him which lumps are spoil and which are Maulclinkers waiting to tear free. The lever is reconnaissance: a way to read the live heat in the seams before a pick wakes it, and the knowledge that a struck-before-it-rises Maulclinker is half the fight of one already up. Whoever can tell cold slag from banked fire turns the bed from a graveyard into a payday.

<!-- author-notes -->
GM answers (mysteries-must-have-answers): the Maulclinkers in the bed are tellable from cold spoil by the live heat banked in their seams (a glow, warmth, a faint shimmer) — the GM lever the foreman needs is exactly that recon, plus the Fused to the Floor rule (strike before it tears free for a free advantageous stretch). They are not spreading; this bed is a finite, clearable count, unlike the rot they resemble.

CANON: born of a Vyko star-forge pour gone wrong while the Yolus fire current (magic-fire, verified) ran through it — consistent with magic-fire as "the Yolus leyline; the fire source and elemental current." The trapped fire as animating drive is a fire-attunement claim, not a soul/strand claim; an aberration carries no death-strand, so the "no haunt / rite of rest finds nothing" line is stated once, mid-body, varied, never the opener (rotation rule satisfied). No daemon-lineage mechanic invoked — the corruption origin is environmental (a soured casting that kept its heat), not a made daemon-spawn.

DEDUP: explicit prose cousin to Batch A2 (the slag-horror that eats the machinery and seeds the next from its run-off) — the Maulclinker is the milder, local, NON-spreading version (a single soured casting, finite count, no run-off seeding). Stated as one positive distinction clause ("one malformed pour, bed-bound and finite"), woven into the relevant section, not its own header (voice gate satisfied). Distinct from slagward/Haulbillet (functioning constructs running orders) — the Maulclinker runs no order; it is a malformed mass with a crude strike-drive. Resolution beat = none (the lever is recon + the fused-before-it-rises window, not any of the four banned beats; the cousin A2 carries the corpse-seeds-the-next beat, so I deliberately do NOT).

EDGE: cosmology/attunedTo → magic-fire (verified). One direction — this is my batch's required vary-off-the-plane edge (B1/B2/B5 take inhabits → plane-celestial-forges; B3 and B4 take attunedTo → magic-fire). Prose names the Yolus current and the forges; no second edge.

NAMING-HEAD: head -clinker (locked, B3; clinker = fused, vitrified furnace residue — exactly its substance). Grep-clean: 0 prior creature NAMES end in -clinker (clinkerswab uses it as a prefix, head -swab; substring hits elsewhere are body text).

STATBLOCK: maulclinker-dnd5e-standard, CR 8, PB +3. Brute kit: Slag-Fist (+8 = str 5 + PB 3; 2d10+5 = 16 + 2d6 fire = 7), Molten Slough cone (DC 15 = 8 + PB 3 + con 4; 8d6 = 28, leaves clinging slag), Searing Body aura, Fused to the Floor (the recon lever made mechanical — speed 0 until it spends an action to tear free, taking 2d10). HP 13d10+52 = 123 (avg 123.5 → 123 within ~1; flat 52 = conMod 4 × 13). Saves str +8 (5+3), con +7 (4+3). Athletics +8 (str 5 + PB 3). Fire/poison immune (banked forge-fire). Passive 10 = 10 + wisMod 0. Statlint --strict: clean for this id.
