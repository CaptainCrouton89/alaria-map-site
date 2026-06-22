---
id: "creature-fangfern"
name: "Fangfern"
entityType: creature
blurb: "A quick-moving fern-thicket beast that runs the rot corridors and turns every retreat into a controlled ambush."
tags: ["creature", "forest", "plant", "fungal", "skirmisher", "predator"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "it moves where the same old root-signature pulses as a low hum beneath damp leaf beds" }
  - { rel: culture, kind: originatedIn, target: "298", note: "its preferred range is the deeper runs and training corridors of Promisewood where fern, rot and game-paths interlock" }
role: skirmisher
statblocks:
  - { id: fangfern-dnd5e-standard, system: dnd5e, label: "Standard", cr: 5 }
review:
  aiWritten: false
  action: keep
---
A fangfern is a plant-bodied skirmisher built around motion and misdirection. What looks like a single fern-thicket at a glance is actually a body of fused fronds, each one tipped with hooked tissue that can snag flesh and fold back into the next lane before a hunter can set footing.

### The movement loop
The creature does not fight where it is seen. It runs a ring of fern-shadows, then closes one lane at the moment an enemy commits. What a victim registers as noise and torn leaves is already a strike under the leg, and by the time anyone turns the fangfern has gone five paces off with another body pinned under the next knot.

Some of that speed comes from pure physiology, and some from nearby fungal guides. Fangfern moves fastest where Mirkmoss knots and Needleknot scents are fresh. Local word for the behavior: "following the cut," because it follows corridors where rot has already opened the way.

### Not Loamheave
A fangfern is not a Loamheave. A Loamheave moves by long, song-driven drifts and uses old seams as a highway. A fangfern uses ground contact, short-range fern thrust, and pre-opened ambush lines.

It is also not a carrion-only feeder like the bloated deadfall you may see under old logging roads. Fangfern uses carrion for nutrition only when prey fails the ambush. Its preference is living flesh, and it drops a body where its allies can find it quickly.

### Hook shape
An outpost captain on the old hunting road near Goldwood asked three times why fangfern never takes the strongest fighter first. The answer is always the same: they are never first on a line. A fangfern needs another failure before it bites deep.

*The caravan loss.* A caravan from Promisewood had one dead bull and no corpse when dawn came. By noon they had lost a second. The route was no longer walkable because the fern tracks were now crossed by fresh needleknot vines.

*The bell-warning.* In Pathanul, one monastery uses a bell pattern to tell scouts where the fangfern lanes are changing. Each pattern means a different direction to retreat. If scouts miss the bells and fight the creature early, they are always outflanked by sunset.

*The territorial marker.* A Heartwode envoy once asked whether the creature could be used as a boundary post. It can, for a season, if the line is kept cold and clean. But the envoy's unit learned that a still creature is usually the beginning of a move, not the end.

<!-- author-notes -->
GM answers / mystery:
- This creature is a skirmisher built around lane control and retreat-then-reengage, not a stationary brute.
- The key lever is terrain interaction: fern lanes, rot waypoints, and quick repositioning make encounters about movement discipline.

Canon-coherence:
- `cosmology/attunedTo -> magic-gaeic-melodies` is a safe ecological claim for a forest fungal beast.
- `culture/originatedIn -> 298` links to Promisewood interior movement corridors.
- No forbidden classed undead or spirit-edge.

Dedup / what-it-is-not:
- Not a Loamheave, because this creature does not drift with old-song currents and does not rely on movement by vibration channels alone.
- Not a corpse-gatherer of dead wood only: it targets moving prey and uses ambush loops.
- Not a simple fern creature from older lists: its fern tissue is part of a fungal combat body with burst movement and frond-rake attacks.

Food web:
- The main prey is the same game and scouting traffic that Heartwode-haunted hunters work, making it a practical indicator of dangerous corridors.
- It follows needleknot's opened lines and leaves fresh kills for mirkmoss to consume.
- Cloudslick relies on these opened lanes to place distant pods and does not generally attack a fangfern unless disturbed.

Edge summary:
- `magic-gaeic-melodies` and `298` only.

Balance notes:
- CR5 chosen for high mobility plus skirmish control behavior.
- The attack suite favors reposition and repeat engagements over sustained one-shot damage so the creature reads as a skirmisher.
- No heavy resistances or saving throw chains to keep the profile clear and statlint-friendly.