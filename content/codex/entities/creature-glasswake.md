---
id: "creature-glasswake"
name: "Glasswake"
entityType: creature
blurb: "A near-invisible heat-leech ooze of the Salt Flats that shimmers as false water to draw the thirsty in, then dries them to a husk."
tags: ["creature", "desert", "ooze", "ambush"]
weight: standard
atmosphere: cursed
relations:
  - { rel: culture, kind: originatedIn, target: "3700", note: "endemic to the Salt Flats where Luquihn meets the Gindrik Sea" }
role: controller
statblocks:
  - { id: glasswake-dnd5e, system: dnd5e, label: "Standard", cr: 3 }
review:
  aiWritten: false
  action: keep
---
The glasswake is a near-invisible ooze of the Salt Flats that lies still in the open glare, shimmering like a sheet of standing water, and dries to a husk anything thirsty enough to walk into it to drink. It is the first true slime anyone has cataloged in the deserts of the Sandreach, and it survives precisely because nobody believes a slime could live on the killing flats at all. There is no water out there. That is the point. The one thing on the Salt Flats that looks like water is the thing that hunts by looking like water.

### What it is

A glasswake is a flat lens of clear, faintly saline jelly, a few inches deep and as wide across as a wagon, all but transparent over the white salt-crust it lives on. It has no eyes, no front, no fixed shape. It senses by the warmth and moisture of what moves near it, which on the flats means it senses the living and almost nothing else, since the flats are otherwise too hot, too dry, and too bright to hold much that a glasswake would want. It is slow. It cannot run anything down. Its entire hunting strategy is to be the most welcome sight in the worst place in the desert and to wait.

### The false spring

Lie a sheet of clear jelly flat on a blinding white pan under a noon sun and it does the rest itself. From any distance it reads as a shallow pool, the shimmer of standing water laid over the salt, the exact thing a traveler crossing the flats has been praying to find and has been warned is always a mirage. The cruelty is that this once it is not a mirage. The pool is really there, and really wet to the eye, and a thirsty crosser who has dismissed three honest mirages already will dismiss the warning a fourth time and kneel to drink. The Kuzagt who work the flats at night know to distrust standing water in the day and teach their slaves the same distrust with a stick, because a thirst-blind worker who breaks for a glimpsed pool is a worker the flats keep. Outsiders are not taught. Outsiders kneel.

What the glasswake does then is not bite. It rises around what touches it and folds the warm wet thing into its mass, and it begins to drink in the only direction it can, which is out of you and into itself. It is a heat-leech and a water-leech at once. The engulfed thing is held fast, dried fast, and the glasswake brightens and thickens on the water it pulls, going from a thin clear film to a swollen lens you could finally see if you were not already inside it.

### What it leaves, which is the part to remember

Here is the thing that sets the glasswake apart from whatever else the world will eventually turn up in the way of slimes. Kill a glasswake, or let one finish feeding and dry out in its turn when the long heat finally takes even it, and it does not melt, rot, or seep away the way a slime is expected to end. It crystallizes. The whole mass hardens in place into a sheet of pale salt-glass, smooth and brittle and faintly cloudy, fused to the crust like a frozen puddle that the sun cannot thaw. Other oozes, wherever they are found, leave a stain, a reek, a slick that soaks into the ground and is gone. The glasswake leaves a window. And if it died mid-meal, the husk it was drinking is caught inside the salt-glass like an insect in amber, a dried silhouette pressed flat under the pane, which is how the Kuzagt salt-cutters find most of them. They do not break those panes. A pane of glasswake-glass with a shape in it marks where the flats took someone, and the salt-cutters work around it and leave it whole, partly out of respect and partly because the salt in such a pane is the wrong kind, brittle and bitter, fit for nothing they sell.

### Hooks

*The pool that should not be there.* A surveying party charting a new salt-road across the flats has marked a reliable shallow pool at the midpoint of the worst dry stretch, and the map is already being copied and sold as the route that makes the crossing survivable. The pool is a glasswake, or a colony of them, and every caravan that buys the map is buying a road to a thing that looks like the one mercy on the flats. Someone who has seen a glasswake-pane wants the map recalled before the season's traffic drinks from it.

*The silhouette in the pane.* A Kuzagt salt-cutter has found a fresh glasswake-pane with a shape in it that wears the remains of a particular livery, and the livery belongs to a person whose disappearance someone powerful has been paying to keep quiet. The pane is evidence that cannot be moved without shattering, out on open flats that cook anyone who lingers, and there are now two parties riding for it: one to read what the salt caught, and one to break it before anyone can.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — the FIRST true ooze/slime/jelly in the corpus (dedup survey: Ooze/slime = EMPTY; "slerp" is a mantis). A near-invisible heat-and-water-leech ooze endemic to the Salt Flats (id 3700). Natural creature, no cosmological/strand involvement. Fills the highest-value EMPTY niche with a desert-specific angle so it is not a generic gelatinous-cube reflavor.

THE DISTINCT HOOK — the false-water mirage lure. On the Salt Flats, where every honest mirage has trained crossers to distrust standing water, the ONE pool that is real is the predator. The lure + heat/water desiccation engulf is the controller kit. The Kuzagt night-work and mirage-distrust (from salt-flats.md) is the cultural integration and the in-world reason outsiders, not locals, are the prey.

RESIDUE-BY-CONTRAST MOVE (the §5 move, made the centerpiece per the seed) — when a glasswake dies it CRYSTALLIZES INTO A SHEET OF SALT-GLASS (a window), and if it died mid-meal the dried husk is caught inside the pane like amber. This is set EXPLICITLY against what any FUTURE ooze in the bestiary will leave (a stain/reek/slick that soaks in and is gone): "Other oozes... leave a stain... The glasswake leaves a window." This establishes the residue-contrast baseline for the whole future ooze line, exactly as the seed asks. The salt-cutters leaving the silhouette-panes whole is the gameable residue lever (and hook 2).

CR/ROLE — CR 3 controller. Statblock glasswake-dnd5e.yaml: Engulf (DC 13 save, restrain + blind + ongoing desiccation, the control core), False Spring trait (the mirage lure — looks like a pool; Investigation DC 13 to discern), Transparent trait (surprise/advantage when unseen), Crystalline Death trait (the salt-glass residue), VULNERABILITY TO COLD (it lives by leeching heat — cold congeals it; the lever to kill one fast). Acid reflavored away entirely → desiccation (necrotic-as-moisture-loss), per the seed's "acid → reflavor as desiccation." Standard ooze condition-immunity set; blindsight 60; passivePerception 9 = 10 + wisMod(-1), no perception skill (lint-consistent).

EDGE (one, one direction; reverse computes):
- culture/originatedIn → "3700" (Salt Flats). Verified target resolves: content/codex/entities/salt-flats.md, id "3700" (within Luquihn 3689 within Sandreach 3662 — a verified desert/salt-flat id, exactly the seed's "verified salt-flat id"). No reverse authored there.

CANON consumed from salt-flats.md: the blinding white crystallized-salt expanse where Luquihn meets the Gindrik Sea, the Kuzagt salt-cutters working at night / slaves / underground day-shelter, the many salt varieties (some "poisonous to specific creatures," consistent with the glasswake-pane salt being "the wrong kind"), the lethal noon glare and snow-blindness. Nothing contradicted. No scholar hedges; assertions direct. Name "Glasswake" grep-checked clean (no entity named glass/glasswake; "glass" appears only as a common prose word).
