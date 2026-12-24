---
id: "creature-tallowclerk"
name: "Tallowclerk"
entityType: creature
blurb: "A fat, placid corridor-grazer that the grid-governments breed for its fat, which keeps the sacrificial braziers of Zylogmus burning between sacrifices."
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
A tallowclerk is a corridor-grazer that the grid-governments of Zylogmus breed for fuel. It is slow and mild, and its rendered fat keeps a sacrificial brazier burning through a whole night. Each month the labyrinth's grid kills one sleeper in every square unless a person has been burned alive in a brazier to spare it. A brazier that goes cold is very hard to relight, so every sector keeps a herd to feed its fires. Burning a tallowclerk does not count as a sacrifice, and the square still has to give a person.

### Numbered from birth

The folk of the lower stacks call them clerks for a sour joke: a tallowclerk's entire life is to be a number on the brazier-rolls. Each is counted at birth, entered, tallied at every census, and struck off the day it goes to the fire — a creature born onto the books and kept there until the books spend it. They graze the pale lichen and the grippet-mats off the corridor stone, clinging to walls and ceilings where the labyrinth's pull runs sideways, and they breed quickly and quietly, which is the whole reason a frightened people could ever build a fuel-supply out of a living animal. Generations of culling the bolters have bred them docile to the point of fatalism: approach one slowly and it holds still to be handled, having no instinct left for the thing that slow, deliberate approach has always meant.

### What takes the strays

A penned tallowclerk goes to the brazier. A strayed one goes to the predators, and the labyrinth's hunters have shaped their habits around the herds. A [[creature-gallowstride|gallowstride]] works the open galleries the drovers must cross and takes the one that panics and bolts, because a tallowclerk that loses its footing on the uneven pull falls up into the drop exactly like any other unfooted thing. A [[creature-sinktap|sinktap]] that hangs above a grid-square will hold a strayed tallowclerk in its slow extraction the same as it holds a person, untroubled by the difference. And the [[creature-reckling|reckling]] that perches in the dark brands the herds at range to feed, marking the slow ones first. The tallowclerk feeds the fire and feeds the corridor both, and in a place that runs on counting which lives are owed, it is the one life everyone has agreed does not count at all.

### Hooks

*The herd that came up short.* A sector is short of brazier-fuel after a rockfall in the grazing galleries and a sickness through the pens. In a month its fires will go out. No sacrifice can be made in a cold brazier, so the grid would then take a sleeper every month from every square those fires serve. The sector's holders want a herd driven in from a neighboring sector's wild strays, which means moving slow fat animals through galleries a gallowstride holds, and the neighboring sector means to keep what wanders into its reach.

*The drover who counts wrong.* A herd-drover has been quietly under-reporting his tallowclerks, keeping a few off the brazier-rolls to sell as meat in a sector that does not ask where corridor-mutton comes from. His grid-government has now sent a clerk to follow a [[creature-tellchart|tellchart]] through the pens and copy its tally. The tellchart counts the animals themselves and ignores anything written down, so its count will be higher than the drover's books. The government sends thieves to the sacrificial pool. The drover wants the party to get the extra animals out of the pens before the tellchart comes round again, or to stop the clerk from delivering the tally.

*The two-night strain.* A wealthy sector has bred a fatter, slower tallowclerk that keeps a brazier burning two nights instead of one, so it needs half as many animals to keep its fires lit. A poorer neighboring sector wants the breeding stock, by purchase or by raid. It cannot raise enough animals for all its braziers. One has already gone cold, and the squares that depended on it lose a sleeper every month. The stock is penned deep, and the only route to it runs through a gallery a gallowstride holds. The sector that bred the strain sells fuel to its neighbors, and it would sooner cull the strain to the last animal than lose that trade.

<!-- author-notes -->
WHAT IT IS / ROLE. Batch-2 #2, the prey/livestock minion (CR 1/2, role minion). Per the brief: an ordinary-ish endemic corridor herd animal the census tracks as livestock for the braziers — bred, numbered, fed to the fire to buy grid-squares. Minor weight: compact (definitional opener + two short sections + three hooks; a third hook added per review rework #6 to satisfy the 3-4-hook requirement where a Hooks section is used). Section order deliberately inverts the taker/binder shape — it leads with USE/ECONOMY (why it's bred) before ecology, so the read-five does not march definitional → ecology → danger in lockstep. NO residue section, NO banned beat.

REASON IT EXISTS HERE / ECOLOGICAL LOGIC. Built entirely from existing region canon: the brazier/sacrifice-pool economy of region-zylogmus-eternus (burn a person alive → spare the square its monthly death; governments keep pools of the weak/condemned). The single extrapolation is domestication — a frightened people that already runs a sacrificial pool would, over generations, breed a fat fast-breeding animal to keep its braziers lit. That is pure ecological/economic logic, not new cosmology. It eats corridor lichen + grippet-mats (the grippet-mats are existing Zylogmus fauna, named in gallowstride). The "Renders Hot" / bred-fat detail makes the brazier-link mechanical, not decorative.

CROSS-LINKS (required web). prey-of-count → fed-to → braziers (the whole entry). → eaten-by → gallowstride (takes the bolter that loses footing — keys off gallowstride's own canon mechanic, the unfooting) AND sinktap (holds a strayed one mid-extraction — keys off sinktap's hold). Both existing fauna named, as the brief requires ("reference one"; I referenced both + reckling + tellchart). The reckling (#4) brands the herds; the tellchart (#3) counts them, and its true count exposes an under-reported herd (hook 2). counted-swarm link implicit via shared grazing (grippet-mats), kept light.

CANON SAFETY. No daemon, no lineage. Three-strand death untouched (a tallowclerk burned in a brazier dies an ordinary animal death; no claim about its strands). The death-grid is preserved as the settled rule it is — the brazier spares the SQUARE, exactly per canon; the tallowclerk is just the fuel. No new region cosmology.

EDGE (one, one direction; reverse computes): culture/originatedIn → region-zylogmus-eternus (verified, entityType region). Brief: "Prey/swarm → region alone fine." Reverse NOT authored.

NAME. "Tallowclerk" = tallow (rendered fat — its purpose as brazier-fuel; the bred-fat ecological hook) + -clerk (assigned head, scout-fresh, corpus-0 as a creature name-head; the ironic folk-name — the beast whose whole life is being a number on the books). grep-clean across entities/stats. Not reserved/retired/at-2.

STATLINT (by hand) — CR 1/2, PB +2. str 12 (+1) → Ram +3 (1+2); HP 3d8+6 = 19.5 → 19 (flat 6 = conMod 2 · 3 ✓). perception +2 = wis0 + PB2 (proficient) → passivePerception 12. No saves. Climb 20 (inverted-gravity grazing) + walk 30. Bolt (Dash bonus action when damaged) is the mechanical seam to the gallowstride food-web link. RESOLUTION BEAT: none. VOICE: definitional opener, no boldface, straight quotes, no rule-of-three, burstiness, hook quest-givers unnamed (drover, holders — descriptive, not named entities).

FACTS CHANGED. A tallowclerk is fuel only. It used to stand in for the monthly human sacrifice, and the two-night strain used to halve the number of people burned.
A tellchart does not attack stock missing from the rolls, because it reads the animal itself (creature-tellchart). The drover is now in danger from the clerk who copies its count.
