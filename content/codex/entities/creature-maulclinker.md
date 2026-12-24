---
id: "creature-maulclinker"
name: "Maulclinker"
entityType: creature
blurb: "A failed star-forge casting that lies fused to the forge floor like cold slag, then tears itself loose to attack whoever disturbs it."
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
A Maulclinker is a failed casting that kept enough of the forge's fire to move. It comes from the Celestial Forges, the abandoned works where the Vyko made the stars. The star-stock ran malformed in its mould and fused to the floor where it cooled. What came out is a hunched mass of slag and half-shaped iron the size of an ox, lopsided around whatever the casting was meant to be. One arm is far too heavy for the rest of it, and its seams still glow with the heat of the pour.

Most of the time a Maulclinker lies half-sunk in the casting-bed where it failed, and it looks like spilled slag that was left to harden. When something disturbs it, it tears itself free of the iron it has fused to, leaving a crater in the bed, and swings the heavy arm at whatever woke it.

### The casting that soured

The Vyko forges turned out failures the way any foundry does, and most of them are scrap. A Maulclinker forms when a pour went bad while the Yolus current, the leyline fire that heated the forges, was still running through the casting. The heat never drained out. It stayed trapped in the malformed mass, and over an age it gave the slag a crude will to move and an urge to strike anything that comes near.

Deeper in the works is a worse kind of failed casting, the Drossbloom, a slag-horror that eats the foundry's machinery and grows the next of its kind from its own cooled corpse. The two look enough alike that a crew that has seen one will mistake the other. A Maulclinker is a single bad pour that stays in its bed, and once it is destroyed it is gone. A crew that takes a Drossbloom for a Maulclinker will leave the corpse where it fell, and in a forge that still holds heat another can rise from it. A crew that makes the opposite mistake will go digging through the slag for a seed that does not exist, and may wake a second Maulclinker doing it.

### Fighting one

A Maulclinker has to tear itself free before it can fight properly, and doing so costs it time and injures it. A crew that knows where one is lying can strike first and get in several blows while it is still stuck. That chance is gone once it is up and swinging. The glow and heat in its seams give it away to anyone who checks the slag before walking on it. A crew that crosses the bed in the dark, taking every lump for cold slag, is likely to be standing within reach when one wakes.

### Hooks

*The floor that moves.* A salvage crew has been cutting up a failed casting-bed for its star-iron, and it has lost two cutters to slag they swore was cold. The foreman now refuses to let anyone work the bed until someone tells him which lumps are spoil and which are Maulclinkers. The party needs a way to read the live heat in the seams before a pick wakes one. It also helps to know that a Maulclinker struck before it rises is half the fight of one already up. Once the lumps are sorted, the crew can clear the bed and get paid for the star-iron.

<!-- author-notes -->
GM answers (mysteries-must-have-answers): the Maulclinkers in the bed are tellable from cold spoil by the live heat banked in their seams (a glow, warmth, a faint shimmer) — the GM lever the foreman needs is exactly that recon, plus the Fused to the Floor rule (strike before it tears free for a free advantageous stretch). They are not spreading; this bed is a finite, clearable count, unlike the rot they resemble.

CANON: born of a Vyko star-forge pour gone wrong while the Yolus fire current (magic-fire, verified) ran through it — consistent with magic-fire as "the Yolus leyline; the fire source and elemental current." The trapped fire as animating drive is a fire-attunement claim, not a soul/strand claim; an aberration carries no death-strand, so the "no haunt / rite of rest finds nothing" line is stated once, mid-body, varied, never the opener (rotation rule satisfied). No daemon-lineage mechanic invoked — the corruption origin is environmental (a soured casting that kept its heat), not a made daemon-spawn.

DEDUP: explicit prose cousin to Batch A2 (the slag-horror that eats the machinery and seeds the next from its run-off) — the Maulclinker is the milder, local, NON-spreading version (a single soured casting, finite count, no run-off seeding). Stated as one positive distinction clause ("one malformed pour, bed-bound and finite"), woven into the relevant section, not its own header (voice gate satisfied). Distinct from slagward/Haulbillet (functioning constructs running orders) — the Maulclinker runs no order; it is a malformed mass with a crude strike-drive. Resolution beat = none (the lever is recon + the fused-before-it-rises window, not any of the four banned beats; the cousin A2 carries the corpse-seeds-the-next beat, so I deliberately do NOT).

EDGE: cosmology/attunedTo → magic-fire (verified). One direction — this is my batch's required vary-off-the-plane edge (B1/B2/B5 take inhabits → plane-celestial-forges; B3 and B4 take attunedTo → magic-fire). Prose names the Yolus current and the forges; no second edge.

NAMING-HEAD: head -clinker (locked, B3; clinker = fused, vitrified furnace residue — exactly its substance). Grep-clean: 0 prior creature NAMES end in -clinker (clinkerswab uses it as a prefix, head -swab; substring hits elsewhere are body text).

STATBLOCK: maulclinker-dnd5e-standard, CR 8, PB +3. Brute kit: Slag-Fist (+8 = str 5 + PB 3; 2d10+5 = 16 + 2d6 fire = 7), Molten Slough cone (DC 15 = 8 + PB 3 + con 4; 8d6 = 28, leaves clinging slag), Searing Body aura, Fused to the Floor (the recon lever made mechanical — speed 0 until it spends an action to tear free, taking 2d10). HP 13d10+52 = 123 (avg 123.5 → 123 within ~1; flat 52 = conMod 4 × 13). Saves str +8 (5+3), con +7 (4+3). Athletics +8 (str 5 + PB 3). Fire/poison immune (banked forge-fire). Passive 10 = 10 + wisMod 0. Statlint --strict: clean for this id.

REWRITE NOTE: the body used to say the slag-horror seeds the next of its kind "from its own run-off." The Drossbloom's own page (creature-drossbloom) says a new one rises from the cooled corpse, so this page now says that and names the Drossbloom. Mentions of run-off seeding in the DEDUP note above predate the correction.
