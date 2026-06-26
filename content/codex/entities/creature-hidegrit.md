---
id: "creature-hidegrit"
name: "Hidegrit"
entityType: creature
blurb: "A swarm of sand-ticks that rides the hides of desert grazers and itches them into blind stampedes, then feeds on whatever the panic kills."
tags: ["creature", "desert", "swarm", "vermin", "parasite"]
weight: minor
atmosphere: nature
relations:
  - { rel: cosmology, kind: inhabits, target: "3683", note: "endemic to the towering dunes of Kalamesh, where the big grazing herds it rides cross the open sand" }
role: minion
statblocks:
  - { id: hidegrit-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.5 }
review:
  aiWritten: false
  action: keep
---
Hidegrit is a swarm of flat sand-ticks the color of grit, and the herds of Kalamesh carry it everywhere they go. A single tick is nothing, a hard brown seed that crawls into the warm crease behind a knee or under a tail and drinks. They are never single. They breed in the churned sand where a herd beds down, hatch by the thousand into the hide of the next beast that lies there, and ride it out across the dunes as a living crust no grooming can clear.

The bite itself is small. The danger is what a maddened animal does with it. A grazer crusted with hidegrit cannot stand still — it tosses, bolts, rubs itself raw against rock, and a whole herd taken at once will run until the weak ones founder. Hidegrit feeds twice from that: on the blood while the host lives, and on the carcass once the stampede leaves one behind. The swarm pours off a downed beast within the hour and waits in the warm sand for the next herd to bed down on top of it.

The cisternbacks that cross Kalamesh in their horn-walled migrations are the swarm's surest hosts, and a cisternback driven off its water by the itch is a cisternback a longthirst can run down at leisure. Where a flintdrouth's coursing splits a herd, the loners it cuts out are the ones already crawling — hidegrit and the courser hunt the same panic from opposite ends.

For a caravan the swarm is a quiet emergency. Draft-beasts begin rubbing themselves bloody and refusing the trough, and the drovers blame the water until someone thinks to check a hide-crease and finds the picket-line already crawling — with the only question being whether the animals can be burned clean before the whole train spooks in the night. The worst of it is where the trap looks like mercy: a guide's one sheltered hollow on a three-day crossing, the place every caravan stops to rest the beasts, is exactly the bedded ground a season of hidegrit has bred in undisturbed, and a party that does not know to find the next rest-stop arrives with no animals at all.

<!-- author-notes -->
GM answer / mystery: no in-text mystery left open — the "herd won't water" hook resolves to ticks in the picket-line, stated for the GM in the second hook's own logic.

CANON: pure ecology, no cosmological claim, so nothing touches world-systems-invariants.md. Anchored to Dunes of Kalamesh (id 3683, verified on disk: dunes-of-kalamesh.md) — a real NE-Luquihn dune sub-region with open sand and herd crossings, which gives it a reason to exist HERE rather than as generic global vermin. No daemon, no strand, no magic source invoked.

DEDUP vs the 23 desert/wastes creatures: distinct from creature-duskseethe (carrion-VERMIN tide that rises from the Al G'hesh necropolis crust and strips bone — a wastes scavenger swarm, not a blood-parasite that rides living hosts); from creature-brinegrub (a daemon-spawned tithe-leech at a blood-altar, prayer-economy, not a free-living hide-parasite); from creature-the-tally (a distributed-will plague swarm that decides which caravan ROAD dies, CR14 leader — hidegrit is a dumb CR0.5 minion with no will). Hidegrit's hook is the maddening itch that turns grazers into a stampede the swarm then scavenges — a parasite-into-scavenger pivot none of the three share.

FOOD WEB (cross-links, in prose, by name): hidegrit rides cisternback (existing water-hoarding desert grazer) herds; its panic delivers stragglers to longthirst (my B3) and flintdrouth (my B2). Predator/prey links named without edges.

EDGE (one, outward, one direction): cosmology/inhabits → 3683 (Dunes of Kalamesh). Verified target exists. inhabits is valid for a place; reverse (inhabitedBy) NOT authored on the place. Chose inhabits over originatedIn because the swarm is an ongoing resident of the dune system, not making an origin-claim.

NAME: "Hidegrit" — hide (the host's skin it rides) + grit (the head; the tick's grit-colored hard body and the gritty crust it forms). Head -grit is from batch B's exclusive pool, used once, verified 0 prior uses as a name suffix (grep of /tmp/w14-names.txt: 0 names end in "grit"; "Gritburr" uses grit as a PREFIX, head -burr). Full name grep-clean (0 in corpus, 0 in entities).

VOICE: definitional opening, no boldface, straight quotes, burstiness, no rule-of-three, no AI-vocab, no "not X but Y". Minor weight → no death-residue section. STRUCTURE (read-five variation): minor weight, so NO `### Hooks` block and NO body subheads — the two levers (the herd that won't water; the bedding-ground trap that looks like mercy) are folded into a final prose paragraph. This is the plainest shape in the batch, distinct from longthirst/sunkwaste (formal hook blocks) and flintdrouth/breachdune (subheads + integrated levers).

STAT FIX (after review): the maddened-frenzy DC was un-derivable at DC 11 Wis; corrected to DC 10 Constitution = 8 + PB2 + the swarm's CON mod 0 (an irritant/toxin effect, so Con is the governing ability). statlint --strict clean.
