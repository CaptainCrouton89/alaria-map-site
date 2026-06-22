---
id: "creature-raggedvine"
name: "The Raggedvine"
entityType: creature
blurb: "A vine-anchored swarm that drops from brush and strips living flesh before sinking back into the canopy."
tags: ["creature", "forest", "forest-predator", "vermin", "swarm", "predator", "gaeic-melodies"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "The swarm follows Gaea-lineage resonance through old vine scar-lines that mark disturbed root corridors" }
  - { rel: culture, kind: originatedIn, target: "334", note: "Observed in Shorolyn high forest where logging scars and old vine scars keep it tied to broken corridors" }
role: minion
statblocks:
  - { id: raggedvine-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.5 }
review:
  aiWritten: false
  action: keep
---
The Raggedvine is a living, writhing knot of vine-backed mites that drops from overhanging brush and moves as if it is a single animal.

### The short edge
The swarm feeds on moving heat. It is an animal mass that borrows vine cover, and that distinction matters when a crew tries to burn the plants and call the route safe. It waits for a runner or a pack mule to pass under the right branch, then slides down in a living thread and sinks into soft skin around gear straps. The first bite is a warning. The second starts a frenzy under the skin, usually enough for another strike before the thing stops being seen.

A raggedvine is a traveling clump of many small forms, each one the length of a thumbnail, that can pass through a two-finger gap. The swarm survives by letting any lost piece disappear into the mass. The clump moves toward vibration and heat, then fades to vine and dust when the pulse breaks.

Whipleaf and mirkspeck mistakes are common. A whipleaf makes one canopy lash and flees. The raggedvine stays on the body until enough of the body opens. Mirkspeck belongs to hush-dark carrion routes; raggedvine needs disturbed forest edge and living warmth.

### Food and fear
The swarm prefers weak moments: a logger stepping over old brush or a deer stumbling downhill with blood in its coat. It eats around a soft scrape and leaves a wet trail for larger predators. Mirethaws use those trails when they chase, and Fernmaws pull that trail into deeper ambushes.

Because the swarm is small and many, it is easy to miss until your feet are already wrong. The Shorolyn road teams leave black cloth or hard oil on every route that cuts through old vine scars for a reason: they are avoiding an organized bite swarm.

### Hooks
*The logging corridor.* A foreman in Shorolyn opens a new route through a stand with old rope scars and thinks he reduced risk. Two crews later, the new line has a casualty count and a local who will pay to close it for a month.

*The false fresh track.* Two hunters follow a broken brush line to a boar that vanished at dusk. The trail is perfect up to a wet hollow where the boar never stepped.

*The shrine that can still hear it.* A shrine-keeper in the western hamlet keeps old vine bundles out of the house roofline and refuses to sleep through a shift. Their story is simple: they stopped hearing raggedvine hissing in the night, and fewer children wake with bitten ankles.

<!-- author-notes -->
GM answers (mystery):
- The mystery is direct. The creature is a swarm predator anchored to canopy routes. It drops when there is warm movement on those routes and remains until prey is bitten enough to draw a group to follow.
- It does not imitate voice or cast spores. The threat is the timing and route bias, not a hidden spell.

Canon and edges:
- `cosmology/attunedTo -> magic-gaeic-melodies` is valid for this forest corridor behavior and keeps this within the Wave 12 gaeic-melodies cluster.
- `culture/originatedIn -> 334` is valid and verified in `shorolyn-forest.md` as a managed and broken forest where old vine scars persist.

Food web and deductions:
- Prey: runners, pack mules, boars, and exhausted scouts along vine scar corridors.
- Predators: Mirethaw follows its feeding scraps; Brambleweep uses the wounded as easy drag prey in shared edge routes; Fernmaw takes the delayed rescue attempts.
- What it is not:
  - Not whipleaf: no canopy lash strike pattern; this is persistent multi-part drop-and-feed behavior.
  - Not mirkspeck: not a dark swamplike carrion swarm; this is a forest floor corridor creature.

Cross-batch links:
- Named and mechanically linked by behavior into the `creature-mirethaw` to `creature-brambleweep` to `creature-fernmaw` corridor chain.

Voice check:
- Definitional opening, varied section order, no tidy rule-of-three public prose.
- Definite-article descriptive name and head constraint satisfied: `-vine` used once in the batch.