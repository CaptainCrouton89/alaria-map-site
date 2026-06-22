---
id: "creature-slackweir"
name: "Slackweir"
entityType: creature
blurb: "A current-aberration of the Tarkhon narrows that never surfaces — it bends the channel until ships run aground, then feeds at leisure."
tags: ["creature", "aberration", "aquatic", "strait", "controller"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "2460", note: "endemic to the Tarkhon narrows; it controls the one stretch of channel where shifting the current shifts every hull that passes" }
role: controller
statblocks:
  - { id: creature-slackweir-dnd5e, system: dnd5e, label: "Standard", cr: 4 }
review:
  aiWritten: false
  action: keep
---
A slackweir is a thing that hunts by moving the water instead of itself. It lies broad along the deep bed of a strait, rooted to the bottom, and it neither chases nor shows itself. What it does is take hold of the current — the whole moving body of the channel for a half-mile around it — and lean on it, setting a back-race here and a false slack there, until a ship working the narrows finds the water no longer doing what the charts promise. A captain who thinks he is in the deep channel is in the slackweir's, and the slackweir's channel ends on the rocks.

### What it does to the water

The Tarkhon narrows are a throat of fast, contrary water at the best of times, and a coaster crosses them by trusting the marks and the known set of the tide. A slackweir breaks that trust without ever breaking the surface. It can pull the current sideways into a back-race that walks a hull off its line a few yards at a time, so slowly the helm corrects for it without noticing, until the ship is a cable's length from where the master swears it is. It can also make the tide itself lie: a stretch of fast water flattens into a false slack, or the flood holds an hour past its turn, and the pilot who timed the crossing against honest water runs confidently onto a bar. None of it looks like an attack. It looks like the strait being treacherous, which the strait already is, and that is exactly why the slackweir can work a narrows for years before anyone suspects the treachery has a mind behind it.

When a ship grounds, the slackweir feeds. A holed or beached hull spills people into the water, and people in the water are easy in a way people on a sound deck are not; the slackweir takes them with slow surging coils and eats at leisure once the bottom has done the drowning, while the current it still controls keeps the rest of the wreck pinned where it wants it. It is in no hurry. It made the wreck. It can let the survivors tire.

### Not the gulper, not the made calm

Two other things close the Tarkhon water, and a captain's life can hang on knowing which one he faces. The swallowdark is an animal that lies in the deep channel and eats crews one at a time off the rail until no one will sail; it takes the people and leaves the ship. The slackweir is the reverse — it takes the ship, by moving the water until the hull destroys itself, and the people are an afterthought it collects from the wreckage. And it is not the stillhaul, the dead flat patch a deep-cult seeds into a contested passage as a standing working that fails when its daemon's worship thins. No one seeded the slackweir. It is an animal with an unnatural gift, not a prayer-fed working, and there is no cult to starve and no priest to pressure; the only way to open the strait it has closed is to go down into water it commands utterly and kill the thing whose home advantage is the entire channel.

### Hooks

*The strait that lies.* A toll-port on the Tarkhon narrows is losing ships at a rate its pilots cannot explain — sound captains running grounded on bars that the soundings say are deep, in weather that should be safe — and the harbourmaster is being blamed for charts that are not wrong. He will pay quietly to learn what is moving the water, before the port's reputation drowns with the next hull, and before someone works out the same thing he fears: that a strait whose current can be steered could be steered against any one ship on purpose.

*Whose hand on the tide.* A merchant house has noticed that the groundings in the Tarkhon are not random — they fall heaviest on the hulls of one rival consortium, as if the strait itself were taking sides — and is convinced a competitor has found a way to command the slackweir, or to feed it the way you might bait a guard dog. The truth may be simpler and worse: the slackweir favors no one, and the pattern is only that the rival's ships run the narrows more often. Untangling which it is means going down to the thing itself.

*The pilot who can read it.* An old strait-pilot claims he can feel the slackweir setting a false channel — a wrongness in how the water answers the rudder — minutes before it grounds a ship, and has kept his own hulls off the rocks for a decade by trusting the feeling and ignoring the charts. The admiralty wants his sense bottled into a rule any helmsman can follow; rival pilots want him discredited; and the pilot himself has begun to wonder, lately, whether the slackweir has started setting its false channels to fool a man who knows its tricks.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — a chokepoint current-aberration, role controller, CR 4, weight standard. Fills the THIN ocean biome's chokepoint-predator slot with an ABERRATION that controls water itself (method §3 steer: aberration over plain predator). The signature GM lever (seed C3): it can CLOSE A STRAIT WITHOUT EVER SURFACING — it manipulates the current (back-race, false channel, held tide) so ships beach/stall where it wants, then feeds at leisure on the wreck. Never chases, never shows; the "treachery" reads as the strait being naturally treacherous, so it goes undetected for years.

REASON IT EXISTS HERE — Tarkhon Strait (id 2460, the-tarkhon-strait.md, entityType water): a narrows where traffic must pass close and slow and trust the marks/tide, so a creature that can shift the current shifts every hull that passes. The geography (a single contrary-water throat, the Middle Sea's door) is exactly what makes water-control lethal here and useless in open sea.

DEDUP (required — the seed demands a dedup paragraph vs swallowdark, and a near-neighbor in stillhaul):
- creature-swallowdark (same Tarkhon narrows, 2460): an ambush GULPER that eats crews one at a time off the rail and leaves the ship. The slackweir is the inverse organ of the same strait — takes the SHIP by steering the water until it wrecks, and collects people as an afterthought. They co-exist in the narrows occupying opposite halves of the same kill (people-not-ship vs ship-not-people). Stated explicitly in "Not the gulper, not the made calm."
- creature-stillhaul: a deep-cult MADE dead-calm, a standing daemon-funded working that fails when worship thins (cleared by starving the cult). The slackweir is an ANIMAL with an unnatural gift — no cult, no prayer, no priest to pressure; cleared only by killing it. Stated in the same section, contrasting exactly these two named neighbors (one contrast each, no bound-family litany).

FOOD-WEB — shares the Tarkhon narrows with swallowdark (above). The two are the seed's required cross-link (C3 shares the narrows with swallowdark).

NO RESIDUE SECTION — it leaves wrecks and drowned crews, an ordinary outcome of its hunting, not a findable distinct remnant; method §5 says skip. Not given a residue section (the "what it leaves" is the wrecks, covered in the ecology, not a closer).

CANON — no strand/planar claim on the slackweir itself; the stillhaul's daemon-funded nature is referenced from its existing entity (creature-stillhaul) only to contrast, asserting nothing new. "Not undead" disclaimer NOT used (no death angle). No daemon-lineage downstream.

EDGE — culture/originatedIn → 2460 (Tarkhon Strait). Verified: the-tarkhon-strait.md, id "2460". Same anchor as swallowdark (deliberate — they share the strait). One direction; reverse computes. (Seed said inhabits 2460; chose originatedIn for the same reason as the rest of the batch — target is a water place, not a plane; matches swallowdark precedent.)

NAME — "Slackweir": slack (the false slack water it fakes; slack tide) + weir (a barrier that controls the flow of water — exactly what it does to the channel). Head -weir (palette C), grep-clean on name lines. Slug collision-checked clean. Not a reserved pattern.

STATBLOCK — creature-slackweir-dnd5e.yaml, CR 4, PB +2. Custom aquatic controller. Current Master (knows everything touching the water within 1 mile — the close-the-strait-without-surfacing engine), Water Bound. Surge Slam (multiattack melee + push/prone), Set the Race (Recharge 5–6: forced movement that runs vessels aground — the signature control), Undertow (reaction: speed to 0). Str-based save DCs (it controls by physical water force). Mods/saves/DCs/HP/passive computed by hand; statlint clean.
