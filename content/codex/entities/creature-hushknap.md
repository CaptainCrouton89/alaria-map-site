---
id: "creature-hushknap"
name: "Hushknap"
entityType: creature
blurb: "Palm-sized pockets of silence drift through inverted-gravity seams, feeding on small sounds and pointing to deeper void seams."
tags: ["creature", "void", "slab-underside", "void-faction", "footnote"]
weight: footnote
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-void", note: "a raw seam-knot that consumes nearby sound in the Nilus mode" }
role: lurker
statblocks:
  - { id: hushknap-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
A hushknap is a palm-sized knot of void pressure that drifts toward the slab-underside and feeds on tiny sounds, so the danger is first a dead pocket of air, then whatever it has already cornered. People hear them as moments when boots feel too loud, when speech is too thick for a mouth to hold it, and then they notice the small silent point gliding up toward the seam.

### What it is
The seam makes the thing, and the thing makes the seam readable. The Hushknap is neither creature-wilded nor weather-charmed. It is a tiny, coherent knot of absence: nothing to bite, little to see, but built to pull sensation inward. A single hush has no force to fight an army. It is the warning that a seam is open and that bigger things have already used the same gap.

### Why it stays here
On the underside, gravity runs toward the rock and seams run along that pull. A Hushknap drifts that way, skittering until it finds a weak point where sound drops fastest. That is where seam-breath and seam-mouth things pass, so the small knot is common above deeper absences in the slab-underside near the Wastes. If Nullrasp can shape a path and Mutewelt can ambush one end, this is how a living party sees the lane before they are in it.

### What it is not
It is not the same as a skymote, because skymotes are sky-stone organisms that dissolve matter in fixed shelves, while a Hushknap is void-pressure and works on hearing, not anchor-rock. It is not a Void-walker, because it does not un-make things in one touch and does not pass as a near-invisible field. A hushknap cannot end a camp alone, and it cannot close itself the way a Void-walker can. It can only mark silence.

### What it does to people
A Hushknap has two effects that turn travel into a choice. It makes your party over-hear itself, because the knot pulls local vibration and removes small sounds before they finish. Then, if a creature remains inside it, the creature can feel its own movement in odd lag and step too early, stepping toward the next opening. In that way it functions as a lure line: hunters of larger absences use it as weather, and prey think they moved by habit while they drifted toward a mouth.

### Hooks

*That dead patch in the descent.* A salvage crew reports that one of their rope anchors made it quietly to the edge of a seam shelf, then all radio checks failed at once for a heartbeat and came back with no one noticing who had missed them.
A Hushknap was fixed over the seam that fed the Nullrasp nest below, and the line had two lives to pull apart before they could pull the rig to a real anchor.

*The cartographer's blind spot.* A map-walker in the Wastes adds waypoints by marker and pace, then loses three of them to wrong timing whenever one knot appears near an open stone. A Nullgrike reported in the same descent later, but the first thing that dropped was the crew, at the point where all they had is silence in their head and no direction in their feet.

*The wrong seam.* A quiet station chief wants every silence patch marked and burned from the seam-route map before winter convoys cross the lower rock. Someone asks why this is worth it.
Because one Hushknap means a deeper seam-line is open today, and without marking that marker, the people who follow Mutewelt and Voidtemper will spend the winter saying the rock swallowed them.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / concept:
- CR1 named footnote lurker in the Void-seam cluster. A Hushknap is a tiny void-pressure knot that consumes local sound, marking an active seam and steering traffic toward larger void phenomena.
- It is not a hunter by itself, not a relic anchor-drone, and not a full sentient void-native. It is a small, low-danger warning animal that is dangerous only through what hunts through it.

CANON COHERENCE:
- Consistent with magic-void.md: Nilus is the ordered principle of absence, not a separate magic that creates physical matter. The Hushknap is explicitly a local manifestation of absence around an active seam, no living death-road claim attached.
- Region logic: slab-underside and inversion are handled in wave6-canon-findings.md (gravity gathers things toward the rock and seam-mouth fauna sit there). The creature is named as a seam-knot; no extra daemonic creation edge is asserted.
- This slot is bounded to `part/seed B1` and uses one outward edge: `cosmology/attunedTo` -> `magic-void`.

DEDUP / WHAT IT IS NOT:
- Not `creature-sky`-type sky-stone grazers (e.g., `creature-sky-stone` taxa) because it does not feed on sky-stone, only on sound and seam-marking.
- Not `creature-hangslick` because Hangslick dissolves anchor-rock and is materially tied to sky-stone, while a Hushknap is a void-pressure void-threshold knot.
- Not `creature-void-walker` because it does not un-make in contact and is too small to function as a native void entity.

FOOD-WEB / CLUSTER LINKS:
- Marks and guides `Nullrasp` hunts by clustering at mouth margins.
- Spends the route itself as a warning for `Mutewelt` lairs.
- `Voidtemper` draws seam-command from these markers and the denser absences they feed.

EDGE DECISIONS:
- Outward edge authored only as: `cosmology/attunedTo` -> `magic-void`. Reverse and any other canonical reverse are computed.

RESOLUTION BEAT / closure discipline:
- No banned-beat closure. Footnote weight also does not include a dedicated death-residue section. If a Hushknap is destroyed it does not persist as a haunt; it goes out with no named remnant.
