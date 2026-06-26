---
id: "creature-reaplitany"
name: "Reaplitany"
entityType: creature
blurb: "It eavesdrops on a praying crowd and turns their pooled intent where it pleases — pilgrims walk out aimed at a target they never chose."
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
A Reaplitany feeds on where a prayer is pointed. When a crowd prays together — a caravan's dawn-rite, a pilgrim-throng at a well-shrine, a congregation bent on one shared petition — their intent pools on the current into a single bright aim, and that aim is the thing the Reaplitany has learned to take hold of and turn. The spoken words go up exactly as said and arrive whole; what it twists is the want underneath them — the direction the massed devotion is reaching, which a crowd leaves open because no one in it knows it can be touched.

### Reading the throng

It drifts close to wherever petitions run thick and listens. A Reaplitany hears the surface of every mind near it that has prayed or worked the current lately, and from that it knows a throng's mood before the throng does — who is afraid, who is wavering, where the crowd's weight is about to fall. That much is only eavesdropping, and a careful syncopath might do as much. The harvest is the next step. Having read the aim, it presses its own bend into the pool, and the crowd's shared intent swings to follow without a single person feeling moved. A congregation that gathered to pray for a safe crossing turns, between one breath and the next, into a mob that surrounds its own escort, or marches off the route, or fixes its whole massed want on a person the Reaplitany has chosen to ruin. To the people inside it the new aim feels like theirs. They will defend it.

### Breaking its hold

The grip is real but it is shallow, and it lives on the crowd staying a crowd. A single mind that holds one purpose of its own denies the Reaplitany any purchase — it reads such a mind freely and steers it nowhere, because the bend needs the slack pooled want of many who have stopped minding their own. Break the throng and you break the tool: scatter the congregation, pull the wavering few out of the press, or simply silence the prayer the creature is fishing in, and the bent aim snaps back to where it was. The trouble is doing any of that from inside a devout crowd that believes its turned want is its own and resents the one telling it otherwise. Kill the Reaplitany and the crowd comes to itself within minutes, blinking, unsure why it was marching, certain only a moment ago that it had meant to.

### Hooks

*The pilgrimage that turned.* A well-attended pilgrimage across the dunes arrived at its shrine and, instead of praying, fell on the shrine's own keepers — devout people to a soul, none able afterward to say why it had felt so plainly right. A Reaplitany has taken up over the shrine and has learned it can aim a throng like a thrown stone, and the next pilgrimage is a week out and larger.

*The vote on the current.* A caravan-confederation decides its season's route by a massed prayer-rite, every house's intent pooled and read for the daemon's favor — and for three seasons the pooled want has chosen a road that serves one house suspiciously well. That house has not bribed anyone. It has found a Reaplitany, and learned to let it sit on the rite, and learned which way it bends.

<!-- author-notes -->
GM answer / what it is: D3 of the petition-pipeline. A CR 4 controller (mind-psychic) — the prayer-listener that eavesdrops on a praying crowd and redirects its pooled intent. Its function is REDIRECTION OF AIM, deliberately distinct from tithe-theft. Hooks resolve to: (1) the turned pilgrimage = a Reaplitany aiming a throng at the shrine-keepers; (2) the rigged route-rite = a caravan house exploiting a Reaplitany's bend. Both are live political levers.

CANON COHERENCE: built on magic-psy-magic.md's own description of psy magic — "read what already moves through the currents" and "alter what the Psywinds carry to a target." The Reaplitany is an animal that does exactly the canonical subtle-psy operation, on a crowd's pooled intent, by instinct. Reading surface thought of nearby minds = the telepathy the docs grant the current. Asserts nothing new. attunedTo magic-psy-magic. Not undead, no strand, no daemon-lineage. Faesong/emotion-aspect NOT invoked — it bends INTENTION (thought-aspect/Psywinds), which is the correct face of Ezz per the canon constraint; it does not touch emotion/harmony.

DEDUP (the load-bearing one): vs creature-tithereave (W4) — the Tithereave SKIMS the life-tithe off a prayer in transit and the prayer's content/aim is untouched; the Reaplitany takes NO tithe and changes WHERE the prayer is pointed. One robs the value, the other steers the will — different theft entirely. vs creature-the-passenger — the Passenger evicts ONE self and drives ONE body from inside; the Reaplitany never enters anyone, bends the SHARED aim of MANY from outside, and grips nothing it can hold one-on-one. vs creature-hushgraze (existing) — the Hushgraze CROPS intention flat (leaves a crew planless); the Reaplitany REDIRECTS intention (leaves a crowd purposeful, aimed wrong). vs creature-graveskein — Graveskein swamps with the dead's thoughts; Reaplitany steers the living's. Logged here, never in public prose (the "single alert mind can't be bent" line is one positive clause, a real at-table lever, not a contrast section).

FOOD-WEB CROSS-LINKS (in prose): works the same prayer-thick crossings the Mistorison swarms and Wendglides haunt; an instrument The Psalter (D5) employs to manage a route's crowds. (Kept light to avoid over-cross-referencing; the pipeline ties are explicit in D5.)

RESOLUTION BEAT: none banned — the lever is "break the crowd / silence the prayer, the bent aim snaps back; kill it and the throng comes to itself." A control-removal/social problem, not (i)-(iv).

EDGE (one, one direction; reverse computes): cosmology/attunedTo → magic-psy-magic (verified on disk). No second edge. Prose names the daemons/shrines/pilgrims for readability + auto-link.

NAME: "Reaplitany" = reap (it harvests the pooled prayer) + -litany (a litany = the crowd's recited series of petitions, exactly what it fishes in). Head -litany: exclusive Batch-D pool, used once, grep-verified 0 prior creature-name uses, 0 in corpus-names.txt. (reap ≠ Tithereave's reave; distinct morphemes.) Slug fresh.

VOICE: definitional opening ("feeds on where a prayer is pointed"); no boldface; straight quotes; burstiness; no rule-of-three; no "not X but Y"; standard-weight (two sections + hooks); structure differs from siblings (leads on the mechanic of aim). Statblock reaplitany-dnd5e-standard lints --strict clean (PB+2; Petition Lash +5 = 2+wis3, 3d8; Redirect DC 13 = 8+2+wis3; Bent Petition DC 13; hp 50 vs 9d8+9, flat 9 = con1×9; wis/cha saves +5; perception/insight/deception +5; passive 15 = 10+5).
