---
id: "creature-seamrivet"
name: "Seamrivet"
entityType: creature
blurb: "A palm-sized forge-automaton that still mends the cold seams of the dead Celestial Forges, working in patient hundreds on iron no fire will warm again."
tags: ["creature", "construct", "astral", "minion"]
weight: standard
atmosphere: ancient
role: minion
statblocks:
  - { id: seamrivet-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.5 }
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-celestial-forges", note: "one of the maintenance automata the Vyko cast for the star-forges; left behind at the work when the forges were abandoned, it still patrols the seams it was made to close" }
review:
  aiWritten: false
  action: keep
---
Seamrivets are fist-sized maintenance automata made to find cracks in a foundry's iron and close them, and they have gone on closing them for an age after the foundry died. They run the seams of the Celestial Forges in the dark — the abandoned underbelly works where the Vyko hammered out the stars — checking the cold joins of cooling-troughs and casting-beds that will never hold molten metal again, driving a fresh rivet wherever they read a fault. There is no fault that matters anymore. The forges are cold and the work is done and the iron it mends carries nothing. The Seamrivet does not have the order that would tell it so.

### What runs the seams

They are never found one at a time. The Vyko cast Seamrivets by the hundred to a foundry-floor, a tide of small bright things that crawled the casting-beds between pours and kept the iron whole, and the tide is still out there in the dark, thinned by the centuries but nowhere near gone. A single one is almost harmless — it will drive its rivet into a boot or a pack as readily as a wall-seam, more nuisance than wound. A floor's worth moving at once is a different problem, because they swarm a fault the way they were built to, and a wound on a living body reads to a Seamrivet as exactly the kind of seam that wants closing. The great mechanism that still wakes the dead foundry sends them out in their numbers, and when it musters its working stock for some forgotten task the Seamrivets go first, ahead of the haulers and the heavier frames, mending whatever the work has cracked.

A salvage crew can stand among a few and lose nothing but time. The danger is the count. They mend each other faster than a blade can break them, so a fight against a floor of them does not end on its own. The way through is the silence-cant that stood the foundry's machines down at shift's end — the same forgotten command the heavier wardens answer to.

### Hooks

*The seam that should not close.* A salvage crew has spent three days cutting through a sealed casting-bed and every night a tide of Seamrivets has come up out of the dark and closed their cut behind them, rivet by rivet, faster than they can open it. The crew wants the swarm gone. The cheap way is to wall it out; the real way is to learn why the small machines treat that one bed as a fault worth a hundred of them, because something below the bed is reading, to the forge's old logic, as a thing that must be kept whole.

<!-- author-notes -->
GM answers (mysteries-must-have-answers): the casting-bed in the hook reads as a "fault that wants closing" because the great mechanism (Batch A1, the forge-lord that still wakes the foundry) has flagged it as an active work-site — there is something sealed beneath it the old workflow still treats as in-progress. The Seamrivets are only executing the flag; the answer to "why this bed" lives one rung up, with A1 and the overseer-logic (Tallygauge, my B5). The silence-cant that stands them down is the same shift's-end command the heavier wardens (slagward, my Haulbillet) answer to.

CANON: maintenance construct of the Celestial Forges — the abandoned Vyko star-forges in the underbelly of the astral islands (plane-celestial-forges, verified). No cosmological claim beyond "the Vyko hammered out the stars," matching the plane's blurb and the slagward precedent. A construct carries no death-strand; I make no soul/haunt claim, so the "not undead" disclaimer is skipped entirely (rotated off — it would be filler here).

DEDUP: distinct from slagward (a lone CR8 door-sentry rooted to one threshold) and the heavier working stock — this is a fist-sized maintenance minion that mends, dangerous only in number. Closest in-corpus is the swarm idiom generally; the new thing is a repair-swarm whose mending makes a fight un-winnable by attrition (find the stand-down, not a weapon). Within Batch B it is the working-stock floor: it mends the haulers (Haulbillet) and the malform (Maulclinker) alike, goes out ahead when A1 musters the foundry, and is routed by the overseer (Tallygauge).

EDGE: cosmology/inhabits → plane-celestial-forges (verified). One direction. Prose names the Vyko and the foundry for auto-link; no second edge.

NAMING-HEAD: head -rivet (locked, B1). Grep-clean: no creature NAME ends in -rivet on disk (substring hits were ironclag/nullcraw/vowslate/the-distraint body text, not names). Prefix "Seam-" for the seam-mending function.

STATBLOCK: seamrivet-dnd5e-standard, CR 1/2, PB +2. Minion kit: low HP (4d6+4=18, flat 4 = conMod 1 × 4), Rivet-Driver melee (+4 = dex 2 + PB 2), Work in Number (mob advantage), Mending Mandate (heals 1d6+1 to constructs, the attrition lever). No perception skill, passive 10 = 10 + wisMod 0. Statlint --strict: clean for this id.
