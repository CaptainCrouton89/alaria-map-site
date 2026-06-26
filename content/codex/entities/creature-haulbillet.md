---
id: "creature-haulbillet"
name: "Haulbillet"
entityType: creature
blurb: "A loader-automaton of the dead Celestial Forges that still walks one ingot down a cold supply line and crushes flat whatever stands in the route."
tags: ["creature", "construct", "astral", "soldier"]
weight: standard
atmosphere: ancient
role: soldier
statblocks:
  - { id: haulbillet-dnd5e-standard, system: dnd5e, label: "Standard", cr: 4 }
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-celestial-forges", note: "a stock-hauling automaton the Vyko cast to feed the star-forges; abandoned mid-shift, it still walks its assigned route between a casting-bed and a store that no longer takes deliveries" }
review:
  aiWritten: false
  action: keep
---
A Haulbillet is a loader the star-smiths built to carry metal stock from the store to the casting-beds, and it is still carrying it, one route, one ingot, an age after the last pour went cold. It is a thing the height and breadth of a war-horse, cast in grey forge-iron with a flat cradle of a back and two arms made for lifting nothing lighter than a man, and locked in those arms is a single bar of star-stock it picked up at the store and has been walking toward a casting-bed ever since. The bed is cold. The bar will never be poured. The Haulbillet does not carry the bar because anyone needs it carried; it carries the bar because the order to carry it was never cancelled, and so it walks the route, sets the bar down at the cold bed, walks back for the next, and finds the next, and walks again.

### The route is the whole of it

A Haulbillet has one route and will not leave it. It traces a fixed line through the foundry between the store it loads from and the bed it feeds, and that line is the entire geography of its mind. Stand off the route and it passes you without a glance, an iron draft-animal on an errand it cannot finish, intent on nothing but the next bar. Stand on the route and you are a blockage. It does not hate you and it does not fear you and it will not go around you, because going around is a deviation and the order has no clause for deviation; it lowers its shoulder and walks through, and a thing that can walk an ingot of star-stock through a stone partition walks a man through without slowing. Crews who work the dead foundry learn the routes first and the rest second. A mapped route is a safe floor on either side of a lane you do not stand in; an unmapped one is the reason a scout did not come back.

The great mechanism that still wakes the foundry runs the Haulbillets as its heavy stock — they move the weight its forgotten work would have needed moved — and where they pass, the small mending automata follow to close what the load has cracked. Put a Haulbillet down in its lane and it comes apart like any spent construct, the bar dropping from dead arms; the trouble is rarely the one in front of you and usually the route behind it, which another will be walking before the season turns.

### Hooks

*The lane through the vault.* A salvage consortium has found that the only standing path into a sealed store-vault runs straight down a Haulbillet's route, and the loader will not yield the lane — it has killed two of their people who tried to cross while it was loaded. They want it stopped without bringing the partition down. The lever is the route itself: divert it, block the store end so the loop has nowhere to go, or find the foundry's old stand-down cant. Trading bodies with a thing built to walk through bodies is the worst answer.

<!-- author-notes -->
GM answers (mysteries-must-have-answers): the route's two endpoints (a store, a casting-bed) are fixed in the Haulbillet's order; the GM lever is that the loop can be broken non-violently by blocking the store end (no stock to lift = the loop stalls) or by the foundry's shift's-end stand-down cant. The deeper "why this store-vault is sealed" answer chains up to the great mechanism (Batch A1) and its overseer-logic (my Tallygauge), same as the rest of the working stock.

CANON: stock-hauling construct of the abandoned Vyko star-forges (plane-celestial-forges, verified). Consistent with the slagward/plane precedent; no new cosmology beyond "the Vyko hammered out the stars" and "cast in forge-iron." Construct = no death-strand; no soul/haunt claim, so the "not undead" disclaimer is skipped (rotated off this entry).

DEDUP: distinct from slagward (a stationary door-sentry) and Pylonarch (a gate-warden that commands a host) — the Haulbillet is mobile, mindless of intruders unless they stand in its lane, and its threat is positional (own no ground; control a moving line). The "won't leave its task" idiom is shared by the abandoned-construct genre and used once here, expressed through a moving route with no held threshold. Within Batch B: it is the heavy working stock the Seamrivets follow and mend; A1 musters it; the Tallygauge routes it.

EDGE: cosmology/inhabits → plane-celestial-forges (verified). One direction. Prose names the Vyko and the foundry; no second edge.

NAMING-HEAD: head -billet (locked, B2; a billet = a bar of metal stock, exactly its load). Grep-clean: 0 prior creature names end in -billet.

STATBLOCK: haulbillet-dnd5e-standard, CR 4, PB +2. Soldier kit: Ingot-Slam (+6 = str 4 + PB 2; 2d8+4 avg 13) with forced push along route, Clear the Route trample (DC 14 = 8 + PB 2 + str 4), Hold the Lane reaction (punishes crossing the lane), Runs the Line trait (positional fiction). HP 8d10+24 = 68 (flat 24 = conMod 3 × 8). Saves str +6 (4+2), con +5 (3+2). Athletics +6 (str 4 + PB 2). Passive 10 = 10 + wisMod 0. Statlint --strict: clean for this id.
