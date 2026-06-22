---
id: "creature-tallowclerk"
name: "Tallowclerk"
entityType: creature
blurb: "A fat, placid corridor-grazer the grid-governments breed as living brazier-fuel — numbered from birth, culled to the fire to buy a square one more month."
tags: ["creature", "zylogmus", "prey", "livestock", "minion"]
weight: minor
atmosphere: dangerous
role: minion
statblocks:
  - { id: tallowclerk-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.5 }
relations:
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "endemic corridor-grazer, domesticated as the labyrinth's brazier-livestock" }
review:
  aiWritten: false
  action: keep
---
A tallowclerk is a corridor-grazer the grid-governments of Zylogmus breed for one purpose: to burn well. The labyrinth's bargain with its death is the brazier — set a living thing in the fire and the square is spared its monthly sleeper, so every sector keeps a pool of bodies it can feed to the flame, and over the generations the pool stopped being only the condemned and the weak and started being a herd. The tallowclerk is that herd. It is fat, slow, mild, and bred fat on purpose, because its rendered fat keeps a brazier burning through a whole night, and a square paid for with a tallowclerk is a square no one had to give a person to.

### Numbered from birth

The folk of the lower stacks call them clerks for a sour joke: a tallowclerk's entire life is to be a number on the brazier-rolls. Each is counted at birth, entered, tallied at every census, and struck off the day it goes to the fire — a creature born onto the books and kept there until the books spend it. They graze the pale lichen and the grippet-mats off the corridor stone, clinging to walls and ceilings where the labyrinth's pull runs sideways, and they breed quickly and quietly, which is the whole reason a frightened people could ever build a fuel-supply out of a living animal. Generations of culling the bolters have bred them docile to the point of fatalism: approach one slowly and it holds still to be handled, having no instinct left for the thing that slow, deliberate approach has always meant.

### What takes the strays

A penned tallowclerk goes to the brazier. A strayed one goes to the predators, and the labyrinth's hunters have shaped their habits around the herds. A [[creature-gallowstride|gallowstride]] works the open galleries the drovers must cross and takes the one that panics and bolts, because a tallowclerk that loses its footing on the uneven pull falls up into the drop exactly like any other unfooted thing. A [[creature-sinktap|sinktap]] that hangs above a grid-square will hold a strayed tallowclerk in its slow extraction the same as it holds a person, untroubled by the difference. And the [[creature-reckling|reckling]] that perches in the dark brands the herds at range to feed, marking the slow ones first. The tallowclerk feeds the fire and feeds the corridor both, and in a place that runs on counting which lives are owed, it is the one life everyone has agreed does not count at all.

### Hooks

*The herd that came up short.* A sector's brazier-pool is short of fuel after a season's loss — a rockfall in the grazing galleries, a sickness through the pens — and the holders are one bad month from feeding people to the flame again to make up the difference. They want a herd driven in from a neighboring sector's wild strays, which means moving slow fat animals through galleries a gallowstride holds, and the neighboring sector means to keep what wanders into its reach.

*The drover who counts wrong.* A herd-drover has been quietly under-reporting his tallowclerks, keeping a few off the brazier-rolls to sell as meat in a sector that does not ask where corridor-mutton comes from. The census is about to true his books against the herd — and an under-count is the kind of error a [[creature-tellchart|tellchart]] does not forgive in a corridor, where a thing that should be on the rolls and is not reads as exactly the sort of uncounted anomaly it culls.

*The fire that learned to choose.* A wealthy sector has bred a fatter, slower tallowclerk strain that keeps a brazier burning two nights instead of one, halving the count of bodies it must feed to the fire each month — and a poorer neighbouring sector wants the breeding stock, by purchase or by raid, because the difference is measured in how many of its own people go to the flame. The stock is penned deep, the only route to it runs through a gallery a gallowstride holds, and the sector that bred the strain would sooner cull it to the last animal than let a rival halve its own tithe.

<!-- author-notes -->
WHAT IT IS / ROLE. Batch-2 #2, the prey/livestock minion (CR 1/2, role minion). Per the brief: an ordinary-ish endemic corridor herd animal the census tracks as livestock for the braziers — bred, numbered, fed to the fire to buy grid-squares. Minor weight: compact (definitional opener + two short sections + three hooks; a third hook added per review rework #6 to satisfy the 3-4-hook requirement where a Hooks section is used). Section order deliberately inverts the taker/binder shape — it leads with USE/ECONOMY (why it's bred) before ecology, so the read-five does not march definitional → ecology → danger in lockstep. NO residue section, NO banned beat.

REASON IT EXISTS HERE / ECOLOGICAL LOGIC. Built entirely from existing region canon: the brazier/sacrifice-pool economy of region-zylogmus-eternus (burn a living thing → spare the square its monthly death; governments keep pools of the weak/condemned). The single extrapolation is domestication — a frightened people that already runs a sacrificial pool would, over generations, breed a fat fast-breeding animal as fuel rather than spend its own people every month. That is pure ecological/economic logic, not new cosmology. It eats corridor lichen + grippet-mats (the grippet-mats are existing Zylogmus fauna, named in gallowstride). The "Renders Hot" / bred-fat detail makes the brazier-link mechanical, not decorative.

CROSS-LINKS (required web). prey-of-count → fed-to → braziers (the whole entry). → eaten-by → gallowstride (takes the bolter that loses footing — keys off gallowstride's own canon mechanic, the unfooting) AND sinktap (holds a strayed one mid-extraction — keys off sinktap's hold). Both existing fauna named, as the brief requires ("reference one"; I referenced both + reckling + tellchart). The reckling (#4) brands the herds; the tellchart (#3) counts them and culls an under-reported anomaly (hook 2). counted-swarm link implicit via shared grazing (grippet-mats), kept light.

CANON SAFETY. No daemon, no lineage. Three-strand death untouched (a tallowclerk burned in a brazier dies an ordinary animal death; no claim about its strands). The death-grid is preserved as the settled rule it is — the brazier spares the SQUARE, exactly per canon; the tallowclerk is just the fuel. No new region cosmology.

EDGE (one, one direction; reverse computes): culture/originatedIn → region-zylogmus-eternus (verified, entityType region). Brief: "Prey/swarm → region alone fine." Reverse NOT authored.

NAME. "Tallowclerk" = tallow (rendered fat — its purpose as brazier-fuel; the bred-fat ecological hook) + -clerk (assigned head, scout-fresh, corpus-0 as a creature name-head; the ironic folk-name — the beast whose whole life is being a number on the books). grep-clean across entities/stats. Not reserved/retired/at-2.

STATLINT (by hand) — CR 1/2, PB +2. str 12 (+1) → Ram +3 (1+2); HP 3d8+6 = 19.5 → 19 (flat 6 = conMod 2 · 3 ✓). perception +2 = wis0 + PB2 (proficient) → passivePerception 12. No saves. Climb 20 (inverted-gravity grazing) + walk 30. Bolt (Dash bonus action when damaged) is the mechanical seam to the gallowstride food-web link. RESOLUTION BEAT: none. VOICE: definitional opener, no boldface, straight quotes, no rule-of-three, burstiness, hook quest-givers unnamed (drover, holders — descriptive, not named entities).
