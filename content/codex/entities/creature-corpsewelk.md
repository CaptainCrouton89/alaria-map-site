---
id: "creature-corpsewelk"
name: "Corpsewelk"
entityType: creature
blurb: "A white shell-swarm of Corpse Bay's trench floor that strips falling bodies clean before larger scavengers smell them."
tags: ["creature", "aquatic", "abyssal", "swarm", "scavenger", "corpse-bay"]
weight: footnote
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "2761", note: "endemic to the floor of the Corpse Bay trench, where converging currents drop bodies and wreckage into a permanent carrion fall" }
role: minion
statblocks:
  - { id: corpsewelk-dnd5e, system: dnd5e, label: "Standard", cr: 0.25 }
review:
  aiWritten: false
  action: keep
---
A corpsewelk is a thumbnail-sized white shell scavenger that lives in the trench-floor silt of Corpse Bay and climbs anything dead that reaches bottom. A fall of drowned sailors can vanish under them in minutes: shell over shell, rasping mouths under the lip, the body turning from weight to lace while churnchum circle outside the pale patch and wait for the swarm to loosen meat. Trenchsluices fire their spent bone-spines through corpsewelk beds when the chum press too close, and the bellgulf's old kills are usually mapped first by the white crawling seams the swarm leaves on black sand.

Crews above the bay read corpsewelk wrong until a dredge comes up clean. The bay's crematoriums burn what washes ashore; the trench has its own smaller fire, cold and white, that eats what never rises. A diver who kneels in the pale sand learns the difference fast, because corpsewelk ignore living flesh until blood enters the water, and then the whole floor starts moving toward the cut.

<!-- author-notes -->
GM answers (mysteries-must-have-answers): no hidden mystery in public text. Corpsewelk are ordinary abyssal carrion vermin adapted to Corpse Bay's constant corpse-fall; they do not cause the bay's deaths and they do not animate anything.

Canon-coherence proof: Corpse Bay (2761) already has converging currents that deposit shipwreck debris, drowned sailors, and unidentified dead; this creature occupies the trench-floor endpoint of that existing corpse ecology. No planar, strand, daemon, or undead claim is made. Slumber Deep (3126) remains reference-only; these are Corpse Bay endemics.

Food-web: B1 bottom scavenger. Churnchum eat corpsewelk when meat gets scarce; trenchsluices use corpsewelk beds as feeding lanes and firing screens; bellgulf kills create the heavy carcass falls that make corpsewelk blooms visible. Existing fauna referenced for dedup only: hollowbrine (creature-hollowbrine) is a cold ooze in Slumber Deep cavities; corpsewelk are mobile shell vermin on Corpse Bay silt.

Dedup / what it is not: not hollowbrine (creature-hollowbrine), which fills cavities and drains heat; corpsewelk are a visible shell swarm that rasps exposed carrion. Not siltgleaners if encountered elsewhere in the corpus; corpsewelk are smaller trench-floor vermin and have no omen behavior. Not undead; the entry avoids death-road mechanics entirely.

Edge decision: culture/originatedIn -> 2761 (Corpse Bay), target verified in wave13-canon-ids.md and in content/codex/entities/corpse-bay.md. One direction only; no place file edited.

Name/head rationale: locked head -welk from Batch B pool. "Corpse" anchors the bay and corpse-fall; "welk" gives a small shellfish register without using the crowded whelk spelling. Grep confirmed zero existing creature names ending in -welk before authoring.

Voice/weight: footnote weight, CR 1/4; no headers or residue section because the live lever is the moving white floor, not a distinct death remnant.
