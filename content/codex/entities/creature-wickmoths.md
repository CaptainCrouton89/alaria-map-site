---
id: "creature-wickmoths"
name: "Wickmoths"
entityType: creature
blurb: "Blind heat-seeking cave moths of Nykthos that swarm the only warmth in the dark and smother it — even the torch no spell will relight."
banner: https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/creature-wickmoths/banner.webp
tags: ["creature", "swarm", "vermin", "subterranean", "minion"]
weight: footnote
atmosphere: dangerous
role: minion
statblocks:
  - { id: wickmoths-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.5 }
relations:
  - { rel: culture, kind: originatedIn, target: "916", note: "endemic to the lightless, leyline-cancelled Caves of Nykthos — they thrive precisely where Kethic light won't kindle, so a brought flame is the only warmth in their dark and they go for it" }
review:
  aiWritten: false
  action: keep
---
Wickmoths are pale, eyeless cave moths of the Caves of Nykthos that have never seen anything and steer entirely by heat, and a swarm of them goes for the warmest thing in the dark with no more malice than a draft. Mostly that is a living body, and they cluster and bite and are a misery. The danger is the other warm thing they want, which is your flame. A wickmoth swarm that reaches a torch or a lamp packs onto it and smothers it out, and in Nykthos that matters more than it would anywhere else, because the caves sit under a Nilus working that cancels the leylines, and down here no conjured light will kindle and no Kethic flame will catch — the fire you carried in is the only fire you get. They are not the Unmade and they are nothing to do with the void that deadens the place; they are only ordinary vermin that have inherited a dark where nothing magical can crowd them out, and they will take your one torch and leave you to feel your way back out by the wall.

*The last good torch.* A survey crew deep in Nykthos is down to a single guttering brand after a swarm took the rest, the way out is a long crawl of unmarked stone they only half-remember, and the warmth of six frightened bodies is drawing more of the moths every hour — so the dark they leave is the real fight, and the question is whether the crew moves now in the last of the light or waits for a rescue that has to find them blind.

<!-- author-notes -->
GM answers: A footnote swarm-vermin (role: minion, CR 1/2) — the CR 1/2 ballast of the Wave-2 barbell, filling the THIN swarm/vermin niche. Tight footnote treatment: one paragraph, no section headers, plus a single hook (per the length-follows-weight rule). NO residue section (forbidden at footnote tier; a killed swarm is just dead moths). Resolution beat = none.

THE LEVER: the swarm's value is environmental, not its bite — it smothers the party's only light in a place where, per canon, you cannot make more. Caves of Nykthos (916): sunless and LEYLINE-CANCELLED by a Nilus/void working — Kethic (elemental) magic FAILS here, so light-spells and conjured flame won't kindle (the brief confirms this). That turns a CR 1/2 nuisance into a real problem: lose your carried fire and you are blind in unmapped stone. Distinct from the existing cave-flavored entries and stated NOT to be the Unmade (the void-bound remnant that dwells there) — the wickmoths are mundane fauna that thrive BECAUSE nothing magical competes in the dead-magic dark, which is the fresh angle on Nykthos. No cosmological claim beyond the established "Kethic magic is cancelled here"; I assert nothing new about the Nilus working or the Unmarked Stone.

DEDUP: not the cavefly-swarm template flavor (those are a lair-action dressing in the black-dragon block); not corpse cloud (carrion scavengers); not grippet (slab-underside carrion swarm). The blind, heat-steering, light-snuffing behavior in a leyline-dead cave is the distinct hook. "Wickmoths" grep-clean.

EDGE: culture/originatedIn → 916 (verified). One direction; reverse computes.

NAMING-HEAD: -moth, used once, no repeat in the batch; not -jack/-hound/-bound.

STATBLOCK: wickmoths-dnd5e-standard.yaml, CR 1/2, Medium swarm, PB +2, standard Swarm trait + condition-immunity set, blindsight only, the light-snuffing behavior as its one distinguishing trait. Statlint --strict: ok, 0 warnings.
