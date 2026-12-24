---
id: "creature-tallygauge"
name: "Tallygauge"
entityType: creature
blurb: "A fixed overseer-engine in the abandoned Celestial Forges that still commands the machines on its floor, driving them toward a production quota they can never fill."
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
A Tallygauge is a foreman-engine that the Vyko, the star-smiths of the Celestial Forges, built to run a foundry floor. It counted stock, routed haulers, timed the pours, and told every lesser machine what to do next. The Vyko abandoned the forges an age ago without shutting it down, so it is still giving orders on a floor that no longer produces anything.

The engine is a column of fitted forge-iron built around a reading-lens, which turns and ticks almost without pause. It is socketed in place at a spot where it can see its whole floor. It counts the output, which is always zero, and assigns routes for stock that no longer moves. It broadcasts its orders in the forge-cant, the old command-language of the works, and any machine that still answers is driven to meet the quota.

### The voice the machines still answer

A Tallygauge fights through the machines around it. Most of the wardens and soured castings in the forges work alone, but a Tallygauge tracks everything on its floor through the lens and uses the cant to tell the working machines where to go and what to break. They obey because they were built to. Haulbillets walk the routes it assigns, and swarms of Seamrivets close the seams it flags.

When a crew breaches the floor, the Tallygauge marks them as a fault in the workflow and sends its machines at them in order. It stays at the back and directs the fight the way it once directed a shift. If the crew destroys the first machines, it sends more, and it will keep doing so until it has used up every machine on the floor.

### The order that stops it

Silencing the Tallygauge ends the fight. Machines that were only following its orders fall still within a breath, while any that had orders of their own before it spoke carry on with those. A crew that works this out will stop shooting at the swarm and go for the engine.

It can also be shut down without a fight. The Tallygauge ranks below the great mechanism that still wakes the foundry, and it is carrying out one standing workflow that no living foreman can amend. Like the Vyko's sentries, it recognizes a maker's authority when it is given in the forge-cant. The smiths used a spoken floor-order to change the shift, and the Tallygauge will still obey a valid one. The wording has been lost, but a crew that recovers it can turn off the whole floor.

### Hooks

*The floor that won't go quiet.* A salvage company has cleared a forge floor twice. Both times the machines started moving again within a season and made their way back into the company's diggings. The company has finally worked out that something at the back of the floor is giving the orders, and it wants the Tallygauge dealt with. The party can fight up the floor to the engine through everything it sends. They can also look for the floor-order that stands the workflow down, which means recovering something the Vyko left behind that still carries a foreman's authority.

*The quota that points somewhere.* Someone who has spent time listening to a Tallygauge's broadcasts has noticed that it keeps routing its nonexistent stock toward the same corner of the floor. That corner is where the foundry sent its finished work. Whoever maps the route can find the place and whatever is still there, but the machines are still running that route and will attack anyone they catch on the floor.

<!-- author-notes -->
GM answers (mysteries-must-have-answers): the corner the Tallygauge routes its phantom stock toward (hook two) is the floor's old delivery point — a finishing-store or dispatch-gate where completed star-work was sent, which is a real, reachable location the GM can stock with a payoff (and which chains to the same sealed delivery-vault the Haulbillet's route and the Seamrivet's flagged bed point at — the working stock all serve one workflow). The stand-down lever is the floor-order cant, the foreman-tier equivalent of the slagward's counter-sign.

CANON: overseer-engine of one floor of the abandoned Vyko star-forges (plane-celestial-forges, verified). Consistent with the slagward/Pylonarch precedent (an abandoned Vyko construct still running its order); the only addition is a foreman-tier construct that COMMANDS lesser constructs via the forge-cant — a controller, where the slagward is a lone soldier. No new cosmology beyond "the Vyko ran these forges." Construct = no death-strand; no soul/haunt claim, "not undead" disclaimer skipped (rotated off — redundant for a clearly-mechanical engine).

DEDUP: the controller axis is the new thing — vs slagward (lone soldier, holds a threshold) and Haulbillet (mobile soldier, runs a route), the Tallygauge fights only through the machines it commands and collapses the floor when silenced. Closest in-corpus is Pylonarch (CR11 LEADER that gathers a host of broken machines via a command-cant) — logged here, NOT recited in-body: the Pylonarch is a mobile gate-WARDEN of a ruins site (Shtaneres, 3677) that physically marshals crippled frames into a swarm and is itself a frontline combatant; the Tallygauge is a FIXED foundry overseer of the Celestial Forges that never fights directly, routes from the back, and commands FUNCTIONING working stock at phantom quotas (a controller's battlefield-routing, not a leader's rally). Different biome, different role, different fighting posture; the shared "kill the order-giver and the host goes inert" idiom is used once each, expressed differently. Resolution beat = none (the lever is the stand-down cant or going for the engine; none of the four banned beats — and within Batch B no beat repeats, all five are beat=none, varied by mechanism not by beat).

EDGE: cosmology/inhabits → plane-celestial-forges (verified). One direction. Prose names the Vyko, the foundry, the great mechanism (A1), and the working stock (the haulers = my Haulbillet, the mending swarms = my Seamrivet) for the food-web cross-link and auto-link; no second edge.

NAMING-HEAD: head -gauge (locked, B5; a gauge = a measuring/reckoning instrument, exactly its counting-and-routing function; "Tally-" for the quota-counting). Grep-clean: 0 prior creature NAMES end in -gauge (the hoargall substring hit is body text).

STATBLOCK: tallygauge-dnd5e-standard, CR 11, PB +4. Controller kit: Reading-Beam ranged spell attack (+6 = int 2 + PB 4; 3d8+2 = 15 force, range 120), Issue Order + Reroute reaction (commands allied constructs to attack — the controller-via-proxy fiction), Phantom Quota (DC 15 = 8 + PB 4 + wis 3; 4d8 = 18 psychic + forced movement = the battlefield-routing control), Dead Workflow (buffs/collapses the construct host — the "silence it" lever) + Reads the Floor (anti-surprise for its host). HP 16d10+48 = 136 (avg 88 + 48; flat 48 = conMod 3 × 16). Saves con +7 (3+4), int +6 (2+4), wis +7 (3+4). Skills perception +7 (wis 3 + PB 4), insight +7 (wis 3 + PB 4); passive 17 = 10 + 7. No legendary (controller, not legendary-tier per the batch spec). Spell DC and attack computed by hand (DC wis-based, attack int-based — both internally correct). Statlint --strict: clean for this id.
