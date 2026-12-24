---
id: "creature-tally"
name: "The Tally"
entityType: creature
blurb: "A swarm of desert flies that gains a single mind when enough of them gather, then closes caravan roads by spreading a Golden-Age plague."
tags: ["creature", "swarm", "vermin", "desert", "plague", "leader"]
weight: major
atmosphere: dangerous
role: leader
statblocks:
  - { id: tally-dnd5e-standard, system: dnd5e, label: "Standard", cr: 14 }
relations:
  - { rel: origin, kind: createdBy, target: "daemon-ozravak", when: "the Golden Age", note: "the grey tithe is a contagion Ozravak loosed while he lived; the daemon died in the God War and the disease did not, and the Tally is what that orphaned plague became — it runs on biology, not on a dead god's prayer" }
review:
  aiWritten: false
  action: keep
---
The Tally is a swarm of desert flies that becomes a single mind once enough of them gather in one place. Below that number they are a nuisance over carrion and standing water. Above it the swarm starts to act with one purpose, which is to take a stretch of caravan road and keep everyone off it.

### How the swarm thinks

Each fly in the Tally is an ordinary biting fly of the Sandreach, stupid and short-lived, and cutting one open shows nothing unusual. The mind comes from crowding. When the flies are packed densely enough, they read and answer each other's movements faster than a single body could, and the swarm as a whole can make decisions. It keeps that ability only while it stays dense.

This matters to anyone who has to fight one. The Tally has no heart to stop, and when a few flies die, others from deeper in the swarm take their places. Killing them slowly achieves nothing. If enough die at once, the swarm loses its mind in an instant, and what remains is a cloud of common flies that soon drifts apart.

### How it closes a road

The Tally can shut a stretch of caravan trail as completely as a landslide would, and it does not have to win a fight to do it. Its flies carry a wasting sickness that the caravan folk call the grey tithe, and the sickness spreads ahead of the swarm. Water sours. Draft animals fall ill and balk at the trail, and a scratch that a traveler would normally ignore festers in an afternoon.

A trade-master who recognizes these signs turns the caravan around. Those who miss them do not finish the crossing. The Tally wants no toll and cannot be bought off as a raider-chief might be, so the road stays closed for as long as the swarm sits on it. It chooses its roads by their water, their traffic and the old burial grounds along them. No one has ever talked it out of a choice.

### Where the plague came from

The grey tithe is far older than the flies that carry it now. Ozravak, the daemon of plague, loosed it in the Golden Age. He died in the God War, but the sickness was a living disease that no longer needed him, and it went on spreading through the desert. At some point in the long years since, it began gathering the flies that carried it into a swarm that could choose where to spread it next.

Ozravak is dead and forgotten, and nobody commands the Tally in his place. The swarm does not worship him or draw any power from him. It spreads his plague because that is how it feeds.

### Breaking the swarm

To break a Tally, a party has to kill a great many flies very quickly, before the swarm can close the gaps. Once it is too thin to think, it scatters into ordinary flies that remember nothing.

The other way is to keep it off its road for a full day by burning it, smoking it out, or otherwise forcing it to lift. After a day away, the swarm can no longer re-form. A new Tally would have to gather from the beginning, somewhere else.

A broken Tally leaves drifts of dying insects and a stretch of trail that smells of sickness for a week. Anyone who caught the grey tithe still has it. In a person it is an ordinary wasting disease, and it runs its course whether or not the swarm survives. A healer's craft can cure it, and so can restorative magic.

### Hooks

*The chart with a hole in it.* A caravan-master's road-chart has marked one reach of the Sandreach as closed for two seasons running, with no cause written beside it. Every old hand who knows the route turns back there and avoids explaining why. A trading house needs the road open. It will pay well to learn the reason and better to have the reach cleared, and it is hiring for the job as if a beast had to be put down. The crew that accepts will find out halfway in that they are facing a swarm that has to be broken all at once, and that nobody told them how large it is.

*The well the flies chose.* A caravan town's one reliable well has gone foul and thick with flies in a single season. The people now carry water from a day away, and some are dying of the effort. The Tally has settled on the well and will not be brushed off it. If it is smoked out, it will lift toward the town's own grain-road and may close that instead. The elders know that saving both will cost them something, and they will not say aloud which one they would rather keep.

*The ones who came through carrying it.* A trade-party ignored every warning, crossed a closed reach and arrived alive. They had caught the grey tithe without knowing it, and three towns on, a healer cannot identify the wasting sickness that is now moving through her patients. A Tally still sits on the reach where they caught it, and it will take the next caravan too. Only the sick travelers can point to the spot, and they are fading faster than anyone can question them gently.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. A swarm-vermin keystone (role: leader, CR 14) filling the THIN swarm/vermin niche at the high end of the Wave-2 barbell. The defining mechanic is the Quorum trait: it is a distributed-will swarm whose intelligence is an emergent property of density, not a single mind in a body. This is deliberately NOT the "killing is futile / self-renews" beat (the corpus-heaviest, steered against): there IS a definite way to end a given Tally — break its quorum (burst-drop it past the threshold) or deny it its road for a day so it can't re-form. Resolution beat = none (kill-the-coordination / drive-off). It does not auto-respawn; a new Tally must assemble from scratch elsewhere under the right conditions.

WHY A ROAD DIES (the live GM lever). The Tally closes a caravan road across the Sandreach without winning a fight, by seeding the grey tithe (a wasting contagion) ahead of itself: fouled water, sickened draft animals, festering wounds. A grazer/swarm that closes a trade route is the canonical "live lever this session" diagnostic — here it's a route-denial keystone with a non-obvious resolution (you can't grind it down fly by fly).

CANON SAFETY (the load-bearing guardrail — verified against the canon brief + world-systems-invariants):
- Ozravak is a DEAD Golden-Age daemon (plague/contagion), R-collapsed/forgotten, receives NO living life-tithe, works NO miracles. So I did NOT use a `worships` edge (incoherent — no living worship of a dead daemon) and did NOT frame the Tally as Ozravak's agent/miracle. Instead: `origin/createdBy daemon-ozravak`, when "the Golden Age" — a contagion he loosed WHILE ALIVE that outlived him. This is explicitly the allowed pattern (writer-common + SKILL.md §4: "a daemon as MAKER via createdBy is fine"; the daemon-SPAWNED *niche* is what's banned, and this creature's niche is swarm-vermin, not daemon-spawned). The prose states outright that it is "not a miracle and not a cult," draws no power from the dead god, runs on biology — leaning INTO the locked "dead daemon = forgotten, no tithe, no miracle" rule rather than against it.
- The grey tithe is a MUNDANE wasting disease in a victim (DC + hp-max drain set by the disease, "not a spell"), curable by ordinary means, and explicitly does NOT lift on the Tally's death — keeping the disease honest and avoiding any undeath/necromancy or death-strand claim (no soul/shadow/spirit involvement asserted).
- Sandreach (3662): per the brief, a N-Upoceax desert whose caravan/political layer is a TODO stub — so the closed-caravan-road framing is open to invent and asserts nothing that contradicts existing Sandreach canon. I named no specific Sandreach polity, road, or town (hooks use unnamed quest-givers).

DEDUP / WHAT IT IS NOT:
- Corpse Cloud (existing insect-swarm-on-the-dead, footnote) — the Tally is not a scavenger swarm; it is a route-closing plague-mind. Different scope and behavior.
- Vexlings (the one developed swarm/hive) — a spider-goblin hive with a literal collective army and hypnotic gaze. The Tally has no bodies-with-agency and no single queen; its "mind" is pure aggregate density (quorum), which is the distinct angle.
- Pale Congregation (the fungal hive-mind, also a "one mind many fingers" distributed organism) — that mind lives in a physical mat (the floor) and fruits walking puppets from the DEAD; the Tally has no central organism at all and no puppets, only the count. The shared "distributed will" idea is resolved differently (mat vs quorum-threshold) and I avoided the corpse beat entirely (no corpse-seeds-next here).
- "Murrain" was my first name candidate and was REJECTED — creature-murrain-hound already exists (grep collision). Renamed "the Tally" (the count that thinks / a tally of the dead). Grep-checked: "tally" appears only as a common noun in other bodies, no creature named it. The contagion is called "the grey tithe" (not "murrain") to avoid any disease/creature-name confusion.

EDGE: origin/createdBy → daemon-ozravak (verified in compiled.json). One direction only; reverse computes at the central build. Prose names the Sandreach and Ozravak for readability/auto-link; no second edge authored.

NAMING-HEAD: "the Tally" carries no compound head (single archaic noun, learned-register naming like the lacuna exemplar). Not -jack/-hound/-bound.

STATBLOCK: tally-dnd5e-standard.yaml, CR 14, Gargantuan swarm, PB +5. Built on the black-dragon legendary/lair/regional skeleton to express "a distributed will that has claimed and closed a road." Quorum trait gates legendary + lair + Decide above half HP and dissolves the creature below ~25% / after a day off its road. Statlint --strict: ok, 0 warnings.
