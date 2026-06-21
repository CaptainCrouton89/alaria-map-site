---
id: "creature-slagkiln"
name: "Slagkiln"
entityType: creature
blurb: "A fire-born construct of slag and seam-heat that settled in the dead forges and cooks whatever stands inside its drifting shell."
tags: ["creature", "elemental", "fire", "astral", "celestial-forges", "brute"]
weight: minor
atmosphere: dangerous
role: brute
statblocks:
  - { id: creature-slagkiln-dnd5e-standard, system: dnd5e, label: "Standard", cr: 4 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-fire", note: "drawn from an open Yolus seam and carrying shell-scale slag from the last living burst that should have stayed underground" }
review:
  aiWritten: false
  action: keep
---
The Slagkiln is a drifting shell of black slag with fire under the skin and an old seam-map written through the cracks. It should not be in the forges at all, because the forges are cold and the seismics are old, yet the Fleimrut crack still pushes raw heat into the underside, and things made of seam-heat sometimes follow it through before the order to stop is ever made.

### Why it bakes its way around the shelves
The thing arrives as a smear of heat on a calm face and then pulls the room around it into a kiln. The first thing it does is harden what it brushes. Dross, rope, padding, and flesh all skin over in minutes under that heat, and movement slows when the shell seals around it and drags. A crew can still cross around it if they do not step in the wake, but Slagkiln does not chase. It only follows what is loose.

### The forges it hurts by touch
Slagkiln is a short route for the old fire itself. The more Slagmotes feed on the forge-heaps nearby, the quicker a Slagkiln's shell gains new crust, and the colder that crust looks before it cracks open again. If a Clinkerswab keeps a floor clear, it sweeps the loose flakes the Slagkiln leaves behind. If the floor is not swept, the flakes stay and the Slagkiln feeds another dusk on itself.

### Not the old fires, and not the old dead
A Slagkiln is not a Cinderbound. The cinder-wrong are never fully alive because a strand was displaced by the World Fire, while the Slagkiln is never a body, only seam-fire taking shape in slag. A Cinderbound never truly grows a crusted shell for feeding at all; this thing grows for that.
It is also not a Sunscour. Sunscour is a sandstorm-beast of the dunelands, broad and loud, while the Slagkiln is forge-core drift. Its hunger is immediate: heat into crust, crust into feed, feed into another turn of heat.

### Hooks

*The hull that turned sweet at noon.*
A salvager team found a patch of dead sky-gear near a cracked shelf with no signs of battle. Slagkiln settled there at dawn and each hour made the room hotter and harder, until a crate that should have survived a thousand descents softened and split. One person is missing at the edge, and everyone can see the melted seam where the missing person crossed the shell line.

*The wrong kind of quiet.*
The seam map says this shelf should be safe, but one watch has only heard one burst of heat and then silence. Slagkiln leaves that kind of silence: no roar, just increasing glaze. The watch asks for a controlled passage through a seam line before a night crew lands with a cargo of living ice for a repair window.

*The second shell.*
A priest-scholar believes one of the Flamelight fractures in the deep underbelly has a living shell trapped in it, older than this one Slagkiln and harder to dislodge. Either way, every slab in the area has the same sign: a ring of damped slag around a dead hearth, and a line of heat-dry air that points to one direction. If the team follows the line, they meet the second shell before it has settled.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS: A CR4 wild fire-elemental brute native to a seam-adjacent pocket of the Celestial-forges; it is not bound dead, not a fused person, and not a mythic remnant.

CANON LINK: Origin is Fleimrut's still-open Yolus seam-rupture under the long-term open-seam canon. No daemon lineage or active forge claim. Fire attunement is elemental, not a craft-caller.

DEDUP CHECK: Distinct against Cinderbound (element-bound dead that are not this construct-shape), Sunscour (dune-level wild-elemental), Drossfilm (inert cling skirmisher), and Slagmote (spent-slag grazer).

FOOD-WEB + LEVERS: It reduces the work speed around it by heating loose matter and feeds from nearby Slagmote activity. This makes it a live lever: the same shelf can be safe if Drossfilm and Slagmote are absent, and lethal when the same floor is unguarded.

EDGE:
- cosmology/attunedTo -> magic-fire (single, one-direction edge). Reverse computes.

STAT BLOCK CHECKS: `creature-slagkiln-dnd5e-standard` set for CR4 with `conMod 4`, `9d12 + 36`, PB+2-derived action math, and passive perception derived from listed perception skill.