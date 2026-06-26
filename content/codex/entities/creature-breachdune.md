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
Caravan-masters who cross the deep Kunagi dunes know certain stretches as breachdune ground, and on those stretches they string the column wide and thin and forbid anyone to bunch up. A breachdune is a hunter the size of a barge that swims through loose sand and kills by coming up underneath, and what it reads as prey is a dense pattern of footfalls — which is exactly what a tight caravan looks like from below.

It is built like a great blunt wedge, armored along the back in overlapping plates the color of the dune it hides in, with a mouth that opens across the whole front of its head and short powerful limbs that scull it through deep sand the way oars scull a hull through water. On the surface it is slow and ungainly. Below, in the deep loose sand of the Kunagi rain-shadow, it is fast, and it spends nearly its whole life down there, lying still a few feet under with only the faint sift of settling grit to mark where it waits.

The strike is a single point. A breachdune feels weight crossing above it as a pattern of tremors, tracks the one densest knot of that pattern without ever surfacing, and heaves its whole bulk straight up through it at once. The eruption does half the work: sand blows out in a wall, animals are flung off their feet, and the herd shatters in every direction while the mouth is already closing on whatever stood directly above. One heave, one or two beasts taken, and it sinks back under the churned sand before the survivors have finished bolting. The danger is entirely in that first instant — a breachdune that misses its heave is a clumsy thing on the open surface and digs itself back under rather than chase. It takes the heavy prey the lighter hunters cannot: full-grown cisternbacks, the desert mammoths that cross Kunagi, and even a longthirst caught on open sand will heave clear of ground a breachdune is known to work.

That is why the wide, thin line is the law of those crossings, and why a stretch that has gone wrong is read by its silence. A well-traveled Kunagi route falls quiet — caravans lost on the same dune-field with no sign of raiders, no bodies, only churned sand and scattered cargo — and a trade house that wants the road back has to clear a thing it cannot see or surrender a week of travel routing around it. The harder trouble is a guide who knows the rule but not the reason: a party that overrules the maddening sprawl of the line, or whose guide dies before explaining why the ground "doesn't like a crowd," learns it mid-crossing.

<!-- author-notes -->
GM answer / mystery: the "quiet stretch / lost caravans" hook is resolved for the GM in-text — a breachdune working the route, not raiders; the churned sand and no bodies are the tells.

CANON: pure ecology, no cosmological/planar/strand claim, so world-systems-invariants.md is not engaged. Anchored to the Dunes of Kunagi (id 2651, verified: dunes-of-kunagi.md) — a vast rain-shadow desert with deep loose sand, the medium the creature's whole sand-swimming body requires, the reason it exists HERE.

DEDUP vs existing desert/wastes fauna: distinct from creature-sandshroud (a FLAT sand-swimmer that rises under bunched CROWDS and hunts massed feet — the breachdune is a HUGE bulk that erupts straight up through one dense point and uses the blast to scatter; after review this Sandshroud differentiation is REMOVED from the public body and kept here only, with the body defining the single-point breach geometry positively); from creature-wellwidow (a buried oasis ambusher that waits at one well for thirst to deliver prey — breachdune actively tracks and heaves under moving herds); from creature-barrowtusk (a wastes digger-GRAZER keystone that furrows crust while feeding — breachdune is a sand-swimming PREDATOR, not a grazer, and lives in Kunagi not the Wastes). Distinct from my own B5 (sunkwaste): the breachdune erupts under single prey/small targets and does NOT swallow whole; sunkwaste is the near-mythic route-closer that swallows — the two are deliberately kept apart in scale and signature.

FOOD WEB (prose, by name): takes the heaviest prey — cisternback adults, desert mammoth (existing), and even longthirst (B3) avoids its ground; contrasted with sandshroud by ambush geometry. Caravans named as the human side of the food web.

EDGE (one, outward): culture/originatedIn → 2651 (Dunes of Kunagi). Verified exists; originatedIn targets a PLACE (satisfied). One direction; reverse not authored. Chose originatedIn (a species with a clear home dune-system that shaped its body) over inhabits.

NAME: "Breachdune" — it breaches the surface (as a whale breaches) of the dune. Head -dune from batch B's exclusive pool, used once, 0 prior as a name suffix (grep: 0 names end in "dune"). Full name grep-clean (0 corpus, 0 entities).

VOICE (reworked after review): no Sandshroud name in the body — breach geometry defined POSITIVELY ("the strike is a single point"). No boldface, straight quotes, burstiness, no rule-of-three, no AI-vocab, no "not X but Y". Standard weight, NO death-residue section. STRUCTURE (read-five variation): section order INVERTED — opens danger-first (how caravans read breachdune ground) before the biology, the reverse of the others; NO formal `### Hooks` block — both levers (the silenced route a trade house must clear; the guide who knows the rule but not the reason) are integrated into the closing prose. Resolution beat is small-scale route danger, distinct from longthirst's endurance and sunkwaste's whole-route closure.
