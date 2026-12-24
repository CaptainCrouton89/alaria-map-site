---
id: "brattholt"
name: "Brattholt"
entityType: town
blurb: "A forest-edge holding on the Mogrask whose ruling family buries its dead in the Fragenstor on purpose, against the faith of the ebb."
coordinates: [320.2, 554.85]
zoomLevel: 5
tags: ["town", "tangiern", "crimson-coast", "human"]
relations:
  - { rel: spatial, kind: within, target: "2443" }
  - { rel: culture, kind: inhabitedBy, target: "race-human" }
---
Brattholt is a small holding on the Mogrask eight miles above Nøsen, where the heartland thins out and the Fragenstor Mielthøn closes over the river. It belongs to the Vøllund family, who have held the surrounding timber for as long as Tangier records run, and it is the one place in the kingdom where the dead are buried in the ground as a matter of conviction rather than necessity. Every other inland family that grounds its dead does so in shame, beaten by winter and a body that turned before the coast. The Vøllund do it openly. The port of Tirenthar is about fifty miles to the south, and they would go on burying their dead if the river ran clear to the sea in midwinter.

Their reasoning is not the funeral fleet's. The Vøllund hold that the Forest of a Thousand Thoughts keeps its dead awake, and they want theirs kept near. A Vøllund is laid among the old trees behind the hall, and the family walks out to those graves to put questions to them, the way another household might consult an elder. They say they get answers. What troubles Nøsen is that the Tangier have spent generations insisting that a body in still ground is a body that comes back, and the Vøllund agree completely. They simply consider it the point.

> They asked us once whether our grandfathers lay quieter than the Murder Creek dead. We told them the truth. We don't know. We only know ours still answer when we ask, and theirs answer everyone, all the time, whether anyone asks or not.
> — a Vøllund of Brattholt, to a tithe-officer from Nøsen

<!-- author-notes -->
NEW pinned holding per the Fork C lore-complication mandate (locked-decisions §Fork C). entityType: town
(small forest-edge holding), zoomLevel 5, coordinates [320.2,554.85] in the trees on the
painted river above Nøsen, on the Mogrask. The port of Tirenthar is 49 miles south, so outside winter the coast
is within reach and burying is a choice.

INVERSION: Tangiern's load-bearing rule is sea-burial (never the ground, never still water). Brattholt
is the grounded, named exception that buries in the forest BY CONVICTION, not by winter accident. The
unease is left unresolved in public prose (quieter, or worse?).

The voices: the Vøllund hear fragments of answers in the voices of their dead. The being at Hildaneir makes them hear their own memories in the Fragenstor, as it does to travelers elsewhere in the forest. The buried dead have no part in the answers, and they lie quiet, because the First Dark runs at its usual speed at Brattholt. Nobody has paid for the answers, and they may be false. The thing at Hildaneir gives a true answer only to someone who pays for it in front of the stone (see hildaneir.md). The danger for the Vøllund is acting on what they hear (our invention). A murder at Brattholt would leave an echo where it happened, just as it would anywhere else. This is the same account as in tangiern.

NAMES: Brattholt and Vøllund coined, Norse-coded to match the map-baked Tangier register; grep -rliE
collision check clean for both stems before commit. Two-way link: tangiern.md prose names Brattholt and
the Vøllund; this file carries within → 2443. No edge into out-of-cluster entities.

Changed: the pin was on dry ground at [323,560], about 29 miles east of Tirenthar. It is now on the wooded river about 8 miles above Nøsen.

Changed: the river at Brattholt is the Mogrask, which takes the name Rabbit at Nøsen (magrask, tangiern). The page used to put it up the Rabbit's headwaters.
