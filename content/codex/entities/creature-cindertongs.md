---
id: "creature-cindertongs"
name: "Cindertongs"
entityType: creature
blurb: "The forges' greatest survivor, an ancient manipulator-arm gone feral, still pinning crews as stock while the cold fire sleeps beneath it."
tags: ["creature", "construct", "astral", "celestial-forges", "brute", "legendary"]
weight: legendary
atmosphere: ancient
role: brute
statblocks:
  - { id: creature-cindertongs-dnd5e-standard, system: dnd5e, label: "Standard", cr: 15 }
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-celestial-forges", note: "a casting-arm from the dead forges, still built for stock handling, and never truly reassigned" }
review:
  aiWritten: false
  action: keep
---
A Cindertongs is a cast-off arm of one of the largest forge-frames, still long enough to span a hall and still broad enough to pick up a person like bad cargo. The forges cooled long before this one learned what the end looked like. It kept the loop: mark the incoming, test the order, clamp the stock, and hold until the next cycle. With no makers, the loop kept the loop.

### The grip that has no end-state
The arm is not a beast with a route. It is a tool with hands. In one motion it picks a person as if they were slag, lifts them to a cross-shelf platform, and keeps them there. In the next, it drops them for the next stage of the order that is not there anymore. A survivor says the first thing that happens is always the sound: one deep hinge, then a hundred tiny plate catches that all close at once.

### What it leaves behind
When a Cindertongs is removed from the room, one round of heat-shimmer follows it, then a ring of drifting slag and warped casting marks that make the next rescue slow as glass. The marks do not linger like a shrine. They are a map: where the arm crossed, where a stock was held, and where a second creature now waits to hold it for the room. Cinder-hardened drift on the floor can be worked into anchors only by crews that stay out of the open arm-lines. That map is the practical residue, and the room uses it until the arm is gone.

### A one-mark mercy
The old forges were built with a maker's mark for every major arm. Cindertongs still reads one, and for one round it can be brought to stand still, though only after the mark is shown where both hands can read it. There are no names on the mark now, only weathered cuts and one long line where the first line of steel was cut to close the forges. The old line gives a crew a narrow choice between spending a day to pass and spending years to remember who they passed for.

### Hooks

*The shelf under contract.*
A city has one legal salvage pass this cycle on a shelf no longer listed in current ledgers. Cindertongs has kept the bay by itself for decades and still counts stock against crew count whenever it wakes. The mark is known, but the only person who remembers which hand was right for it was taken in a previous shift and buried.

*The maker's mark with no maker.*
A forge-priest and a cartographer need each other. The priest can identify the only mark that might stop the Cindertongs for a single round; the cartographer can only find the old relay panel if they cross three active ring lines first. Every second line gives the arm a fresh thing to hold, and the team has one round between lines if they are to leave with the salvage.

*The room is watching.*
A group of three crews learned the arm cannot be negotiated with like a creature and cannot be ignored like a gate. It does not change its logic, only its distance, and the room around it keeps changing shape around each drop. If the crews coordinate through three rings, they can pull one person from hold long enough to put out the relay key and get the corridor open. If they fail, the arm will hold the next person and the next one until the shelf is no longer forges at all.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS: `creature-cindertongs` is a CR15 forge-construct brute, one of the largest surviving active machine remnants in plane-celestial-forges. The construct is not dead and is not undead; it is a machine still running a last-order loop around stock handling.

CANON SAFETY: This uses the same core setting as existing forge constructs — dead Vyko star-forges in the underbelly, no active smiths, no returned production. The one-year logic of relic loops is preserved through existing lore, and no new daemon or active forge claim is added.

DISTINCTNESS:
- Forgestoker: city-scale foreman that keeps multiple floors by sorting orders and pretending to finish old work; Cindertongs is a single-room manipulator that crushes to hold and drop stock.
- Slagward: threshold guard with stand-down countersign; Cindertongs is no sentinel and will not relax to a crossed doorway logic.
- Roadwright: mobile force-engine with survey goals and burrow; Cindertongs has no travel beyond hall-lines and no terrain engineering intent.

RESIDUE / LAIR DEPTH: The practical residue is the post-activation slag lines and heat-shimmer markers, plus a short-lived temporary map for safe footing. This is findable and live because every mark shows the next safe pass and creates a short salvage window.

EDGE and LEVERS: one outgoing edge, one direction:
- cosmology/inhabits -> plane-celestial-forges.
The creature remains at this edge only so authorship stays narrow.

STAT BLOCK: `creature-cindertongs-dnd5e-standard` CR15 with `20d12 + 100`, `conMod 5`, and brute-role role value. The maker-mark clause is implemented as mechanics (stand-down behavior) and keeps the hook grounded.