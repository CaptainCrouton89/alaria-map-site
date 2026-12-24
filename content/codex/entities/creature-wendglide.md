---
id: "creature-wendglide"
name: "Wendglide"
entityType: creature
blurb: "A flying beast of the desert Psywinds that eats the broken prayers of passing caravans and sometimes carries a whole one toward its daemon."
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
A Wendglide is a flying animal that lives on the Psywinds above the desert and feeds on the prayers they carry. Caravans pray as they cross the dunes, and the current takes those prayers up toward the daemons they are meant for. The Wendglide spends its whole life on that stretch of current, traveling up the route and back again and tasting the prayers as they pass.

It is long, light and finned, and weighs almost nothing. Its limbs are vestigial paddles tipped with talons. They are good for clinging to a perch or holding a prayer, and little else.

### What it eats and what it carries

Most of what crosses the current is waste. A busy route sheds half-prayers and broken petitions by the thousand, and they drift there as motes. Wendglides graze on them by the mouthful. Where the motes gather thickly enough to form a Mistorison swarm, Wendglides come to feed and thin it out.

They leave most whole prayers alone. Now and then a Wendglide picks one up in its talons and carries it up the current toward the daemon it was sent to. If the beast has been frightened, or trained to do it, it may drop the prayer somewhere short.

A Wendglide that has learned a route knows which prayers go where. Travelers who know the beasts can judge a route by them. A large flock wheeling overhead means plenty of prayer is moving. If the flock has left, either few people are praying on the route or something larger has taken the Wendglides.

### Crossing one

A Wendglide is no threat to a caravan unless something has set it on them. Left to itself it scouts and grazes, and it shies away from loud magic the way a bird shies from a shout. It will fight if a handler orders it to, if someone enters a territory it guards, or if the wrong kind of prayer is sent up near its nest. Then it makes a fast raking pass with its talons and is out of reach before anyone can raise a blade. It never stays to trade blows. It breathes, breeds and dies like any other beast, and ordinary weapons kill it.

The greater danger is whatever keeps the flock. The Psalter, a creature that controls all the prayer on a pilgrim route, uses Wendglides as its couriers and its eyes. A party that meets a flock working together has already been seen by its master.

### Hooks

*The reader of the sky.* A caravan-master has crossed the same dune route for thirty years, and he navigates partly by the Wendglides. Where they wheel, he takes the route to be safe. Where they have gone, he turns back. This season they have abandoned a crossing that should be busy with pilgrims. He refuses to take his people across it, and the empty sky is the only reason he can give. Something up the current has begun diverting the prayers the flock used to follow.

*The trained courier.* A competent priest sent a petition to a dying notable's daemon on a clear current, and it never arrived. A Wendglide was seen leaving the rite with something in its talons and gliding off the route. Someone or something trained the beast to do it. The party has to find out who wanted that one prayer stolen, and why.

<!-- author-notes -->
GM answer / what it is: D2 of the petition-pipeline. A CR 2 skirmisher flyer — the courier/scout fauna of the desert prayer-current. It grazes spent petitions (including Mistorison swarms) and carries whole prayers up the current toward the daemons. Benign on its own; dangerous as the instrument of whatever flies it. Mysteries in hooks resolve to: (1) the abandoned crossing = The Psalter (D5) diverting the route's prayer-traffic; (2) the stolen petition = a Wendglide trained (by a person, or by The Psalter) to drop one specific prayer — the "decides whose prayer arrives" lever seen from below.

CANON COHERENCE: built on plane-psywinds.md — prayer rides the Psywinds toward the daemons' reserves; the current carries shed thought-fragments. A Wendglide is an animal that has evolved to live IN that traffic, eating the waste and moving the whole — a clean ecological niche on the existing mechanic, asserting nothing new. attunedTo magic-psy-magic = it lives in the medium psy magic works through. Not undead/no strand (one brief positive clause), no daemon-lineage. Faesong NOT invoked — it works the Psywinds prayer-current, kept distinct from Melera's harmony per the canon constraint.

DEDUP: vs creature-hailcourser (W4) — the Hailcourser HUNTS loud minds and rams/wrecks them; the Wendglide is a grazer/courier that SHIES from loud workings and eats the spent waste. Predator vs forager, opposite relationship to a loud prayer. vs creature-tithereave — the Tithereave SKIMS the invisible life-tithe and leaves the prayer whole; the Wendglide carries (or drops) the whole prayer and takes only the spent chaff for food — it moves petitions, it does not skim the tithe. vs the-passenger/driftnit — neither rides nor itches a mind; it is an external animal of the current. Logged, not in public prose.

FOOD-WEB CROSS-LINKS (in prose): preys on Mistorison (D1) motes; serves The Psalter (D5) as courier and eyes; caravan-masters read route health off the flock. Mid-tier of the pipeline.

RESOLUTION BEAT: none (killed as an ordinary animal; the live lever is who flies it, an identification/investigation problem). Keeps the batch's banned-beat tally low.

EDGE (one, one direction; reverse computes): cosmology/attunedTo → magic-psy-magic (verified on disk). No second edge. Prose names Mistorison / The Psalter / the daemons for readability + auto-link.

NAME: "Wendglide" = wend (to journey, make one's way — as pilgrims and couriers wend a route) + -glide (it glides the current). Head -glide: exclusive Batch-D pool, used once, grep-verified 0 prior creature-name uses, 0 in corpus-names.txt. Slug fresh.

VOICE: definitional opening; no boldface; straight quotes; burstiness; no rule-of-three; no "not X but Y"; standard-weight length (two short sections + hooks); section structure differs from the other four (it leads on diet/economy, not on a wrongness). Statblock wendglide-dnd5e-standard lints --strict clean (PB+2; Raking Pass +5 = 2+dex3, 1d6+3; Flyby; dex save +5; perception +4 = wis2+2, stealth +5; passive 14 = 10+4; hp 33 vs 6d8+6, flat 6 = con1×6).

PROSE REWRITE: the page gave the beast vestigial paddle limbs and also talons (as does the statblock); the paddles are now tipped with talons so both hold. The Psalter is now named in "Crossing one", from the public text of creature-the-psalter; its part in the hooks stays hidden here.
