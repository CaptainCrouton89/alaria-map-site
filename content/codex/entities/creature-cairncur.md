---
id: "creature-cairncur"
name: "Cairncur"
entityType: creature
blurb: "A highland scavenger that prefers the battle-dead and eats any large carcass. Minotaur generals read a gathering on a battlefield as the last rites of the dead."
tags: ["creature", "highland", "scavenger", "daemon-spawned"]
weight: minor
atmosphere: nature
role: skirmisher
statblocks:
  - { id: cairncur-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
relations:
  - { rel: origin, kind: createdBy, target: "daemon-tareki", note: "made to tend the held-line dead of Tareki's war-cult; reads as the field's undertaker, not a threat to the living" }
review:
  aiWritten: false
  action: keep
---
A cairncur is the undertaker of a lost battle: a lean, dun, long-jawed scavenger of the high holds that turns up once the fighting is finished and never while it is being fought. It prefers the battle-dead, but it will eat any large carcass, such as a dead quernmaw. Tareki, the minotaurs' patron of the general's burden, made the first of them for a tidy reason. His Lorean worship holds that an officer who lives while his charges die has failed, so the field where the line was held to the last is a kind of altar, and the dead on it are the offering, and someone has to tend them. The cairncur tends them. It eats flesh and bone alike. The Lorean let the curs feed because they believe the beasts perform the last rites for the fallen.

That is the whole of why a careful commander watches for them. A cairncur scents the dead and the dying from miles off and comes at a run, so a hill that goes suddenly alive with them is a hill where a battle has just ended or something very large has just died. On broken highland ground where a column cannot see the next valley, the curs are often the first word a general gets that the screen ahead of him has already died. The Lorean read it as Tareki keeping the count. The Korlan of Tykos, who turned the same patron's scripture into a doctrine of ownership, read a cairncur swarm as a debt being collected. Both leave the beasts alone, and both step quietly around a field the curs are working.

They are not undead and they raise nothing; they only clean. A lone cairncur is a nuisance to a wounded straggler and no more, fast and bone-jawed and gone the moment a hale weapon turns its way. A pack of them on a fresh field is a different arithmetic, bold on the smell of so much blood, and they will pull down anything too hurt to stand and finish what the battle started.

### Hooks

*Read the curs.* A relief column climbing to reinforce a held pass crests a ridge to find the slope below boiling with cairncurs and no living thing standing. The garrison they came to save is already the offering. Whether anyone up there is wounded rather than dead is a question the curs are answering as the column watches, and the captain has minutes to decide whether to charge in or fall back and report.

*The field that should be clean.* Cairncurs have gathered and will not disperse on a stretch of empty upland where no battle was fought and no body lies in sight. They keep going back to a heap of loose stone that someone piled there in the last few days. A relief column is due to cross the upland before dark, and it will have to stop there or go around.

<!-- author-notes -->
GM answers:

SLOT — blood-altar/battlefield carrion: CR 2, role SKIRMISHER (the 2nd skirmisher of the five — no 3rd added), minor weight, EMPTY daemon-spawned niche. A carrion-ecology beast that cleans the battlefields Tareki's war-cult leaves. NO death-residue (minor weight forbids it; it is a plain animal — body text says so in one clause). The GM lever is the wracksexton-style READING: a gathering of cairncurs = a large kill, very recent, predator/enemy possibly still near — an early-warning signal a careful party reads (hook 1/2).

DAEMON-AS-MAKER (createdBy daemon-tareki), NOT lineage. Tareki's domain (daemon-tareki.md): tactical mind, the duty to protect, the general's burden; Lorean doctrine — an officer who survives when his charges did not has FAILED the daemon, so the held-line dead are the offering and the field is the altar (this reconciles "blood-altar/sacrifice-site" with "battlefield"). The Korlan-of-Tykos inverted reading (duty-to-protect → ownership) is canon and surfaced as the two-readings texture. Daemon-as-maker via createdBy is in-scope; no lineage (a made carrion lineage that breeds true as an animal, like the murrain-hound precedent; gates untouched). Tareki is a LIVING (current-cohort) daemon, so a made-beast-that-breeds-true is the cleanest framing (not a reserve-funded standing working).

DEDUP — distinct from creature-wracksexton (a SEA/reef carrion scuttler, CR 2 skirmisher, endemic to Greenwater): same ecological READING role but different biome (highland battlefields vs warm shallows), different body (long-jawed bone-crusher quadruped vs plated reef arthropod), different maker/edge (createdBy daemon-tareki vs originatedIn a reef). Distinct from creature-murrain-hound (a disease-VECTOR that follows epidemics and is itself a plague, createdBy Ozravak): the cairncur carries no disease and feeds on the dead and dying — it is the field's undertaker, not a contagion; and it is named off "cairn/cur," NOT a "-hound" head (murrain-hound holds that head; the cairncur deliberately avoids it). Naming-head check: "-jack" IS a saturated/reserved compound head — the corpus already carries souljack + reaverjack, so cairnjack would have been the third, tripping the reserved-head cap. That is exactly why this creature was RENAMED from "cairnjack" to "cairncur" in Wave-1 rework. "-cur" is not a reserved compound head and appears nowhere else in the corpus.

EDGE (one, one direction; reverse computes): origin/createdBy → daemon-tareki (verified). Reverse NOT authored. Prose names Lorean/Korlan/Tykos/Tareki for readability; minor weight, single edge sufficient. No scholar attribution (hook NPCs unnamed).

STATBLOCK — cairncur-dnd5e-standard, CR 2, skirmisher. SRD analog: a jackal/hyena-scale pack scavenger (Pack Tactics + Skitter disengage) reflavored. Hand-checked: str14→+2, dex15→+2, con14→+2, wis14→+2, F=+2·6=12 ✓, hp avg 6·4.5+12=39 ✓, perception +4 (wis2+PB2), stealth +4 (dex2+PB2), pp 14=10+4 ✓, Bite/Claws +4 (str2+PB2). Carrion Sense (5-mile dead/dying scent) is the GM-lever trait; Iron Gut = eats rot/poison (poison resistance + poisoned-immunity). statlint --strict clean.

NAME — "Cairncur" = cairn (the highland stone grave-marker / the stone it crunches the dead to) + cur (a lean scavenging mongrel — keeps the jackal-like register of the original beast while dropping the now-saturated "-jack" head). RENAMED from "Cairnjack" in Wave-1 rework (concept, CR 2, skirmisher role, and createdBy daemon-tareki edge all unchanged — name only). grep-collision-checked clean on name AND concept; plain compound in house register; no reserved naming head.

- Cairncurs prefer the battle-dead and also eat any large carcass (creature-quernmaw). The page had them coming only to battle-dead.
- Changed fact: the curs on the empty upland smell something under a heap of stone. The page had them smelling a plan, but Carrion Sense finds only the dead and dying.

Possible answers: What is under the stones?

Slaughtered pack oxen. The killers buried them there to draw the curs, because the captain of a relief column will stop to look for bodies where cairncurs gather. They are waiting above the slope to attack the column when it does.

A wounded scout from the relief column. The enemy left him for dead and piled stones over him. He knows who is waiting for the column and where, and the party has to get him out before the curs dig through to him.
