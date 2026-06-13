---
id: "creature-tally"
name: "The Tally"
entityType: creature
blurb: "A desert swarm that thinks once enough gathers — a Golden-Age plague that outlived its dead god and now decides which caravan road dies."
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
The Tally is a swarm of desert flies that becomes a single mind once enough of them gather in one place, and the mind it becomes wants the road shut. Below a certain number they are only flies, a nuisance over carrion and standing water. Past that number something turns over in the mass and it begins to act with one cold purpose, the way a column of figures resolves all at once into a sum. The flies do not change. The count does.

### The number that thinks

No fly in the Tally carries any of the will. Open one, and it is an ordinary biting fly of the Sandreach, stupid and short-lived. The deciding happens in the aggregate, in the sheer density of them reading each other's motion faster than a single body could, and it holds only while the density holds. This is the one thing worth knowing before you fight a Tally. You are not killing an animal that will die when its heart stops. You are trying to drive a number below the threshold at which it can think, and until you do that, every fly you kill is replaced out of the swarm's own depth and nothing has happened. Drop it past the threshold and the change runs backward in an instant. The purpose goes out like a snuffed lamp. What is left is a cloud of common flies that drifts apart with no more intent than weather.

### Why a road dies

The Tally claims a stretch of caravan trail and holds it, and a stretch the Tally holds is closed as surely as if the mountain had come down across it. It does this without ever needing to win a fight. The flies carry a wasting sickness the caravan folk call the grey tithe, and the Tally seeds it ahead of itself: water sours, draft animals sicken and balk at the trail, a scratch a man would have ignored goes bad in an afternoon. A trade-master who can read the country reads the closed road and turns his caravan around, and the ones who cannot read it are the ones who do not finish crossing. There is no toll to pay here and no raider-chief to buy off. The road is simply gone for as long as the count sits on it, and the count chooses which road by some logic of water and traffic and old burial-ground that no one has ever talked it out of.

### Ozravak's orphan

The grey tithe is far older than any fly now carrying it. It was loosed in the Golden Age by Ozravak, the daemon of plague, as that kind of god loosed such things — and when Ozravak died in the God War, killed past any prayer, the sickness he had made did not die with him. It went on without a god to answer to, running on its own machinery through the long desert, and somewhere across the uncounted years it learned to gather the flies that spread it into a thing that chooses where to spread next. Here is the part to hold onto, because it is where the horror is. The Tally is not a miracle and it is not a cult. There is no one above it. The daemon that made the disease is dead and forgotten past any tithe, and the swarm does that dead god no service and draws no power from him. It only kept his appetite. A plague held the hunger of a plague-god after the god himself was gone, and taught itself to feed.

### Breaking the count

You do not clear a Tally the way you clear a nest. You break its quorum, which means hurting the mass fast enough and hard enough to drop the number past where the mind can hold, all at once rather than over a long grind it can replace from. Do that and it scatters into ordinary flies that disperse and forget. Deny it its claimed road for a full day — burn it off, smoke it out, force it to lift — and the precise gathering it needs to re-form is lost, and a new Tally would have to assemble itself from the beginning somewhere else. A broken Tally leaves nothing worth keeping: a drift of dying insects, a reach of trail that smells of sickness for a week, and the grey tithe still in whoever caught it. That last part does not lift because the swarm did. The disease is a plain wasting contagion once it is in a person, curable by a healer's craft or a restoring working, and it will run its course in the sick whether or not the thing that delivered it still lives.

### Hooks

*The chart with a hole in it.* A caravan-master's road-chart marks one reach of the Sandreach as closed, two seasons running, with no cause written beside it — and every old hand who knows the route turns back at that reach without quite explaining why. A trading house that needs the road open will pay well to learn the reason and better to clear it. They will hire it out as a beast to be put down, and the crew that takes the work will discover halfway in that there is no beast, only a number that has to be broken, and that nobody told them how much of it there is.

*The well the flies chose.* A caravan town's one reliable well has gone foul and thick with flies in a single season, and the people are carrying water from a day off and dying of the carry. The Tally has settled onto the water and will not be brushed off it. Driving it from the well means driving it somewhere, and the town's own grain-road runs in exactly the direction a smoked-out swarm would lift — so the question the elders will not say aloud is whether they would rather keep the well or the road, because they are not going to keep both for free.

*The ones who came through carrying it.* A trade-party crossed a closed reach against every warning and arrived alive, which is the problem, because they arrived with the grey tithe and did not know it, and a healer three towns on cannot place the wasting that is now moving through her patients. Where they caught it matters — a Tally sits on that reach still, and it will take the next caravan too — but the only people who can point to the spot are the sick who came through, and they are going downhill faster than anyone can question them gently.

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
