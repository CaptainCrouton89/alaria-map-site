---
id: "creature-wendglide"
name: "Wendglide"
entityType: creature
blurb: "A courier-beast that rides the prayer-current between the dunes and the daemons, grazing castoff petitions and carrying the whole ones onward up the wind."
tags: ["creature", "psywinds", "flyer", "skirmisher"]
weight: standard
atmosphere: nature
role: skirmisher
statblocks:
  - { id: wendglide-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-psy-magic", note: "it lives in the prayer-current — the thought-current psy magic works through — reading petitions in transit, grazing the spent ones, and carrying the whole ones up toward the daemons" }
review:
  aiWritten: false
  action: keep
---
A Wendglide is a thing that lives on the prayer-current the way a gull lives on a coastline, and it makes its living off the traffic of desert petitions. It is a long, light, finned shape with no weight to speak of, built to ride the threads of thought that run between a dune-crossing's praying caravans and the daemons their prayers are bound for. Its limbs are vestigial paddles, good for clinging to a perch and nothing more; the wind that carries devotion is the only ground it keeps, and it spends its whole life there, wending the route up and back, tasting the prayers that pass.

### What it eats and what it carries

Most of what crosses the current is waste — half-prayers, broken petitions, the drifting motes a route sheds by the thousand. A Wendglide grazes those, taking the spent scraps by the mouthful, and where the motes gather thick into a Mistorison swarm the Wendglides come to feed and thin it. The whole prayers it leaves alone, mostly. Now and then it takes one in its talons and carries it — onward up the current toward the reserve it was sent to, or, if something has trained the beast or frightened it, dropped somewhere short. A Wendglide that has learned a route knows which prayers go where, and a careful eye on the sky-trade can read the current's health off the beasts: where they wheel thick, devotion is moving; where they have left, the route has gone quiet or something larger has taken it.

### Crossing one

A Wendglide is no threat to a caravan it has not been set on. It scouts, it grazes, it shies from a loud working the way a bird shies from a shout. Roused — by a handler, by a territory it guards, by the wrong kind of prayer thrown where it nests — it fights as a skirmisher fights: a fast raking pass on the current and away before a blade comes up, never standing to trade blows. It is a living animal of the thought-current, breathing and breeding and dying as any beast does, and a blade kills it the same way. The danger is rarely the beast itself. It is what keeps Wendglides: a thing that governs a whole route's prayer-traffic uses them as its couriers and its eyes, and to meet the flock working in concert is to have already been seen by what flies them.

### Hooks

*The reader of the sky.* A caravan-master who has crossed the same dune-route for thirty years navigates partly by the Wendglides — where they wheel, the route is alive and safe; where they have gone, he turns back. This season they have abandoned a crossing that should be busy with the pilgrim-traffic, and he will not take his people across it, and he cannot say why beyond the empty sky. Something up the current has begun diverting the prayers the flock used to follow.

*The trained courier.* A petition meant for a dying notable's daemon never arrived, though it was sent by a competent priest on a clear current — and a Wendglide was seen carrying something away from the rite in its talons and gliding off the route. The beast was set to do it. Finding who trained a courier to steal a single prayer out of the air, and why that one, is the whole of the job.

<!-- author-notes -->
GM answer / what it is: D2 of the petition-pipeline. A CR 2 skirmisher flyer — the courier/scout fauna of the desert prayer-current. It grazes spent petitions (including Mistorison swarms) and carries whole prayers up the current toward the daemons. Benign on its own; dangerous as the instrument of whatever flies it. Mysteries in hooks resolve to: (1) the abandoned crossing = The Psalter (D5) diverting the route's prayer-traffic; (2) the stolen petition = a Wendglide trained (by a person, or by The Psalter) to drop one specific prayer — the "decides whose prayer arrives" lever seen from below.

CANON COHERENCE: built on plane-psywinds.md — prayer rides the Psywinds toward the daemons' reserves; the current carries shed thought-fragments. A Wendglide is an animal that has evolved to live IN that traffic, eating the waste and moving the whole — a clean ecological niche on the existing mechanic, asserting nothing new. attunedTo magic-psy-magic = it lives in the medium psy magic works through. Not undead/no strand (one brief positive clause), no daemon-lineage. Faesong NOT invoked — it works the Psywinds prayer-current, kept distinct from Melera's harmony per the canon constraint.

DEDUP: vs creature-hailcourser (W4) — the Hailcourser HUNTS loud minds and rams/wrecks them; the Wendglide is a grazer/courier that SHIES from loud workings and eats the spent waste. Predator vs forager, opposite relationship to a loud prayer. vs creature-tithereave — the Tithereave SKIMS the invisible life-tithe and leaves the prayer whole; the Wendglide carries (or drops) the whole prayer and takes only the spent chaff for food — it moves petitions, it does not skim the tithe. vs the-passenger/driftnit — neither rides nor itches a mind; it is an external animal of the current. Logged, not in public prose.

FOOD-WEB CROSS-LINKS (in prose): preys on Mistorison (D1) motes; serves The Psalter (D5) as courier and eyes; caravan-masters read route health off the flock. Mid-tier of the pipeline.

RESOLUTION BEAT: none (killed as an ordinary animal; the live lever is who flies it, an identification/investigation problem). Keeps the batch's banned-beat tally low.

EDGE (one, one direction; reverse computes): cosmology/attunedTo → magic-psy-magic (verified on disk). No second edge. Prose names Mistorison / The Psalter / the daemons for readability + auto-link.

NAME: "Wendglide" = wend (to journey, make one's way — as pilgrims and couriers wend a route) + -glide (it glides the current). Head -glide: exclusive Batch-D pool, used once, grep-verified 0 prior creature-name uses, 0 in corpus-names.txt. Slug fresh.

VOICE: definitional opening; no boldface; straight quotes; burstiness; no rule-of-three; no "not X but Y"; standard-weight length (two short sections + hooks); section structure differs from the other four (it leads on diet/economy, not on a wrongness). Statblock wendglide-dnd5e-standard lints --strict clean (PB+2; Raking Pass +5 = 2+dex3, 1d6+3; Flyby; dex save +5; perception +4 = wis2+2, stealth +5; passive 14 = 10+4; hp 33 vs 6d8+6, flat 6 = con1×6).
