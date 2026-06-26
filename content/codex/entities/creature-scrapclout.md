---
id: "creature-scrapclout"
name: "Scrapclout"
entityType: creature
blurb: "A pack-hunting rust-eater that strips and digests dead automation, locking down the living with corrosive jaws while the pack pulls a kill apart."
tags: ["creature", "scavenger", "ruins", "ashen", "soldier"]
weight: standard
atmosphere: dangerous
role: soldier
statblocks:
  - { id: scrapclout-dnd5e-standard, system: dnd5e, label: "Standard", cr: 4 }
relations:
  - { rel: culture, kind: originatedIn, target: "3677", note: "the strain rose in the Shtaneres ruins among the reactivated constructs and the dead automation around the leyline junction, and has spread outward along the ash following the metal" }
review:
  aiWritten: false
  action: keep
---
Scrapclout packs are metal-eating scavengers built to strip a fallen construct the way carrion-birds strip a carcass. The strain rose in the Shtaneres ruins, where the leyline junction woke old constructs and then let them fall again, and a beast that could digest the wreckage found more food there than anywhere in the burnt lands. Each Scrapclout is dog-sized and slung low, plated in salvaged scrap it has fused to its own hide. Six or eight can work a ruin together. One is a nuisance; a pack is a room problem, because they feed by pinning one body in place while the rest pull it apart.

### How the pack works

A Scrapclout pack does not brawl. It pins. The jaws are corrosive — built to dissolve metal so the beast can swallow it — and they clamp as readily on a limb as on a strut, locking a target in place while the rest of the pack closes from the angles. They take advantage where they have numbers, hit hardest on whatever is already surrounded, and they will not let a held thing pull free easily. The trouble for an armored party is that the bite eats steel: it digests dead automation by corroding it, and the same jaws work on a fighter's plate and a fallen comrade's gear given the chance. A pack that has dragged someone down will strip the body for the metal in it before it goes for the meat.

### What it follows

A Scrapclout pack ranges the burnt ruins on the scent of dead metal, which means it follows the larger horrors at a distance and lives on what they leave. Where the Ironfettle has crushed a structure to a heap of warm pact-iron, the packs come; where a Pyresmelt's column has moved on and left a salvage line dead in the ash, the packs come; they dig Cindershard broods out of the slag and crack them, and they trail the salvage crews themselves, because a salvage crew is a thing that finds metal and sometimes dies near it. A pack that has learned to follow salvagers is the dangerous kind. It has stopped waiting for the wreckage and started making it.

### Hooks

*The pack that learned the trade.* A salvage company working the Shtaneres ruins keeps losing its forward scouts, and the survivors swear the Scrapclouts are not scavenging behind them anymore — they are waiting ahead, at the wrecks the company was about to reach, as if something is reading the company's routes. The pack has learned which warm metal the salvagers go for and started ambushing the prize instead of the leftovers. Breaking the pattern means changing how the company moves, or killing the pack that has gotten too clever to scatter.

<!-- author-notes -->
GM answer: hook mystery — the Scrapclouts "reading the routes" is not intelligence beyond a clever predator's: Metal Sense lets the pack pinpoint dead automation and the densest masses farther off, so it converges on the same large wrecks the salvagers target, arriving first because it senses the metal directly while the crew navigates a ruin. The GM lever is that the counter is procedural (change the approach, deny the prize) as much as martial.

CANON: ordinary pack monstrosity, no planar/strand/magic claim. Shtaneres (3677) is canonically the fire/air leyline-junction ruin where constructs (pylonarch, litanarch) reactivated and fell — a scavenger strain that evolved to eat the resulting dead automation has a clean, specific origin there, hence originatedIn (a geographic origin claim) rather than inhabits. Metal-digesting jaws are a beast adaptation (acid), not a Deoric/daemon mechanic.

DEDUP: the rust-monster comparison is the obvious near-neighbor; distinguished positively in-body — it is a PACK soldier that pins and strips automation and bodies, with corrosion as one tool, not a solitary armor-rusting nuisance. Corrode is scoped to constructs/objects in the statblock so it is a thematic gear-threat, not a guaranteed PC-plate-destroyer every round. No residue section (scavenger; its corpse is just a dead beast in scrap).

Food-web cross-references all four siblings: follows Ironfettle (E3) and Pyresmelt (E2) wreckage, cracks Cindershard (E4) broods, ranges the same warm slag the Thornchar (E1) roots in. The soldier role = it controls the room by pinning (grapple-bite + Pack Tactics), the textbook space-holder.

EDGE: culture/originatedIn → 3677 (Shtaneres, verified). One direction. This is the batch's kind-variety edge (originatedIn rather than a fourth inhabits); target repeats E3's Shtaneres once, which is within the "do not repeat one id across the WHOLE batch" rule (5 creatures span 1041 / magic-fire / 3677 / 2501 / 3677).

NAMING-HEAD: "-clout" used once in batch (Scrapclout); clout is a forge/smithing term (a clout-nail, a patch of metal, and a heavy blow), apt for a scrap-plated pack-striker. Grep-clean (0 prior uses on disk). Prefix "Scrap-" not a reserved head.

STATBLOCK: scrapclout-dnd5e-standard, CR 4, PB +2. Soldier: AC 15, HP 72 (11d8+22, average 71.5 → 72 within tolerance; flat 22 = conMod 2 × 11). Save con 4 (2+2); perception 3 (wis 1+2), athletics 5 (str 3+2), passive 13. Multiattack Bite +5 (str 3+2, grapple escape DC 13 = 8+PB 2+str 3) + Rake +5; Corrode +2d8 acid vs metal/constructs; Pack Tactics; acid resistance. statlint --strict: 0 warnings.
