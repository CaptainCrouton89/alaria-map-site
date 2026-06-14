---
id: "creature-faintleech"
name: "Faintleech"
entityType: creature
blurb: "A clinging thin-air parasite of the high passes that rides altitude-stunned pack animals, deepening the faint it feeds on until the host drops."
tags: ["creature", "highland", "parasite", "skirmisher"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "3835", note: "endemic to the Lyagnadarr Mountains and their high passes, where laden caravans cross air thin enough to stun their pack animals into easy hosts" }
role: skirmisher
statblocks:
  - { id: faintleech-dnd5e, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A faintleech rides the animals that the thin air has already half-killed. It is a flat, fist-sized clinging thing of the high Lyagnadarr passes, all grip and proboscis, that waits in the rocks along the worst climbs and drops onto pack animals labouring through air too thin to fill a lung. It does not bring down a healthy beast. It picks the one already failing — the mule blowing hard, the laden horse gone glassy-eyed with altitude — latches to the throat or the soft belly, and feeds, and the feeding makes the faint worse.

That is the cruelty of the thing and the whole of its method. A faintleech does not just drain blood; its bite deepens the breathlessness the host is already suffering, so a beast that might have walked off the altitude with rest instead sinks, staggers, and goes down — at which point the leech is feeding at leisure on a host that cannot throw it off. It senses the failing the way other parasites sense blood; a caravan can have a dozen healthy animals and the leeches will find the one that is struggling every time. They ride in numbers when the passes are crossed hard, dropping off a dead host before it cools and clinging to the rocks to wait for the next train, so that a single bad pass can be lousy with them for a season and a muleteer learns to dread a climb where the animals start dropping for no wound anyone can see.

People are not the preferred host — a person can usually pull the thing off, or have a companion do it — but a climber alone and gasping at the top of a long ascent is exactly the kind of failing prey the leech is built to read, and a faintleech that gets a grip on someone already faint with altitude can put them on the ground beside their animals. The high garrisons and caravan masters who work the Lyagnadarr treat them as a hazard of the route, like rockfall or frostbite: you cannot clear the passes of them, so you cross fast, rest your animals below the worst air, and check the blowing ones before they drop.

### Hooks

*The train that kept dropping.* A caravan crossing the Lyagnadarr has lost four pack animals on a climb that has always been hard but never deadly, each beast going down with no wound, and the master is convinced of sabotage or a poisoned spring. The truth is in the rocks above the trail, breeding up thicker than the route has ever carried, and the better question is why this season — what has driven the leeches to numbers, and what larger hunters those numbers are now drawing to the pass.

*Below the worst air.* A waystation at the foot of a Lyagnadarr pass has built its whole trade on being the place caravans rest their animals before the thin-air climb, and a rival waystation higher up is quietly seeding the lower rest-ground with faintleeches to ruin its safety reputation and steal the traffic. Proving the sabotage means catching someone moving leeches downslope on purpose, which no one has thought to look for because everyone treats the things as simple vermin of the heights.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. Highland parasite (seed slot #5, CR2, skirmisher). The "thin-air parasite of the Lyagnadarr passes that rides altitude-stunned pack animals" concept from the seed. Role = skirmisher (NOT minion — the seed is explicit: CR2 is a skirmisher): it darts in, latches, feeds, and detaches/relocates (Nimble Dart bonus-action Disengage/Hide; rides a host then drops off to wait), the mobile hit-and-relocate profile. Parasite niche hits the wave's steer; CR2 keeps the corpus's low band honest without being a minion or a footnote.

CANON. Lyagnadarr Mountains = id 3835 ("a rugged range on the eastern edge of the Sandreach system, boundary of Siquestrya") — verified. The thin-air/altitude mechanic is consistent with mountain travel and the world's high passes; I assert nothing about Lyagnadarr's polities or geography beyond "high passes laden caravans cross." No cosmology invariant touched (purely biological parasite; no death-strand, no daemon).

EDGE (one, one direction; reverse computes): culture/originatedIn → 3835 (Lyagnadarr Mountains, verified place). Endemic-origin edge — the correct kind for a place-bound parasite; the seed specified this anchor. Prose names the Lyagnadarr, the passes for readability; no second edge. (Per the seed: "Tight, no residue.")

DEDUP / WHAT IT IS NOT. Distinct from existing subterranean/vermin/swarm stubs (method §3) and from any blood-leech/stirge analog: the faintleech's hook is not blood-drain but the ALTITUDE-DEEPENING bite — it makes the faint worse and selects for already-failing hosts, an endemic of thin air specifically. Not a swarm (a singular clinging parasite). Name "Faintleech" = faint (the altitude swoon it exploits and deepens) + leech; head -leech, grep-clean, distinct from batch heads (-wend/-ox/-arrow/-fold) and from banned/reserved heads (-hound/-burr/-jack/-back, -wane/-stone/-maw/-stoop). No -bound, no daemon-title.

RESIDUE. NONE (per seed: "Tight, no residue"; and a minor-weight creature is forbidden a residue section anyway). A dead faintleech is an ordinary spent carcass; not given a section.

RESOLUTION BEAT. None of the four banned beats. "You cannot clear the passes of them, so you cross fast" is a route-hazard framing, not a self-renewing kill-beat — there is no clearing/killing-it-buys-a-season mechanic, just endemic hazard management. No rescue-clock, no corpse-seeds-next.

FOOD-WEB (highland cluster): the faintleech is the linchpin that connects the batch — it rides and weakens the pack animals and brennox stragglers, and a pass thick with leeches is a pass full of breaking-down prey, which is exactly what draws the skarrow (creature-skarrow) in unusual numbers (the "train that kept dropping" hook ties to skarrow's "pass that closed" hook — same ecological shift seen from two creatures); the animals the leeches and the altitude wear down are also what the sweetfold (creature-sweetfold) and Crosswend's withdrawn herding leave to the high country. Cross-referenced with creature-skarrow, creature-brennox, creature-sweetfold, creature-crosswend.

STRUCTURE NOTE (anti-convergence): kept short and header-light (one ### Hooks section only, three lead paragraphs) to match its minor weight and to break silhouette with the four heavier, multi-section entries — deliberately the most compressed entry in the batch.

STATBLOCK: faintleech-dnd5e.yaml, CR2. mods/saves(dex5)/skills(stealth5,perc3)/HP(44=8d6+16)/passive(13)/Drain DC12(=8+2+2 CON) computed by hand; statlint --strict clean.
