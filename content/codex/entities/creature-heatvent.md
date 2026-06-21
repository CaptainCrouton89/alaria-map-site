---
id: "creature-heatvent"
name: "Heatvent"
entityType: creature
blurb: "A fixed fire-vein vent on the burning-river seams, it flares when pressure peaks and burns the seam-tracks in place."
tags: ["creature", "wastes", "slab-underside", "fire", "wild-elemental", "artillery", "footnote"]
weight: footnote
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-fire", note: "its fixed throat is a permanent leak from a Yolus fire seam opening on the Wastes" }
role: artillery
statblocks:
  - { id: creature-heatvent-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.5 }
review:
  aiWritten: false
  action: keep
---
A Heatvent is a fixed breath on the Wastes seamline, a living throat in cracked stone where heat pressure rises until it cracks open a lane of fire. It does not hunt and it does not roam, but when it wakes it marks a route with a line of sudden burn that catches boots, rope, and lashings before those targets can move. The first thing a fresh Heatvent does is make a seam corridor dangerous; the second is make everyone on it remember not to stand in it twice.

Compared to Drossfilm, the Heatvent is anchored to one fissure and never behaves like a loose living ooze; compared to Heatflux, it does not marshal a wider front, it is the front itself in fixed form. A Cinderspark may ride its light like a fish on current, but the Heatvent is the rock-breaking pressure that births that current in the first place, so people cross it by route and not by luck.

A Heatvent gives a living lever to any crew: once a torch can survive it and a wet-skin blanket is spread, the pressure drops and the vent will favor a quieter crossing. Keep heat and noise away from it and the vent spends itself less; push either into it and you pay in singed pack, burned rope, and a delayed descent into the Wastes that your map did not have.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):
- Why it exists: permanent fire-seam pressure on the Wastes creates fixed thermal vents where seam pressure cannot be distributed into a simple fissure; a Heatvent is the living result of that pressure. This matches `magic-fire.md` and `region-the-wastes.md` (permanent seam bleed, underground inverted gravity and persistent thermal anomalies).
- What it does: it burns anything that enters the jet radius, does not chase, and therefore is an ecological hazard rather than a hunter. The leverage for a GM is route design: crews can force safe passage by damping heat and noise at the crossing points.
- Canon coherence: anchored to `magic-fire` only, no daemon or death-strand claims, no `createdBy` edge.
- Ecology and food-web: it is born from the burning rivers, so it competes with smaller foragers and predators around the same heat line; in practice crews use it as a tripwire and use Cindersparks as bait to keep it from new routes.
- Dedup and nearest neighbors: not Drossfilm (stationary jet, not a living cling-film), not Heatflux (leader-pattern, not fixed jet-throat behavior). Slug-name checked by grep; no prior `creature-heatvent`.
- Edges: exactly one outward edge: cosmology/attunedTo → magic-fire. Reverse relation computed by build.