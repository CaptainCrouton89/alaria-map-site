---
id: "creature-cinderquill"
name: "Cinderquill"
entityType: creature
blurb: "An ash-feathered forge scavenger that nests in cinder-drifts and follows the Drossbloom to strip the machinery it cripples."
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
A Cinderquill is a sharp grey scavenger bird the size of a hunting dog. Its plumage is the dull matte of cooled ash, and its beak is made for prising metal apart. Cinderquills live in the Celestial Forges, the foundries under the astral islands where the Vyko once made the stars, and they moved in after the smiths left. Nothing grows there and nothing decays, so the birds live on what the foundries waste: failed castings, the shells of broken constructs, and whatever larger predators leave behind.

### Where it nests and what it eats

Ash, grit and spent slag pile up in the corners of a foundry's cold galleries, where the old ventilation no longer clears them. A Cinderquill nests in one of these cinder-drifts, hidden by its grey feathers, and ranges the floors below for anything worth prising open. A casting that came off the line wrong and was thrown aside still holds star-iron worth swallowing. A construct that has finally seized and fallen holds warmer metal.

The bird's gut grinds up what it eats and separates out the good iron and the spent forge-fire. It carries both back to the drift, so a Cinderquill nest is sometimes worth more than the bird that built it.

Even a cold foundry gives off slow columns of rising heat, and the Cinderquill rides them while it hunts. When it spots a find, it drops fast through the dark to strip the metal before a rival reaches it. Anyone who surprises one in the open will have trouble catching it, because it flies out of reach and across the floor before they can close the distance.

### Following the Drossbloom

The most reliable food in the dead forges comes from the Drossbloom, a huge slag-horror that grows from a failed casting and corrodes any machinery it comes near. It cripples far more than it eats. Constructs are left too corroded to move, and castings are ruined past use. Cinderquills follow behind it in flocks and strip the warm metal from constructs that can no longer fight back. They keep to the edges of its path and never go near the Drossbloom itself. The birds have grown fat this way, on a creature the foundries would give a great deal to be rid of.

A flock crossing a gallery is therefore a fair sign that the Drossbloom has come through recently. Salvagers who know the dead forges well watch for the birds as a warning. A salvager can also follow a flock to freshly corroded machinery, but the Drossbloom will be close by.

### Hooks

*The nest worth opening.* A Cinderquill flock has been working one gallery for years, carrying star-iron home one casting at a time. A fence in the astral lanes has worked out that the nest must hold a fortune by now, and he wants it. The birds will defend the nest, and they know the gallery far better than any climber does. The birds are the smaller danger. The warm metal in that drift was stripped from the Drossbloom's leavings, and the Drossbloom is still in the gallery below.

*The birds that came back.* A salvage crew has worked one foundry floor for a season. Now the Cinderquills are returning to a bay the crew swears it cleared and thought was picked clean, which means something has freshly died or freshly corroded there. The crew does not know what it is, and the only way to find out is to follow the birds in.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. A3 of Batch A. Medium beast, niche flyer, role: skirmisher, CR 5, weight standard. Resolution beat: none. The live lever is informational — the flock is a readable indicator of the Drossbloom's location (the "warning written in birds"); a GM uses the Cinderquills as a tracking/foreshadowing tool, and the nest is a treasure hook with a corruption catch behind it. Skirmisher in fiction and mechanics: Flyby + high mobility, hit-and-run, no staying power.

CANON (verified):
- Edge: cosmology/inhabits → plane-celestial-forges (verified id, the explicitly-assigned A3 edge). It nests in the cinder-drifts of the abandoned foundries — a genuine inhabitant of the plane, mirroring the slagward precedent.
- Ordinary beast, no cosmological claims beyond living in the forges. No death/soul/strand claim (none needed for a beast). No undead disclaimer used (rotated out — not every creature needs it).
- Vyko named in prose only (anchor, not edge).

CROSS-REFERENCES (Batch A cluster): names the Drossbloom (A2 — it follows the slag-horror's wake; this is the food-web spine the plan requires) and the foundry / failed castings tying it to the Fornace's forge. Cousin to C5 (sear-headed updraft-rider) and to the Coalcrows (creature-coalcrow) per the cross-link map — left to those files; this file anchors to the A-cluster's own predator-prey logic (it scavenges A2's kills, as the plan specifies).

DEDUP / what it is NOT (author-notes only): the celestial-forges has multiple ash/cinder fliers planned (A3 here, C5, the Coalcrows). A3's distinct niche is the SCAVENGER-that-reads-the-corruption (follows the Drossbloom, renders star-iron into a hoard-nest); C5 is an updraft-rider/thermal-glider skirmisher of the forge columns; the Coalcrows are the migratory flock bridging forges and ruins. No overlap in role-of-information or behavior. The metal-rendering gut + readable-flock indicator is the new thing. No contrast section in the body.

NAMING-HEAD: head -cinder per the plan (A3). "Cinderquill" — cinder (ash-drift habitat) + quill (its prising beak / ash-feathers). Grep-0; -cinder used once in batch. cinderbound/cinderspark/cindertongs exist but are distinct full names. Not a banned head.

STATBLOCK: cinderquill-dnd5e-standard.yaml, CR 5, PB +3. Skirmisher kit: Flyby, fly 60, Multiattack (Cinder-Beak + Raking Talons), Ash Plume (Recharge 5–6, blind), Carrion Sense (the Drossbloom-tracking trait, mechanizing the lore lever). Numbers by hand: DEX 18 (+4), CON 14 (+2), WIS 14 (+2); saves dex 7/wis 5 (mod+PB3); skills perception 5 (wis2+PB3), stealth 7 (dex4+PB3); PP 15 = 10+5; HP 78 vs 12d8+24 (avg 78, flat 24 = conMod2·12); attacks +7 = dex4+PB3; Ash Plume DC 13 = 8+PB3+CON2. statlint --strict: ok, 0 warnings.
