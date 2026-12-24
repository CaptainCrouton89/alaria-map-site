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
  - { id: flarestoke-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-fire", note: "a coherent pocket of the Yolus fire current left standing in a cold forge after the star-work stopped; it is unfueled spent fire, holding its heat with nowhere to spend it until something disturbs it" }
review:
  aiWritten: false
  action: keep
---
A Flarestoke is a drifting body of heat left over from the Vyko star-forges, which now hang cold and abandoned in the underbelly of the astral islands. When the forges ran, the Yolus current poured fire through the furnaces faster than the casting could use it, and the surplus soaked into the brick and the air. Most of it bled away after the works shut down. In a few furnaces a pocket of it held together, and each of those pockets is a Flarestoke.

At rest it is a dim, sullen glow that moves slowly on the faint drafts of the dead halls, and it does nothing until something stirs the air. Opening a door is enough. It then brightens to the glare of an open furnace within a breath and throws its heat at whatever disturbed it.

A Flarestoke has a fixed charge of heat and cannot refuel, because nothing in a cold forge is left to burn. Every flare uses up some of that charge. If it is made to keep flaring, it dwindles to a faint warmth and then goes out, like a coal pulled from the fire. Crews survive a Flarestoke by using this against it: they bait it into flaring, shelter behind stone, and wait for it to burn itself out. Fighting it in the open is far more dangerous, since it holds enough heat to cook a war-band before it cools. Water hurts it badly. A thrown bucket does more to put one out than any blade, and crews who work the forge-halls carry water for Flarestokes as routinely as they carry lamps.

Flarestokes ride the columns of warm air in the works, as the Coalcrows do, and they collect wherever the halls still hold some warmth. They are thickest around the hearths that forgestokers still tend and in the halls where heatfluxes gather. A crew can avoid a single Flarestoke by staying out of its room. Several roused together, in a hall with no quick way out, can cook everyone in it. Salvage companies give halls like that their own names on the charts.

### Hooks

*The hot room.* A salvage crew has found one forge-hall in a dead works that is still warm. Warmth in the cold forges means unspent star-fire, which is worth taking. The hall also holds a clutch of Flarestokes that will rouse as soon as the air moves, and opening the only door will move it. A crew that brings plenty of water and has the patience to sit out the first flares can douse any Flarestoke that closes in, let the rest spend themselves, and take a hall full of heat they can sell. A crew that rushes in will lose the hall and the people it sent inside.

<!-- author-notes -->
GM answers (mysteries-must-have-answers): the hall is warm because it still holds banked Yolus surplus (the same standing fire the Flarestokes are made of) — a findable, harvestable resource, which is the payday that justifies the risk. The combat lever is canon-explicit in the statblock: Spent Fire (no refuel; it burns down) + water-dousing. No hidden cosmology; the warmth has a stated cause (residual fire-current surplus).

CANON: a coherent pocket of the Yolus fire current (magic-fire, verified — "the Yolus leyline; the fire source and elemental current") left standing in an abandoned Vyko forge. Framed as unfueled SPENT fire (a fixed charge, no regeneration) so it does not imply an open standing breach the way the Fleimrut seam does — this is residue of a stopped process, not a live planar tear. Elemental, no death-strand; no soul/haunt claim, so the "not undead" disclaimer is skipped entirely (rotated off this entry — an elemental obviously needs no necromancer-reading caveat).

DEDUP: distinct from existing forge fire-creatures named in prose (forgestoker, heatflux): the forgestoker tends a hearth that never lights, and the heatflux is a standing updraft fed by a leaking star-core. The Flarestoke is loose unfueled fire with no tending behavior, defined by its finite charge (burns itself out) and water-vulnerability, which is the artillery lever. Distinct from my Maulclinker (a fused solid slag-mass brute) — the Flarestoke is incorporeal-ish standing heat (elemental, hover, no body to fuse). The thermal-column line names the Coalcrow (creature-coalcrow) for food-web texture without an edge.

EDGE: cosmology/attunedTo → magic-fire (verified). One direction — the second of my two vary-off-the-plane edges (with B3). Prose names the Yolus current and the forges; no second edge.

NAMING-HEAD: head -stoke (locked, B4; to stoke = to feed a furnace, here inverted — it is the fire with nothing left to stoke). Grep-clean: 0 prior creature NAMES end in -stoke (forgestoker uses head -stoker; substring hits are body text).

STATBLOCK: flarestoke-dnd5e-standard, CR 2, PB +2. Artillery kit: two Ember Lash ranged spell attacks (+5 = dex 3 + PB 2; 2d6+3 = 10, range 60), Flare AoE burst (DC 13 = 8 + PB 2 + dex 3; 5d6 = 17), Searing Touch melee for when cornered, Heat Mirage (disadvantage on ranged attacks vs it past 30 ft — protects the artillery role). Spent Fire trait (it loses 5 hit points for each Ember Lash and 10 for each Flare) + cold vulnerability + water-dousing = the burn-it-down lever. HP 7d8+14 = 45 (avg 45.5 → 45 within ~1; flat 14 = conMod 2 × 7). Save dex +5 (3+2). Floating: fly 30 hover, walk omitted (renders nothing, per README). Passive 10 = 10 + wisMod 0. Statlint --strict: clean for this id.

FACTS CHANGED: the birds in the forges are Coalcrows, where the page used to say ash-ravens. Heatfluxes give off heat and tend nothing. The Flarestoke now pays hit points for its fire, so it burns itself out in about five rounds, and its challenge rating went from 3 to 2.
