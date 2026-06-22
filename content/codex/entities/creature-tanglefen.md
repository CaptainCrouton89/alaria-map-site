---
id: "creature-tanglefen"
name: "Tanglefen"
entityType: creature
blurb: "A small swamp-skitter that follows fungal films and carries alarm scents through the mire."
tags: ["creature", "vermin", "swamp", "fungal", "minor"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "its sprint rhythm is keyed to local earth-song shifts and it times its feeding bursts to the same pulse" }
  - { rel: culture, kind: originatedIn, target: "47", note: "blisterswamp, where black scum holds the first food it can reach" }
role: skirmisher
statblocks:
  - { id: tanglefen-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.25 }
review:
  aiWritten: false
  action: keep
---
A tanglefen is a tiny, segmented swimmer of muck and reed roots, built to move fast enough to be missed and never quite slow enough to fail itself. It hides in the black film of swamp channels, then breaks from stillness the instant a root opens or a warm shape stirs in the right way. A tanglefen does not control the water-table or hold a marsh together the way the Sallowfen does despite the shared wetland and the shared -fen; it is a single fast animal that lives on what the films give it.

Tanglefens follow the thin fungal skins on dead wood and fresh mineral scabs, and every patch they strip clean leaves a wet glitter of spores behind them. That glitter does two jobs at once. It feeds the small fungi the swarm just touched, and it tells the larger things in the bog that something has moved there. The highland hunters read the trails before they read anything else, and a wet season is only survivable for a field crew because whatever ignores a tanglefen line usually learns its mistake too late.

### Hooks

*The channel marker.* A trading column loses boots and dogs along a side-run where every track should be clear. A guide swears the mud was clean until they crossed the tanglefen patch, then it read like a packed road, and no one will say what was reading the road back.

*Bait the bait.* A bog-trapper has learned to scrape a fresh tanglefen run on purpose to pull a Scarclaw off a goat-pen and onto the channel instead. The trick works until the run he scraped crosses a Sporeglass vent, and now the trapper has called two things he cannot send away.

*The split nest.* A miner crew cuts a channel in half by hand and finds a tanglefen nest sitting in the seam of the cut, glittering. Half the crew wants it burned out before it draws anything; the other half has noticed that nothing has touched their camp since the nest appeared, and they cannot agree which of those facts is the warning.

<!-- author-notes -->
GM answers (mysteries-must-have-answers): A tanglefen is a tiny swamp-minion that carries no curse; it is the speed-based starter of this batch's food-web chain.

WHAT IT IS / NICHE. CR 0.25, role SKIRMISHER, minion, fast swamp vermin. It is a food-web alarm and carrier: it strips fungal films to make a signal-rich track, and its movement in turn draws larger batch members.

DEDUP. vs Sallowfen: the in-prose clause at the opener marks the line — Sallowfen is a wetland water-table organism; Tanglefen shares only the -fen head and the marsh, and is a small mobile animal with no terrain control.

EDGE (outward). cosmology/attunedTo -> magic-gaeic-melodies (earth-song pulse in channel timing). culture/originatedIn -> 47 (Blisterswamp). One direction.

FOOD-WEB LINKS (named siblings). Tanglefens mark Scarclaw travel routes, are the best visual bait for Sporeglass release, and cross Stonegrout's fresh seals first.

NAME. "Tanglefen" uses the -fen head (corpus 2 = at cap, OK). Grep-clean for the slug.

STRUCTURE. Deliberately the tightest entry in the batch: opener + one body beat + 3 hooks, no second ### section. This breaks the batch's lockstep skeleton from the low end.

STAT BLOCK (tanglefen-dnd5e-standard, CR 0.25, PB +2). Tiny beast, AC 14, hp 7 = 2d4 + 2, Dex 17. Needlebite +5 to hit (Dex +3, PB +2), damage 1d4 + 3 (mod now matches to-hit). Passive 10.

VOICE: definitional opener, no boldface, no "not X but Y", varied rhythm, 3 hooks with varied framing (only one is investigative), no scholar attributions.
