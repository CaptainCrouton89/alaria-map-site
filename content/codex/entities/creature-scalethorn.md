---
id: "creature-scalethorn"
name: "Scalethorn"
entityType: creature
blurb: "A thornbush that takes root in fallen ash far from any fire, poisons the soil around it, and spreads into the dead ground."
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
Scalethorn is a thornbush that grows in ash. It forms a low tangle of woody grey canes covered in scales, and a crushed cane bleeds a thin grey sap that smells of cold ash. The first stands sprouted in 2500 SD, in the ash that fell when the Yolus seam tore open beneath the Fleimrut Mountains. Its seed has traveled outward on the cinder-winds ever since and takes root wherever enough hot ash settles to sour the soil for other plants. The fire itself can be long out or far away, because Scalethorn needs only the ash.

### How it spreads

A Scalethorn stores ash and leaches it back into the soil around its roots until nothing native will grow there. It then sends runners into the dead ring. A single bush becomes a thicket in a season, and a thicket grows into a wall that nobody can push through, which can turn a footpath into a half-mile detour.

The barbed canes move. They lean and lash slowly toward warmth and weight. When an animal grazes its way into a thicket, the canes close the gap behind it and hold it until it starves, and the plant then feeds on the ash of the carcass. Coalcrows work the edges of a Scalethorn wall for the things caught inside.

### Clearing a stand

Scalethorn will not burn. A torch rouses the canes and dries the sap into a harder, sharper husk. Cold kills a stand, and so does enough water to wash the ash out of the soil. Otherwise someone has to cut the canes and pull every runner before the ground turns. Most farmers along the old ash-roads find out that fire is useless only after a hot, dry wind has dropped fresh seed into a field they meant to keep, and the mistake is expensive.

### Hooks

*The field that turned.* A farm that fed a waystation has been overrun by Scalethorn in a single season, after an ash-wind came off the burnt country. The canes are already across the only road, and burning them back made them worse. The waystation will pay to have the ground reclaimed before it loses the route. The party can kill the stand with cold or water and pull the runners by hand, which is slow work. They can also go upcountry to find whatever keeps putting seed on the wind, and stop it.

<!-- author-notes -->
GM answer / lever: the Scalethorn is the cross-biome cluster's terrain-changer — a CR 1 soldier plant whose live lever is the spread, not the fight. It closes roads, encloses and starves livestock, and resists the obvious answer (fire makes it worse). The table's real problem is reclamation: cold/water/labor, or cutting off the upcountry seed-source. Soldier role: holds and denies a space, restrains with its canes, punishes anyone caught in the thicket. It earns its short body (over a footnote) on the live spread-hook, per the skill's plant-weight rule.

Canon: participatedIn → event-fleimrut-awakening (verified id). The seed-line is framed as a product of the 2500 SD breach — the Yolus seam that tore open and never closed, throwing the ash-plumes the first stands rooted in. This is consistent with event-fleimrut-awakening as the standing fire/leyline breach and with the Cinder Swarms / ash-fall it pours out. An ordinary (fire-adapted) plant — no strand/soul claim. The fire-immunity-via-origin is the canon-coherent reason burning fails.

Cluster cross-ref (food-web, required): names the Coalcrow (F2, works the edges for trapped prey) and the cinder-wind tie to the wider F-cluster (Cinderling motes and Brannvald's burn seed the same ash the Scalethorn needs). Origin named: Fleimrut / Yolus.

DEDUP: distinct from ordinary thornbush/assassin-vine analogs by the ash-soil-souring spread mechanic and the burns-make-it-worse lever; distinct from the forge constructs (a live plant, not made). The self-poisoning, ground-claiming spreader is a thin niche (plant) the batch needed.

NAMING-HEAD: "-scale" (assigned, locked); grep-0 as a creature name (the word appears only in unrelated places/races). Scale (its scaled canes) + thorn. Not -ash, not -slag.

STATBLOCK: scalethorn-dnd5e-standard.yaml, CR 1, PB +2. HP 26 (4d8+8, flat 8 = conMod·N). Thorn Lash +4 (1d8+2 pierce), DC 12 (8+PB+strMod) Str save or restrained. False Appearance + Choking Roots (difficult terrain it extends). Fire resistance (origin). blindsight 30 (eyeless plant), passive 10. Statlint --strict: 0 warnings for this id.
