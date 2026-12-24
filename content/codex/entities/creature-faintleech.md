---
id: "creature-faintleech"
name: "Faintleech"
entityType: creature
blurb: "A parasite of the high passes that latches onto pack animals already sick from the thin air. Its bite worsens their breathlessness until they drop."
tags: ["creature", "highland", "parasite", "skirmisher"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "3835", note: "found in the Lyagnadarr Mountains and their high passes, where laden caravans cross air thin enough to stun their pack animals into easy hosts" }
role: skirmisher
statblocks:
  - { id: faintleech-dnd5e, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
The faintleech is a parasite of the high passes of the Lyagnadarr Mountains and the Wurmspine. It feeds on pack animals already sick from the thin air. It is flat and about the size of a fist, with a proboscis for feeding and a grip that is hard to break. It waits in the rocks along the worst climbs and drops onto a passing animal that is struggling to breathe, such as a mule blowing hard or a laden horse gone glassy-eyed with altitude. Then it latches to the throat or the soft belly and drinks.

The bite drains blood and also makes the host's breathlessness worse. An animal that might have recovered from the altitude with rest starts to stagger and then goes down, too weak to throw the leech off while it feeds. Faintleeches can sense which animal is failing, much as other parasites sense blood. They leave healthy animals alone, and in a caravan with a dozen sound beasts they will find the one in trouble every time.

When caravans push hard over a pass, the leeches feed in numbers. They drop off a dead host before it cools and cling to the rocks until the next train comes through, so one bad pass can stay infested for a season. Muleteers dread a climb where animals start dropping with no wound anyone can see.

Faintleeches prefer animals to people, since a person can usually pull one off or have a companion do it. A climber alone and gasping at the top of a long ascent is in real danger, though. If a leech gets a grip on someone already faint with altitude, that person can collapse just as the animals do.

The high garrisons and caravan masters who work the Lyagnadarr treat faintleeches as a hazard of the route, like rockfall or frostbite. Nobody can clear the passes of them. Caravans rest their animals below the worst air, cross fast, and check any animal that is blowing hard before it drops.

### Hooks

*The train that kept dropping.* A caravan crossing the Lyagnadarr has lost four pack animals on a climb that has always been hard but never deadly. Each went down with no wound, and the caravan master is convinced of sabotage or a poisoned spring. The cause is faintleeches in the rocks above the trail, breeding in greater numbers than the route has ever carried. Something has changed this season to let them multiply, and the weakened animals are now drawing larger hunters to the pass.

*Below the worst air.* A waystation at the foot of a Lyagnadarr pass has built its whole trade on being the place where caravans rest their animals before the thin-air climb. A rival waystation higher up is secretly seeding that rest-ground with faintleeches, to ruin its reputation for safety and steal the traffic. Proving the sabotage means catching someone carrying leeches downslope on purpose. No one has thought to look, because everyone takes the leeches for ordinary vermin of the heights.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. Highland parasite (seed slot #5, CR2, skirmisher). The "thin-air parasite of the Lyagnadarr passes that rides altitude-stunned pack animals" concept from the seed. Role = skirmisher (NOT minion — the seed is explicit: CR2 is a skirmisher): it darts in, latches, feeds, and detaches/relocates (Nimble Dart bonus-action Disengage/Hide; rides a host then drops off to wait), the mobile hit-and-relocate profile. Parasite niche hits the wave's steer; CR2 keeps the corpus's low band honest without being a minion or a footnote.

CANON. Lyagnadarr Mountains = id 3835 ("a rugged range on the eastern edge of the Sandreach system, boundary of Siquestrya") — verified. The thin-air/altitude mechanic is consistent with mountain travel and the world's high passes; I assert nothing about Lyagnadarr's polities or geography beyond "high passes laden caravans cross." No cosmology invariant touched (purely biological parasite; no death-strand, no daemon).

EDGE (one, one direction; reverse computes): culture/originatedIn → 3835 (Lyagnadarr Mountains, verified place). The species also lives in the Wurmspine (2462), which is named in prose only; the seed specified this anchor. Prose names the Lyagnadarr, the passes for readability; no second edge. (Per the seed: "Tight, no residue.")

DEDUP / WHAT IT IS NOT. Distinct from existing subterranean/vermin/swarm stubs (method §3) and from any blood-leech/stirge analog: the faintleech's hook is not blood-drain but the ALTITUDE-DEEPENING bite — it makes the faint worse and selects for already-failing hosts, an endemic of thin air specifically. Not a swarm (a singular clinging parasite). Name "Faintleech" = faint (the altitude swoon it exploits and deepens) + leech; head -leech, grep-clean, distinct from batch heads (-wend/-ox/-arrow/-fold) and from banned/reserved heads (-hound/-burr/-jack/-back, -wane/-stone/-maw/-stoop). No -bound, no daemon-title.

RESIDUE. NONE (per seed: "Tight, no residue"; and a minor-weight creature is forbidden a residue section anyway). A dead faintleech is an ordinary spent carcass; not given a section.

RESOLUTION BEAT. None of the four banned beats. "You cannot clear the passes of them, so you cross fast" is a route-hazard framing, not a self-renewing kill-beat — there is no clearing/killing-it-buys-a-season mechanic, just endemic hazard management. No rescue-clock, no corpse-seeds-next.

FOOD-WEB: the faintleech rides and weakens the pack animals of the caravans. In the Wurmspine a pass thick with leeches is full of failing animals, which is what draws the skarrow (creature-skarrow) there in unusual numbers and answers its hook "the pass that closed". The hook "the train that kept dropping" here has the same cause in the Lyagnadarr, where the larger hunters are left unnamed because the skarrow page does not place skarrows in that range. The brennox (the Farlands), the sweetfold (the Xeltri Plateau) and Crosswend (the Breidlheiss Basin) live in other uplands, hundreds of miles away or more, and are no part of this food web.

STRUCTURE NOTE (anti-convergence): kept short and header-light (one ### Hooks section only, three lead paragraphs) to match its minor weight and to break silhouette with the four heavier, multi-section entries — deliberately the most compressed entry in the batch.

STATBLOCK: faintleech-dnd5e.yaml, CR2. mods/saves(dex5)/skills(stealth5,perc3)/HP(36=8d4+16, Tiny)/passive(13)/Drain DC12(=8+2+2 CON) computed by hand; statlint --strict clean.

CORRECTION: faintleeches live in the passes of both the Lyagnadarr Mountains and the Wurmspine, because creature-skarrow has them behind its Wurmspine hook. Statblock: Tiny; pulling one off is a DC 10 Strength check, and a host has disadvantage on it only while exhausted.
