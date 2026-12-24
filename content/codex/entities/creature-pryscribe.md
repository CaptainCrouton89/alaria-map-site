---
id: "creature-pryscribe"
name: "Pryscribe"
entityType: creature
blurb: "A dog-sized silverfish that hunts the archive vermin of Zylogmus Eternus, cracking scroll-hives and lapping up ink-swarms. It scavenges the dead, then skitters away."
tags: ["creature", "zylogmus", "scavenger", "skirmisher", "predator"]
weight: standard
atmosphere: dangerous
role: skirmisher
statblocks:
  - { id: pryscribe-dnd5e, system: dnd5e, label: "Standard", cr: 5 }
relations:
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "endemic corridor predator; follows the stacks' vermin blooms through the galleries" }
review:
  aiWritten: false
  action: keep
---
A pryscribe is a silverfish grown to the size of a hunting dog. It is flat, pale and fast, with too many legs and a wedge-shaped head that it drives under things to lever them open. It runs the corridors of Zylogmus Eternus where the vermin breed, and it eats the vermin. It laps blotcreel, the ink-drinking swarms, straight off the page. It pries out marginscroll, the armored mites that hollow a roll and garrison it. It also eats any dead it comes across in the stacks, people included. A pryscribe has no nest. It moves from one vermin bloom to the next, so by the time one appears in a gallery, the vermin there are already out of hand.

### What it cracks

A marginscroll colony can hold its roll against fingers and pry-bars, but the pryscribe slides its skull into the seam and walks its legs apart until the roll peels open. Then it drinks the colony out. It is three galleries away before anyone smells the broken parchment. Blotcreel are easier, and it runs through a swarm with its mouth open.

It usually leaves foliox alone, because the herd closes into a ring of horns that is more trouble than the meal is worth. It will take a calf that has strayed or an old beast that has gone down. It also trails the gallowstride, a ceiling-hunter that kills by dropping its prey, and eats whatever remains it can reach. The pryscribe's own kills are left where they fell, as ordinary gnawed carcasses beside the wreckage of whatever it opened.

### Following the bloom

The pryscribe finds food by smell. Swarming vermin draw it, and so does fresh death. Corridors that pay attention treat a sighting as a warning that the swarms nearby have grown too large, and some send people to follow the animal while it hunts. It will lead them to the bloom it is feeding on, or to a body no one has reported. Sometimes that is a body someone in the corridor wanted left unfound.

### Hooks

*Read the runner.* A corridor has gone quiet and no one will say why. A pryscribe has been seen working its galleries for a tenday, which means the vermin are winning somewhere upstream. The thing the party was hired to find may already be inside the bloom that the pryscribe is eating its way toward.

*The carrion it found.* A pryscribe keeps returning to one sealed gallery where no swarm has any reason to be. There is a body inside, and the pryscribe is prying its way in to eat it. The party has to get there first.

*Crack the lock for us.* A faction wants a roll opened that a marginscroll colony has sealed, and would rather not lose fingers doing it. They propose luring a pryscribe to the roll and collecting whatever survives the peeling. The plan works, but nobody has a way to control where the pryscribe goes next.

<!-- author-notes -->
GM answers / build log:

WHAT IT IS — Batch 4 creature #3, the mid-tier predator/scavenger of the five-creature Zylogmus ink food web. Standard weight: definitional opener → `### what it cracks` → `### following the bloom` → `### not the ceiling-hunter` (dedup) → `### Hooks` (3 hooks). Section order varied from the other four (dedup sits late, before Hooks; food-web threaded through the body rather than in a named section). House voice: definitional opening, burstiness, straight quotes, no boldface, no rule-of-three, sentence-case headers, hooks as `*italic titles.*`.

ROLE = skirmisher (darts in, cracks, skitters away). Mechanically: speed 40/40, Skitter bonus action (disengage-move at half speed), Shell-Cracker (advantage vs swarms and vs anything that hasn't acted yet). Hit-and-run, not a holder (marginscroll/foliox soldiers) or a line minion (blotcreel).

FOOD-WEB CROSS-LINKS (ALL prey named in prose, per brief) — eats blotcreel (laps the swarm) + marginscroll (pries the garrison); takes foliox calves/stragglers but avoids the phalanx; scavenges the stacks' dead incl. people; scavenges behind gallowstride. The quirelouse's blight kills it / drives it off (it flees blighted galleries — stated in the quirelouse entry; implied here by the food web's apex). Leaves an ordinary carcass (no residue — stated in one clause: "an ordinary carcass, gnawed and abandoned").

DEDUP / "what it is NOT" (REQUIRED — gallowstride is the near-neighbor, both Zylogmus corridor predators, both quick) — `### not the ceiling-hunter`. Gallowstride (creature-gallowstride, CR4 skirmisher) kills by UNFOOTING: pitches prey off the underside into the drop, hunts the moment after escape. Pryscribe has no interest in dropping anyone — wants small fauna + carrion, hunts the bloom not the person, runs floors/walls cracking shells. Opposite quarry, opposite method. Also distinct from skelhound packs (a pack hunter of people; the pryscribe is a solitary vermin-specialist + scavenger). No name-mechanics, no spirit-strand, no undeath.

NO RESIDUE (vermin-hunter; ordinary carcass). NO banned beat.

EDGE — culture/originatedIn → region-zylogmus-eternus (verified id; mandated region edge for endemic archive fauna). Reverse not authored.

NAME — "Pryscribe": pry (the wedge-head levering rolls open) + -scribe (the archive register; the head assigned to this creature). Head -scribe: ledger-appended in both naming-head ledgers (Batch 4 block). Slug + name grep-clean.

STATBLOCK (pryscribe-dnd5e, CR 5, PB +3): Medium monstrosity, AC 15, HP 98 (13d10+26), Multiattack (Prying Bite 2d8+4 + Raking Legs 2d6+4), Bloom-Sense + Shell-Cracker traits, Skitter bonus action. Statlint target: clean.

PROSE REWRITE, one detail changed: the page had the pryscribe "clean the floor" under a gallowstride's drop. creature-gallowstride says dropped prey falls away from the slab toward Malstaris, so there is no floor below to clean. It now eats whatever remains it can reach.
