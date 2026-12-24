---
id: "creature-lodechord"
name: "Lodechord"
entityType: creature
blurb: "A buried choir of root and stone whose song commands every singing plant in its valley. Cut down the part that shows and it resprouts by spring."
tags: ["creature", "plant", "gaeic-melodies", "highland", "leader"]
weight: major
atmosphere: dangerous
role: leader
statblocks:
  - { id: lodechord-dnd5e-standard, system: dnd5e, label: "Standard", cr: 11 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "holds a whole sustained chord of the creation-echo, not a fragment — the harmonic that gathered Gaea's lineage and moved it as one, run across a valley's worth of root-felt as a standing conducted song" }
  - { rel: culture, kind: originatedIn, target: "350", note: "the oldest known choir-nodes sit under the deep Steadfast valleys where the bedrock-song runs strongest and a root-felt has had centuries to spread unbroken" }
review:
  aiWritten: false
  action: keep
---
A lodechord is a choir of root and stone buried under a highland valley, and its song controls every other singing plant that grows there. Little of it shows on the surface. At the lowest point of the valley, called the heart-knot, stands a clump of woody boles crusted with stone. The rest is root-felt, a mat of tangled root that runs under the whole valley floor and up into the slopes. Around the boles grow the scarpdrone thickets and stonecarol-crusted rock faces that the lodechord has spent a century drawing in.

All of these plants sing an echo of the song Gaea used to create living things. A belwether, the warped ram that leads flocks off cliffs, carries one broken phrase of it. A lodechord holds a whole chord and never stops sounding it.

### The choir under the valley

The chord comes from the part of Gaea's song that gathered her creatures together and moved them as one. Scarpdrones and stonecarols use the same music in simpler ways, and they take their note from the lodechord. With a valley's worth of root-felt to sing through, it can move everything living in that valley.

It barely fights with its body, because the other plants do most of the work. Scarpdrone thickets drone on its tone along the slopes, and stonecarols carry its reach into new rock. The mats of heathbrae saplings are its nursery, tuned to the chord while they are still too small to resist it.

Anything that wanders in comes under the chord, whether it is a flock, a caravan, or a war-band that thought a deep Steadfast valley made good cover. The victims walk calmly down toward the heart-knot, and the lesser singers close the slopes behind them.

### What the network carries

A lodechord is also a relay. Its tone begins far below it, with the bedrockstaves, titan-roots that sing in the deep rock of the Steadfast. Their song is slow and almost too low to hear. The lodechord picks it up and turns it into a chord that the plants on the slopes can hold.

If every lodechord along a range is destroyed, the deep song stops reaching the surface there. The scarpdrones go quiet, the stonecarols stop tuning rock, and the heathbrae mats thin out. That stretch of mountain stays silent for a generation. Removing a single lodechord does less. The thickets and tuned faces it commanded are still there, but they no longer act together.

Flocks can graze a valley whose lodechord has been cut, and a road can cross it. That is wealth in country where lodechords hold most of the valleys, so the highland holdings that have learned how the network works keep the knowledge to themselves.

### Clearing it

Most parties that fight a lodechord learn too late that cutting down the boles does not kill it. The boles are one organ of a much larger body, and the root-felt under the valley survives to grow new ones. That takes a season, sometimes two, and never longer. The valley is quiet over the winter and the flocks come back. In spring the humming starts again from a fresh knot of boles a quarter-mile from the last, and the network falls back into order around it.

Taking a valley back for good means clearing it. In a dry season, the root-felt has to be burned out across the whole valley floor, along with every scarpdrone stand, stonecarol face and heathbrae mat that carried the chord. Then the heart-knot has to be salted, or quarried out deeper than the felt can regrow from.

Few holdings can spare the people for a season of burning. Fewer can hold the cleared valley for long before the network in the next valley creeps back over the line. Most holdings cut their lodechord back, let it regrow, and cut it again. Cleared ground is rare in the highlands, and it costs a great deal to win.

### Hooks

*The valley they cannot keep.* A highland holding has cut the lodechord out of a deep grazing-valley three winters running. Each spring the humming has come back a little further up the slope. The family now spends more on the cutting than the grazing is worth, and they are arguing about whether to abandon the valley. Someone who understands the network could tell them to clear it once, at great expense, and be done. The only people who know that are the rival holding downrange, who would rather watch the family ruin themselves over a valley they will never hold.

*The silent range.* A whole stretch of the Steadfast has gone quiet. The scarpdrone slopes are still, the tuned faces are dead, and grazing is suddenly easy where it used to be deadly. The herders are delighted. The one old woman who reads the slopes is frightened. The deep tone is no longer reaching the surface here. Either someone has been clearing valleys up-range, on a scale no holding could manage, or the thing below that the lodechords relay has stopped singing. Both are worse news than a humming slope.

*The war-band in the valley.* A raiding company has taken a deep Steadfast valley as its fastness and walled it, not knowing that a lodechord lives there. The lodechord has begun to gather them. Men wander off watch and do not come back, and the captain blames the collapse in discipline on cowardice. The besieged neighbors are sending someone to treat with him, and that envoy can use the truth as a weapon: the valley is eating his company, and he has to bring them down out of it before the chord has them all.

<!-- author-notes -->
GM answer / what it is: the leader and network-node of the highland root-singer ecology. A lodechord is the organ that takes the deep, near-inaudible bedrock-tone (from bedrockstave below) and renders it into a whole standing chord of the gaeic gathering-harmonic, conducted across a valley's root-felt; it coordinates the lesser singers (heathbrae nursery, stonecarol tuning-front, scarpdrone thicket-traps) and gathers anything that enters the valley down toward its heart-knot. Leader identity is literal: it buffs and commands the lesser singers (Conductor trait) and barely fights with its body; remove it and the slopes lose coordination. Live GM levers: a valley you cannot keep because cutting != clearing (hook 1, the beat); a silenced range that means the relay-chain is broken or the deep singer has stopped (hook 2, the upward mystery — answered: bedrockstave); a war-band being eaten by the valley it occupies (hook 3).

This is the ONE creature in the batch carrying resolution beat i — "killing is futile, clearing buys a season." Stated explicitly in the "Clearing it" section and realized in the Distributed Node statblock trait: dropping the boles to 0 hp silences it for a season but the felt regrows a node unless the whole valley's root-felt is burned and the heart-knot destroyed past regrowth. No other creature in my batch uses beat i (heathbrae none, stonecarol none, scarpdrone fire-clearing + rescue-clock, bedrockstave a route-around/negotiate terrain-hazard resolution).

Food web (within batch + existing fauna): conducts creature-heathbrae, creature-stonecarol, creature-scarpdrone; relays creature-bedrockstave's deep tone (the explicit anchor for the apex). Cross-ref existing fauna: the lodechord "holds the chord entire" where a creature-belwether "carries one broken phrase" — stated as a single positive clause in the opening, not a contrast section, and it sharpens the canon: a belwether is what a feral fragment of this same song becomes in a beast (belwether.md: "one broken phrase of Gaea's creation-song"). Distinct from the W12 swamp leader creature-heartwode (a one-root-mind grove controlling water/paths in the Elder Wilds swamp) — lodechord is highland, conducts a song-network of other singers, and gathers via the creation-harmonic rather than water-control; this distinction lives here in notes, not the body.

Canon coherence: attunedTo magic-gaeic-melodies per magic-gaeic-melodies.md — the gathering-harmonic is the echo's effect on Gaea's flesh-lineage; a lodechord "holding the chord entire" extends, but does not contradict, the canon that the echo is ambient residue (the plant is an unusually complete natural resonator, not a channel to Gaea or an ongoing source). NOT Faesong (Melera), NOT Bryn. I considered the brief's optional cosmological worships/participatedIn edge to faction-order-of-bryn / person-bryn for a song-propagation creature and DECLINED it: a gaeic root-choir "worshipping" the solar Faesong church would muddy exactly the gaeic/Faesong distinction the brief tells me to keep straight, and a clean attunedTo gaeic + originatedIn place pair is the truthful set. No death-strand or daemon claim. Deep Steadfast valleys, grazing economy, holdings consistent with steadfast-mountains.md.

Edges: attunedTo magic-gaeic-melodies (verified) + originatedIn "350" (verified pin). On this file, no reverse, ids confirmed.

Dedup: -chord head grep-clean (only unrelated "Chordmidge" shares a substring). Name: lode (a vein/ore-channel, and the sense of "lodestone" — a guiding/gathering pull) + chord (a whole harmonic, vs. the belwether's single phrase) — the valley-vein that gathers. Slug creature-lodechord clean.

Stat: CR 11 leader (lodechord-dnd5e-standard). Conductor (buffs allied singers, immunity-grant), Distributed Node (beat i mechanic), Compelling Verse (Recharge 5–6) charm-gather, two Bough attacks. Spell/effect DC 15 = 8 + PB 4 + Cha mod +3. Numbers by hand: hp 142 vs 15d10+60 (avg 142.5), flat 60 = conMod 4 × 15; perception +6 (wis +2 + PB 4), passive 16; saves con +8, wis +6. conditionImmunities charmed/frightened (it is the charm source). No legendary (reserved for the apex). No scholar attribution; quest-givers unnamed.
