---
id: "creature-blind-fang"
name: "Blind-Fang"
entityType: creature
blurb: "Blind-Fangs hunt the Caves of Nykthos as packs of low-sound predators, driving their quarry into choke points no one can see coming from."
tags: ["creature", "cave", "subterranean", "predator", "pack"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "916", note: "the dead-signature deep of Nykthos, where blind pack hunters can read stone movement better than light and where sight-based alarms fail" }
role: skirmisher
statblocks:
  - { id: blind-fang-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
Blind-Fang is an eyeless cave hunter that rides tremor-lines in perfect groups, and it hunts with a full pack at once.

### The dark in numbers

A blind-fang keeps no watch-post and no den of its own for long. The pack spreads into three lines: touch-line, flank-line, and bite-line. Each line learns the same movement from the first footfall to enter a gallery, then each line moves to the same end. A quarry that survives the first rush is already counted twice, because the other lines are reading that same panic.

What makes it dangerous is that it can keep this shape while hunting on stone too slick for most movement. A blind-fang can feel a body’s weight shift, then turn that information into pressure and send another hunter over the shoulder line in the same breath. It does not rely on one sight line, one target, or one angle. It relies on repetition.

### What it is not

Blind-Fang is not the knellthroat. A knellthroat hunts from air and breaks prey with sound bursts; Blind-Fang keeps the kill on stone and never needs height. Blind-Fang is not a quakeburrow. Quakeburrow makes its body into a bore that breaks geography. Blind-Fang stays in that geography and feeds on the moment of panic a quarry creates while still moving.

### What it eats and who eats it

It takes blind-cave crawlers, fresh carrion, and the bright-scented meat worms it can corner. A full pack can strip a lone miner clean if that miner enters alone, because each blind-fang can finish what another starts once the pack closes both exits. People are not prey by design, but they are the best meal a blind-fang knows because panic is loud, and panic tastes like blood even before the alarm call leaves the mouth.

### Hooks

*The third click in the dark.* A Nykthos guide says they heard only two sets of feet before the chase started. A blind-fang pack does not make three sets; it makes one, then two, then three. The signal that tells the third line has entered is the same one that tells your party one line is already gone. The answer is not to hold the corridor. It is to split it before the hunt does.

*The wrong door in 916.* A side stair into the old ritual chamber now smells warm at the lintel and cold behind it. The party has to pass a dead wall to reach the chamber they need, and the wall is full of blind-fang tracks that do not stop at blood. The living answer is to force a crossing without heat and without sound, even if it means crossing where nobody wanted to cross.

*The hunt that learned a route.* The same blind-fang pack has hit three nearby camps in six nights. Each camp used lamps. None used stone-dampened movement maps. In every kill, the pack entered from the same shadow and left through the same side seam, because the pack can reuse a pressure map once it has one. Breaking that memory is the only way to stop the next kill.

<!-- author-notes -->
GM answers: Blind-Fang combat is not about one monster. It is about pack timing and corridor control. The hard answer is that you cannot outfight one blind-fang unless the first two never enter the same line. If the party gets a full first exchange with one, the second line appears before retreat options clear.

CANON PROOF: 916 is the Caves of Nykthos with canceled leyline conditions and unstable dark that supports blind hunting behavior and narrow choke ecosystems. The edge is to place this predator in that specific ecological pressure.

DEDUP / WHAT IT IS NOT: nearest neighbors were knellthroat (`creature-knellthroat`) and quakeburrow (`creature-quakeburrow`). Knellthroat is blind and predatory but aerial, and its failure mode is hearing loss. Blind-Fang is wholly grounded and uses synchronized pack geometry. Quakeburrow is a colossal tunneler that breaks galleries by force; Blind-Fang is a coordinated ambush specialist with no long tunnel-construction role. This prevents a false cross-similarity in gameplay and encounter shape.

ECOLOGICAL LOGIC: food-web links are explicit to existing subterranean fauna: bore-creep (`creature-bore-creep`) is a light prey and frequent first bite, while larger corridor hunters such as silt-mire (`creature-silt-mire`) use blind-fang corridors as clean kill routes. Predators like knellthroat and deep-maws do not replace the blind-fang pattern here because this creature is the one that creates pack-triggered pressure in narrow lines.

EDGE: one outward edge, culture/originatedIn -> 916, verified. Reverse not authored.

NAME / ID / FILES: id creature-blind-fang with head `-fang` is new and checked against corpus by direct grep before creation. stat id blind-fang-dnd5e-standard is also new.

BEAT: none; resolution is tactical pressure management.
