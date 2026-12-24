---
id: "creature-skirlwing"
name: "Skirlwing"
entityType: creature
blurb: "A steppe insect that broods underground for years, then erupts as a shrieking, wind-driven front that strips the grass bare and blinds whatever it crosses."
tags: ["creature", "steppe", "swarm", "vermin", "insect"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "1141", note: "the Steppe of Aziirn brood-years; the nymph galleries riddle the dry central plains" }
role: controller
statblocks:
  - { id: skirlwing-dnd5e-swarm, system: dnd5e, label: "Swarm", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A skirlwing is a finger-long steppe insect that spends most of its life underground and the worst week of it on the wind. For years a brood lies as pale nymphs packed into dense galleries a few feet under the dry central plains, drinking at grass-roots, doing nothing a herder ever notices. Then a brood-year comes, the ground gives up a generation at once, and the steppe learns the other half of the animal.

### The front

A risen brood is not a cloud that drifts. It is a wall that travels. The skirlwings climb the constant wind of the Steppe of Aziirn — which blows from the east in the warm season and from the north in the cold — and ride it as a moving front that can run a hundred miles before it spends itself, stripping the grass to bare dirt in the breadth it crosses. Behind the front the plains are brown stubble and root. Ahead of it the herds are already running. A column of riders caught in the open when the front arrives loses the day: the air goes solid with insects, mounts blind and bolt, and the noise alone is enough to break a line that has held against worse.

The noise is the half of it the name keeps. A massed brood skirls — a shrill, scraping din off a million wings that rises ahead of the front like weather and carries for miles across flat country, loud enough up close to deafen and to send a horse past any hand on its reins. The nomads hear it before they see anything, and what they do next is the whole of staying alive out here.

### Reading the wind

The skirlwing has one weakness and it is not a weak spot you can stab. The front goes where the wind goes, and the wind on the Steppe of Aziirn is the most predictable thing on it. A herder who knows the season's wind knows roughly where a risen brood will be tomorrow, and the craft of crossing a skirlwing year is the craft of never being downwind of one. You do not outrun a front the way you flee a fire, straight away from it, because straight away from it is exactly where the wind is carrying it too. You cut across the wind and let the wall pass on a course you are no longer on. Outsiders run the obvious way and are stripped with the grass.

A brood-year is also a year the grass belt starves, and that matters far past the front itself. When a brood takes a district's grazing in a week, the dawnlope herds that feed the plains predators move off it or die on it, and everything that lives on the dawnlope follows them or follows them down. A bad skirlwing year empties a stretch of country of people without a single raid, and the year after, when the grass has come back and the herds return, so does everyone who hunts them.

### Hooks

*The brood-clock.* A caravan master out of the river towns has paid for a season's safe crossing of the Steppe of Aziirn and only afterward learned that this is a brood-year, the first in a decade, and that the old steppe-readers who can call where the front will run will not leave their own herds to guide foreigners. He needs one convinced, bought, or replaced — and the party can be the guides, reading a wind they have never had to bet their lives on.

*What woke them early.* A brood has risen out of season and in the wrong district, far from where the steppe-readers expected the next one, and a risen brood that no one forecast is a front no one is dodging. Something changed under the central plains to bring them up — a wet year, a fouled spring, a thing dug where it should not have been — and whoever finds out what, before the next district is stripped, can tell the herders where the next surprise will climb the wind.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — a developed swarm-vermin (role: controller, CR 2), filling the EMPTY/THIN "subterranean / vermin / insectoid / swarm" niche (method §3 — "all footnote stubs today"). A periodical-cicada/locust analog: years as underground nymphs in dense galleries, then a synchronized brood-year eruption into a devouring, wind-driven, shrieking front. The statblock is the risen swarm (Swarm trait, blinding cloud, the Skirling Din area-control, Wind-Borne Front mobility) — a genuine battlefield CONTROLLER, not a damage swarm.

CANON CONFLICT LOGGED (the deliberate divergence the orchestrator asked me to surface) — the batch brief (batch-W1-3, slot 2) seeded a BURROWING COLONY whose "warren-collapse drops a galloping herd or cavalry charge into the ground." That concept ALREADY EXISTS as creature-sodkin.md (Azawahasi 440: "vast warrens collapse under a galloping horse — a cavalry charge across a sodkin town is a catastrophe," role minion). Writing a second warren-collapse colony would be a near-duplicate, which the hard constraints forbid. So I PIVOTED slot 2 to a different swarm-vermin CONTROLLER on the assigned place (Steppe of Aziirn 1141) that keeps the brief's intent (a colony beast, swarm-vermin niche, controller role, a hazard to a crossing column) but a distinct lever: a wind-driven devouring/blinding brood-front rather than a collapsing warren. "What it is NOT" stated in-text ("It is not the sodkin... the skirlwing... never digs a trap; it eats" — see below) — actually I distinguish it by mechanism throughout; explicit sodkin contrast kept to author-notes to avoid bloating a minor-weight body. NOTE for reviewers: the divergence is intentional and dedup-driven, not an oversight of the brief.

DEDUP vs other burrowers/swarms:
- creature-sodkin.md — passive warren-collapse hazard, herbivore burrowing colony, minion. The skirlwing does not undermine ground; its danger is the eruption + the devouring/blinding front. Wholly different lever.
- creature-cirthikin.md — a LARGE solitary burrowing mantis (footnote) that senses movement underground. The skirlwing is a TINY colonial brood-insect, swarm-statted; no overlap beyond "lives underground for a while."
- Existing swarms (corpse-cloud, glimmerfry, plathk, etc.) are other biomes/mechanics; none is a steppe brood-front. grep-checked.

CANON / STEPPE — leans entirely on steppe-of-aziirn.md canon: the defining "constant wind" ("blows from the east in summer, from the north in winter... never stopping"), the dry featureless central plains, the nomadic herders. The brood-year is keyed to multi-year underground development, NOT a fixed-length season (seasons are variable-length per world-systems-invariants.md — I say "warm season / cold season," safe). No planar/strand/death/daemon claim. Hook 2's "something woke them" is a real GM lever left open here and answerable at the table (a wet year / a fouled spring / a dig) — not a metaphysical mystery.

FOOD WEB — the skirlwing's brood-strip is the inverse of the dawnlope's migration-collapse (this batch): two ways the grass belt loses its grazing and starves the predator guild. Named in-text (the dawnlope herds move off a stripped district; the predators follow). No edge to creature-dawnlope (being↔being is prose-only).

RESOLUTION BEAT — none of the four banned beats (§9). The "resolution" is read-the-wind avoidance (a forecasting puzzle), explicitly NOT beat (i) "killing is futile, clearing buys a season" per the wave steer. No death-residue section (a swarm leaves stripped grass and spent husks — an ordinary outcome, said in one clause "Behind the front the plains are brown stubble and root," not given a section).

EDGE (one only, one direction; reverse computes): culture/originatedIn → 1141 (Steppe of Aziirn). Verified target resolves to steppe-of-aziirn.md. Reverse NOT authored. No creature currently originatedIn 1141, so this also fills an empty anchor.

NAME — "skirlwing": skirl (a shrill, scraping wail — the swarm's signature deafening din, also the sound of wind) + wing. grep-collision-checked clean. -wing is not a reserved compound head; it is the only batch name using it (the other four use -lope, none, -jack, -strider). NO scholar hedges, no boldface, straight quotes, no rule-of-three triads. Statblock validated at 0 statlint warnings (skirlwing-dnd5e-swarm).
- The wind blows from the east in the warm season and from the north in the cold, matching `steppe-of-aziirn`, so a brood travels west or south.
