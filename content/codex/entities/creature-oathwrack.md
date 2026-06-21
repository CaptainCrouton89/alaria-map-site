---
id: "creature-oathwrack"
name: "The Oathwrack"
entityType: creature
blurb: "A spirit that manifests between shield-siblings the instant one breaks the warband oath, striking the oathbreaker at range through the bond it knows by name."
tags: ["creature", "spirit", "daemon-cult", "true-name", "artillery"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: culture, kind: worships, target: "daemon-krovaxi", note: "it is the K'rovaxi oath made enforcer — the Iron Father gives a brother and a weapon in one gesture and eats the oath that binds them, and the oathwrack is what that eaten oath does when a shield-sibling breaks it, striking the breaker through the violated bond it heard the true name spoken into" }
role: artillery
statblocks:
  - { id: oathwrack-dnd5e, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
An oathwrack is what a broken shield-oath becomes for as long as it takes to find the one who broke it. When two warriors of an orc warband swear the K'rovaxi oath, the axe in the one hand and the back beside it bound in a single word, the Iron Father takes the oath and holds it, and each swearer speaks a true name into the binding. The oath sits quiet for years. It comes apart the instant one of the two betrays the other — turns the blade, runs from the shielded side, sells the brother — and the coming-apart is not nothing. The violated bond manifests as a thing in the air between where the two stood, and it knows the oathbreaker's true name because it heard it sworn, and it goes to collect.

It strikes at range and it strikes through the bond itself, so distance and cover and the press of a crowd are no protection; the oathwrack looses force down the line of the broken oath the way the oath once ran trust, and it cannot miss the one it is for. It also cannot touch anyone else. A bystander, a defender, even a warrior actively shielding the oathbreaker takes nothing from it unless they have broken faith of their own — the oathwrack is loosed against one name and is blind to every other, which makes it a terror to exactly one person in any room and a curiosity to everyone else. It lasts only as long as the reckoning. The oathbreaker dead, or the oath somehow atoned and the bond re-sworn whole, and the oathwrack unravels, the K'rovaxi binding closed out one way or the other.

### Hooks

*The name in the warband.* A war-leader has been killed from the open air by something none of his guards could touch, and the warband has worked out what it means, that one of them swore K'rovaxi faith to the dead man and then broke it, because nothing else raises an oathwrack. The thing is still in the camp, striking only at one figure no one can identify until they see who it follows. The traitor knows what it is and is hiding among brothers it will get killed beside.

*The atonement.* An oathbreaker hunted by his own raised oathwrack does not want to die and does not deny the betrayal, and there is a way out older than the wrack itself: the oath re-sworn and made whole, the brother's due paid, the binding closed by honor instead of blood. But the brother he wronged is dead, and the K'rovaxi rite for atoning a broken oath to a dead man is held by a single warband elder a long and guarded way off, and the wrack does not tire on the road.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. A CR2 spirit (true-name oath-enforcer), role: artillery — the batch's FLOOR (seed-assigned CR2) and its minor-weight entry. Concept off daemon-krovaxi.md: "The Iron Father gives a brother and a weapon in the same gesture... and the oath that binds the two is what he eats." I made the oathwrack the eaten oath's recoil when the bond is BROKEN: a ranged enforcer-spirit that manifests between the two swearers and strikes the oathbreaker through the violated bond, knowing the true name because it heard it sworn. Artillery expression: pure ranged single-target striker (Oathstrike, 120 ft, ignores cover via the bond), with the hard fictional constraint Bound to the Oath — it can ONLY damage the oathbreaker (and any who break faith to shield them), useless against everyone else. That constraint is the GM lever: a lethal threat aimed at exactly one hidden person in a crowd (hook 1) with an honor-bound off-switch (hook 2).

CANON / DAEMON. K'rovaxi: current cohort, pan-orc, ALIVE — no Golden-Age date. Domain consumed verbatim (warband honor / forge and blood / the Way of the Iron Father / the brother-and-weapon oath he eats / Sainu the rival who takes killing without the oath). The true-name element ties to the canonical spirit/true-name strand (a true name spoken into the binding) WITHOUT touching the death-strand: the oathwrack is the oath's enforcement, not a dead spirit — no Celestia/remembrance claim, no undeath. Atonement (re-swear the oath whole) is the laying-to-rest, grounded in K'rovaxi honor-logic.

EDGE (verified TYPE + existence). culture/worships → daemon-krovaxi (confirmed entityType: daemon). Correct wave-5 use (the spirit IS the daemon's oath-rite made enforcer). Single edge, one direction; reverse computes. No place-edge — cross-biome warband routes (the seed's option for this one), carried in prose, not anchored. Minor weight does not need a second edge.

DEDUP / WHAT IT IS NOT. True-name neighbors: creature-litanarch (hoards MANY true names of the dead) and this batch's Namelist (recites MANY ordinary death-names). The Oathwrack is the clean opposite of both — it knows exactly ONE name, the oath-name it heard sworn, is loosed against that one and blind to all others, and deals with the LIVING oathbreaker, not the dead. Noted in the Namelist's author-notes too (cross-checked). No risk of confusion with a generic avenging spirit because its targeting is mechanically narrowed to the K'rovaxi oath specifically. The "-wrack" head: corpus has creature-leewrack (1 prior, unrelated); -wrack is not reserved/retired/at-2, so 1 prior + this is acceptable and Oathwrack is the batch's only -wrack.

RESOLUTION BEAT = NONE. Two outs: kill the oathbreaker (the wrack unravels, reckoning done) or atone (re-swear the oath whole). Neither is a banned beat. NO residue section — FORBIDDEN on a minor/footnote beast anyway, and an unraveled oath leaves nothing.

STRUCTURE (deliberate non-convergence). This is the batch's minor-weight entry and is written with NO internal section headers — two dense prose paragraphs of body, then a short Hooks block with TWO hooks (not 3-4). That silhouette is unlike the four header-bearing siblings, satisfying the read-five "footnote/minor beasts should have no/fewer headers" and "vary the section order" checks. Opener is definitional via transformation ("what a broken shield-oath becomes...") — a fourth distinct opener-shape.

VOICE. No boldface, straight quotes, burstiness, no rule-of-three. Hook quest-givers unnamed. NO "not undead" disclaimer (carried only on the Namelist this batch); the oathwrack's non-undeath is implicit (it is plainly an oath-spirit, not a corpse).

STATBLOCK. oathwrack-dnd5e CR2, PB+2. Medium aberration (oath-spirit). HP 39 (7d8+7; flat 7 = CON+1 × 7). Fly 40 (hover), walk omitted (a manifest spirit — per README an omitted walk renders nothing). Oathstrike +5 ranged (2 DEX-keyed: PB+3? see below), 120 ft, 2d6+3=10 force; Multiattack two Oathstrikes. Attack +5 = PB2 + DEX3; damage 2d6+3 (DEX). Bound to the Oath + Knows the Name (auto-locates the oathbreaker, can't be hidden from) carry the fiction. Truesight 30 (sees the bond/true name). WIS save +4; Perception +4 → passive 14. No legendary. statlint target 0w.
