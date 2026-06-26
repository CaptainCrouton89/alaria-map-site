---
id: "creature-bogsmut"
name: "Bogsmut"
entityType: creature
blurb: "A bog puffball swollen on drowned carrion that coughs a choking brown spore-cloud the instant a wading boot or a probing blade disturbs it."
tags: ["creature", "fungal", "swamp", "decomposer"]
weight: footnote
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "993", note: "fruits across the Plenjorn shallows wherever drowned carrion lodges in the reed-roots; the first decomposer to find a fresh bog-dead" }
role: artillery
statblocks:
  - { id: bogsmut-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.5 }
review:
  aiWritten: false
  action: keep
---
A bogsmut is a brown leather puffball, knee-high and taut as a drum, that swells over a drowned beetle or a sunk bird and turns it to spore. It sits half-submerged among the reed-roots, soft and unremarkable, and it is the first thing in the Plenjorn shallows to reach a fresh small carcass. Touch it — a wading boot, a pole sounding the channel for footing, the flat of a blade pushed through the reeds — and the skin splits and it coughs its whole load of spores up into the air in one brown gout, a cloud thick enough to blind and choke a person bent over it before they understand what burst. The cloud is how it spreads to the next corpse and it is the only harm it does, and a marsh-runner who has learned which soft brown lumps to step wide of crosses the shallows with dry eyes while the stranger behind him goes down hacking in a fog that smells of wet rot.

<!-- author-notes -->
WHAT IT IS / NICHE. CR 0.5 artillery footnote, biome swamp, niche scavenger/decomposer. The bottom rung of the swamp decomposer chain (the brief's "spore-burster that closes the bog's nutrient loop"): a passive proximity puffball that converts small bog-dead to spore and broadcasts on disturbance. True footnote — one paragraph, NO headers, NO residue section (forbidden on footnote weight); the live lever is inline (a disturbed cloud blinds/chokes anyone stooped over it, e.g. a party sounding an unknown channel for safe footing).

TWO-ARTILLERY DISAMBIGUATION (batch carries bogsmut + festerfrill, both artillery — silhouettes deliberately split). Bogsmut: sessile, CR0.5, a single involuntary proximity burst, harms only by blinding/choking, no infection, no lifecycle hook. Festerfrill: mobile-ish CR6 parasite that AIMS ranged infectious spores at living hosts and seeds a contagion. Different size, trigger, intent, and threat-shape.

FOOD WEB. The chain's primer: bogsmut starts the rot on small carrion the moment it lodges in the reeds, and its broadcast spores seed the ground that dampfelt (CR2, this batch) creeps across and that sallowstool (CR5, this batch) networks. Named as the surface-finder the deeper decomposers follow. Shares the Plenjorn shallows with needlereed (creature-needlereed, a co-resident reed-line) without conflict — one is rooted soldier, one is a corpse-finder.

EDGE (one only, one direction; reverse computes): culture/originatedIn → "993" (Plenjorn Swamp), verified resident swamp pin (Pale Congregation, Needlereed, Greywither, Hoargall all anchor there). Reverse NOT authored. Prose names Plenjorn for auto-link; no second edge.

CANON. Purely biological — a puffball / smut-fungus analogue (real crop smut + Lycoperdon puffball spore-cough). No death-strand, daemon, or magic claim, so the deferred gates are untouched. Not undead, raises nothing — no disclaimer needed at footnote scale since it animates nothing.

DEDUP. Distinct from pale-congregation (mycelial PUPPETEER of the drowned dead), bloatloam (gas-venting artillery — a living gun that vents choking cloud through channels; bogsmut is a passive single-burst spore-puffball that harms only by blinding, not a weaponized vent), mulchsop (forest-floor ooze). Name/slug grep-clean; head "-smut" 0 prior uses corpus-wide, 1 in batch.

BEAT none. RESIDUE none. VOICE: definitional opener, straight quotes, no boldface, no rule-of-three, hard burstiness (long disturbance sentence against the short marsh-runner contrast). STATBLOCK bogsmut-dnd5e-standard, CR0.5, PB+2: HP 18 (4d6+4; flat 4 = conMod1·4); AC 10; speed walk 0 (sessile fruit); Spore Burst DC 11 (8+PB2+con1); passive 9 (10+wisMod−1); statlint --strict target 0w.
