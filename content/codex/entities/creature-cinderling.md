---
id: "creature-cinderling"
name: "Cinderling"
entityType: creature
blurb: "A fistful of live forge-ash that the wind keeps warm and roughly shaped, drifting wherever the heat off the Celestial Forges still reaches."
tags: ["creature", "elemental", "fire", "ash", "minion"]
weight: standard
atmosphere: dangerous
role: minion
statblocks:
  - { id: cinderling-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.5 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-fire", note: "a mote of unspent forge-fire riding the Yolus current; it holds its heat only as long as the fire leyline feeds the wind that carries it, and goes cold and dead where that wind fails" }
review:
  aiWritten: false
  action: keep
---
Cinderlings are fist-sized clots of live ash off the star-forges, held roughly together by fire-wind and carried on the Yolus current until they touch something that will burn. They ride the ash-plumes far past the Celestial Forges, settling on roofs, hayricks, dry coats, and the underside of wagon canvas wherever the warm wind reaches. A settled Cinderling smolders against its landing place while its core stays hot. Wet it, or carry it past the warm wind into still cold air, and it gutters out in a breath and falls as ordinary grey ash; the bigger ones travel in the wake of a Brannvald, the wandering forge-fire that sheds them by the thousand and leaves a corridor of these motes burning quietly behind it.

<!-- author-notes -->
GM answer / lever: a Cinderling is the bestiary's smallest cross-biome fire hazard — a CR 1/2 minion that turns "the wind off the burnt country is warm today" into a slow-arson clock on a thatch village, a grain store, or a sleeping camp. The live lever is the douse: water, or moving it past the edge of the fire-wind into cold still air, kills it in one round, so the table's problem is volume and ignition, not a fight. It is a wild-elemental mote, not a swarm-statblock and not undead — no soul, nothing to turn; stated once in author-notes, kept out of the body.

Canon: attunedTo → magic-fire (verified id). Frames the Cinderling as unspent Yolus forge-fire riding the fire leyline's wind, consistent with the Magic invariant (fire = Kethic/Yolus elemental current) and with the Celestial Forges as the abandoned Vyko star-forges whose heat-plumes carry it outward. No claim about the stars' forging beyond "off the star-forges." Death-residue: deliberately none — it falls as ordinary ash (one clause), per the skill's default-skip rule for footnote minions.

Cluster cross-ref: names Brannvald (F5, the apex storm that sheds Cinderlings) — food-web linkage required for the batch. Cinderlings are the motes the larger F-cluster travels with.

DEDUP: distinct from emberwick (a forge-servitor construct), from cindertongs/forgestoker (forge constructs), and from any fire elemental proper — the Cinderling is sub-elemental debris, a single hot mote with a death-douse, not a willed elemental. The "rides in a Brannvald's wake" niche is the new thing; it is the prey-base/ambient-hazard tier of the cross-biome cluster.

NAMING-HEAD: "-cinderling" (assigned, locked); grep-0 across entities. Cinder + diminutive -ling, fitting a single hot mote. Not -ash (avoided), not -slag (capped).

STATBLOCK: cinderling-dnd5e-standard.yaml, CR 1/2, PB +2. Minion kit: one weak Searing Touch, Ignite trait (sets flammables alight), Death Flare burst on 0 HP (DC 11 = 8+PB+conMod), cold vulnerability as the douse-lever, walk 0 / fly hover for a drifting mote. Statlint --strict: 0 warnings for this id.
