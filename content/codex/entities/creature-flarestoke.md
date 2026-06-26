---
id: "creature-flarestoke"
name: "Flarestoke"
entityType: creature
blurb: "A loose pocket of spent star-forge fire, banked in a cold furnace until a draft rouses it."
tags: ["creature", "elemental", "astral", "fire", "artillery"]
weight: standard
atmosphere: ominous
role: artillery
statblocks:
  - { id: flarestoke-dnd5e-standard, system: dnd5e, label: "Standard", cr: 3 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-fire", note: "a coherent pocket of the Yolus fire current left standing in a cold forge after the star-work stopped; it is unfueled spent fire, holding its heat with nowhere to spend it until something disturbs it" }
review:
  aiWritten: false
  action: keep
---
Loose forge-fire becomes a Flarestoke when old surplus heat holds together in a dead furnace, with no work to spend itself on. When the Vyko star-forges ran, the Yolus current poured fire through the furnaces faster than the casting could ever use; the surplus banked in the brick and the air, and most of it bled away when the works went cold. Some did not. A Flarestoke is a pocket of that surplus that held together — a coherent body of standing heat, dim and slow in its cold furnace, drifting on the faint drafts of the dead halls. It does nothing until something moves the air. Then it flares, brightening from a sullen glow to a furnace-mouth in a breath, and throws its heat at whatever stirred it, because flaring is the one thing spent fire still knows how to do.

A Flarestoke holds a fixed charge and no way to refuel it. It is not burning anything — there is nothing left in the cold forge to burn — so every gout of heat it throws is heat it does not get back, and a Flarestoke pressed hard will spend itself down to a guttering warmth and then to nothing, the way a coal pulled from the fire dies. This is the whole of how a crew fights one and lives. Bait the flares, weather them behind stone, and the thing burns itself out; trade with it in the open and it has heat enough to cook a war-band before it cools. It cannot abide water. A thrown bucket douses a furnace's worth of standing fire faster than any blade, and crews who work the forge-halls carry water for the Flarestokes the way they carry light for the dark.

It drifts the thermal columns of the works, riding the warm air the way the forge's ash-ravens ride it, and where the forgestokers and the heatfluxes still tend phantom fires the Flarestokes gather thickest, drawn to whatever residual warmth the halls still hold. A single one is a hazard of a wrong room. Several, roused together in a hall a crew cannot leave fast, is how a forge-hall earns the name a salvage company gives it on the chart.

### Hooks

*The hot room.* A salvage crew has found the one forge-hall in a dead works that is still warm, and warmth in the cold forges means unspent star-fire worth taking — but the hall holds a clutch of Flarestokes that rouse the moment the air moves, and the only door is the one the crew must open. The lever is patience and water: a Flarestoke spends its charge and cannot refuel, so a crew that can weather the first flares and douse what closes wins a hall full of bankable heat. A crew that rushes it loses the room and the people in it.

<!-- author-notes -->
GM answers (mysteries-must-have-answers): the hall is warm because it still holds banked Yolus surplus (the same standing fire the Flarestokes are made of) — a findable, harvestable resource, which is the payday that justifies the risk. The combat lever is canon-explicit in the statblock: Spent Fire (no refuel; it burns down) + water-dousing. No hidden cosmology; the warmth has a stated cause (residual fire-current surplus).

CANON: a coherent pocket of the Yolus fire current (magic-fire, verified — "the Yolus leyline; the fire source and elemental current") left standing in an abandoned Vyko forge. Framed as unfueled SPENT fire (a fixed charge, no regeneration) so it does not imply an open standing breach the way the Fleimrut seam does — this is residue of a stopped process, not a live planar tear. Elemental, no death-strand; no soul/haunt claim, so the "not undead" disclaimer is skipped entirely (rotated off this entry — an elemental obviously needs no necromancer-reading caveat).

DEDUP: distinct from existing forge fire-creatures named in prose (forgestoker, heatflux) — those still tend phantom fires; the Flarestoke is loose unfueled fire with no tending behavior, defined by its finite charge (burns itself out) and water-vulnerability, which is the artillery lever. Distinct from my Maulclinker (a fused solid slag-mass brute) — the Flarestoke is incorporeal-ish standing heat (elemental, hover, no body to fuse). The ash-raven thermal-column note cross-links to Batch A3/C5/F2 (the wider raven line) for food-web texture without an edge.

EDGE: cosmology/attunedTo → magic-fire (verified). One direction — the second of my two vary-off-the-plane edges (with B3). Prose names the Yolus current and the forges; no second edge.

NAMING-HEAD: head -stoke (locked, B4; to stoke = to feed a furnace, here inverted — it is the fire with nothing left to stoke). Grep-clean: 0 prior creature NAMES end in -stoke (forgestoker uses head -stoker; substring hits are body text).

STATBLOCK: flarestoke-dnd5e-standard, CR 3, PB +2. Artillery kit: two Ember Lash ranged spell attacks (+5 = dex 3 + PB 2; 2d6+3 = 10, range 60), Flare AoE burst (DC 13 = 8 + PB 2 + dex 3; 5d6 = 17), Searing Touch melee for when cornered, Heat Mirage (disadvantage on ranged attacks vs it past 30 ft — protects the artillery role). Spent Fire trait + cold vulnerability + water-dousing = the burn-it-down lever. HP 7d8+14 = 45 (avg 45.5 → 45 within ~1; flat 14 = conMod 2 × 7). Save dex +5 (3+2). Floating: fly 30 hover, walk omitted (renders nothing, per README). Passive 10 = 10 + wisMod 0. Statlint --strict: clean for this id.
