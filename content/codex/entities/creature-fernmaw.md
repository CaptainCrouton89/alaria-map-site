---
id: "creature-fernmaw"
name: "The Fernmaw"
entityType: creature
blurb: "A silent ambush beast that waits inside fern walls and turns rescue into the real hunt."
tags: ["creature", "forest", "predator", "beast", "lurker", "gaeic-melodies"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "Its ambush posture is keyed to the same faint vibration map that governs forest bracken collapse in Shorolyn and Pathanul corridors" }
  - { rel: culture, kind: originatedIn, target: "334", note: "Observed most often in bracken-heavy hollows where old routes from Shorolyn meet low-visibility canopy lines" }
role: lurker
statblocks:
  - { id: fernmaw-dnd5e-standard, system: dnd5e, label: "Standard", cr: 6 }
review:
  aiWritten: false
  action: keep
---
The Fernmaw is a waiting predator that turns a corridor into a mouth.

### The quiet it keeps
A Fernmaw does not stalk in circles. It fixes on one fern mouth or one deadfall fork and waits there until the route is fully set. It stays still enough that birds cross under it as if it were shade.

Then it moves once. If the prey is light enough, it wraps the body in bracken cords and drags it behind a wall of dead leaf. It does not chew quickly. It does not need to. Its work is to remove the body from the route and keep the route open for the next strike.

### Rescue clock
In this batch only, the Fernmaw keeps a narrow survival window. If a companion reaches the held victim and cuts the first two bracken cords before the end of the third round after restraint, the victim escapes with heavy wounds and no major injury.
If the window closes, the cords tighten until the route becomes quiet for days.

A Skelpit mistake wastes the rescue. Skelpits drop from above and punish the ground below them. Fernmaw waits in wall-thickness cover and pulls prey sideways through the green.

### Why it matters
Fernmaw zones overlap with Brambleweep lanes and with deep patrol routes that Mirethaws use after a strike. It uses the bodies left behind by the smaller hunters, and the same bracken patches it uses for ambush now become hazards for every passing scouting path.

A Deepgrove Gloampress can make the same rescue harder by packing the path with scent and false cover. The Fernmaw does not command that field. It only knows which panicked body will cross the fern mouth first.

### Hooks
*The marked patrol.* Scouts take the same Shorolyn fork at staggered times. The first returns with torn rope. The next returns with cut vines. The last returns with a new rule: no one enters the fern wall at first light.

*The third bell.* A bell can mark every minute in theory. A Fernmaw does not count minutes. Teams that ring too late hear silence, then the drag mark where two people stood.

*The rescue that worked.* A team does not win by killing it first. They win by splitting the first two cords before the final breath count and dragging one victim through open bracken.

<!-- author-notes -->
GM answers (mystery):
- The Fernmaw is a CR6 lurker focused on restraint and zone control, not raw damage.
- Rescue clock only appears in this slot for this batch.
- It does not operate continuously. It waits for one target, then becomes a corridor hazard.

Canon and edges:
- `cosmology/attunedTo -> magic-gaeic-melodies` is supported by route vibration behavior in the Shorolyn forest ecology.
- `culture/originatedIn -> 334` matches bracken-hollows in Shorolyn and gives the required biome reference coverage.

Food web:
- Hunts: the wounded output of Mirethaw and Brambleweep encounters.
- Is hunted by: larger territorial predators rarely, mostly by coordinated hunters and baited rescues.
- Coexists with: bracken-rich Loamheave and Shorolyn game paths without replacing them.

Dedup and what-it-is-not:
- Not a pitfall creature: no vertical drop mechanic.
- Not a Deepgrove Gloampress: no terrain-wide scent pressure.
- Not a guardwale: does not guard knotbeds and does not form fixed barricades.

Cross-batch links:
- Directly tied behaviorally to `creature-brambleweep`, `creature-mirethaw`, `creature-raggedvine`, and `creature-deepgrove-gloampress` for a full predator chain across roles.

Constraint checks:
- Lurker role and CR6 are set with escape window language.
- Rename removes role-self-naming from the previous label.
- Public prose avoids tidy rule-of-three sequencing.