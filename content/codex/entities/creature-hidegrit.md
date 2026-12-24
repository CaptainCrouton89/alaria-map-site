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
Hidegrit is a swarm of flat ticks the color of sand, carried across the dunes of Kalamesh by the herds it feeds on. A single tick is a hard brown thing like a seed that crawls into the warm crease behind a knee or under a tail and drinks, and one alone does little harm. They always come in swarms. They breed in the churned sand where a herd has bedded down, and when the next beast lies there they hatch by the thousand into its hide. From then on it wears them as a living crust that no grooming can clear.

The bites are small, and the itch does the real damage. A grazer crusted with hidegrit cannot stand still. It tosses its head, bolts, and rubs itself raw against rock, and when a whole herd is infested at once it will run until the weaker animals collapse. The ticks drink a host's blood while it lives and feed on its carcass if the stampede kills it. Within the hour they leave the downed beast and settle into the warm sand, where they wait for another herd to bed down on top of them.

Their most reliable hosts are the cisternbacks, the horned, water-storing grazers that cross Kalamesh in migrating herds and face danger by closing into a wall of horns. The itch can drive a cisternback away from its water, and a longthirst, which can go three months without drinking, then has all the time it needs to run the animal down. The flintdrouth benefits too. It hunts by splitting one beast from a herd and chasing it until the heat drops it, and the animals it cuts out are the ones already crawling with ticks and close to panic.

A caravan can carry an infestation for some time before anyone recognizes it. The draft-beasts rub themselves bloody and refuse the trough, so the drovers blame the water. By the time someone thinks to check the creases of a hide, the ticks have spread along the whole picket line. The drovers then have to burn the animals clean before the train spooks in the night.

The worst place to stop is often the one that looks safest. On a three-day crossing a guide may know of only one sheltered hollow, and every caravan rests its beasts there. Hidegrit can breed undisturbed in that bedded sand for a whole season. A party that does not know to press on to the next rest stop will finish the crossing with no animals at all.

<!-- author-notes -->
GM answer / mystery: no in-text mystery left open — the "herd won't water" hook resolves to ticks in the picket-line, stated for the GM in the second hook's own logic.

CANON: pure ecology, no cosmological claim, so nothing touches world-systems-invariants.md. Anchored to Dunes of Kalamesh (id 3683, verified on disk: dunes-of-kalamesh.md) — a real NE-Luquihn dune sub-region with open sand and herd crossings, which gives it a reason to exist HERE rather than as generic global vermin. No daemon, no strand, no magic source invoked.

DEDUP vs the 23 desert/wastes creatures: distinct from creature-duskseethe (carrion-VERMIN tide that rises from the Al G'hesh necropolis crust and strips bone — a wastes scavenger swarm, not a blood-parasite that rides living hosts); from creature-brinegrub (a daemon-spawned tithe-leech at a blood-altar, prayer-economy, not a free-living hide-parasite); from creature-the-tally (a distributed-will plague swarm that decides which caravan ROAD dies, CR14 leader — hidegrit is a dumb CR0.5 minion with no will). Hidegrit's hook is the maddening itch that turns grazers into a stampede the swarm then scavenges — a parasite-into-scavenger pivot none of the three share.

FOOD WEB (cross-links, in prose, by name): hidegrit rides cisternback (existing water-hoarding desert grazer) herds; its panic delivers stragglers to longthirst (my B3) and flintdrouth (my B2). Predator/prey links named without edges.

EDGE (one, outward, one direction): cosmology/inhabits → 3683 (Dunes of Kalamesh). Verified target exists. inhabits is valid for a place; reverse (inhabitedBy) NOT authored on the place. Chose inhabits over originatedIn because the swarm is an ongoing resident of the dune system, not making an origin-claim.

NAME: "Hidegrit" — hide (the host's skin it rides) + grit (the head; the tick's grit-colored hard body and the gritty crust it forms). Head -grit is from batch B's exclusive pool, used once, verified 0 prior uses as a name suffix (grep of /tmp/w14-names.txt: 0 names end in "grit"; "Gritburr" uses grit as a PREFIX, head -burr). Full name grep-clean (0 in corpus, 0 in entities).

VOICE: definitional opening, no boldface, straight quotes, burstiness, no rule-of-three, no AI-vocab, no "not X but Y". Minor weight → no death-residue section. STRUCTURE (read-five variation): minor weight, so NO `### Hooks` block and NO body subheads — the two levers (the herd that won't water; the bedding-ground trap that looks like mercy) are folded into a final prose paragraph. This is the plainest shape in the batch, distinct from longthirst/sunkwaste (formal hook blocks) and flintdrouth/breachdune (subheads + integrated levers).

STAT FIX (after review): the maddened-frenzy DC was un-derivable at DC 11 Wis; corrected to DC 10 Constitution = 8 + PB2 + the swarm's CON mod 0 (an irritant/toxin effect, so Con is the governing ability). statlint --strict clean.
