---
id: "creature-haulbillet"
name: "Haulbillet"
entityType: creature
blurb: "A loader-automaton that still carries ingots along one fixed route through the dead Celestial Forges and walks straight through anything standing in its way."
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
A Haulbillet is a loader that the Vyko, the astral elves who made the stars, built to carry metal from the store to the casting-beds of the Celestial Forges. The last pour went cold an age ago and the Vyko left, but nobody cancelled the loader's order. It picks up a bar of star-stock at the store, carries it to a cold casting-bed where it will never be poured, sets it down, and walks back for the next one.

The machine is as tall and as broad as a war-horse and cast in grey forge-iron. Its back is a flat cradle for cargo. Its two arms were made to lift loads at least as heavy as a man, and on the way to the bed they are locked around a single ingot.

### The route

Each Haulbillet walks one fixed line through the foundry, between the store it loads from and the bed it feeds, and it never leaves that line. It ignores anyone standing clear of the route, even a few steps away.

Anyone standing on the route is an obstruction. The loader feels no anger or fear, and its order makes no allowance for going around things, so it lowers its shoulder and keeps walking. It can carry an ingot through a stone partition, and a person does not slow it down.

Crews who work the dead foundry map the loaders' routes before anything else. Once a route is marked, the floor on either side is safe from that loader. Scouts have died by walking into a lane nobody had mapped.

### The rest of the foundry

A great mechanism still wakes the foundry and uses the Haulbillets to move its heavy stock, for work whose purpose has been forgotten. Small mending automata called [[creature-seamrivet|Seamrivets]] follow the loaders and close the cracks their weight leaves in the iron.

A destroyed Haulbillet falls apart like any other broken construct and drops its bar. That clears the route only for a while, because another loader will be walking it before the season turns.

### Hooks

*The lane through the vault.* A salvage consortium has found a sealed store-vault, and the only path to it still standing runs straight down a Haulbillet's route. The loader has already killed two of their people who tried to cross while it was carrying a bar. The consortium wants it stopped without bringing down the stone partition there. Fighting it in its own lane is the most dangerous way to do that. The party could instead find a way to divert the route, or block off the store end so the loader cannot complete its loop. They could also search the foundry for the lost stand-down cant, the spoken command that once stopped the machines at the end of a shift.

<!-- author-notes -->
GM answers (mysteries-must-have-answers): the route's two endpoints (a store, a casting-bed) are fixed in the Haulbillet's order; the GM lever is that the loop can be broken non-violently by blocking the store end (no stock to lift = the loop stalls) or by the foundry's shift's-end stand-down cant. The deeper "why this store-vault is sealed" answer chains up to the great mechanism (Batch A1) and its overseer-logic (my Tallygauge), same as the rest of the working stock.

CANON: stock-hauling construct of the abandoned Vyko star-forges (plane-celestial-forges, verified). Consistent with the slagward/plane precedent; no new cosmology beyond "the Vyko hammered out the stars" and "cast in forge-iron." Construct = no death-strand; no soul/haunt claim, so the "not undead" disclaimer is skipped (rotated off this entry).

DEDUP: distinct from slagward (a stationary door-sentry) and Pylonarch (a gate-warden that commands a host) — the Haulbillet is mobile, mindless of intruders unless they stand in its lane, and its threat is positional (own no ground; control a moving line). The "won't leave its task" idiom is shared by the abandoned-construct genre and used once here, expressed through a moving route with no held threshold. Within Batch B: it is the heavy working stock the Seamrivets follow and mend; A1 musters it; the Tallygauge routes it.

EDGE: cosmology/inhabits → plane-celestial-forges (verified). One direction. Prose names the Vyko and the foundry; no second edge.

NAMING-HEAD: head -billet (locked, B2; a billet = a bar of metal stock, exactly its load). Grep-clean: 0 prior creature names end in -billet.

STATBLOCK: haulbillet-dnd5e-standard, CR 4, PB +2. Soldier kit: Ingot-Slam (+6 = str 4 + PB 2; 2d8+4 avg 13) with forced push along route, Clear the Route trample (DC 14 = 8 + PB 2 + str 4), Hold the Lane reaction (punishes crossing the lane), Runs the Line trait (positional fiction). HP 8d10+24 = 68 (flat 24 = conMod 3 × 8). Saves str +6 (4+2), con +5 (3+2). Athletics +6 (str 4 + PB 2). Passive 10 = 10 + wisMod 0. Statlint --strict: clean for this id.
