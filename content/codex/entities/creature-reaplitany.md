---
id: "creature-reaplitany"
name: "Reaplitany"
entityType: creature
blurb: "It listens to a praying crowd and redirects the intent they share, so that pilgrims leave their prayers set on a target they never chose."
tags: ["creature", "psywinds", "mind", "controller"]
weight: standard
atmosphere: cursed
role: controller
statblocks:
  - { id: reaplitany-dnd5e-standard, system: dnd5e, label: "Standard", cr: 4 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-psy-magic", note: "it works the prayer-current directly — reading petitions in transit and pressing its own bend into the pooled intent of a praying crowd, the exact operation psy magic names: reading and altering what the currents carry" }
review:
  aiWritten: false
  action: keep
---
A Reaplitany feeds on the shared intent of people praying together, and it can change what that intent is directed at. Prayers travel to the daemons on the Psywinds, the currents that carry thought across Alaria. When a crowd prays for the same thing, whether at a caravan's dawn rite or among the pilgrims at a well-shrine, everyone's intent pools on the current into a single aim. The Reaplitany takes hold of that aim and turns it toward something else. The spoken words still arrive exactly as they were said. What changes is what the crowd wants, and nobody in the crowd guards against this because nobody knows it can be done.

### Reading the throng

The creature drifts close to any place where people pray in numbers, and it listens. It hears the surface thoughts of every nearby mind that has recently prayed or worked magic through the current. From these it learns who is afraid, who is wavering, and what the crowd is about to do, often before the crowd knows. A careful syncopath, born attuned to the Psywinds, might manage as much.

Then it feeds. It presses its own intent into the pool, and the crowd's intent shifts to match without a single person feeling moved. A congregation that gathered to pray for a safe crossing may surround its own escort as a mob a moment later. It may march off the route, or turn all its desire on one person the Reaplitany has chosen to ruin. The people inside the crowd take the new aim for their own, and they will defend it.

### Breaking its hold

The Reaplitany can only steer a crowd whose members have let their wants run together. It can read a person who holds firmly to a purpose of their own, but it cannot steer them. Its hold on everyone else ends when the crowd breaks up or the prayer stops. A party can scatter the congregation, pull the few who are wavering out of the press, or silence the prayer, and the crowd's intent returns to what it was before.

The difficulty is doing this in the middle of a devout crowd. The worshippers believe they chose their new aim, and they resent anyone who tells them otherwise. If the Reaplitany is killed, they come to themselves within minutes. They remember that they meant to march, and they cannot say why.

### Hooks

*The pilgrimage that turned.* A large pilgrimage crossed the dunes to its shrine. The pilgrims were still chanting their prayer when they turned on the shrine's keepers. The pilgrims were all devout, and none of them can explain why it felt so plainly right. A Reaplitany has settled over the shrine and has learned that it can use a crowd as a weapon. The next pilgrimage is larger, and it arrives in a week.

*The vote on the current.* A confederation of caravans chooses its route each season by a massed prayer-rite. Every house prays together, and their pooled intent is read as a sign of the daemon's favor. For three seasons the rite has chosen a road that suits one house suspiciously well. That house has bribed no one. It found a Reaplitany, learned which way the creature bends a crowd, and now lets it attend the rite.

<!-- author-notes -->
GM answer / what it is: D3 of the petition-pipeline. A CR 4 controller (mind-psychic) — the prayer-listener that eavesdrops on a praying crowd and redirects its pooled intent. Its function is REDIRECTION OF AIM, deliberately distinct from tithe-theft. Hooks resolve to: (1) the turned pilgrimage = a Reaplitany aiming a throng at the shrine-keepers; (2) the rigged route-rite = a caravan house exploiting a Reaplitany's bend. Both are live political levers.

CANON COHERENCE: built on magic-psy-magic.md's own description of psy magic — "read what already moves through the currents" and "alter what the Psywinds carry to a target." The Reaplitany is an animal that does exactly the canonical subtle-psy operation, on a crowd's pooled intent, by instinct. Reading surface thought of nearby minds = the telepathy the docs grant the current. Asserts nothing new. attunedTo magic-psy-magic. Not undead, no strand, no daemon-lineage. Faesong/emotion-aspect NOT invoked — it bends INTENTION (thought-aspect/Psywinds), which is the correct face of Ezz per the canon constraint; it does not touch emotion/harmony.

DEDUP (the load-bearing one): vs creature-tithereave (W4) — the Tithereave SKIMS the life-tithe off a prayer in transit and the prayer's content/aim is untouched; the Reaplitany takes NO tithe and changes WHERE the prayer is pointed. One robs the value, the other steers the will — different theft entirely. vs creature-the-passenger — the Passenger evicts ONE self and drives ONE body from inside; the Reaplitany never enters anyone, bends the SHARED aim of MANY from outside, and grips nothing it can hold one-on-one. vs creature-hushgraze (existing) — the Hushgraze CROPS intention flat (leaves a crew planless); the Reaplitany REDIRECTS intention (leaves a crowd purposeful, aimed wrong). vs creature-graveskein — Graveskein swamps with the dead's thoughts; Reaplitany steers the living's. Logged here, never in public prose (the "single alert mind can't be bent" line is one positive clause, a real at-table lever, not a contrast section).

FOOD-WEB CROSS-LINKS (in prose): works the same prayer-thick crossings the Mistorison swarms and Wendglides haunt; an instrument The Psalter (D5) employs to manage a route's crowds. (Kept light to avoid over-cross-referencing; the pipeline ties are explicit in D5.)

RESOLUTION BEAT: none banned — the lever is "break the crowd / silence the prayer, the bent aim snaps back; kill it and the throng comes to itself." A control-removal/social problem, not (i)-(iv).

EDGE (one, one direction; reverse computes): cosmology/attunedTo → magic-psy-magic (verified on disk). No second edge. Prose names the daemons/shrines/pilgrims for readability + auto-link.

NAME: "Reaplitany" = reap (it harvests the pooled prayer) + -litany (a litany = the crowd's recited series of petitions, exactly what it fishes in). Head -litany: exclusive Batch-D pool, used once, grep-verified 0 prior creature-name uses, 0 in corpus-names.txt. (reap ≠ Tithereave's reave; distinct morphemes.) Slug fresh.

VOICE: definitional opening ("feeds on where a prayer is pointed"); no boldface; straight quotes; burstiness; no rule-of-three; no "not X but Y"; standard-weight (two sections + hooks); structure differs from siblings (leads on the mechanic of aim). Statblock reaplitany-dnd5e-standard lints --strict clean (PB+2; Petition Lash +5 = 2+wis3, 3d8; Redirect DC 13 = 8+2+wis3; Bent Petition DC 13; hp 50 vs 9d8+9, flat 9 = con1×9; wis/cha saves +5; perception/insight/deception +5; passive 15 = 10+5).
