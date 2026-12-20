---
id: "creature-gnawrust"
name: "Gnawrust"
entityType: creature
blurb: "A long-jawed ash-picker beast that dens in the Shtaneres spire-ruins and strips downed automatons for the warm metal still banked in their cores."
tags: ["creature", "scavenger", "ruins", "beast", "skirmisher"]
weight: standard
atmosphere: ancient
role: skirmisher
statblocks:
  - { id: gnawrust-dnd5e-standard, system: dnd5e, label: "Standard", cr: 3 }
relations:
  - { rel: cosmology, kind: inhabits, target: "3677", note: "dens in the crumbling Hermelia's Spires, above the Shtaneres ruin-field, where downed constructs and leyline-warm metal are thick on the ground; ranges out to feed and returns to the heights to lie up" }
review:
  aiWritten: false
  action: keep
---
Gnawrusts are scavengers that learned to eat the dead machines of a ruin instead of the dead animals, and grew jaws for it. Each has the long, low build of a thing that runs ruins rather than open ground, lean through the shoulders, with a hide gone the grey-orange of oxidized iron from a life spent crawling through corrosion. The jaw is the strange part. The front teeth are short and flat, made for prying plate off a frame, and behind them sit grinding molars that can work a mouthful of soft metal to swallowable grit. A Gnawrust does not hunt the living by preference. It hunts the warm.

The fire-and-air leyline under Shtaneres keeps a banked heat in the cores of the city's old automatons, and a Gnawrust can smell that warmth through a foot of rubble. It dens up in the broken Hermelia's Spires, where the rocs nest higher and leave the lower galleries to smaller things, and from there it ranges the ruin-field below for any machine that has gone down with heat still in it. A seized Crustgear holding a corridor is a standing meal it visits across several nights, prying one plate a session, until the warden is a one-armed drum that grinds at nothing.

### How it works a ruin

A Gnawrust fights the way it scavenges, which is to never be where the danger is by the time the danger arrives. It darts in along a wall, takes a plate or a bite, and is gone around a corner before a blow lands, and it will do this for an hour against something too slow to corner it. Cornered itself, it is dangerous in a brief, ugly way and then it is running again the instant a gap opens. It reads warmth and metal the way other beasts read scent, which makes it nearly impossible to hide a downed construct from and nearly impossible to bait with anything cold.

It keeps a wary distance from the Verdigrime. The corrosion-rot fouls the metal a Gnawrust wants, leaves a core too far gone to be worth the prying, and a Gnawrust that has cracked open a Verdigrime-infested frame and tasted the rot inside will not touch that carcass again. So the ash-pickers trail the rot at a remove, taking the frames it has not yet reached, and a salvage crew that wants to know where the Verdigrime is working can do worse than watch where the Gnawrusts will not go.

### What it does to people

A Gnawrust will strip a sleeping party's gear of every warm or worked-metal thing it can pry loose and be gone before the watch turns, and it has no interest in the sleepers themselves unless they wake and corner it. The real cost is the salvage. A crew that downs a valuable construct and does not haul the core off the same night comes back to a frame the Gnawrusts have opened and a core gone to grit on the floor. In a ruin where the whole reason to be there is the metal, a pack of things that eat the metal faster than a crew can carry it is the difference between a profitable season and a wasted one.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. A CR 3 ruins SCAVENGER beast, role skirmisher — fills the scavenger niche (method §3 deficit) and the beast/prey-base line. Signature: it eats DEAD CONSTRUCTS, not corpses, smelling the leyline-banked heat in their cores; mechanically a hit-and-run mobile (Nimble Escape, high speed) that is nearly un-baitable and un-hideable around metal (Warm-Metal Sense). Resolution beat = none; the live lever is economic — it strips downed salvage faster than a crew can haul it (closes the profit on a dig) and its avoidance maps the Verdigrime's spread.

CANON. Hermelia's Spires (inside Shtaneres, id 3677): spires rising from the Shtaneres ruins, "now inhabited by rocs that nest among the heights" (shtaneres.md). The Gnawrust dens in the LOWER galleries below the rocs — consistent, a deliberate vertical food-web split, no contradiction with the established roc tenancy. The leyline-banked heat in old cores is established (the Slagward's banked coal; the Pylonarch's leak); the Gnawrust exploits it. Pure beast — no strand, no magic claim.

NOT-UNDEAD DISCLAIMER: n/a (a plainly living beast); omitted.

RESIDUE: none — an ordinary beast carcass; not stated, not a section. Footnote-weight on residue.

DEDUP: vs rust-eater / carrion-construct creatures in the sibling batches (E5 -clout) — the Gnawrust is a true living BEAST that eats metal for the banked heat (a warm-seeker), denning in a specific named ruin; the rust-eater cousins are construct-pickers. vs ordinary scavengers (vultures, jackals) — the warm-metal sense and construct-stripping are the new thing. Logged, not in body.

EDGE: cosmology/inhabits → 3677 (Shtaneres, home of Hermelia's Spires). One direction. Distinct id within batch. Prose names Crustgear + Verdigrime (food-web) and the rocs (existing Hermelia's Spires fauna).

NAMING-HEAD: "Gnawrust" — head -rust (assigned D2), prefix gnaw- (the prying/grinding jaw). Grep-0. Distinct from creature-rustquill / creature-crustgnaw (different heads/structure).

STATBLOCK: gnawrust-dnd5e-standard.yaml, CR 3, PB +2. Multiattack (bite + claw), Nimble Escape (bonus Disengage/Hide — skirmisher), Warm-Metal Sense (advantage to locate metal/constructs), Pry Plate (rips a plate off a construct/disarms worked metal). hp 44 = 8d8+8 avg 44; flat 8 = conMod(+1)×8. Skills perception +3, stealth +5; passivePerception 13. Attacks +5 (finesse, dex). Statlint --strict clean.
