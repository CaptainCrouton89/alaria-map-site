---
id: "creature-breachdune"
name: "Breachdune"
entityType: creature
blurb: "A huge sand-burrower that lies submerged under a dune and erupts up through whatever crosses above it, scattering a herd in one heave."
tags: ["creature", "desert", "megafauna", "predator"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "2651", note: "a creature of the deep rain-shadow dunes of Kunagi, where loose sand runs deep enough for a body its size to swim and lie hidden" }
role: brute
statblocks:
  - { id: breachdune-dnd5e-standard, system: dnd5e, label: "Standard", cr: 10 }
review:
  aiWritten: false
  action: keep
---
A breachdune is a predator the size of a barge that swims through loose sand and kills by coming up underneath its prey. It hunts by feeling for a dense cluster of footfalls, and from below a tight caravan feels just like a herd. Caravan-masters who cross the deep Kunagi dunes know which stretches are breachdune ground. On those stretches they string the column out wide and thin and forbid anyone to bunch up.

The animal is shaped like a great blunt wedge. Overlapping armor plates the color of the surrounding dune cover its back, and its mouth opens across the whole front of its head. Its limbs are short and powerful, and it rows itself through the sand with them. On the surface it is slow and ungainly. In the deep, loose sand of the Kunagi rain-shadow it is fast, and it spends nearly its whole life there, lying still a few feet down. The only sign of a waiting breachdune is a faint sift of settling grit.

When animals cross above it, the breachdune feels their weight as tremors. It follows the most crowded part of the group without surfacing, then heaves its whole body straight up through that one spot. Sand blows out in a wall and animals are thrown off their feet. The rest of the herd bolts in every direction while the mouth closes on whatever stood directly above. The breachdune takes one or two beasts and sinks back under the churned sand before the survivors have finished running.

The first instant is the most dangerous. A breachdune that misses is clumsy in the open, and it digs itself back under rather than give chase. It hunts heavy prey that smaller predators cannot bring down, including full-grown cisternbacks and the desert mammoths that cross Kunagi. It will also take a longthirst caught on open sand, and longthirsts keep away from ground where they know a breachdune hunts.

When a breachdune moves onto a well-traveled Kunagi route, caravans begin to disappear on the same dune-field. Searchers find churned sand and scattered cargo, with no bodies and no sign of raiders. Traffic stops. A trade house that wants the road back has to kill an animal nobody can see or lose a week of travel going around it.

Some guides know the rule about spreading out but cannot say why it works. They tell their clients only that the ground "doesn't like a crowd." A long, straggling line is maddening to travel in, and a party may overrule the guide and close up. The guide may also die before explaining. Either way, the party learns the reason in the middle of the crossing, when the breachdune comes up under them.

<!-- author-notes -->
GM answer / mystery: the "quiet stretch / lost caravans" hook is resolved for the GM in-text — a breachdune working the route, not raiders; the churned sand and no bodies are the tells.

CANON: pure ecology, no cosmological/planar/strand claim, so world-systems-invariants.md is not engaged. Anchored to the Dunes of Kunagi (id 2651, verified: dunes-of-kunagi.md) — a vast rain-shadow desert with deep loose sand, the medium the creature's whole sand-swimming body requires, the reason it exists HERE.

DEDUP vs existing desert/wastes fauna: distinct from creature-sandshroud (a FLAT sand-swimmer that rises under bunched CROWDS and hunts massed feet — the breachdune is a HUGE bulk that erupts straight up through one dense point and uses the blast to scatter; after review this Sandshroud differentiation is REMOVED from the public body and kept here only, with the body defining the single-point breach geometry positively); from creature-wellwidow (a buried oasis ambusher that waits at one well for thirst to deliver prey — breachdune actively tracks and heaves under moving herds); from creature-barrowtusk (a wastes digger-GRAZER keystone that furrows crust while feeding — breachdune is a sand-swimming PREDATOR, not a grazer, and lives in Kunagi not the Wastes). Distinct from my own B5 (sunkwaste): the breachdune erupts under single prey/small targets and does NOT swallow whole; sunkwaste is the near-mythic route-closer that swallows — the two are deliberately kept apart in scale and signature.

FOOD WEB (prose, by name): takes the heaviest prey — cisternback adults, desert mammoth (existing), and even longthirst (B3) avoids its ground; contrasted with sandshroud by ambush geometry. Caravans named as the human side of the food web.

EDGE (one, outward): culture/originatedIn → 2651 (Dunes of Kunagi). Verified exists; originatedIn targets a PLACE (satisfied). One direction; reverse not authored. Chose originatedIn (a species with a clear home dune-system that shaped its body) over inhabits.

NAME: "Breachdune" — it breaches the surface (as a whale breaches) of the dune. Head -dune from batch B's exclusive pool, used once, 0 prior as a name suffix (grep: 0 names end in "dune"). Full name grep-clean (0 corpus, 0 entities).

VOICE (reworked after review): no Sandshroud name in the body — breach geometry defined POSITIVELY ("the strike is a single point"). No boldface, straight quotes, burstiness, no rule-of-three, no AI-vocab, no "not X but Y". Standard weight, NO death-residue section. STRUCTURE (read-five variation): section order INVERTED — opens danger-first (how caravans read breachdune ground) before the biology, the reverse of the others; NO formal `### Hooks` block — both levers (the silenced route a trade house must clear; the guide who knows the rule but not the reason) are integrated into the closing prose. Resolution beat is small-scale route danger, distinct from longthirst's endurance and sunkwaste's whole-route closure.
