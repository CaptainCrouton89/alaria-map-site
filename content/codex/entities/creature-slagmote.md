---
id: "creature-slagmote"
name: "Slagmote"
entityType: creature
blurb: "A small bright grazer of the abandoned Celestial Forges that eats spent star-slag and banks the leftover light in its hide, glinting in the underbelly dark."
tags: ["creature", "astral", "celestial-forges", "skirmisher", "footnote"]
weight: footnote
atmosphere: nature
role: skirmisher
statblocks:
  - { id: slagmote-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-celestial-forges", note: "grazes the cooled forge-slag heaped around the cold smithies in the underbelly of the astral islands" }
review:
  aiWritten: false
  action: keep
---
A slagmote is a small bright grazer of the Celestial Forges, the abandoned smithies in the underbelly of the astral islands where the Vyko once hammered out the stars and let them go. It eats the spent slag — the cooled clinker and star-leavings heaped cold around the dead forges — and banks the last of the light still caught in it under its own hide, so a drift of slagmotes glints in the dark of the underbelly like coals that never quite went out. It is harmless to anything it cannot startle, and quick enough that startling it costs you: cornered, it voids the banked light in one blinding flare and flits clear before your eyes recover. A heap a slagmote has worked is picked clean of its last star-glint, which is the one cheap way a forge-prospector down in the cold smithies can read which heaps are spent and which still hold a fleck of the old craft worth carrying up — so the prospectors follow the drifts to the rich slag, and a heap the slagmotes will not touch is a heap worth asking why about. Kill one and there is nothing to keep; it only goes dark.

<!-- author-notes -->
WHAT IT IS / CANON. Fills the seed's CR1 astral footnote (skirmisher). Consumes plane-celestial-forges.md verbatim (its entire content): "Abandoned forges within the underbelly of the astral islands. This is where the Vyko crafted the stars and released them into the Astral Sea." The slagmote is ambient fauna of that named place — it grazes the spent forge-slag and banks the residual star-light. Aurus is the astral sea's light (plane-astral-plane.md); the banked light it discharges is consistent with that and with the sunkite's Aurus-light-banking precedent (creature-sunkite.md), here scaled down to a footnote grazer of a different material in a different place.

ECOLOGY / LEVER (footnote-appropriate, ecology alone carries it per §3): eats spent forge-slag; the prospectors who comb the cold forges for unspent slag use the slagmotes as a living assay (worked heaps = spent), which is the one small GM lever woven inline — a heap the motes avoid is a flag. No residue section (FORBIDDEN on footnote; honest answer "it only goes dark" given in one clause). No Hooks section (footnote weight; the assay note is the inline lever). Resolution beat = none.

DISTINCTNESS: creature-sunkite eats buoyant ASTRAL STONE (the lift-rock) in the transitional LANES; the slagmote eats spent FORGE-SLAG / star-clinker in the COLD FORGES of the underbelly — different material, different place, footnote scale vs standard. No collision with the Astral Sentinels/Weavers (psychic guardians, plane-astral-plane.md). grep-clean for "slagmote" (the 1 prior "mote" hit and 4 "slag" hits are unrelated, none a creature name).

EDGE (one, one direction; reverse computes): cosmology/inhabits → plane-celestial-forges (palette-verified). Reverse NOT authored; prose names Vyko/Aurus/Astral underbelly for readability.

NAME: "Slagmote" — slag (what it eats) + mote (a tiny bright speck; the glinting drift). Compound head -mote (one use in batch; only 1 incidental corpus "mote" hit, no collision). Not a reserved pattern. Slug creature-slagmote clean.

STAT: role skirmisher (darts, Glare-Flare dazzle, Flit/Disengage bonus action). CR 1, Small elemental. Numbers: PB+2; Slag-Rasp +5 = dex3+2; Glare-Flare DC 11 = 8+2+wis1; HP 22 = 5×3.5+5, flat 5=con1×5. Statlint clean.
