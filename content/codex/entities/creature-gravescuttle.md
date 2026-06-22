---
id: "creature-gravescuttle"
name: "Gravescuttle"
entityType: creature
blurb: "A soldier-swarm of tomb beetles that armors itself in grave grit and turns every breached barrow into moving teeth."
tags: ["creature", "cave", "swarm", "barrow", "vermin"]
weight: minor
atmosphere: cursed
relations:
  - { rel: culture, kind: originatedIn, target: "1363", note: "first catalogued in the breached side-galleries of the Tomb of Angi, where heat-hardened grave grit gives the swarms their shell" }
role: soldier
statblocks:
  - { id: gravescuttle-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A gravescuttle is a barrow swarm that wears the tomb it is eating. Each beetle is small enough to pass through a coin-slot crack, and each one carries a shard of coffin salt, bone grit, or heat-glazed ash pressed into the wax of its back. A single beetle is a fingernail with legs. A swarm is a patch of floor that decides to climb.

### The moving barrow

The first stable swarms were recorded in the Tomb of Angi, where the side-galleries run warm enough to bake grave dust into a hard shell. Since then they have moved along pack roads in sealed reliquary boxes and in the cuffs of thieves who thought the dust was harmless. They do not need the dead to stay whole. They need only a place where burial matter has been ground fine and left dry, which makes the cave mouths of old tombs perfect feeding ground.

Saltcrawls follow after a Gravescuttle opens a corpse, licking the wet seams the swarm leaves. Hushchitin wait above that trail. The Barrowgrind eats the swarms whole when it finds them, shell and dust together, and the swarms answer by flooding the cracks around its sleeping plates to strip any loose flesh before the giant wakes.

### What the swarm does

A Gravescuttle fights like a disciplined floor. It does not rush in a cloud. It rolls over boots, up calves, under armor straps, and into mouths opened to shout. The grit on its back makes it hard to crush underfoot, and the same grit turns every bite into a filed edge. Delvers who survive one learn the practical rule: get off the floor. A rope, a ledge, a coffin lid held high enough to stand on, anything that breaks contact buys time.

### Hooks

*The reliquary that clicks.* A shrine at a cave mouth receives a returned reliquary from Angi's old routes, and the box begins clicking after sunset. Opening it in town spreads the swarm through every dry wall crack within an hour. Burning the shrine saves the street and destroys the proof of who sent it.

*The polished bones.* A burial company is accused of robbing graves because every opened crypt is left with bones scraped clean and jewelry untouched. The culprit is a Gravescuttle colony moving behind the saltcrawls, and the real question is why someone has been opening crypts just enough for the swarm to get in.

<!-- author-notes -->
GM answers:
- The clicking reliquary was deliberately seeded by a tomb robber who wanted the shrine blamed for grave desecration; the swarm itself has no agenda. The polished-bones mystery is Gravescuttle feeding plus an unknown human opener, giving the GM a social suspect and a monster site.
- Canon proof: Tomb of Angi id 1363 is a volcanic burial site guarded by fire elementals and magma constructs. I use side-galleries and heat-hardened grave grit, leaving Angi's heart, guardians, and treasures untouched. No daemon lineage, no Malstaris, no spirit-name mechanic.
- Dedup / what it is NOT: creature-graveskein is Psywinds dead-thought weather over a killing-field; Gravescuttle is physical vermin with shells and bites. creature-gravepall is Malstaric shadow-strand megafauna; Gravescuttle has no strand appetite. creature-seamslake is an acid ooze in stone seams; Gravescuttle is a mobile swarm that uses cracks as roads.
- Food web: Gravescuttle opens carrion for Saltcrawl; Hushchitin hunts the Saltcrawl trails that follow the swarm; Barrowgrind consumes Gravescuttle when it grinds through a barrow. Existing-fauna references by id: distinct from creature-graveskein, creature-gravepall, creature-seamslake.
- Edge: culture/originatedIn -> 1363 (Tomb of Angi), verified in wave13-canon-ids.md. One direction only.
- Name/head: Gravescuttle uses locked head -scuttle. Grep of creature name lines found no existing -scuttle head use; slug and stat id collision checks were clean. The grave- prefix is tolerated because the head is distinct and the concept is physical swarm-vermin, not death magic.
- Beat/weight: CR2 soldier swarm-vermin, minor. No death-residue section; no banned resolution beat.
