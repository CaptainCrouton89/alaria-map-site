---
id: "creature-pryscribe"
name: "Pryscribe"
entityType: creature
blurb: "A corridor hunter that follows the stacks' vermin blooms — cracking scroll-hives, lapping ink-swarms, scavenging the dead it finds, then skittering out of reach."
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
A pryscribe is a silverfish grown to the size of a hunting dog — flat, pale, fast, too many legs, and a flat wedge of a head it drives under things to lever them open. It runs the corridors of Zylogmus Eternus where the vermin breed, and it eats the vermin: blotcreel swarms it laps off the page, marginscroll garrisons it pries out of their hollowed rolls, and the stacks' dead it takes as it finds them, people included. It does not nest. It moves with the blooms, and a gallery that has just acquired a pryscribe is a gallery whose vermin were already out of hand.

### what it cracks

The wedge-head is the whole animal's purpose. A marginscroll's fortress is built to be held against fingers and pry-bars; it is not built against a thing that slides its own skull into the seam and walks its legs apart. The pryscribe peels the roll, drinks the colony out of it, and is three galleries away before anyone smells the broken parchment. Blotcreel it simply runs through, mouth open. Foliox it leaves alone as a rule — a horned phalanx is more trouble than a meal — but a calf strayed from the herd, or an old beast gone down, it will take. And where gallowstride has dropped something off the underside into the dark, the pryscribe is content to arrive afterward and clean the floor. What it kills it leaves as an ordinary carcass, gnawed and abandoned; there is nothing strange in its wake but the wreckage of whatever it opened.

### following the bloom

The pryscribe is a sign before it is a threat. It tracks vermin the way a vulture tracks the dying, and its presence in a gallery means the swarms there have crossed some line. Corridors that pay attention have learned to read it: follow a hunting pryscribe and it will take you to the bloom it is working — or to the body no one reported, the carrion someone in the corridor wanted left unfound. The animal does not care which. It only knows the smell of too much small life and of fresh death, and it goes to both.

### not the ceiling-hunter

The pryscribe is not the gallowstride, though both run the same corridors and both are quick. The gallowstride hunts you. It works the undersides and the inverted reaches, pitches a climber off its purchase, and waits in the moment after you think you have escaped — its whole craft is the drop. The pryscribe has no interest in dropping anyone. It wants the small fauna and the carrion, it hunts the bloom and not the person, and it runs the floors and walls cracking shells rather than lurking on a ceiling for a falling kill. Opposite quarry, opposite method. A party that mistakes one for the other prepares for the wrong fight: brace against being torn loose, and the pryscribe simply darts in, opens someone, and is gone before the brace matters.

### Hooks

*Read the runner.* A corridor has gone quiet and no one will say why. A pryscribe has been seen working its galleries for a tenday — which means the vermin are winning somewhere upstream, and the thing the party was hired to find may already be in the bloom the hunter is eating its way toward.

*The carrion it found.* A pryscribe keeps returning to one sealed gallery no swarm has any business in. It is not the bloom drawing it back. It is a body — and the party will reach it first only if they get there before the runner finishes.

*Crack the lock for us.* A faction wants a marginscroll-sealed roll opened and would rather not lose fingers doing it. They propose luring a pryscribe to the roll and harvesting whatever survives the peeling. The plan works. Controlling where the hunter goes next does not.

<!-- mechanics -->

See `content/codex/stats/pryscribe-dnd5e.yaml`.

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
