---
id: "creature-scalethorn"
name: "Scalethorn"
entityType: creature
blurb: "A burnt-seed thornbush that roots in cinder-fall far from any fire, drinks ash, and chokes living ground into more of itself."
tags: ["creature", "plant", "fire", "ash", "soldier"]
weight: standard
atmosphere: nature
role: soldier
statblocks:
  - { id: scalethorn-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
relations:
  - { rel: history, kind: participatedIn, target: "event-fleimrut-awakening", note: "the Scalethorn seed-line first sprouted in the ash-plumes thrown up when the Yolus seam tore open in 2500 SD; every stand since has spread on the cinder-winds that breach has never stopped feeding" }
review:
  aiWritten: false
  action: keep
---
Scalethorn grows as a low scaled tangle of grey woody canes, a thornbush born in burnt ground and able to make more burnt ground around itself. Its first stands sprouted in the ash that fell when the Yolus seam tore open over Fleimrut, and it has ridden the cinder-winds outward ever since, taking root wherever enough hot ash settles to sour the soil against everything else. Crush a cane and it bleeds a thin grey sap that smells of cold ash. The fire that made it can pass on. The ground fire leaves behind is enough.

### How it spreads

A Scalethorn poisons the dirt around itself, leaching the ash it stores back into the soil until nothing native will grow there, and into that dead ring it sends runners. A single bush becomes a thicket in a season and a thicket becomes an impassable scaled wall that turns a footpath into a half-mile detour. The canes are barbed and they move — slowly, but they move, leaning and lashing toward warmth and weight, and a thicket will close a gap behind a grazing animal and hold it until it starves, then feed on the ash of its own slow kill. Coalcrows know this and work the edges of a Scalethorn wall for the things caught inside it.

It will not burn. Fire is what it is bred from; a torch only wakes the canes and dries the sap to a harder, sharper husk. What kills a stand is cold, water enough to wash the ash out of the soil, or the labor of cutting and pulling every runner before the ground turns. Most farmers along the old ash-roads learn this the expensive way, after a hot dry wind drops a fresh seeding into a field they meant to keep.

### Hooks

*The field that turned.* A holding that fed a waystation has gone to Scalethorn in a single season after an ash-wind came off the burnt country, and the canes are already across the only road. Burning it back made it worse. The waystation will pay to have the ground reclaimed before it loses the route, which means cold, water, and the slow work of pulling runners — or finding and stopping whatever keeps seeding the wind from upcountry.

<!-- author-notes -->
GM answer / lever: the Scalethorn is the cross-biome cluster's terrain-changer — a CR 1 soldier plant whose live lever is the spread, not the fight. It closes roads, encloses and starves livestock, and resists the obvious answer (fire makes it worse). The table's real problem is reclamation: cold/water/labor, or cutting off the upcountry seed-source. Soldier role: holds and denies a space, restrains with its canes, punishes anyone caught in the thicket. It earns its short body (over a footnote) on the live spread-hook, per the skill's plant-weight rule.

Canon: participatedIn → event-fleimrut-awakening (verified id). The seed-line is framed as a product of the 2500 SD breach — the Yolus seam that tore open and never closed, throwing the ash-plumes the first stands rooted in. This is consistent with event-fleimrut-awakening as the standing fire/leyline breach and with the Cinder Swarms / ash-fall it pours out. An ordinary (fire-adapted) plant — no strand/soul claim. The fire-immunity-via-origin is the canon-coherent reason burning fails.

Cluster cross-ref (food-web, required): names the Coalcrow (F2, works the edges for trapped prey) and the cinder-wind tie to the wider F-cluster (Cinderling motes and Brannvald's burn seed the same ash the Scalethorn needs). Origin named: Fleimrut / Yolus.

DEDUP: distinct from ordinary thornbush/assassin-vine analogs by the ash-soil-souring spread mechanic and the burns-make-it-worse lever; distinct from the forge constructs (a live plant, not made). The self-poisoning, ground-claiming spreader is a thin niche (plant) the batch needed.

NAMING-HEAD: "-scale" (assigned, locked); grep-0 as a creature name (the word appears only in unrelated places/races). Scale (its scaled canes) + thorn. Not -ash, not -slag.

STATBLOCK: scalethorn-dnd5e-standard.yaml, CR 1, PB +2. HP 26 (4d8+8, flat 8 = conMod·N). Thorn Lash +4 (1d8+2 pierce), DC 12 (8+PB+strMod) Str save or restrained. False Appearance + Choking Roots (difficult terrain it extends). Fire resistance (origin). blindsight 30 (eyeless plant), passive 10. Statlint --strict: 0 warnings for this id.
