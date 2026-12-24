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
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "a corridor grazer, bred by the labyrinth's governments to feed the fires of the braziers" }
review:
  aiWritten: false
  action: keep
---
A tallowclerk is a corridor-grazer that the grid-governments of Zylogmus breed for fuel. It is slow and mild, and its rendered fat keeps a sacrificial brazier burning through a whole night. Each month the labyrinth's grid kills one sleeper in every square unless a person has been burned alive in a brazier to spare it. A brazier that goes cold is very hard to relight, so every sector keeps a herd to feed its fires. Burning a tallowclerk does not count as a sacrifice, and the square still has to give a person.

Many people hope otherwise. In poor squares, where nobody is going to pay for a person, they burn a tallowclerk and hope that it will do instead. When a month seems to go by with no death, the drovers take the credit, though somebody has died at the far end of the square without being noticed. When a death is found, the drovers say that person was sleeping over the line, in the next square.

### The herds

A tallowclerk is about as heavy as a pig, with hooked feet that let it graze on walls and ceilings where the labyrinth's gravity turns over. It eats the pale lichen and the grippet-mats that grow on the stone. It breeds fast, and its fat burns all night.

Each one is numbered at birth and written into a book, then crossed out on the day it burns. That is where the name comes from. The drovers say it has a clerk's life.

The drovers handle each one every day from the hour it is born, and by the time it is grown it hardly runs at all. If someone walks up slowly, it holds still to be touched. Only pain or the sight of another one falling will make it bolt.

### What hunts them

Strays don't last long. A [[creature-gallowstride|gallowstride]] waits in the open galleries for one to panic and lose its footing, and then it falls down the nearest shaft like anything else. A [[creature-sinktap|sinktap]] will feed on one as readily as on a person. A [[creature-reckling|reckling]] marks the slow ones from the ceiling and drains them over several days.

### Hooks

*The herd that came up short.* A sector is short of brazier-fuel after a rockfall in the grazing galleries and a sickness through the pens. In a month its fires will go out. No sacrifice can be made in a cold brazier, so the grid would then take a sleeper every month from each square left without a fire. There are wild tallowclerks four galleries away, on ground that a neighboring sector claims, and the sector's holders want them driven in. The animals aren't used to people. They would have to be brought back at a walk through a gallery where a gallowstride hunts, and the neighboring sector says they belong to it.

*The drover who counts wrong.* A herd-drover has been quietly under-reporting his tallowclerks, keeping a few off the brazier-rolls to sell as meat in a sector that does not ask where corridor-mutton comes from. His grid-government has now sent a clerk to count the tallowclerks in each pen by hand in the morning, and the count will be higher than the drover's books. The government sends thieves to the sacrificial pool. The drover wants the party to get the extra animals out of the pens before then, or to stop the clerk from delivering the count.

*The two-night strain.* A wealthy sector has bred a fatter, slower tallowclerk that keeps a brazier burning two nights instead of one, so it needs half as many animals to keep its fires lit. A poorer neighboring sector wants the breeding stock, by purchase or by raid. It cannot raise enough animals for all its braziers. One has already gone cold, and a sleeper dies in its square every month. The stock is penned deep, and the only route to it runs through a gallery a gallowstride holds. The sector that bred the strain sells fuel to its neighbors, and it would sooner cull the strain to the last animal than lose that trade.

*Six months without a death.* One square has burned nothing but tallowclerks for six months, and nobody there admits to a death. The drovers turn visitors away from one dormitory, which they say is over the line. People are moving in from all over. A warden wants to know the truth of it before she tells her own settlement to stop burning people, and somebody in that square doesn't want her to look closely.

<!-- author-notes -->
GM answer:

*Six months without a death:* burning the animals has spared nobody. One sleeper has died in the square each month, six in all, and the family who sells the animals hid the bodies in the dormitory they keep closed.

WHAT IT IS / ROLE. Batch-2 #2, the prey/livestock minion (CR 1/2, role minion). Per the brief: an ordinary-ish endemic corridor herd animal the census tracks as livestock for the braziers — bred, numbered, fed to the fire to buy grid-squares. Minor weight: compact (definitional opener + two short sections + four hooks). Section order deliberately inverts the taker/binder shape — it leads with USE/ECONOMY (why it's bred) before ecology, so the read-five does not march definitional → ecology → danger in lockstep. NO residue section, NO banned beat.

REASON IT EXISTS HERE / ECOLOGICAL LOGIC. Built entirely from existing region canon: the brazier/sacrifice-pool economy of region-zylogmus-eternus (burn a person alive → spare the square its monthly death; governments keep pools of the weak/condemned). The single extrapolation is domestication — a frightened people that already runs a sacrificial pool would, over generations, breed a fat fast-breeding animal to keep its braziers lit. That is pure ecological/economic logic, not new cosmology. It eats corridor lichen + grippet-mats (the grippet-mats are existing Zylogmus fauna, named in gallowstride). The "Renders Hot" / bred-fat detail makes the brazier-link mechanical, not decorative.

CROSS-LINKS (required web). prey-of-count → fed-to → braziers (the whole entry). → eaten-by → gallowstride (takes the bolter that loses footing — keys off gallowstride's own canon mechanic, the unfooting) AND sinktap (holds a strayed one mid-extraction — keys off sinktap's hold). Both existing fauna named, as the brief requires ("reference one"; I referenced both + reckling). The reckling (#4) brands the herds. counted-swarm link implicit via shared grazing (grippet-mats), kept light.

CANON SAFETY. No daemon, no lineage. Three-strand death untouched (a tallowclerk burned in a brazier dies an ordinary animal death; no claim about its strands). The death-grid is preserved as the settled rule it is — the brazier spares the SQUARE, exactly per canon; the tallowclerk is just the fuel. No new region cosmology.

EDGE (one, one direction; reverse computes): culture/originatedIn → region-zylogmus-eternus (verified, entityType region). Brief: "Prey/swarm → region alone fine." Reverse NOT authored.

NAME. "Tallowclerk" = tallow (rendered fat — its purpose as brazier-fuel; the bred-fat ecological hook) + -clerk (assigned head, scout-fresh, corpus-0 as a creature name-head; the ironic folk-name — the beast whose whole life is being a number on the books). grep-clean across entities/stats. Not reserved/retired/at-2.

STATLINT (by hand) — CR 1/2, PB +2. str 12 (+1) → Ram +3 (1+2); HP 3d8+6 = 19.5 → 19 (flat 6 = conMod 2 · 3 ✓). perception +2 = wis0 + PB2 (proficient) → passivePerception 12. No saves. Climb 20 (inverted-gravity grazing) + walk 30. Bolt (Dash bonus action when damaged) is the mechanical seam to the gallowstride food-web link. RESOLUTION BEAT: none. VOICE: definitional opener, no boldface, straight quotes, no rule-of-three, burstiness, hook quest-givers unnamed (drover, holders — descriptive, not named entities).

FACTS CHANGED. A tallowclerk is fuel only. It used to stand in for the monthly human sacrifice, and the two-night strain used to halve the number of people burned. The belief that an animal can spare a square is common in the labyrinth and mistaken.
A tellchart counts only living people (creature-vellum), so the drover is now in danger from a clerk who counts the animals by hand.
