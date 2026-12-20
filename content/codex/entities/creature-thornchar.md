---
id: "creature-thornchar"
name: "Thornchar"
entityType: creature
blurb: "Burnt thorn-scrub that roots in cooling slag and drinks the cinder-dust, lodging barbed thorns that hold a wound open until the metal is pulled free."
tags: ["creature", "plant", "ruins", "ashen", "minion"]
weight: footnote
atmosphere: cursed
role: minion
statblocks:
  - { id: thornchar-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
relations:
  - { rel: cosmology, kind: inhabits, target: "3677", note: "colonizes the cooling slag and fire-cracked stone of Hermelia's Spires, where the fire-spine's heat keeps the cinder-beds warm enough to feed it" }
review:
  aiWritten: false
  action: keep
---
Thornchar grows as low thorn-scrub rooted only in cooling slag, living on the cinder-dust the dead forges scatter downwind. It comes up black and oily-leaved in the cracks of ruins where ash has settled and stayed warm, around the fire-spine of Hermelia's Spires and along the slag-fall where the Ironfettle's corrosion has eaten a building down to warm metal. Where it grows thick the ground bristles. The barbs are the danger: they break off in a wound and lodge, and the cut stays open while the metal sits in it, so a man who walks a Thornchar thicket and delays digging the thorns out bleeds the whole way through. Burn it and it answers the next season thicker, because heat is what it eats. Cold stops the range at the warm edge of the ash.

<!-- author-notes -->
GM answer: no mystery to hide — it is a hazard plant, the prey-base/ground-cover layer of the batch-E ruins cluster. The live lever is the barbed-thorn bleed (statblock: a creature it hits cannot regain hit points until the thorns are pulled), which turns a thicket into a movement-and-attrition obstacle a GM can lay across a ruin approach, and the cold weakness is the clean counter.

CANON: it makes no planar/strand/magic claim. It is ordinary fire-adapted flora feeding on the ash and cinder-dust the Celestial Forges and the Fleimrut breach scatter over the ruins (event-fleimrut-awakening / the forges as ash source — stated as ambient downwind ash, no edge to either). Hermelia's Spires (in Shtaneres, 3677) is a fire/air mage-ruin with a detonation-hazard fire spine, so a heat-fed scrub colonizing its warm cinder-beds fits its canon exactly.

DEDUP: distinct from any animate plant-monster — it does not move, hunt, or grapple of its own will; it is a rooted hazard whose only "attack" is being walked into. No residue section (footnote weight, per the rule): when it dies it is dead scrub, nothing to harvest.

EDGE: cosmology/inhabits → 3677 (Shtaneres, home of Hermelia's Spires). One direction. Spread choice: points at Shtaneres, where the fire-spine is.

NAMING-HEAD: "-char" used once in batch (Thornchar). Grep-clean as a head; existing -char files (charnjamb, chardog) use "char" as a prefix, not this compound suffix. Prefix "Thorn-" not a reserved head.

STATBLOCK: thornchar-dnd5e-standard, CR 1, PB +2. Plant minion: AC 13, HP 39 (6d8+12, flat 12 = conMod 2 × 6), single Raking Thorns +4 (str 2 + PB 2), fire resistance + cold vulnerability, False Appearance + Cinder-Fed regen. passivePerception 10 (no perception skill, wisMod 0). statlint --strict: 0 warnings.
