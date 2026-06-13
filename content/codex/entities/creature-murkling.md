---
id: "creature-murkling"
name: "Murkling"
entityType: creature
blurb: "A mote of Shadowrift dark that catches a brief hungry shape — near-mindless flood-drift that blooms in clutches when Nydus sinks and unravels when the light returns."
tags: ["creature", "malstaris", "shadowrift", "minion", "footnote"]
weight: footnote
atmosphere: cursed
role: minion
statblocks:
  - { id: murkling-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.5 }
relations:
  - { rel: history, kind: participatedIn, target: "event-shadowrift", note: "blooms from the Nydus-dark that floods the Material Plane during a Shadowrift; near-mindless drift that recedes when the dark drains back" }
review:
  aiWritten: false
  action: keep
---
A murkling is a mote of Shadowrift dark that has caught, for a few hours, just enough shape to be hungry. When the Black Sun Nydus sinks toward Malstaris and a Shadowrift floods the living world with the dark spilling up through the ground, that flood is not empty — it blooms with murklings, near-mindless scraps of the incoming dark that drift in cold clutches and clutch in turn at any warmth they find. They are nothing so grand as the umbral agents that come first through the thinned wall, nor the larger hunters that come behind; a murkling is only the drift the tide carries, the plankton of the flood, a danger to the alone and to the strayed and to almost no one who keeps company and a light. When the rift closes and the dark drains back down, the murklings drain with it, and one caught in returning daylight does not flee so much as come apart, unraveling into the air and leaving nothing behind to bury. The old Crimson-Coast charm against the rising dead is to bury deep and burn what you bury; against murklings the rule is shorter, because the one thing a murkling will not cross is a steady flame, and a watch that keeps its lights burning through a Shadowrift keeps the flood-drift off without ever raising a hand.

<!-- author-notes -->
WHAT IT IS / CANON. Fills the seed's CR1/2 astral/Malstaris footnote (minion): a tiny Shadowrift-tide drifter. Consumes event-shadowrift.md verbatim: Nydus (Black Sun) sinks toward Malstaris's floor; because Malstaris is the underside of the material slab, the descent floods the Material with cold and dark and thins the wall; "Umbral agents come first... Behind them come its larger hunters." The murkling is the LESSER thing the rift brings — flood-drift, not enforcer, not hunter — a new bottom-of-the-food-chain entry for the Shadowrift. It blooms with the dark and recedes with it (the canon "none stay once the rift closes"). The Crimson-Coast saying "bury deep and burn what you bury" is quoted from event-shadowrift.md and re-aimed (it's for the rising dead; the murkling rule is the simpler light-rule).

ECOLOGY / LEVER (footnote, ecology alone): clutches at warmth; dangerous only to the alone/strayed; held off by a kept flame (the inline GM lever — a watch that keeps its lights through a rift is safe from the drift, which sets up the failure when a light goes out). No residue section (FORBIDDEN on footnote; honest "leaves nothing to bury / unravels into the air" given in one clause — explicitly NOT beat (iv) corpse-seeds; it leaves no corpse). No Hooks section (footnote). Resolution beat = none (it ebbs with the tide / dies in light — not a rescue-clock, not a self-renew closer).

DISTINCTNESS: creature-umbral-agents = native Malstaris SHADOW-SUBSTANCE enforcers, "first through the rift," that herd/unmake straying shades; the murkling is NOT an enforcer, NOT shadow-that-acts-for-the-powers — it is near-mindless flood-drift, the tide's plankton, explicitly contrasted in body ("nothing so grand as the umbral agents... nor the larger hunters"). Not undead — it holds no soul, shadow-strand, or spirit; it is a scrap of the raw Nydus-dark itself (consistent with the Devourers/Mind-Fiends/Voids being native dark-stuff, plane-malstaris.md, but far lesser). The light-weakness (Aurus/sunlight unmakes it) is canon-clean (Black-Sun-dark vs White-Sun-light) and is the ONLY radiant-weakness creature in this batch (the Attainder deliberately has none), so the dark-vs-light axis is not over-used across the five. grep-clean for "murkling."

EDGE (one, one direction; reverse computes): history/participatedIn → event-shadowrift (palette-verified; parallels creature-umbral-agents.md's own participatedIn → event-shadowrift). Reverse NOT authored; prose names Nydus/Malstaris/umbral agents/Crimson Coast for readability.

NAME: "Murkling" — murk (the flood-dark) + -ling (a small/lesser thing). Compound head -ling (one use in batch; -ling is common corpus-wide but "murkling" itself is grep-clean and no head repeats within the five). Not a reserved pattern; avoided "gloam-" (collides with creature-gloam) and "shade-" (collides with creature-shades). Slug creature-murkling clean.

STAT: role minion (low HP 13, Pack Tactics, swarm-blooms in numbers, dangerous only in the clutch). CR 1/2 (decimal 0.5). Numbers: PB+2; Clutch +4 = dex2+2; HP 13 = 3×3.5+3, flat 3=con1×3; passivePerception 10 = 10+wisMod0 (no perception skill); radiant VULNERABILITY + Sunlight Frailty = the lore-required "unravels in light." Statlint clean.
