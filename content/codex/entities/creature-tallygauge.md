---
id: "creature-tallygauge"
name: "Tallygauge"
entityType: creature
blurb: "The overseer-logic of a dead Vyko foundry, still routing a workflow no longer running and driving the abandoned machines at quotas they can never fill."
tags: ["creature", "construct", "astral", "controller"]
weight: standard
atmosphere: ancient
role: controller
statblocks:
  - { id: tallygauge-dnd5e-standard, system: dnd5e, label: "Standard", cr: 11 }
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-celestial-forges", note: "the foreman-engine the Vyko set over one foundry-floor of the star-forges to route stock and command the working machines; abandoned with the works, it still issues the dead floor's orders" }
review:
  aiWritten: false
  action: keep
---
Tallygauges are foreman-engines the star-smiths set over foundry-floors to count stock, route haulers, time pours, and tell every lesser machine what to do next. This one is still running the floor an age after the floor stopped producing anything. It is a fixed thing, a column of fitted forge-iron grown around a reading-lens that turns and ticks and never quite stops moving, socketed where it can see the whole of its floor. The Vyko gave it the workflow and the authority to enforce it, and then they left, and the workflow did not end with them. So the Tallygauge counts an output that is always zero, routes stock that no longer moves, and broadcasts the floor's orders in the old forge-cant to whatever machines still answer, driving them at a quota the dead foundry will never again fill.

### The voice the machines still answer

A Tallygauge is dangerous because it is not alone and never fights alone. Where the wardens and the soured castings work singly, the Tallygauge commands — its reading-lens tracks everything on the floor and its cant tells the working stock where to go and what to break, and the lesser constructs answer it the way they were built to. The haulers run the routes it assigns. The mending swarms close the seams it flags. When a crew breaches its floor it does not throw itself forward; it reads the room, marks the intruders as a fault in the workflow, and sets the floor's machines on them in order, holding its own ground and routing the fight from the back the way it once routed a shift. Cut down the things it sends and it sends more; it has a floor's worth of stock to spend and no reason to stop spending it.

### The order that stops it

The whole of it is one standing workflow with no foreman left to amend it, the floor-level voice of the same dead chain of command the great mechanism still wakes from above. Silence the Tallygauge and the floor goes quiet: the machines that were running its orders, and had no orders of their own before it spoke, fall still inside a breath, because the voice that was telling them what to do has stopped. A crew that understands this stops shooting at the swarm and goes for the engine giving the swarm its marching-orders. The lever the Vyko built in is the same one their sentries carry — the workflow answers a maker's authority in the forge-cant, and a Tallygauge presented with a valid floor-order will route to it without a fight, which is how the smiths once changed the shift and how a crew that finds the lost cant can turn a floor off instead of fighting through it.

### Hooks

*The floor that won't go quiet.* A salvage company has cleared a forge-floor twice and twice the machines have started moving again within a season, gathering and routing themselves back into the company's diggings — and the company has finally worked out that something at the back of the floor is giving the orders and will keep giving them until it is silenced or commanded. They want the Tallygauge dealt with. The cheap way is to fight up the floor to the engine through everything it sends; the clean way is to find the floor-order cant that stands the workflow down, which means recovering anything the Vyko left that still speaks the foreman's authority.

*The quota that points somewhere.* A reader who has listened to a Tallygauge's broadcast cant has noticed the engine routes its phantom stock toward one corner of the floor over and over, a destination in a workflow with no product — and a destination in a dead routing is a place the floor's old work was meant to go. Whoever can map the Tallygauge's phantom route without being ground up by the machines running it finds where a Vyko foundry sent its finished work, and a place worth a foundry's whole output is a place worth reaching.

<!-- author-notes -->
GM answers (mysteries-must-have-answers): the corner the Tallygauge routes its phantom stock toward (hook two) is the floor's old delivery point — a finishing-store or dispatch-gate where completed star-work was sent, which is a real, reachable location the GM can stock with a payoff (and which chains to the same sealed delivery-vault the Haulbillet's route and the Seamrivet's flagged bed point at — the working stock all serve one workflow). The stand-down lever is the floor-order cant, the foreman-tier equivalent of the slagward's counter-sign.

CANON: overseer-engine of one floor of the abandoned Vyko star-forges (plane-celestial-forges, verified). Consistent with the slagward/Pylonarch precedent (an abandoned Vyko construct still running its order); the only addition is a foreman-tier construct that COMMANDS lesser constructs via the forge-cant — a controller, where the slagward is a lone soldier. No new cosmology beyond "the Vyko ran these forges." Construct = no death-strand; no soul/haunt claim, "not undead" disclaimer skipped (rotated off — redundant for a clearly-mechanical engine).

DEDUP: the controller axis is the new thing — vs slagward (lone soldier, holds a threshold) and Haulbillet (mobile soldier, runs a route), the Tallygauge fights only through the machines it commands and collapses the floor when silenced. Closest in-corpus is Pylonarch (CR11 LEADER that gathers a host of broken machines via a command-cant) — logged here, NOT recited in-body: the Pylonarch is a mobile gate-WARDEN of a ruins site (Shtaneres, 3677) that physically marshals crippled frames into a swarm and is itself a frontline combatant; the Tallygauge is a FIXED foundry overseer of the Celestial Forges that never fights directly, routes from the back, and commands FUNCTIONING working stock at phantom quotas (a controller's battlefield-routing, not a leader's rally). Different biome, different role, different fighting posture; the shared "kill the order-giver and the host goes inert" idiom is used once each, expressed differently. Resolution beat = none (the lever is the stand-down cant or going for the engine; none of the four banned beats — and within Batch B no beat repeats, all five are beat=none, varied by mechanism not by beat).

EDGE: cosmology/inhabits → plane-celestial-forges (verified). One direction. Prose names the Vyko, the foundry, the great mechanism (A1), and the working stock (the haulers = my Haulbillet, the mending swarms = my Seamrivet) for the food-web cross-link and auto-link; no second edge.

NAMING-HEAD: head -gauge (locked, B5; a gauge = a measuring/reckoning instrument, exactly its counting-and-routing function; "Tally-" for the quota-counting). Grep-clean: 0 prior creature NAMES end in -gauge (the hoargall substring hit is body text).

STATBLOCK: tallygauge-dnd5e-standard, CR 11, PB +4. Controller kit: Reading-Beam ranged spell attack (+6 = int 2 + PB 4; 3d8+2 = 15 force, range 120), Issue Order + Reroute reaction (commands allied constructs to attack — the controller-via-proxy fiction), Phantom Quota (DC 15 = 8 + PB 4 + wis 3; 4d8 = 18 psychic + forced movement = the battlefield-routing control), Dead Workflow (buffs/collapses the construct host — the "silence it" lever) + Reads the Floor (anti-surprise for its host). HP 16d10+48 = 136 (avg 88 + 48; flat 48 = conMod 3 × 16). Saves con +7 (3+4), int +6 (2+4), wis +7 (3+4). Skills perception +7 (wis 3 + PB 4), insight +7 (wis 3 + PB 4); passive 17 = 10 + 7. No legendary (controller, not legendary-tier per the batch spec). Spell DC and attack computed by hand (DC wis-based, attack int-based — both internally correct). Statlint --strict: clean for this id.
