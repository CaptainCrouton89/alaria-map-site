---
id: "creature-wanderseed"
name: "Wanderseed"
entityType: creature
blurb: "A wind-borne spore-mote that rides out of the swamp carrying a scrap of the bog's gaeic song, and feeds nearly everything from marsh to mountain."
tags: ["creature", "cross-biome", "plant", "gaeic-melodies", "prey"]
weight: footnote
atmosphere: nature
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "each mote is grown around one scrap of the creation-echo and hums it faintly wherever it lands, the smallest carrier of the bog's song" }
  - { rel: culture, kind: originatedIn, target: "993", note: "lifts off the Plenjorn fens on the first hard dry-season gale, shed ahead of the great walking spreads" }
  - { rel: culture, kind: inhabits, target: "2604", note: "the wind carries the motes up onto the slopes of the Wurn Mountains, where the highland flocks crop them and the rare survivor seeds a gaeic taint far from any water" }
role: minion
statblocks:
  - { id: wanderseed-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.5 }
review:
  aiWritten: false
  action: keep
---
A wanderseed is a single barbed spore-mote that rides the wind out of the Plenjorn fens carrying a scrap of the bog's old song, and it is food for nearly everything between the marsh and the heights. No larger than thistle-down with a hard seed knotted at its center, it hums a faint creation-echo wherever it settles and tries to root, and almost always fails — spore-finches take them off the wet grass, the sheep and goats of the Wurn Mountains crop them by the mouthful, and frost kills the rest. The few that catch in good ground throw up a season of barbed sprout and a thin gaeic hum, which is how a swamp's taint turns up in highland pasture that has never seen standing water. They are the drift-fall of the great walking thickets, scattered ahead to test the country.

<!-- author-notes -->
WHAT IT IS / NICHE. A CR 0.5 minion, footnote weight — the batch's prey-base mote, the smallest unit of the cross-biome botanical spread. Fills the prey/spore-traveler niche directly: it is the thing that gets eaten, and the propagation vector that lets the swamp's gaeic taint reach country with no swamp. No headers, no residue section (forbidden on footnote; the honest residue is "it is eaten or it dies," stated implicitly). 2–4 tight sentences per the length kernel.

CANON. magic-gaeic-melodies.md: the lingering echo of Gaea's creation-song, reverberating in living things she made; a learned Kethic-residue craft. The wanderseed carries a literal scrap of that echo — the song made portable. No new cosmology. Not Faesong (Melera) — kept strictly gaeic.

FOOD-WEB (within batch + existing fauna): the wanderseed is the drift-fall of the vagrantcoppice (F5, this batch — the great walking thicket that sheds it ahead of itself); rovebrambles (F3) break off the wood itself, and roampollen (F2) comes from its blooms or from rotting stands of wanderseed. Eaten by spore-finches (existing fauna, named in prose) and the highland grazing flocks a belwether gathers (creature-belwether). Compared in register to driftthistle (creature-driftthistle), the other wind-sown wanderer — but the driftthistle is a season-owning artillery bloom, the wanderseed a doomed mote; kept distinct by scale, not by a contrast paragraph.

EDGES (3, all one-direction; theme requires reaching a swamp pin AND a highland pin): attunedTo magic-gaeic-melodies (the carried song — primary), originatedIn "993" Plenjorn (where it lifts off), inhabits "2604" Wurn Mountains (where the wind delivers it). Targets all verified on the green list. Cross-biome tag set.

VOICE: definitional opening, no boldface, straight quotes, no "not X but Y", no rule-of-three, burstiness, no headers (footnote).

NAME: "wanderseed" = wander (cross-biome drift) + seed (head -seed, assigned; grep-clean across creature-*.md — no -seed creature). Slug creature-wanderseed clean.

Changed fact: the highland is the Wurn Mountains (2604), 306.2 miles southeast of Plenjorn on the same continent. The page used to name the Steadfast Mountains (350), which are on another continent.
