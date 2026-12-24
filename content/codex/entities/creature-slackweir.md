---
id: "creature-slackweir"
name: "Slackweir"
entityType: creature
blurb: "An aberration that never surfaces. It bends the current of the Tarkhon narrows until ships run aground, then feeds on their crews."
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
A slackweir is a huge aberration that wrecks ships by moving the water under them. It lies broad along the deep bed of the Tarkhon narrows, rooted to the bottom, and it never surfaces or chases a ship. From there it controls the current for a half-mile around it. It can turn part of the channel back on itself or hold a stretch of it still, and a captain who believes he is following the deep channel is carried onto the rocks.

### What it does to the water

The Tarkhon narrows are fast and contrary even without a slackweir in them. A coaster gets through by trusting the channel marks and the known set of the tide, and the slackweir makes both unreliable.

Its usual method is a back-race, a current running against the main flow. The slackweir uses it to push a hull sideways off its line a few yards at a time. The drift is so slow that the helm corrects for it without noticing, and the ship ends up a cable's length from where the master swears it is.

It can also disguise the tide. A stretch of fast water goes flat and looks like slack water, or the flood keeps running an hour after it should have turned. A pilot who timed the crossing by the usual tide then runs confidently onto a bar.

Crews blame the strait, which is dangerous enough to wreck ships on its own. A slackweir can work a narrows for years before anyone suspects that a creature is behind the groundings.

### How it feeds

A holed or beached hull spills people into the water, where they are much easier to take than on a sound deck. The slackweir takes them with slow, surging coils. It lets most of them drown first and then eats at leisure, while the current it controls keeps the wreck pinned where it wants it. It does not hurry after survivors, because it can wait for them to tire.

### Hooks

*The strait that lies.* A toll-port on the Tarkhon narrows is losing ships, and its pilots cannot explain why. Sound captains are running aground in safe weather, on bars where the soundings show deep water. The harbourmaster is being blamed for bad charts, although the charts are correct. He will pay quietly to learn what is moving the water before another wreck ruins the port's reputation. He also fears that someone else will find out first, and will see that a current which can be steered could be used to wreck a chosen ship.

*Whose hand on the tide.* A merchant house has noticed that the groundings in the Tarkhon fall heaviest on the ships of one rival consortium. It is convinced that some competitor has learned to command the slackweir, or feeds it the way a person might bait a guard dog. The slackweir may favor no one, and the rival may lose more ships only because it sends more of them through the narrows. To find out which is true, someone has to go down to the creature itself.

*The pilot who can read it.* An old strait-pilot says he can feel the slackweir setting a false channel minutes before it grounds a ship, because the water answers the rudder wrongly. He has kept his own hulls off the rocks for a decade by trusting that feeling over the charts. The admiralty wants his sense written down as a rule any helmsman can follow, and rival pilots want him discredited. Lately the pilot has begun to wonder whether the slackweir is now setting false channels meant to fool him in particular.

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
