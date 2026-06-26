---
id: "creature-pyresmelt"
name: "Pyresmelt"
entityType: creature
blurb: "A walking smelter of dead forge-residue that seals a self-feeding fire inside glassy slag and melts ruins from within."
tags: ["creature", "elemental", "ruins", "fire", "ashen", "apex"]
weight: major
atmosphere: dangerous
role: leader
statblocks:
  - { id: pyresmelt-dnd5e-standard, system: dnd5e, label: "Standard", cr: 14 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-fire", note: "a self-sustaining furnace-knot of the Yolus fire leyline's spent residue, drawn from the same fire source the dead forges used; its glassy slag shell keeps the reaction hot until cold makes it brittle" }
review:
  aiWritten: false
  action: keep
---
Pyresmelts are walking smelters made from spent forge-residue, each one a glassy slag shell wrapped around a fire-current that keeps folding heat back into itself. The first ones formed where dead forge-ash from the Celestial Forges mixed with cinders blown off the torn Yolus seam and pooled in the lower ruins. A knot caught. Slag closed around it. Now the thing moves like a hunched kiln on fused legs, orange light pulsing under black glass, and every step leaves stone sweating metal.

### The closed furnace

The shell is the danger. It holds the fire in, turns the ruins around it into a feedstock, and banks each fresh melt against the next breath of heat. Bare stone gives it enough mineral to work with. Iron doors give it a feast. A Pyresmelt can stand in a stripped hall for a day and leave the walls blistered, the hinges puddled on the floor, the air full of glass dust sharp enough to make a salvage crew cough blood before anyone sees the creature itself.

The forges ran on the Yolus fire leyline, and the Pyresmelt is a closed knot of that same current dragged into matter. Starving the room around it achieves little. The shell keeps the furnace alive.

### What it ruins first

A Pyresmelt goes to worked metal with the dull certainty of heat finding a seam. It softens vault bars, slumps gate-hinges, fuses chain, and leaves the rest of the ruin standing long enough to become a trap. Thornchar roots in the warm black dust after it passes. Cindershards nest in the bubbled slag. Scrapclout packs follow once the glass has cooled enough to crack, because the Pyresmelt makes dead automation easier to eat and then leaves it where a pack can reach it.

This makes one in Shtaneres worse than a wandering predator. It opens doors no one has cleared, destroys the doors people meant to hold, and can expose sealed forge-works simply by settling against them until the metal gives.

### Cracking it

Cold does the first half of the work. A hard chill turns the slag shell brittle and makes the orange heart gutter down behind it; then the shell has to be broken before the furnace reheats and flows shut. Crews that know this fight with hooks, wedges, and distance. The doomed ones throw water until the floor flashes steam and then step close, thinking the danger has gone quiet.

### Hooks

*The sealed stair.* A salvage consortium has found a Vyko door under Shtaneres, and a Pyresmelt has settled against the stair above it, slowly softening the locks the consortium hoped to study intact. They need the shell chilled and cracked before the door fails on its own. The private reason for the rush: the heat is coming through the seam from the other side.

*Glass in the hinges.* A frontier keep near the burnt road has lost two gates in a week, each one found sagging on black glass where the pins should be. The Pyresmelt is moving through the service tunnels under the walls, following ironwork from one hinge-line to the next; stopping it means chilling the tunnel without turning the whole passage into a pressure-cooker.

<!-- author-notes -->
GM answer: the Shtaneres-stair mystery (hook 1) — the sealed Vyko sub-vault behind the door is venting spent fire-current through a hairline breach, so the Pyresmelt is feeding from the same door the consortium wants intact. Opening the door floods the chamber with fresh residue and risks growing the furnace-knot; the door and the monster are one problem.

CANON: elemental, not undead or daemon — a self-sustaining knot of the Yolus fire leyline (magic-fire) and the Fleimrut breach (event-fleimrut-awakening, the standing fire-plane seam), stated as origin in prose, edge to magic-fire. This sits inside the four-source magic system: it is fire-current (Kethic/leyline fire), not a Deoric or daemon claim, and the bounded exception is physical containment by slag-shell plus cold brittleness as counter.

RESIDUE: no death-residue prose section. When chilled and cracked, it leaves cooling slag; the live material lever is environmental (the venting sub-vault or melted gate), not a corpse drop. Default-skip honored on the apex.

EDGE: cosmology/attunedTo → magic-fire (verified). One direction. This is the batch-E off-place edge (E1/E3/E4/E5 use place ids), giving the required edge-target variety.

NAMING-HEAD: "-smelt" used once in batch (Pyresmelt). Grep-clean across entities and stats (0 prior uses). Prefix "Pyre-" not a reserved head.

STATBLOCK: pyresmelt-dnd5e-standard, CR 14, PB +5. Near-legendary leader/apex: AC 16, HP 225 (18d12+108, flat 108 = conMod 6 × 18). Saves dex 9 (4+5) / con 11 (6+5) / wis 7 (2+5); perception 7 (wis 2 + PB 5), passive 17. Slam +9 (str 4+5), Ember Gout +9 (dex 4+5), Slag Bloom DC 19 (8+5+con 6). Fire/poison immune, nonmagical-bps resistant, cold VULNERABILITY (the canon lever). Legendary actions (legendaryCount 3): Drift, Searing Lash, Flare DC 19. No lair (near-legendary kit, per spec). statlint --strict: 0 warnings.
