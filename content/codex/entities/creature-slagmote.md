---
id: "creature-slagmote"
name: "Slagmote"
entityType: creature
blurb: "A small glowing grazer of the abandoned Celestial Forges. It eats star-slag, stores the leftover light in its hide, and blinds anything that corners it."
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
A slagmote is a small glowing grazer that lives in the Celestial Forges, the abandoned smithies in the underbelly of the astral islands. The Vyko hammered out the stars there and released them, and the waste from that work still lies in cold heaps around the dead forges. Slagmotes eat this slag. A little starlight is left in it, which they store under their hides, so a drift of them feeding in the dark looks like a bed of coals that has not quite gone out.

They are quick and do little harm to anyone who leaves them alone. A cornered slagmote releases all its stored light in one blinding flare, then flies off before its attacker can see again. Killing one earns nothing, because the glow goes out and leaves nothing worth keeping.

Prospectors climb down to the forges to search the slag for flecks of the old Vyko craft, and slagmotes are the one cheap way to tell which heaps are worth digging. The animals gather where the slag is still rich, so prospectors follow the drifts. A heap the slagmotes have finished with has no starlight left in it, and prospectors pass it by. Sometimes they find a heap that slagmotes refuse to touch at all, and a careful crew finds out why before it starts digging.

<!-- author-notes -->
WHAT IT IS / CANON. Fills the seed's CR1 astral footnote (skirmisher). Consumes plane-celestial-forges.md verbatim (its entire content): "Abandoned forges within the underbelly of the astral islands. This is where the Vyko crafted the stars and released them into the Astral Sea." The slagmote is ambient fauna of that named place — it grazes the spent forge-slag and banks the residual star-light. Aurus is the astral sea's light (plane-astral-plane.md); the banked light it discharges is consistent with that and with the sunkite's Aurus-light-banking precedent (creature-sunkite.md), here scaled down to a footnote grazer of a different material in a different place.

ECOLOGY / LEVER (footnote-appropriate, ecology alone carries it per §3): eats spent forge-slag; the prospectors who comb the cold forges for unspent slag use the slagmotes as a living assay (worked heaps = spent), which is the one small GM lever woven inline — a heap the motes avoid is a flag. No residue section (FORBIDDEN on footnote; honest answer "it only goes dark" given in one clause). No Hooks section (footnote weight; the assay note is the inline lever). Resolution beat = none.

DISTINCTNESS: creature-sunkite eats buoyant ASTRAL STONE (the lift-rock) in the transitional LANES; the slagmote eats spent FORGE-SLAG / star-clinker in the COLD FORGES of the underbelly — different material, different place, footnote scale vs standard. No collision with the Astral Sentinels/Weavers (psychic guardians, plane-astral-plane.md). grep-clean for "slagmote" (the 1 prior "mote" hit and 4 "slag" hits are unrelated, none a creature name).

EDGE (one, one direction; reverse computes): cosmology/inhabits → plane-celestial-forges (palette-verified). Reverse NOT authored; prose names Vyko/Aurus/Astral underbelly for readability.

NAME: "Slagmote" — slag (what it eats) + mote (a tiny bright speck; the glinting drift). Compound head -mote (one use in batch; only 1 incidental corpus "mote" hit, no collision). Not a reserved pattern. Slug creature-slagmote clean.

STAT: role skirmisher (darts, Glare-Flare dazzle, Flit/Disengage bonus action). CR 1, Small elemental. Numbers: PB+2; Slag-Rasp +5 = dex3+2; Glare-Flare DC 11 = 8+2+wis1; HP 22 = 5×3.5+5, flat 5=con1×5. Statlint clean.
