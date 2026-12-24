---
id: "creature-wayrefrain"
name: "Wayrefrain"
entityType: creature
blurb: "A melody-wraith of the bog's loosed song that drifts between fen and highland, luring travelers off the road in the half-tune of their own home."
tags: ["creature", "cross-biome", "gaeic-melodies", "haunt", "lurker"]
weight: standard
atmosphere: cursed
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "it is a scrap of the creation-echo that slipped a singer's mouth half-learned and never died, folding back on itself until it held a course and a hunger" }
  - { rel: culture, kind: originatedIn, target: "993", note: "came loose on the long road out of Plenjorn, where the gaeic song is sung thickest and a half-caught phrase has the most to feed on" }
  - { rel: culture, kind: inhabits, target: "2604", note: "drifts the passes and bog-edges between the fens and the Wurn Mountains, haunting the worst stretches where the country does its killing for it" }
role: lurker
statblocks:
  - { id: wayrefrain-dnd5e-standard, system: dnd5e, label: "Standard", cr: 6 }
review:
  aiWritten: false
  action: keep
---
A wayrefrain is a fragment of the bog's old song that came loose from any throat and learned to travel, a melody-wraith that drifts the road between the low fens and the high country and never settles anywhere long. It is sound that forgot it needed a singer. You hear it before you see it, and by the time you see it you have already begun walking the wrong way.

### The phrase that walks
What a wayrefrain is made of is a real scrap of the gaeic song, the creation-echo a bard catches by ear and lets go — except this scrap was never let go. It slipped a singer's mouth somewhere on the long road out of Plenjorn, half-learned and a little wrong, and instead of dying on the air it kept going, folding back on itself until it had enough shape to hold a course and a hunger. A spirit-warrior who comes to lay it finds nothing to lay. No necromancer's hand made it, and no rite of turning so much as stirs it, because the thing on the road was never a person and carries no strand to bind or break. It is a phrase, repeating, that has worn a faint shining shape into the dusk where it passes: a smear of pale light at the edge of sight, gone when you fix on it, back the moment you look away.

### How it takes the road
The wayrefrain hunts the way a tune lodges in the head. It sings, low and from a little off the path, a few bars any traveler half-recognizes as the work-song or the lullaby of their own home country, because the melody it carries is the root those songs all grew from. The listener turns toward it and walks. It moves off, and they follow, off the trade-road and into the broken ground where the wet country and the high country meet — the same passes a scarpfall sleeps above, the same bog-edges that drown the unwary in the dark. It kills at one remove. It leads, the way the echomoss of the deep forest leads its listeners astray, and lets the country do the killing, and what it feeds on is the resonance a frightened or dying creature throws off. A wayrefrain that has fed well shines brighter and sings truer. The pale shape is hard to hit, and ordinary blades do less harm than enchanted ones. It never tires of following a traveler. The road-wise carry their own loud song to march to, and they keep to the middle of the way, and they do not answer the bars that come drifting in from the dark off the verge.

### Hooks
*The familiar tune.* A trade road through a pass in the Wurn Mountains has begun swallowing travelers who set out in company and arrive one short, the survivors all telling the same story — a song from home, just off the trail, and a friend who stepped aside to find the singer and was gone before anyone thought to follow. The Stone Men who hold the pass and collect its tolls want it stopped before the trading season fills the road. Hunters who are deaf or who plug their ears cannot be lured off the trail.

*Whose voice it learned.* A grieving widow on the Plenjorn margin swears she hears her drowned husband's marsh-song calling her up the river-path at dusk, and her family has begun tying her to the bed at night. The song is real and it is not her husband — a wayrefrain came off the deep fen carrying the work-tune half the river-folk sing, and it has fixed on a house full of people who know it. Drawing it off means giving it someone louder to follow.

*The thing the maps don't mark.* A trade-house wants to know why one branch of a perfectly good cross-country road costs more in lost muleteers every year than the longer way around, and the answer is a wayrefrain that has worked that stretch for a decade, fattening on the dying it leads into the bog-edge below the switchbacks. Closing the road loses the house its fastest route. Clearing the wraith means finding a thing that is only ever a sound until it is too late to matter.

<!-- author-notes -->
WHAT IT IS / NICHE. A CR 6 lurker bound-haunt, standard weight — the batch's song-echo wraith, a melody that crosses biomes and never settles. Mobility/propagation hook (theme): it carries the gaeic song out of the bog and works it as a lure on the roads between fen and highland. Lurker mechanics: ambush by lure (Luring Refrain charm draws victims off safe ground), Flicker (it can't be pinned by sight), feeds on the resonance of the dying it leads into hazard.

NOT GENERIC UNDEAD (wave canon + skill rule). The "no necromancer made it / turning does nothing" hygiene is stated ONCE, mid-body (not the opener), and varied in wording ("finds nothing to lay … no rite of turning so much as stirs it … carries no strand to bind or break"). Canon basis (world-systems-invariants.md, first-death.md): three-strand death — a person leaves soul/shadow/spirit. The wayrefrain was NEVER a person; it is a loosed song-mechanism (a gaeic phrase that slipped a singer), so it has no strand at all, which is exactly why turning/laying does nothing. This is a song-mechanism gone wrong, not a daemon prayer and not a stalled soul. No Malstaris home; corruption/looseness as vector, not biome.

CANON. magic-gaeic-melodies.md: lingering echo of Gaea's creation-song, a learned Kethic-residue craft; bards catch the echo by ear and let it go. The wayrefrain is the case where a half-caught phrase did NOT die on the air. Works the perceptual register (the same the echomoss works) — luring by replaying a tune the hearer's home-country songs descend from.

CROSS-REFERENCE / DEDUP. echomoss (creature-echomoss) is named in PROSE as the nearest kin (also a gaeic perceptual-register lure that leads victims into a deadly place rather than killing directly). I did NOT author a creature-to-creature edge: the available edge kinds (entity-relations.md) have no clean "akin/memory-echo" relation, and inventing one fails the build lint — so the link lives in prose, the way belwether references the coronach. Distinction held positively, not as a contrast section: the echomoss is a rooted moss of one forest reading a griever's specific dead name; the wayrefrain is a MOBILE bodiless phrase crossing biomes, luring with a shared home-country tune, not a personal name — different scope, mobility, and mechanism. memorydrain (creature-memorydrain, ocean wreck-feeder) was considered as the other memory-echo cousin but is too distant in biome/mechanism to name; left unlinked.

FOOD-WEB. Haunts the track of the vagrantcoppice (F5) and the worst passes the rovebramble (F3) and roampollen (F2) also cross; leads prey into the country a scarpfall (creature-scarpfall) sleeps above and the bog-edges below the heights. Came off the gaeic song sung thickest on the Plenjorn margins (the W12 seed-singers' country) — kept to prose.

RESOLUTION (beat = none). Not killing-futile (i): it can be driven off or starved, and the lever is its bodilessness/concealment plus the cost of closing the road, not the futility of destroying it. Not ii/iii/iv.

EDGES (3, one-direction; swamp pin + highland pin): attunedTo magic-gaeic-melodies (the loosed phrase — primary), originatedIn "993" Plenjorn, inhabits "2604" Wurn Mountains. All verified.

VOICE: definitional opening, no boldface, straight quotes, no "not X but Y", no rule-of-three, hard burstiness. Section order open / The phrase that walks / How it takes the road / Hooks — distinct from siblings; closer on the road-wise practical defense, not on a residue.

NAME: "wayrefrain" = way (the road it haunts) + refrain (a repeating musical phrase; head -refrain, assigned; grep-clean — no -refrain creature). Slug clean.

Changed fact: the highland is the Wurn Mountains (2604), 306.2 miles southeast of Plenjorn on the same continent. The page used to name the Steadfast Mountains (350), which are on another continent.
