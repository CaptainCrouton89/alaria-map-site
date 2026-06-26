---
id: "creature-cinderquill"
name: "Cinderquill"
entityType: creature
blurb: "An ash-feathered forge scavenger that nests in cinder-drifts and rides the slag-horror's wake to fresh leavings."
tags: ["creature", "beast", "astral", "flyer", "skirmisher"]
weight: standard
atmosphere: eerie
role: skirmisher
statblocks:
  - { id: cinderquill-dnd5e-standard, system: dnd5e, label: "Standard", cr: 5 }
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-celestial-forges", note: "nests in the cinder-drifts that pile in the cold galleries of the abandoned Vyko foundries and ranges the floors for spent metal and fresh kills" }
review:
  aiWritten: false
  action: keep
---
A Cinderquill is the scavenger that moved into the dead forges after the smiths left, a sharp grey bird grown to the size of a hunting dog, its plumage the dull matte of cooled ash and its beak made for prising metal apart. It lives on what the foundry wastes. Failed castings, the spent shells of broken constructs, the leavings of larger predators — the Cinderquill works them all, and in a place where nothing decays and nothing grows, it has made a living out of the one thing the forges produce without end, which is ruin.

### Where it nests and what it eats

The cinder-drifts pile deep in the cold galleries of an abandoned foundry, ash and grit and spent slag heaped in the corners the old ventilation no longer clears. A Cinderquill nests there, hidden against the grey, and it ranges the floors below for anything worth prising open. A casting that came off the line wrong and was thrown aside holds star-iron worth swallowing. A construct that has finally seized and fallen holds warmer metal still. The bird's gut grinds what it eats and renders out the spent forge-fire and the good iron both, and it carries that wealth back to the drift, which is why a Cinderquill nest, found and opened, is sometimes worth more than the bird that built it.

It rides the thermals the foundry still throws — even a cold forge breathes heat in slow columns — and it hunts on the wing, dropping fast through the dark to strip a find before a rival reaches it. Catch one in the open and it is gone, flicking past your reach and out across the floor before you have closed the distance.

### Following the corruption

The Cinderquill has learned the most reliable larder in the dead forges, and the lesson is grim. Where a Drossbloom passes, machinery dies — and the slag-horror cripples far more than it consumes, leaving constructs corroded into immobility and castings ruined past use. The birds follow its wake. A flock of Cinderquills tracking across a gallery is a fair sign the corruption has come through recently, stripping the warm metal out of what the Drossbloom left too broken to fight back. They do not go near the horror itself. They work the edges of its passage, patient and quick, and they have grown fat on a thing the foundries would give much to be rid of.

This makes them useful to read, if you can stomach the logic. A salvager who learns to follow the Cinderquills follows them to fresh corrosion, and fresh corrosion means the Drossbloom is close — a warning written in birds, for anyone who knows the dead forges well enough to take it.

### Hooks

*The nest worth opening.* A Cinderquill flock has been working a gallery for years, and a fence in the astral lanes has worked out that their drift-nest must by now hold a fortune in rendered star-iron, swallowed and carried home one casting at a time. He wants it. The trouble is reaching a nest the birds defend in a gallery they know far better than any climber, and the deeper trouble is what the flock has been feeding on, because the warm metal in that drift came off the Drossbloom's leavings, and the corruption is still in the gallery below.

*The birds that came back.* A salvage crew that has worked a foundry floor for a season has noticed the Cinderquills returning to a bay they had thought picked clean — which means something has freshly died or freshly corroded there, in a stretch the crew swears they cleared. The birds know what the crew does not. Following them in means learning it.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. A3 of Batch A. Medium beast, niche flyer, role: skirmisher, CR 5, weight standard. Resolution beat: none. The live lever is informational — the flock is a readable indicator of the Drossbloom's location (the "warning written in birds"); a GM uses the Cinderquills as a tracking/foreshadowing tool, and the nest is a treasure hook with a corruption catch behind it. Skirmisher in fiction and mechanics: Flyby + high mobility, hit-and-run, no staying power.

CANON (verified):
- Edge: cosmology/inhabits → plane-celestial-forges (verified id, the explicitly-assigned A3 edge). It nests in the cinder-drifts of the abandoned foundries — a genuine inhabitant of the plane, mirroring the slagward precedent.
- Ordinary beast, no cosmological claims beyond living in the forges. No death/soul/strand claim (none needed for a beast). No undead disclaimer used (rotated out — not every creature needs it).
- Vyko named in prose only (anchor, not edge).

CROSS-REFERENCES (Batch A cluster): names the Drossbloom (A2 — it follows the slag-horror's wake; this is the food-web spine the plan requires) and the foundry / failed castings tying it to the Fornace's forge. Cousin to C5 (sear-headed updraft-rider) and F2 (the wider ash-raven flock) per the cross-link map — left to those files; this file anchors to the A-cluster's own predator-prey logic (it scavenges A2's kills, as the plan specifies).

DEDUP / what it is NOT (author-notes only): the celestial-forges has multiple ash/cinder fliers planned (A3 here, C5, F2). A3's distinct niche is the SCAVENGER-that-reads-the-corruption (follows the Drossbloom, renders star-iron into a hoard-nest); C5 is an updraft-rider/thermal-glider skirmisher of the forge columns; F2 is the true migratory flock bridging forges and ruins. No overlap in role-of-information or behavior. The metal-rendering gut + readable-flock indicator is the new thing. No contrast section in the body.

NAMING-HEAD: head -cinder per the plan (A3). "Cinderquill" — cinder (ash-drift habitat) + quill (its prising beak / ash-feathers). Grep-0; -cinder used once in batch. cinderbound/cinderspark/cindertongs exist but are distinct full names. Not a banned head.

STATBLOCK: cinderquill-dnd5e-standard.yaml, CR 5, PB +3. Skirmisher kit: Flyby, fly 60, Multiattack (Cinder-Beak + Raking Talons), Ash Plume (Recharge 5–6, blind), Carrion Sense (the Drossbloom-tracking trait, mechanizing the lore lever). Numbers by hand: DEX 18 (+4), CON 14 (+2), WIS 14 (+2); saves dex 7/wis 5 (mod+PB3); skills perception 5 (wis2+PB3), stealth 7 (dex4+PB3); PP 15 = 10+5; HP 78 vs 12d8+24 (avg 78, flat 24 = conMod2·12); attacks +7 = dex4+PB3; Ash Plume DC 13 = 8+PB3+CON2. statlint --strict: ok, 0 warnings.
