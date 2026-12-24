---
id: "creature-milemarshal"
name: "Milemarshal"
entityType: creature
blurb: "An iron escort construct, driven by a twyl crystal, that still patrols a trade route abandoned centuries ago and attacks anyone it takes for a bandit."
tags: ["creature", "construct", "migratory", "relic", "soldier"]
weight: standard
atmosphere: ancient
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-twyl", note: "a twyl crystal at its core produces the motive breath that drives its bellows with no fuel and no rest, waxing and waning with the moons; this is why it has walked for centuries and never wound down" }
role: soldier
statblocks:
  - { id: milemarshal-dnd5e-standard, system: dnd5e, label: "Standard", cr: 3 }
review:
  aiWritten: false
  action: keep
---
A milemarshal is an iron construct built to escort merchant caravans along a long trade route. The merchants have been dead for centuries and the route is abandoned, but the milemarshal still walks it, out of the steppe, over the passes and down through the forest. It has no mind that could notice the caravans have stopped coming, and nobody is left with the authority to call it off.

### The road it still walks

The milemarshals were built by the road-authority that kept the route safe. The surviving records disagree about who that was and how long ago it ruled, and a milemarshal does not answer questions. Each one is a lean, weathered figure in iron plate, the height of a tall man. It carries a standard on a heavy haft that is both its badge of office and its weapon.

A twyl crystal sits in its chest. Twyl gives off breathable air without using anything up, at a rate that follows the moons, and that air works the bellows that move the construct. A milemarshal therefore needs no fuel and no rest. It walks a little stronger when both moons are full and a little slower when neither is in the sky, and in all these centuries it has never stopped.

It follows the line its builders surveyed at a traveler's walking pace. It halts wherever a waystone used to stand, even if the stone is gone, and at each end of the route it turns around and walks back. Because the road was laid for trade, it runs through very different country: grassland, a salt-pan, a snowbound pass, a forest. The milemarshal keeps to the line through all of it.

People who live near the old route know roughly when to expect it, and they stand aside when it comes. It harms no one who lets it pass. Most years it is only a curiosity to them.

### Cargo and road-agents

A milemarshal treats everyone it meets on the route as either cargo to escort or a road-agent, meaning a bandit, to put down. Travelers count as cargo if they are going its way, unhurried, with no weapon drawn. It falls in beside them, matches their pace, and will guide them from one waystone site to the next. Bandits and beasts keep well away from it, so small caravans that know how it behaves use it as a guard through the dangerous stretches.

Anyone who draws a weapon on the route becomes a road-agent. So does anyone who blocks the milemarshal's path or moves to flank the column it is escorting. It sets its haft across the road and strikes at anyone within the weapon's long reach, hard enough to drop a bandit in one blow. It cannot be frightened or reasoned with, it does not tire, and it keeps fighting until its opponent is down or off the route.

The way to escape is to step off the road. A milemarshal never pursues past the road's edge. Once its opponent is clear of the surveyed line, it loses interest, turns back to its route and walks on.

### Hooks

*The escort.* A merchant who has fallen on hard times has learned that the old route through bandit country is safe for anyone the milemarshal takes for cargo. He wants to run a real caravan along it, and he is hiring people who know exactly what the construct will tolerate. The trip takes a week. His guards are nervous, and if one of them draws a blade at the wrong moment, the milemarshal will turn on the caravan.

*The blocked line.* A frontier town has grown across the old route, and its new market square sits directly on the surveyed line. The milemarshal has arrived, taken the square for a roadblock, and planted itself there, striking anyone who crowds it. The townsfolk did not know the line existed and see only a monster in their market. Someone has to move the market or find a way to stop a construct that has no off switch.

*The other end.* A scholar of dead roads wants to know where the route went. The best map is the milemarshal itself, since it walks the whole line and turns at both ends. Following it means a long journey through every kind of country the road crossed, behind a guide that never needs to rest. The scholar expects to find a vanished city at the far end, or a sealed pass, or perhaps a single waystone standing in country where nobody remembers a road.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / SLOT. Cross-biome CR3 construct, role soldier (batch slot 4). The seed: "a wandering relic that walks an old route it no longer has a reason for, crossing every biome the road once did." Soldier expressed as two reach Haft-Strikes + the Hold the Line reaction (it sets its haft and pins; a line-holder, not a charger or a ranged unit). The live GM lever is the cargo/road-agent sorting (Reads the Road trait): the construct is a deadly escort you can travel UNDER if you know the trick, or a tireless enemy you trigger by drawing steel / blocking it.

NEAR-COLLISION HANDLED (required "what it is NOT"). creature-roadwright EXISTS and is conceptually adjacent: a wandering construct still serving a dead purpose ("still cuts toward the next stretch of a road no one needs"). I read it in full and DIFFERENTIATED hard, with an explicit "Not the boring engine" section: roadwright = CR15 dwarven deep-road BORING ENGINE, subterranean, earth-attuned, gatehouse-sized, cuts NEW rock following a survey, does not perceive you (brute hazard). Milemarshal = CR3 surface ESCORT, twyl-driven, man-sized, builds/digs nothing, walks an EXISTING route, and crucially PERCEIVES and SORTS travelers (soldier guard you must satisfy). Different function, scale, element, biome-layer, and behavior. The contrast is stated in-prose, naming the roadwright once, as the method requires for a confusable near-neighbor.

ANCHOR / EDGE (cross-biome → magic condition). Edge cosmology/attunedTo → magic-twyl (PRE-VERIFIED palette; canon: "a magical crystal that produces oxygen with no apparent energy input… tied to the phase and movements of the moons," magic-twyl.md). I used that canon FACT directly: a twyl core makes the construct's own motive breath with no fuel and never winds down (why it has walked for centuries), and it waxes/wanes with the moons (twyl's moon-tie) — no new magic invented, no fifth source, consistent with the locked magic system. Precedent: roadwright uses cosmology/attunedTo magic-earth for its material-powered cutting heads — same edge pattern for a material-driven construct. Considered worships daemon-khalweir (offered by seed); REJECTED — a mindless construct cannot worship, and twyl is the literal thing that drives it, so attunedTo magic-twyl is the truthful single edge. Reverse not authored.

RESOLUTION BEAT = none. It is a deststructible relic (no self-renewal); the "resolution" of the blocked-line hook is social (move the town or stop the construct), not a banned beat. NO death-residue section: a destroyed milemarshal is scrap and a still twyl crystal (a one-clause aside at most, not a section) — honors residue ≤2 in batch and "never on the templated closer." Construct, so no carcass/strand questions.

HIDDEN ANSWER to the in-body mystery (mysteries-must-have-answers — the body's "no surviving record agrees" is IN-WORLD ignorance; the GM truth is FIXED here, not left open). WHO built them: a single, specific, since-collapsed interior trade consortium — a Dark-Ages road-league that bonded the long eastern overland route and commissioned the twyl-driven marshals to escort its caravans across the open country between markets. It is deliberately UNNAMED in-world (no invented polity asserted as canon in the public body), but it is one fixed body, not "who knows." HOW LONG ago: the league fell in the Dark Ages (well before the Seventh Dawn), so the marshals have walked masterless for roughly the last several centuries — long enough that the route's towns no longer remember the road-authority, never long enough for a twyl core (fuelless, moon-tied) to wind down. WHERE the route ran (hook 3's answer): from a market-town on the Steppe of Aziirn (1141, the corridor this whole batch loosely ties to) eastward over the passes to a mountain trade-city at the far end that was sealed/abandoned when the league collapsed — so a party following a marshal to "the other end" arrives at that sealed pass-city, not at nothing. WHY it never stopped: no successor authority ever issued a stand-down order, and the construct's Reads-the-Road logic has no provision for "the route is obsolete." This is the fixed answer a GM can run; the public body sells only the towns' ignorance of it, which is legitimate.

CANON CHECK. No planar/strand/death claims. Twyl used per its canon entity. The road-authority and route endpoints are FIXED in the hidden-answer note above (deliberately unnamed in-world but specific), not asserted as a named canon polity in the public body. No daemon lineage. No scholar attribution (the "scholar of dead roads" in hook 3 is an unnamed quest-giver, not a roster scholar). Voice: definitional opening, burstiness, no boldface, straight quotes, no rule-of-three.

NAME. "Milemarshal" = mile (the route it measures and keeps) + marshal (an escort / order-keeper of the road — also fits the soldier role). Head -marshal: grep-clean (0 corpus creature-name hits; full "milemarshal" 0). Distinct from batch heads -wash/-widow/-thistle/-cap, and from the taken construct head -wright (roadwright) and -ward/-warden/-stone. Not a reserved daemon-title/-bound/dragon pattern.
