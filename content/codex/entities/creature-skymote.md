---
id: "creature-skymote"
name: "Skymote"
entityType: creature
blurb: "A tiny harmless drifter that ballasts itself on swallowed sky-stone grit and rides the astral currents where they graze the highest peaks — a mountaineer's omen."
tags: ["creature", "astral", "flyer", "footnote"]
weight: footnote
atmosphere: nature
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-sky-stone", note: "swallows sky-stone grit as ballast and food, trimming its own buoyancy the way the sky-trade trims a hull" }
  - { rel: cosmology, kind: inhabits, target: "plane-astral-currents", note: "rides the low astral currents where they dip to brush the highest mountain summits" }
role: lurker
statblocks:
  - { id: skymote-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
High over the Kharvorn summits, where the low astral currents dip close enough to brush the bare rock, the skymote drifts — a pale, near-weightless scrap of a creature, no bigger than a sparrow, that swallows grit of sky-stone to ballast itself and pecks more of it loose from the wind-scoured stone of the peaks. It is harmless. It has nothing to defend and nothing worth taking, and when something startles it, it simply voids its swallowed ballast in a puff and shoots straight up out of reach, riding its own lightness into the current until the danger is gone. Mountaineers who climb high enough to meet them read them as an omen, and the reading is sound: skymotes that ride low and uneasy along the rock are feeling a disturbance in the current overhead, and a wise party turns back before the weather they cannot see comes down to the height they can. The only thing that troubles a skymote is a screeveil, which will now and then stoop on one out of the lower air and spit it back out, the mouthful of grit no better eating than the stone it came from.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / SLOT. Batch W4-4-mountain creature #5: CR1 flyer, role lurker, biome ASTRAL (the thinnest-biome filler the seed assigns), weight footnote. A tiny, harmless sky-stone-ballasted drifter on the low astral currents where they graze the highest peaks; a mountaineer's omen (rides low/uneasy = a disturbance in the current = weather coming). Footnote: 4 tight sentences, NO section headers, NO Hooks section, NO residue — per the brief's "tight, footnote, no headers, no residue." Lurker role honoured via its evasion behaviour (it lurks/drifts and voids ballast to shoot out of reach rather than fight) — not a minion, per the low-CR steer.

WHY HERE / CANON. magic-sky-stone.md consumed: sky-stones "have broken off from the lower crust of the Astral Plane... low density stones float lower to the ground"; the sky-trade ballasts/trims hulls on them. The skymote ballasts ITSELF on swallowed grit the same way — additive, consistent, no invented structure. plane-astral-currents anchors the biome: the low currents dip to brush the highest summits (consistent with sunkite.md / plane-astral-plane.md framing of the transitional zone where currents near the Material). The Kharvorn (905) summits are named in prose as the highest peaks the currents reach (no edge to 905 — the two edges already carry the cosmological anchor).

DEDUP:
- creature-sunkite.md (luminous astral-stone GRAZER, a sky-trade HAZARD that rasps lift-stone): the skymote is a tiny harmless OMEN-drifter that pecks grit and flees — not a hazard, not a grazer of hulls, opposite scale and threat. Checked; distinct enough that no in-body contrast is needed at footnote weight (the blurb's "tiny harmless" vs sunkite's hazard framing carries it; logged here for the audit).
- creature-glimmerfry / glimscar (small luminous fauna): checked; skymote is astral-current/sky-stone specific, distinct. Not confusable.

RESOLUTION-BEAT: none. No residue (footnote — forbidden; it leaves an ordinary tiny carcass, unstated). "Not undead" not invoked.

CROSS-LINK (cluster, prose only): ties to creature-screeveil (sibling) — a screeveil stoops on a skymote and spits out the inedible sky-stone grit. This is the screeveil→skymote food-web link (authored here rather than bloating the screeveil's minor entry).

EDGES (two, outward, verified in compiled.json, reverse computes):
- cosmology/attunedTo → magic-sky-stone (its ballast and diet).
- cosmology/inhabits → plane-astral-currents (a PLANE entity — inhabits is type-valid for a plane; nails the astral biome slot).
Neither reverse authored. No daemon-lineage downstream.

NAMING. "Skymote" — head -mote (corpus had slagmote = 1; this is the 2nd use, legal under the ≤2 gate; -mote is NOT a retired/at-2-avoid head). sky (the astral height) + mote (a tiny drifting speck). grep-clean as a slug; ledger-appended with the corpus-2 note.

STATBLOCK. skymote-dnd5e-standard.yaml, CR1, lurker. Trivial offence (a peck), the point is Sky-stone Ballast (voids grit to rocket out of reach — its escape/evasion) and Omen of the Heights (flavour). PB +2. All numbers by hand; statlint-clean target.
