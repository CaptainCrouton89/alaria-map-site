---
id: "creature-longthirst"
name: "Longthirst"
entityType: creature
blurb: "A drought-built desert hunter that banks water in its hump and outlasts every rival through the dry season, owning the wells the herds die at."
tags: ["creature", "desert", "predator", "megafauna"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: inhabits, target: "3662", note: "ranges the deep Sandreach, following the long dry season from one failing water source to the next" }
role: soldier
statblocks:
  - { id: longthirst-dnd5e-standard, system: dnd5e, label: "Standard", cr: 5 }
review:
  aiWritten: false
  action: keep
---
A longthirst is a predator that wins by not needing water when everything it hunts does. It is a heavy-shouldered thing the size of a draft ox, hump-backed and tusked, built across the Sandreach to carry its own season inside it. The hump is a water-store and a fat-store both; a longthirst comes out of the wet months swollen and round, and burns that reserve down across the long dry until it is gaunt and ridge-spined and still standing when the herds around it are dying of thirst.

That is the whole of its strategy. Through the wet season a longthirst is an unremarkable big carnivore, one predator among many at a crowded waterhole. Then the dry comes, the small seeps fail, the herds bunch at the few wells that still run, and the longthirst stops needing to share. It can go three months without drinking. It walks the dead stretches between water that nothing else will cross, picks off the beasts too weak to flee, and owns the failing wells by simple endurance, driving off rivals that have to drink and cannot stay. By the worst of the dry season a longthirst is often the only large hunter for miles, because it is the only one that never had to leave.

Where it owns a well, the pack-hunters that worked the same ground in the wet season are gone, pushed out to the salt-margins because none of them can match a rival that does not need the water they all fight over. Hidegrit rides the longthirst as it rides everything else, but a beast immune to the heat-madness the swarm causes only carries the ticks along, a walking reservoir of them for the next herd it passes. The grazers it culls at the failing wells are the same horn-walled cisternbacks the whole desert food web turns on.

### Hooks
*The well that has a keeper.* The only running water on a hard stretch of the Sandreach crossing has a longthirst denned beside it, and it has learned that travelers and their animals come to water as reliably as any herd. The caravan must drink and the longthirst knows it; the choice is to fight a hunter on the ground it has chosen, find another source that may not exist, or cross dry and gamble on the far side.

*The long dry.* An unusually hard season has a longthirst ranging far past its normal ground, following the line of failing wells toward a town that has never had to reckon with one. Its arrival tracks the drought exactly, and the townsfolk who blame a curse or an angry spirit are wrong about the cause and right to be afraid; whoever means to deal with it has to either kill a beast bred to outlast a siege or break the dry season that drew it in.

<!-- author-notes -->
GM answer / mystery: the town that "blames a curse" hook is resolved for the GM in-text — the cause is the drought, not a spirit; the longthirst simply follows the failing wells.

CANON: ecology plus one ordinary climate fact (variable-length dry seasons, consistent with world-systems-invariants.md's "seasons of variable length"). No planar/strand/death/magic-source claim, no daemon. Anchored to the deep Sandreach (id 3662, verified: sandreach.md) — a continent-scale desert with the long dry seasons and scattered wells the creature's physiology is built around, the reason it exists HERE.

DEDUP vs existing desert/wastes fauna: distinct from creature-cisternback (a water-HOARDING grazer/herd herbivore — longthirst is its PREDATOR, and the contrast in feeding is the point, not a collision); from creature-wellwidow (a buried AMBUSHER at one specific oasis, Benshu's Promise — longthirst is a mobile endurance-hunter that owns wells by staying, not by hiding); from creature-saltharrier (pack hunter pushed OUT by the longthirst in the dry — after review this displacement is kept in the body as UNNAMED "pack-hunters ... pushed out to the salt-margins," with the saltharrier name held here in author-notes only). The fresh angle the brief asked for is water-physiology: a hunter defined by not needing water, winning by attrition rather than ambush or speed.

FOOD WEB (prose, by name): preys on cisternback herds; displaces saltharrier packs from dry-season wells; carries hidegrit (B1) harmlessly; bigger than flintdrouth (B2) and takes the heavier, water-bound prey the courser cannot run down. Links named without edges.

EDGE (one, outward): cosmology/inhabits → 3662 (Sandreach). Verified exists; inhabits valid for a place. One direction, reverse not authored. Chose inhabits (it ranges the whole desert following water) over originatedIn (no single origin sub-region claimed).

NAME: "Longthirst" — it endures a long thirst; the head -thirst is from batch B's exclusive pool, used once, 0 prior as a name suffix (grep: 0 names end in "thirst"). Full name grep-clean (0 corpus, 0 entities).

VOICE: definitional opener, no boldface, straight quotes, burstiness, no rule-of-three, no AI-vocab, no "not X but Y". Standard weight but NO death-residue section. STRUCTURE (read-five variation): this is one of only two entries that keep a formal `### Hooks` block (the other is the legendary sunkwaste); body runs header-light prose (no `###` subheads) — deliberately a different shape from flintdrouth/breachdune (subheads + integrated levers) and hidegrit (plain prose, no block). Resolution beat is endurance/territory, distinct from the batch.
