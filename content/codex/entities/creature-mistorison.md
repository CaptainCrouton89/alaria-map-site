---
id: "creature-mistorison"
name: "Mistorison"
entityType: creature
blurb: "A drifting swarm of pilgrims' half-finished prayers that rises over the desert routes. A single mote is harmless, but a swarm smothers the prayers and spells of anyone near it."
tags: ["creature", "psywinds", "swarm", "minion"]
weight: minor
atmosphere: sacred
role: minion
statblocks:
  - { id: mistorison-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.5 }
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-psywinds", note: "a swarm of pilgrims' unfinished prayers that snagged in the current instead of dispersing — ambient prayer-fauna of the Psywinds, risen over the desert crossing-routes" }
review:
  aiWritten: false
  action: keep
---
A Mistorison is a swarm of prayers that were never finished. It looks like a low, drifting haze. People crossing the deep dunes pray under their breath as they walk, and the desert interrupts most of those prayers: a mouth goes dry, the wind turns, or the heat empties the mind for a stretch of the march. Prayers travel to the daemons on the Psywinds, the current that carries all thought, and over an ordinary road that current breaks up the unfinished scraps and disperses them. Some desert routes are walked season after season by great numbers of thirsty, frightened people, all of them praying. There the scraps snag on one another and gather into a swarm.

Each mote in the swarm is trying to get its prayer finished, and it needs a praying mind to do it. A Mistorison senses living devotion the way a fly senses meat. When someone nearby begins to pray, the motes crowd in and try to graft their own missing endings onto the prayer being spoken. The person praying feels strangers' abandoned wants pressing for attention. One mote does no harm. A whole swarm can smother a prayer or a spell completely. A priest in the middle of a rite loses his place, and a syncopath reaching out along the current finds it full of other people's fragments. When a whole caravan prays together at dawn, the prayer falls apart in a dozen mouths at once.

A Mistorison can be scattered like any cloud, but this accomplishes little. The next caravan to pray its way across the route breeds another within a season. Wendglides thin the swarms by grazing the motes off the current, and they are most common over the desert crossings. The Psalter, the creature that controls which prayers get through on its pilgrim-route, has its own use for the swarms. It lets them gather where it wants pilgrims slowed down and frightened, because frightened pilgrims are easy to read.

*The dawn-rite that will not hold.* A caravan-shrine on a long dune-crossing reports that its morning prayer has stopped working. The celebrant's words dissolve into half-sentences that are not his, and no whole prayer ever reaches the current. The pilgrims are blaming a curse, or each other, and the caravan is days from turning back. The cause is a Mistorison hanging thick over the shrine-ground. The caravan can pray somewhere else, or the party can find out what has been holding pilgrims on this one patch long enough to feed a swarm.

<!-- author-notes -->
GM answer / what it is: D1 of the Batch-D desert-pilgrim petition-pipeline. A CR 1/2 minion swarm of un-dispersed half-prayers shed by pilgrims crossing the dunes. It is the chaff of the petition-economy — the prayers that never got finished or sent — risen as ambient current-fauna. Active devotion draws it: a prayer/spell/psy working pulls the swarm in, and it smothers that working by crowding the praying mind to graft its own dropped endings onto the live one. Mystery in the hook (the dawn-rite failing) resolves to: a Mistorison fed by pilgrims held too long on one patch — and the thing holding them is The Psalter (D5), the cross-link payoff.

CANON COHERENCE: built straight from plane-psywinds.md / magic-psy-magic.md — living minds "shed thought into the current," prayer rides the Psywinds toward daemons, and "fragments linger in the current." A Mistorison is the unfinished-prayer case of that exact mechanic. Asserts nothing new about the Psywinds. Not undead, no strand, no daemon-lineage — it is spent surface-prayer, not a person; the three-strand death model is untouched. NOT framed as Faesong/Bryn sun-worship: these are daemon-directed petitions on the Psywinds, kept distinct from Melera's harmony-aspect per the canon constraint.

DEDUP: vs creature-driftnit (W4) — the Driftnit is a single generic half-THOUGHT mote that itches a quiet mind in isolation; the Mistorison is a SWARM specifically of half-PRAYERS, drawn to active devotion, that smother a working in a crowd. Opposite trigger (Driftnit bites the empty calm; Mistorison bites the busy praying mind), opposite scale (one mote vs swarm). vs creature-tithereave/brinegrub (prayer-economy parasites) — those SKIM the life-tithe off intact prayers; the Mistorison steals nothing and carries no tithe, it is the failed prayers themselves and only gets in the way. Logged, not in public prose. vs creature-graveskein — Graveskein is the DEAD's last-thoughts over a grave-field; Mistorison is the LIVING's unfinished prayers over a travel-route.

FOOD-WEB CROSS-LINKS (in prose): Wendglide (D2) grazes Mistorison motes off the current; The Psalter (D5) lets the swarms gather to slow/frighten/read pilgrims. Base resource of the pipeline.

RESOLUTION BEAT: (i)-adjacent — "scatter it, the route breeds another next season." Used here once in the batch (D4 uses a different beat; D2/D3/D5 none). Not the bound-family litany.

EDGE (one, one direction; reverse computes): cosmology/inhabits → plane-psywinds (verified on disk; ambient current-fauna, matching the Driftnit/Graveskein pattern). No second edge. Prose names Wendglide / The Psalter / pilgrims for readability + auto-link.

NAME: "Mistorison" = mist (the drifting low haze/swarm form) + -orison (an archaic word for a prayer — exactly what the motes are). Head -orison: exclusive Batch-D pool, used once in my batch, grep-verified 0 prior uses as a creature-name head, 0 hits in corpus-names.txt. Slug creature-mistorison fresh.

VOICE: definitional opening ("a swarm of prayers that were never finished"); no boldface; straight quotes; burstiness; no rule-of-three; no "not X but Y"; no AI-vocab; minor-weight length (3 short paragraphs + 1 hook, no internal headers). Statblock mistorison-dnd5e-standard lints --strict clean (PB+2; attack +4 = 2+dex2; concentration DC 11 = 8+2+cha1; hp 22 vs 5d8; passive 11 = 10+wis1; standard swarm condition-immunities).
