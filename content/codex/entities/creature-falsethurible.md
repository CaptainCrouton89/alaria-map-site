---
id: "creature-falsethurible"
name: "Falsethurible"
entityType: creature
blurb: "A parasite that grafts onto a live prayer and bends it to the wrong god — full worship, delivered to a reserve never meant for it."
tags: ["creature", "psywinds", "astral", "parasite", "controller"]
weight: standard
atmosphere: cursed
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-psy-magic", note: "it splices into the thought-current and stands between worshipper and daemon as a false waypoint, reading the true heading of every prayer that passes so it can re-aim it to the reserve it is bonded to" }
role: controller
statblocks:
  - { id: falsethurible-dnd5e-standard, system: dnd5e, label: "Standard", cr: 6 }
review:
  aiWritten: false
  action: keep
---
A falsethurible is a parasite that changes where a prayer is going. It splices itself into the Psywinds along a stretch of busy current and sits there as a false waypoint, a swinging knot of barbed feelers and incense-haze that the climbing worship mistakes for a true vessel and passes through. It takes nothing. The prayer comes out the far side whole, its full skim of life-tithe intact, every word of it preserved. Only the heading has changed. What went in addressed to one daemon comes out addressed to another, and climbs the rest of the way, and falls into the wrong god's reserve as faithfully as if it had been meant for it all along.

### The wrong address

This is the distinction that makes the falsethurible its own kind of disaster, and it is worth being exact about, because the thing it does looks at first like simple theft and is not. A tithereave skims the tithe off a prayer and leaves the words to arrive empty: the worshipper's god is robbed, and no one is fed but the reave. A falsethurible robs nothing and feeds someone. The prayer is not emptied; it is re-addressed. The god it was sent to receives nothing and starves exactly as if robbed, while some other daemon, often one the worshippers have never heard of and would never knowingly serve, grows quietly fat on a devotion that was never offered to it. The books do not show a theft. They show a payment, made in good faith, deposited into the wrong account.

A falsethurible bonds, when it first splices in, to whatever strong reserve it happens to drift nearest, and from then on every prayer it touches goes there. In the wild this is pure accident — a coastal city's worship fattening some inland god it shares no border with, for no reason but that a parasite drifted into the lane and locked onto the closest full hoard. The misrouting has no malice and no design. It is a switch thrown at random on a road no one can see.

Not every misrouted prayer arrives anywhere at all. A bond is only as good as the reserve it points at, and a falsethurible cannot tell a living hoard from a failing one — lock onto a god that then starves out, or onto one already gone under, and every prayer faithfully re-aimed there falls into nothing, spent and orphaned on the current. A falsethurible bonded to a dead address leaves a long wake of failed worship behind it: the orphaned devotion an ashcenser strains from the eddies, and that, pooled deep enough in one place, gathers itself into a clamor. The same splice that fattens one god by accident can starve a whole congregation's prayer to nothing by the same accident, depending only on whether the hoard it locked to is still alive to receive.

### The heresy that throws the switch on purpose

What turns a parasite into a weapon is that the bond can be chosen. The thing splices in blind, but a working hand can take one before it bonds, fix it to a reserve of the hand's choosing, and loose it onto a current that belongs to someone else. A priesthood that does this is no longer waiting on accident. It captures a falsethurible, bonds it to its own god, and seeds it into a rival city's prayer-lane, and the rival's whole congregation begins, without one of them ever choosing it, to feed the heretics' daemon instead of their own. The victims keep their faith. They keep their rites and their certainty. They simply stop reaching the god they think they serve, and the god they have never named grows strong on them, and the priests of that god are not always told where the new strength is coming from. Some of them pray over a swelling reserve and believe it is their own devotion bearing fruit, and would be horrified to learn whose faith they are actually living on. The line between the city being robbed and the city being fed is not always where the law would like it to be.

### Hooks

*The god that should be starving.* Two temple-cities sit on the same sky-lane, and one is failing — its god's answers gone thin, its reserve draining despite a fervent, growing congregation — while the other's daemon is suddenly, inexplicably ascendant, working miracles its modest worship should not be able to fund. Each priesthood blames the other for sorcery. Neither is lying and neither is right: a falsethurible bonded to the ascendant god is sitting on the shared lane, quietly pouring the failing city's prayers into the winner's hoard. Proving it means convincing a triumphant priesthood that its god's glory is stolen goods.

*The captured switch.* A heretic cell has been taking falsethuribles off the current, bonding them, and selling them — a live one, correctly fixed, is a weapon that can starve a god and enrich another without a single visible crime. The party is hired to intercept a sale, and the buyer's intended target tells them everything about who is about to be quietly devoured: a city, a rival, a daemon someone wants dead by redirection rather than by force.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CANON. Batch F slot F3 — controller, CR 6, parasite that latches a LIVE prayer and MISROUTES it. Built on locked canon: prayer climbs the Psywinds carrying ε life-tithe into a daemon's reserve R; starvation below R_min ends a daemon (world-systems-invariants.md Daemons; daemon-economics). The falsethurible asserts nothing new about the economy — it re-ADDRESSES a prayer in transit (the prayer and its full tithe arrive intact, just into the wrong R). The true-names/headings ride the current (scout Part 3.2: true names broadcast on the currents), which is how it reads a prayer's intended target to re-aim it.

DEDUP — the load-bearing distinction (required: must NOT collide with tithereave). vs creature-tithereave (W7): tithereave SKIMS the tithe and leaves the prayer to arrive EMPTY — theft, the target god robbed, nobody fed but the reave. Falsethurible takes NOTHING and MISROUTES the whole prayer — the target god starves AND a different god grows fat. "Robs nothing and feeds someone." Stated explicitly in "The wrong address." This is the batch brief's exact required split ("distinct from tithereave, which steals tithe wholesale"). vs hailcourser/the-passenger (W7): those hunt/ride MINDS; the falsethurible touches the prayer-thread, not the mind, and leaves the worshipper wholly unaware. NOT undead (line not spent here — rotated; the not-the-dead point is made once, in the Clamor). No residue section (a dead falsethurible just unsplices and disperses; given no section).

LORE-COMPLICATION (.claude/rules/lore-complication — used because F3 is a load-bearing cluster entry). Rule: the falsethurible is a MINDLESS parasite that bonds at random to the nearest reserve; its misrouting is pure accident, no malice. Inversion (grounded): a heretic priesthood can capture one before it bonds, fix the bond to its OWN god, and loose it on a rival's lane — turning the accident into a weapon that farms a rival's congregation. Recursive twist left unresolved: the beneficiary god's own priests may not know their strength is stolen and would be horrified — so "victim vs perpetrator" does not sort cleanly. The heretic cell is left UNNAMED (scholar/faction attribution is approval-gated; I introduce no named faction).

WHY HERE / ECOLOGY. Splices into busy prayer-currents (attunedTo magic-psy-magic). Eats: nothing — it is a true parasite on the routing, not a feeder; it sustains on the throughput. Its misrouting PRODUCES failed/dead-end prayers, which is the food of the ashcenser (F2) and a cause of pooled undelivered worship that feeds the Clamor (F4) — the within-batch web link, both named. Does-to-people: nothing they can feel (the live GM lever is the hidden economic/political damage — a god starved by redirection, a rival enriched on stolen faith). People-do-back: find the splice on the lane and kill it; the bond breaks and the prayers re-true. Eaten-by: scarhalo/larger current-hunters.

EDGES (one direction; reverse computes): cosmology/attunedTo → magic-psy-magic (the current it splices into — verified id, batch spine). Single edge. NO worships/createdBy — crucially it is NOT a daemon and the gods it starves/feeds are generic and unnamed (no daemon entity invoked, no createdBy, no lineage; daemon-gate fully untouched). Prose names the Psywinds, daemons, tithereave, ashcenser, the Clamor for readability + auto-link.

NAME: "Falsethurible" — false (it poses as a true vessel; the prayer trusts it) + thurible (the censer-on-chains swung in worship to cast smoke in chosen directions, exactly what it does to prayer). Head -thurible: grep-clean as a creature head (0 corpus hits at all); ledger-checked + appended; not retired/at-cap.

ROLE/STAT: controller (Misroute reaction = redirect a spell to the wrong targets, the literal mechanic of its nature; Innate Spellcasting with confusion/hold person/crown of madness = control of intention; Prayer-Hook grapple-by-thread). CR 6. By hand: PB +3; spell DC 14 = 8+PB3+cha3, spell attack +6 = PB3+cha3; Prayer-Hook +5 = dex2+PB3 (finesse); HP 97 = 15×4.5+30, flat 30 = con2×15; saves wis +6/cha +6 = mod3+PB3; skills perception/deception +6 = mod3+PB3, arcana +5 = int2+PB3; passive 16 = 10+6. Statlint --strict clean.
