---
id: "creature-stonescoria"
name: "Stonescoria"
entityType: creature
blurb: "A bound-earth remnant that keeps a hot fissure open and hurls scoria at moving caravans."
tags: ["creature", "aberration", "slab-underside", "earth", "artillery", "threat"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-earth", note: "its feeding cycle is fed by movement through an old earth scar, which it keeps active with each burst" }
role: artillery
statblocks:
  - { id: creature-stonescoria-dnd5e, system: dnd5e, label: "Standard", cr: 5 }
review:
  aiWritten: false
  action: keep
---
A Stonescoria is an earth-scar guardian that never learned how to become ordinary stone.
It rises from an unfinished earth-binding and is strongest while the seam remains active, so it reads movement as heat and heat as a threat.
Most prey never notice it until the first scoria arc hits the ground and makes the road itself wrong.

It is not Lodebound, which is a rooted, still anchor, and it is not Heftbound, which makes the same pressure work for containment. Stonescoria stays mobile, because if it stops, no one remembers the scar.
A caravan crossing through this scar is the exact danger shape: one line, many footprints, and one burst long enough to decide the next crossing.

A Stonescoria feeds on teams and loud lines, which is why it appears strongest where people move together and where silence should have come first. The practical counter is to split groups, move heat in decoy pockets, and avoid giving it a clean rhythm.

*The relay that keeps splitting.* A runner chain used a torch schedule across the slab-underside, and the torch disappeared where the seam was already open. The next runner reached the same stone in the same moment, saw the relay collapse into a wrong angle, and the route shifted while everyone stood still.

*The empty kiln.* A kiln rig still warm in a dead forge tunnel pulls stonescoria attention before dawn watch. The party can either move the heat, hold it at arm's length with false cadence, or move the crews before the first burst; every option is a live action.

*The bell cycle.* An old tunnel bell still rings in a Wastes valley every ten hours. A Stonescoria now keeps that schedule by its own split rhythm, so that one wrong moment in the wrong place means every burst points toward the last line of movement.

<!-- author-notes -->
GM answers:
- WHAT IT IS / ROLE: `Stonescoria` is the CR5 ABERRATION artillery for Batch F-3. It is a bound-earth remnant that turns movement into range pressure through repeated scoria bursts.
- WHAT IT DOES / BEAT: no split-on-kill residue here; the threat is area control and corridor forcing at range.
- CANON CHECKS: tied to `magic-earth` and `region` logic from seed; no forge economy invention.
- DEDUP (what it is not): not Lodebound (rooted and still), and not Heftbound (containment-style threat).
- EDGE CHOICE: one outward edge only, cosmology/attunedTo -> magic-earth.
