---
id: "creature-mistorison"
name: "Mistorison"
entityType: creature
blurb: "A drifting swarm of pilgrims' half-finished prayers, risen off the dune-routes — harmless as motes, smothering to anyone who tries to pray near them."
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
A Mistorison is a swarm of prayers that were never finished. People crossing the deep dunes pray as they walk, half under the breath, and the desert breaks most of those prayers off before they are done — a dry mouth, a turned wind, a stretch of walking where the mind goes blank with heat. The current is supposed to carry the broken-off scraps away and disperse them, and over an ordinary road it does. Over a route walked by enough thirsty, frightened, praying people, season on season, the unfinished ones begin to snag on one another instead, and what gathers is a low drifting haze of half-petitions looking for the one thing they could not get: an ending.

They find it in a mind still praying. A Mistorison senses living devotion the way a fly senses meat, and it crowds in — a few breaths' worth of someone else's abandoned wants pressing at the edge of your own prayer, each one reaching for your attention to finish it. One scrap is nothing. The whole swarm at once will smother a working: a priest mid-rite loses the thread, a syncopath's reach fills with strangers' fragments, a caravan's dawn-prayer comes apart in a dozen mouths at once. The act of prayer is what draws and feeds them: they fasten onto a mind in the moment it reaches for the daemon and unravel the reaching, each mote trying to graft its own dropped ending onto the live one.

Scatter a Mistorison and it disperses like any cloud, and accomplishes little — the next caravan that crosses the route praying breeds another within a season, because the route is the cause and the route does not move. The desert crossings most of all belong to the Wendglides, which graze the motes off the current by the mouthful, and to the thing that governs the route's whole traffic of prayer, which lets the swarms gather where it wants pilgrims slowed and frightened and easy to read.

*The dawn-rite that will not hold.* A caravan-shrine on a long dune-crossing reports that its morning prayer has stopped working — the celebrant's words dissolve into half-sentences that are not his and scatter before a whole prayer ever reaches the current. The pilgrims are blaming a curse, or each other, and the caravan is days from turning back over it. The cause is a Mistorison thick over the shrine-ground, and the fix is either to pray elsewhere or to find what has been holding pilgrims on this exact patch long enough to feed it.

<!-- author-notes -->
GM answer / what it is: D1 of the Batch-D desert-pilgrim petition-pipeline. A CR 1/2 minion swarm of un-dispersed half-prayers shed by pilgrims crossing the dunes. It is the chaff of the petition-economy — the prayers that never got finished or sent — risen as ambient current-fauna. Active devotion draws it: a prayer/spell/psy working pulls the swarm in, and it smothers that working by crowding the praying mind to graft its own dropped endings onto the live one. Mystery in the hook (the dawn-rite failing) resolves to: a Mistorison fed by pilgrims held too long on one patch — and the thing holding them is The Psalter (D5), the cross-link payoff.

CANON COHERENCE: built straight from plane-psywinds.md / magic-psy-magic.md — living minds "shed thought into the current," prayer rides the Psywinds toward daemons, and "fragments linger in the current." A Mistorison is the unfinished-prayer case of that exact mechanic. Asserts nothing new about the Psywinds. Not undead, no strand, no daemon-lineage — it is spent surface-prayer, not a person; the three-strand death model is untouched. NOT framed as Faesong/Bryn sun-worship: these are daemon-directed petitions on the Psywinds, kept distinct from Melera's harmony-aspect per the canon constraint.

DEDUP: vs creature-driftnit (W4) — the Driftnit is a single generic half-THOUGHT mote that itches a quiet mind in isolation; the Mistorison is a SWARM specifically of half-PRAYERS, drawn to active devotion, that smother a working in a crowd. Opposite trigger (Driftnit bites the empty calm; Mistorison bites the busy praying mind), opposite scale (one mote vs swarm). vs creature-tithereave/brinegrub (prayer-economy parasites) — those SKIM the life-tithe off intact prayers; the Mistorison steals nothing and carries no tithe, it is the failed prayers themselves and only gets in the way. Logged, not in public prose. vs creature-graveskein — Graveskein is the DEAD's last-thoughts over a grave-field; Mistorison is the LIVING's unfinished prayers over a travel-route.

FOOD-WEB CROSS-LINKS (in prose): Wendglide (D2) grazes Mistorison motes off the current; The Psalter (D5) lets the swarms gather to slow/frighten/read pilgrims. Base resource of the pipeline.

RESOLUTION BEAT: (i)-adjacent — "scatter it, the route breeds another next season." Used here once in the batch (D4 uses a different beat; D2/D3/D5 none). Not the bound-family litany.

EDGE (one, one direction; reverse computes): cosmology/inhabits → plane-psywinds (verified on disk; ambient current-fauna, matching the Driftnit/Graveskein pattern). No second edge. Prose names Wendglide / The Psalter / pilgrims for readability + auto-link.

NAME: "Mistorison" = mist (the drifting low haze/swarm form) + -orison (an archaic word for a prayer — exactly what the motes are). Head -orison: exclusive Batch-D pool, used once in my batch, grep-verified 0 prior uses as a creature-name head, 0 hits in corpus-names.txt. Slug creature-mistorison fresh.

VOICE: definitional opening ("a swarm of prayers that were never finished"); no boldface; straight quotes; burstiness; no rule-of-three; no "not X but Y"; no AI-vocab; minor-weight length (3 short paragraphs + 1 hook, no internal headers). Statblock mistorison-dnd5e-standard lints --strict clean (PB+2; attack +4 = 2+dex2; concentration DC 11 = 8+2+cha1; hp 22 vs 5d8; passive 11 = 10+wis1; standard swarm condition-immunities).
