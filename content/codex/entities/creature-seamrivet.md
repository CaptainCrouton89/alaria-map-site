---
id: "creature-seamrivet"
name: "Seamrivet"
entityType: creature
blurb: "A fist-sized automaton that still rivets cracks in the abandoned Celestial Forges. Swarms of hundreds mistake wounds for seams that need closing."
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
Seamrivets are fist-sized maintenance automata that find cracks in a foundry's iron and rivet them shut. The Vyko built them for the Celestial Forges, the works in the underbelly of the astral islands where they hammered out the stars. The Vyko abandoned the forges an age ago, but nobody ordered the Seamrivets to stop. They still crawl through the dark, checking the joins of cooling-troughs and casting-beds that no longer hold molten metal, and they drive a fresh rivet wherever they find a fault.

### Working in swarms

Seamrivets are never found one at a time. The Vyko cast hundreds of them for each foundry-floor, small bright machines that crawled over the casting-beds between pours and kept the iron whole. Centuries of wear have thinned their numbers, but a great many are still working.

A single Seamrivet is a nuisance. It will drive its rivet into a boot or a pack as readily as into a wall-seam, and the wound is small. A whole floor's worth is dangerous, because Seamrivets converge on any fault they detect, and they mistake a wound on a living body for a seam that needs closing. Once someone is bleeding, the rest of the swarm comes to rivet the wound shut.

The Fornace, the great mechanism that still wakes the dead foundry, also puts them to work. When it musters its machines for some forgotten task, the Seamrivets go out first, ahead of the haulers and the heavier frames, and mend whatever the work has cracked.

### Getting past them

A salvage crew can stand among a few Seamrivets and lose nothing but time. Fighting a full swarm is a mistake. The machines repair each other faster than a blade can break them, so the fight goes on until the crew leaves or is overwhelmed.

The way to stop a swarm is the stand-down cant, the spoken command that shut down the foundry's machines at the end of each shift. The haulers obey it too. The Slagwards on the doors do not, and getting past one takes its own counter-sign or a maker's mark. The stand-down cant has been forgotten since the Vyko left, so a crew that wants to use it has to recover it first.

### Hooks

*The seam that should not close.* A salvage crew has spent three days cutting into a sealed casting-bed. Every night a swarm of Seamrivets comes out of the dark and rivets the cut closed, faster than the crew can open it. The crew wants the swarm gone. Walling it out is the cheap answer and leaves the cause in place. To end the repairs for good, someone has to learn why a hundred Seamrivets are assigned to that one bed. Something is sealed beneath it, and the forge's old orders still say it must be kept whole.

<!-- author-notes -->
GM answers (mysteries-must-have-answers): the casting-bed in the hook reads as a "fault that wants closing" because the great mechanism (Batch A1, the forge-lord that still wakes the foundry) has flagged it as an active work-site — there is something sealed beneath it the old workflow still treats as in-progress. The Seamrivets are only executing the flag; the answer to "why this bed" lives one rung up, with A1 and the overseer-logic (Tallygauge, my B5). The stand-down cant is the same end-of-shift command the Haulbillet answers to. A Slagward needs its own counter-sign or a maker's mark.

CANON: maintenance construct of the Celestial Forges — the abandoned Vyko star-forges in the underbelly of the astral islands (plane-celestial-forges, verified). No cosmological claim beyond "the Vyko hammered out the stars," matching the plane's blurb and the slagward precedent. A construct carries no death-strand; I make no soul/haunt claim, so the "not undead" disclaimer is skipped entirely (rotated off — it would be filler here).

DEDUP: distinct from slagward (a lone CR8 door-sentry rooted to one threshold) and the heavier working stock — this is a fist-sized maintenance minion that mends, dangerous only in number. Closest in-corpus is the swarm idiom generally; the new thing is a repair-swarm whose mending makes a fight un-winnable by attrition (find the stand-down, not a weapon). Within Batch B it is the working-stock floor: it mends the haulers (Haulbillet) and the malform (Maulclinker) alike, goes out ahead when A1 musters the foundry, and is routed by the overseer (Tallygauge).

EDGE: cosmology/inhabits → plane-celestial-forges (verified). One direction. Prose names the Vyko and the foundry for auto-link; no second edge.

NAMING-HEAD: head -rivet (locked, B1). Grep-clean: no creature NAME ends in -rivet on disk (substring hits were ironclag/nullcraw/vowslate/the-distraint body text, not names). Prefix "Seam-" for the seam-mending function.

STATBLOCK: seamrivet-dnd5e-standard, CR 1/2, PB +2. Minion kit: low HP (5d4+5=17, flat 5 = conMod 1 × 5), Rivet-Driver melee (+4 = dex 2 + PB 2), Work in Number (mob advantage), Mending Mandate (heals 1d6+1 to constructs, the attrition lever). No perception skill, passive 10 = 10 + wisMod 0. Statlint --strict: clean for this id.

REWRITE NOTES: the blurb said "palm-sized" while the body and these notes said "fist-sized"; the blurb now says fist-sized. The "great mechanism" (A1) is now named in the body as the Fornace, matching creature-fornace and creature-cogdrudge.
