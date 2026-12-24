---
id: "creature-crustgear"
name: "Crustgear"
entityType: creature
blurb: "A rust-seized lesser automaton of dead Shtaneres, half-fused to the floor it guards, still working the post a city three thousand years gone assigned it."
tags: ["creature", "construct", "ruins", "leyline", "soldier"]
weight: standard
atmosphere: ancient
role: soldier
statblocks:
  - { id: crustgear-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.25 }
relations:
  - { rel: culture, kind: originatedIn, target: "3677", note: "cast as one of the lesser gate-and-corridor automatons of Shtaneres at the fire-and-air leyline junction; left running its post when the catastrophe levelled the city, and slowly seized in place as forge-ash and corrosion fused it to the floor" }
review:
  aiWritten: false
  action: keep
---
Crustgears are the small machines a dead city left standing at doorways, now rusted so far into the floor that holding the post and being the post have stopped being separate things. Each came off the lines of Shtaneres as a corridor-warden, waist-high to a man, a squat drum of fitted plates on four stub legs with a single grasping arm. It was set to watch a length of hall and turn back anything without the clearance the city issued. Shtaneres is rubble now. The hall is half-open to the sky and the clearance is a word no living tongue carries. The Crustgear watches the hall.

Ash settled on it for an age. The fire-and-air leyline that the city died on still bleeds through the ruin, and the warmth of that bleed keeps a slow corrosion working where a cold ruin would have gone inert long ago. The Crustgear welded itself shut. Its legs are fused to the flagstones. Its arm swings through one rusted arc and no further. It cannot pursue and it cannot turn, and it has stopped being able to leave its post in the literal sense as well as the ordered one.

### What it still does

The order is the whole of it: hold this stretch of hall, turn back the uncleared. A Crustgear cannot chase, so it does the one thing its seized frame allows, which is to occupy the line and make crossing it expensive. Step into its arc and it brings the arm down with the dead weight of a thing that has nothing to do but bring the arm down. Stand outside the arc and it grinds toward you and gets nowhere, legs locked, and that grinding is the warning every scavenger in the ruin has learned to read. The relief the makers built in still works, in theory. A Crustgear presented with the Shtaneres clearance-cant stands its arm down at once, because being relieved is the one ending its order anticipated. The cant is lost with the mage-wrights who set it, and so the hall stays kept by a thing that would gladly stop if anyone alive knew the word.

It does not work alone, exactly, though it commands nothing. Where a Crustgear holds a doorway, the Pylonarch that wardens the main gate of Shtaneres can still reach it with the old command-cant and rouse it to a sharper fury, and a cluster of them turns a corridor into a gauntlet no salvage crew walks twice.

### What lives off it

A seized automaton is a larder. The Gnawrust, the ash-picker that dens in the spire-rubble of Hermelia's Spires, comes for the warm metal in a Crustgear's core and strips a downed one to the frame in a night, and a Crustgear that has lost an arm to a Gnawrust holds its hall one-armed without noticing the lack. Worse for it is the Verdigrime, the corrosion-rot that does not wait for the machine to fall. It creeps into a working Crustgear through the rust already eating it and settles in the joints. The rot also eats through the crust that fuses the legs to the flagstones, so the captured frame comes free of the floor and shuffles slowly away from its post, herded by the Verdigrime. A hall that should hold one warden sometimes holds a Crustgear walking a route no Shtaneres mage-wright ever assigned.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. A CR 1/4 ruins CONSTRUCT, role soldier — the low-rung anchor of Batch D's CR slice (the required CR ≤1 entry). The signature is its seizure: it literally cannot leave its post, so it plays soldier by occupying a line and punishing the cross (Grind the Arc reaction), the cheap-and-numerous version of the Slagward/Pylonarch abandoned-sentry pattern. Resolution beat = none; the live lever is the lost clearance-cant (a non-combat stand-down) plus the Pylonarch link (a cluster can be roused remotely).

CANON. Shtaneres (id 3677, verified): "an ancient city in Breia, built at the intersection of fire and air leylines... destroyed long ago by magical catastrophe." The bleeding fire/air junction is established canon (shtaneres.md — Hermelia's Spires spine still runs on it; pylonarch.md uses the same leak). I assert nothing new about the junction; the Crustgear is a lesser corridor-automaton of the same works the Pylonarch wardens, kept slowly corroding (not reactivated like the Pylonarch — it never fully stopped) by ambient leyline-warmth. No claim about the catastrophe's cause.

NOT-UNDEAD DISCLAIMER: rotated/skipped — a construct so plainly mechanical (rusted-shut, no will, no strand) needs no disclaimer; omitted entirely to vary against the rest of the batch (Forgecairn carries the once-per-batch haunt-hygiene line).

RESIDUE: none. When a Crustgear falls it is scrap metal stripped by the Gnawrust — stated as a food-web clause, not a section. Footnote/low creature; no residue section per the rule.

DEDUP: vs Slagward (Celestial Forges, CR 8 lone door-sentry) — the Crustgear is the small, numerous, rust-SEIZED ruins cousin that physically cannot move, and answers to the Pylonarch's command-cant rather than standing alone; the shared "lost stand-down sign" lever is genre, used once. vs Pylonarch (CR 11 leader, SAME site) — the Crustgear is a lesser drudge the Pylonarch can rouse, explicitly the led, not the leader. Logged here, not contrasted in body.

EDGE: culture/originatedIn → 3677 (Shtaneres, verified). One direction. Distinct id within batch (D2→1041, D3→plane-celestial-forges, D4→3799, D5→event-fleimrut-awakening). Prose names Gnawrust + Verdigrime (food-web cross-link) and Pylonarch (existing fauna).

NAMING-HEAD: "Crustgear" — head -gear (assigned D1), prefix crust- (corrosion crust). Grep-0 on disk. -gear unused in corpus.

STATBLOCK: crustgear-dnd5e-standard.yaml, CR 1/4, PB +2. Grasping Arm +3 (1d8+1 bludgeoning), Grind the Arc reaction (punish a cross), Seized Post + Immutable Form + Lost Clearance traits. hp 13 = 3d6+3 avg 13.5; flat 3 = conMod(+1)×3. passivePerception 9 = 10 + wisMod(−1). Statlint --strict clean.

CHANGED FACT. A Crustgear infested by a Verdigrime comes free of the floor, because the rot eats through the crust fusing its legs. This is made up here, so that the walking Crustgear on `creature-verdigrime` works. In the statblock a fused Crustgear has speed 0. Seized Post stops applying to an infested one, which has a speed of 5 feet.
