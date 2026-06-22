---
id: "creature-strayrune"
name: "Strayrune"
entityType: creature
blurb: "A corridor-hunter of Zylogmus that erases its prey's memory of the route, walking victims in circles through halls they cannot remember until it takes them."
tags: ["creature", "zylogmus", "mind-psychic", "skirmisher", "predator"]
weight: standard
atmosphere: cursed
relations:
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "endemic to the long blind galleries of the labyrinth, where one passage looks exactly like the last and a lost traveller is already most of the way to dead" }
  - { rel: cosmology, kind: attunedTo, target: "magic-psy-magic", note: "it presses on the thought-current to suppress a victim's memory of where they are; it works the Psywinds, not true names" }
role: skirmisher
statblocks:
  - { id: strayrune-dnd5e, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A strayrune is a corridor-hunter that does not run its prey down so much as misplace them. It haunts the long blind galleries of Zylogmus Eternus, the stretches where the gravity tips from hall to hall and every passage looks like the last, and it kills by a single trick: it eats your memory of the way you came. A thing that can do that does not need to be faster than you. It only needs you to stop being able to leave.

### Running the halls

It is a lean, long-limbed thing built for the walls and the ceiling as much as the floor, and in a labyrinth where down is a local opinion it runs every surface at a sprint. It does not stand and trade blows. It rushes out of a dark seam, rakes once, and is gone round the bend before your weight has shifted — and what it leaves behind is worse than the cut. Each strike pares away your recollection of the route: the turns taken, the door you entered by, the count of halls at your back. A party struck a few times can no longer retrace a single step. They press on, certain the way out lies ahead, and the strayrune walks them — herding from the dark, closing one passage and opening another in their minds — until the same junction comes round a third time and someone starts to scream. Then it takes them from behind, one at a time, in corridors they have already walked and cannot remember walking.

### What comes back

The mercy, such as it is, runs on the creature's own appetite. A strayrune does not swallow a memory whole the way a [[creature-driftglyph|driftglyph]] does; it holds the route suppressed only while it is working you, pressing on the memory the way a thumb presses a bruise. Kill it, or break far enough from its hunting-reach, and the way back surfaces again over the next hour — the turns return, the door, the tally of halls — and a survivor walks out on memory that an hour before was simply gone. That is the whole of the cure, and it is a hard one to reach, because the thing has arranged that you cannot find the door, and the fight happens in the dark, on every surface at once, against a hunter that is never where it just was.

### Not the namequench

It is easy, this deep in the maze, to file a strayrune beside the [[creature-namequench|namequench]], because both leave travellers walking circles. They are not the same predator, and confusing them gets a caravan killed. The namequench is a court of held names — it catches your identity, the calls you answer to, the bargains you strike, and binds a whole company into one false chain of who-is-who until none of them can act except as it has scripted. The strayrune holds no names and touches no identity. It is far simpler and far more animal: it eats your sense of where, never your sense of who. A person it has emptied still knows their own name and their fellows' perfectly well; they just cannot find the way out. One is a great spirit-court that owns a corridor by holding everyone's names. The other is a beast that owns it by plain forgetting, and against that you keep a marked line you can follow by hand, because your memory is the one thing it can reach.

### Hooks

*The chalk that lies.* A delving company marks its route in chalk against exactly this danger, and the marks have started leading them wrong — arrows doubled back on themselves, tallies that do not match the halls. A strayrune has worked out that the party trusts the wall over its own heads, and it has been smudging and redrawing the chalk between sightings, so that even the memory-proof trail now circles. They need someone who can hold the true way without writing it down, before the thing picks them off inside their own map.

*The guide who forgot the trade.* A corridor-settlement's best wayfinder hires out to lead crews through a bad stretch, and lately he comes back without the crews — and without any memory of having lost them. He is no traitor. A strayrune has been grazing his route-sense on every passage, and each time he believes, sincerely, that the party simply fell behind. The settlement wants to know why their guide has turned deadly before they have to stop sending him out, and the answer waits in the dark stretch he can no longer remember walking.

*The hall that eats patrols.* A faction holding a quarter of the maze keeps losing watch-patrols in one disused gallery, always the same one, the few survivors babbling that they walked it for hours though it runs fifty paces end to end. The faction assumes a hidden shaft or a dropped floor and sends more. There is no shaft. There is a strayrune that has claimed the gallery, and a growing heap of the patrols it has walked in circles and taken, and the next squad sent in blind will simply add to it.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / ROLE. B5-2 of Wave 9 Batch 5, CR 2 skirmisher, standard weight, rung 2 of the batch's losing-memory → trapped-in-memory spectrum. A fast hit-and-fade corridor predator that hunts by erasing the prey's memory of the ROUTE, so victims circle and are picked off. Skirmisher kit: Runs Every Surface + Fade (Dash/Disengage bonus action) for mobility; Sever the Trail (Recharge) is the signature route-erasure; Erased Wake makes the navigation-loss mechanical.

CANON. Works the Psywinds (magic-psy-magic): it suppresses the thought-current's hold on a memory of place. Explicitly NOT a true-name worker — that is the dedup axis with namequench and keeps me clear of the collision-13's owned mechanics. NOT undead (not raised as a disclaimer — strayrune is plainly a beast/aberration; the "not undead" note is rotated onto grafttome where a reader might reach for a necromancer). No daemon, no new strand, no claim on the death-grid.

RESOLUTION BEAT = NONE of the four banned beats. The route-memory is SUPPRESSED while the strayrune lives and SURFACES on its own once the creature dies or the victim leaves its reach (over ~1 hour) — a cure, but not a rescue-CLOCK (no "recover the victim in time or it's permanent"; nothing is permanently taken), not disgorge-on-death, not self-renew-from-the-dead, not corpse-seeds-next. Deliberately distinct from driftglyph's PERMANENT single-memory loss (scale + permanence contrast woven into §"What comes back").

DEDUP / "WHAT IT IS NOT" (required, in-body §"Not the namequench"): vs creature-namequench (CR13 leader true-name court). Axis: namequench loops via IDENTITY/true-names (holds who-you-are, social/navigational chains); the strayrune loops via simple AMNESIA of PLACE (where-you-are), holds no names, seizes no identity. "Eats your sense of where, never your sense of who." States the practical consequence (against namequench keep names unshared; against the strayrune that does nothing — keep a hand-followed line). This is the brief's required Strayrune-NOT-namequench paragraph.

CROSS-LINK (spectrum rung 2): references driftglyph DOWN the scale (permanent single-memory vs suppressed whole-route). Grafttome (rung 3) references the strayrune UP from its side (erase vs overwrite).

EDGES (two, one direction; reverses compute): culture/originatedIn → region-zylogmus-eternus (verified) + cosmology/attunedTo → magic-psy-magic (verified). Both load-bearing (endemic home / the thought-current it presses on). Neither reverse authored.

NAME. "Strayrune" — stray (to wander off the path; to be led astray) + -rune (an inscribed/fixed mark = the route it unmarks from your memory). Head `-rune` locked in both ledgers under W9 Batch 5; grep-0 prior; no sibling Wave-9 clash; not retired/at-2. Slug + stat id grep-clean.

VOICE/STRUCTURE. Definitional opener (NOT "A creature that…"). Section order: hunt → cure → dedup → hooks (varied from driftglyph's header-less footnote and from grafttome's hunt → dedup → cure order, so the five do not march in lockstep). Straight quotes, no bold, burstiness, no rule-of-three (checked the route-loss lists — broke parallel triples with varied connectors), hooks as italic titles, quest-givers unnamed. STATBLOCK computed by hand; statlint clean.
