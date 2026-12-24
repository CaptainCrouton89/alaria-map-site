---
id: "creature-bogsmut"
name: "Bogsmut"
entityType: creature
blurb: "A knee-high bog puffball that feeds on small drowned animals and bursts into a blinding, choking cloud of brown spores when a boot or a blade disturbs it."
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
A bogsmut is a brown, leathery puffball that grows knee-high over a drowned beetle or a sunken bird and feeds on the carcass to make its spores. Its skin is stretched as taut as a drum. It sits half-submerged among the reed-roots of the Plenjorn shallows, where it is easy to overlook, and it is the first decomposer to reach any small animal that dies there.

The skin splits at a touch. A wading boot will do it, and so will a pole sounding the channel for footing or the flat of a blade pushed through the reeds. The bogsmut then coughs out its whole load of spores in one brown cloud that smells of wet rot, thick enough to blind and choke anyone bent over it before they know what burst. The spores spread the fungus to the next carcass, and the cloud is the only harm a bogsmut does. Marsh-runners learn to recognize the soft brown lumps and step wide of them. Strangers following behind often don't, and end up on their knees, coughing and unable to see.

<!-- author-notes -->
WHAT IT IS / NICHE. CR 0.5 artillery footnote, biome swamp, niche scavenger/decomposer. The bottom rung of the swamp decomposer chain (the brief's "spore-burster that closes the bog's nutrient loop"): a passive puffball that converts small bog-dead to spore and bursts when touched. True footnote — one paragraph, NO headers, NO residue section (forbidden on footnote weight); the live lever is inline (a disturbed cloud blinds/chokes anyone stooped over it, e.g. a party sounding an unknown channel for safe footing).

TWO-ARTILLERY DISAMBIGUATION (batch carries bogsmut + festerfrill, both artillery — silhouettes deliberately split). Bogsmut: sessile, CR0.5, an involuntary burst when touched or struck, poison damage with a moment of blinding and choking, no infection, no lifecycle hook. Festerfrill: mobile-ish CR6 parasite that AIMS ranged infectious spores at living hosts and seeds a contagion. Different size, trigger, intent, and threat-shape.

FOOD WEB. The chain's primer: bogsmut starts the rot on small carrion the moment it lodges in the reeds, and its broadcast spores seed the ground that dampfelt (CR2, this batch) creeps across and that sallowstool (CR5, this batch) networks. Named as the surface-finder the deeper decomposers follow. Shares the Plenjorn shallows with needlereed (creature-needlereed, a co-resident reed-line) without conflict — one is rooted soldier, one is a corpse-finder.

EDGE (one only, one direction; reverse computes): culture/originatedIn → "993" (Plenjorn Swamp), verified resident swamp pin (Pale Congregation and Greywither both anchor there). Reverse NOT authored. Prose names Plenjorn for auto-link; no second edge.

CANON. Purely biological — a puffball / smut-fungus analogue (real crop smut + Lycoperdon puffball spore-cough). No death-strand, daemon, or magic claim, so the deferred gates are untouched. Not undead, raises nothing — no disclaimer needed at footnote scale since it animates nothing.

DEDUP. Distinct from pale-congregation (mycelial PUPPETEER of the drowned dead), bloatloam (gas-venting artillery — a living gun that vents choking cloud through channels; bogsmut is a passive puffball that bursts when touched or struck, dealing poison damage and briefly blinding and choking creatures that fail the save), mulchsop (forest-floor ooze). Name/slug grep-clean; head "-smut" 0 prior uses corpus-wide, 1 in batch.

BEAT none. RESIDUE none. VOICE: definitional opener, straight quotes, no boldface, no rule-of-three, hard burstiness (long disturbance sentence against the short marsh-runner contrast). STATBLOCK bogsmut-dnd5e-standard, CR0.5, PB+2: HP 18 (4d6+4; flat 4 = conMod1·4); AC 10; speed walk 0 (sessile fruit); Spore Burst DC 11 (8+PB2+con1); passive 9 (10+wisMod−1); statlint --strict target 0w.
