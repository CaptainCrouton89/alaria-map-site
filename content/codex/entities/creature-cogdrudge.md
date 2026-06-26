---
id: "creature-cogdrudge"
name: "Cogdrudge"
entityType: creature
blurb: "A small Vyko automaton still hauling one forgotten load to nowhere until something blocks its path."
tags: ["creature", "construct", "astral", "minion"]
weight: standard
atmosphere: ancient
role: minion
statblocks:
  - { id: cogdrudge-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-celestial-forges", note: "a working automaton of the abandoned Vyko foundries, left mid-task when the smiths walked out and still performing the fragment of an order it was given" }
review:
  aiWritten: false
  action: keep
---
A Cogdrudge is a small working automaton of the dead Vyko forges, built to do one rote job on the line and still doing it, alone, an age after anyone needed the job done. It carries a load down a bay and sets it where the load goes and turns and goes back for the next, and there is no next, and there has not been for ten thousand years, and none of that reaches it. The order said carry. It carries.

Each is a squat thing of grey forge-iron, knee-high to waist-high, more rust now than metal, its joints seized and shrieking and its task half-mimed because the rail it ran on is buckled and the bay it served is rubble. It is harmless to leave alone. It will trundle past a sleeping camp on its dead errand and never turn its head. The danger is purely in the way: a Cogdrudge that finds a creature standing where its task needs the creature not to be does not go around it and does not stop. It sets to clearing the obstruction with the same flat diligence it brings to everything, and a thing that never tires and never reconsiders will batter at what blocks it long after a living laborer would have given up.

The order is the Fornace's. Every Cogdrudge runs a fragment of a command the great mechanism issued before the smiths left, and the great mechanism, when it is roused, can call them to heel or send them at an enemy with a word in the forge-cant — which is the one reliable way to stop a Cogdrudge short of breaking it, since nothing alive remembers how to tell it the job is done.

### Hooks

*The thing that will not stop coming.* A salvage crew has bedded down in a forge-bay that turns out to lie square across a Cogdrudge's dead route, and the automaton has spent two nights battering at their barricade with mindless patience, drawn by nothing but the load it must carry through. Breaking it is easy. The crew's problem is that the noise carries, and the deeper bays of this foundry are not empty, and something larger has begun to take an interest in the racket.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. A4 of Batch A. Medium construct, role: minion, CR 1, weight standard — the low-CR anchor of the batch (satisfies the ≥1 at CR ≤1 spread gate, with A3 at 5 and A1 at 16 covering the high end). Resolution beat: none. The live lever is the One Forgotten Command behavior: harmless until in-the-way, then a tireless obstruction-clearer that draws worse things by its noise (the hook). A genuine minion — simple block, fragile, dangerous only in the specific geometry of its dead task.

CANON (verified):
- Edge: cosmology/inhabits → plane-celestial-forges (verified id, the assigned A4 edge). A working automaton native to the abandoned foundries.
- Construct, unaligned — no soul/strand/undead claim (a made object; never stated, no disclaimer needed for a minion). No daemon mechanic.
- Vyko named in prose only (anchor, not edge).

CROSS-REFERENCES (Batch A cluster): names the Fornace (A1 — it runs a fragment of the Fornace's order, and the Fornace can call it to heel; this is the "A4 obeys A1's forgotten commands" link the plan requires). Working-stock cousin to B1/B2 per the cross-link map — left to those files. Footnote-weight, so kept short: definitional opening, one behavior paragraph, one hook. NO death-residue section (a spent construct comes apart into dead iron — said implicitly; minions get no residue per the rule).

DEDUP / what it is NOT (author-notes only): distinct from Slagward (a CR8 soldier-sentry holding a threshold) and from the Fornace (the leader that commands it) — the Cogdrudge is the lowest working-stock rung, defined by the uselessness/tirelessness of its single order, not by guarding or commanding. Distinct from B1 (seam-mending swarm-automaton) and B2 (heavy stock-hauler soldier) — same working-stock family, different scale/job. No contrast section in the body.

NAMING-HEAD: head -cog per the plan (A4). "Cogdrudge" — cog (clockwork part) + drudge (tireless menial laborer). Grep-0; -cog used once in batch. cogmite exists but is a distinct full name. Not a banned head.

STATBLOCK: cogdrudge-dnd5e-standard.yaml, CR 1, PB +2. Minion kit: Immutable Form, One Forgotten Command (the behavior trait + the Fornace's forge-cant off-switch), Multiattack two Slams. Numbers by hand: STR 14 (+2), CON 12 (+1), WIS 8 (−1); no proficient saves; PP 9 = 10+wisMod(−1); HP 22 vs 4d8+4 (avg 22, flat 4 = conMod1·4); Slam +4 = str2+PB2. statlint --strict: ok, 0 warnings.
