---
id: "creature-drossbloom"
name: "Drossbloom"
entityType: creature
blurb: "A failed Vyko casting that corrodes foundry machinery. When it is killed, its cooled remains can grow into another one."
tags: ["creature", "aberration", "astral", "forge-failure", "brute"]
weight: standard
atmosphere: ominous
role: brute
statblocks:
  - { id: drossbloom-dnd5e-standard, system: dnd5e, label: "Standard", cr: 9 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-fire", note: "born of a forge-casting that drew Yolus fire-current into a working it was never meant to hold; the corruption runs on that heat and dies when chilled out of it" }
review:
  aiWritten: false
  action: keep
---
A Drossbloom is a Vyko casting that went wrong and came alive, a huge mass of slag and half-molten iron that corrodes any worked metal it comes near. It was meant to be a tool for the foundry. Now it feeds on the foundry, eating through machinery and castings that the star-smiths made to last forever. Killing one is only part of the job, because its remains can grow into another.

### How a casting goes wrong

The Vyko, the astral elves who forged the stars, drew fire down from the Yolus leyline into their forges and bound it into the metal as they cast. Sometimes a casting took the heat wrong and could not hold the fire. Most bad castings simply cool. This kind kept drawing in heat, and the loose fire inside it fused slag onto the half-formed iron until the thing had a body. Then it climbed off the cooling-bed. The heat of the foundry has kept it alive ever since.

A Drossbloom is hunched and graceless, and it drags itself along on limbs it grew for itself. Molten metal weeps in threads from its seams. Where it has lain for a while the floor is etched and pitted, and the nearest machinery looks soft and rotten, like iron eaten from within.

### What it does to a foundry

A Drossbloom can ruin a machine without striking it. When it lingers near a construct or one of the great mechanisms, the seams of the metal begin to pit and run. This goes on whether or not anyone is fighting it, so a foundry has more to fear from a Drossbloom than from a monster that only kills people. If one gets into the lower bays and nobody roots it out, it will in time destroy every working machine in the place.

The Fornace, the great construct that still runs one of the abandoned forges, has a Drossbloom in its own foundry. It treats the creature as a fault to be cleared and sends its woken servitors to attack it. It loses ground every season, because the corrosion destroys machinery faster than the foundry can replace it.

A Drossbloom cannot be reasoned with. It lashes out at anything that comes close, and when pressed it sheds a wave of half-molten dross that burns and corrodes at once.

### The slag-bloom

A Drossbloom that is killed slumps where it stands. As it cools, the molten metal hardens into a single dark, glassy lump on the foundry floor, called a slag-bloom. If the slag-bloom is left in the standing heat of a working forge, it draws that heat in and thickens, ticking and weeping as it grows. After several weeks a new Drossbloom rises from it.

The slag-bloom dies for good if someone shatters it, chills it, or hauls it out of the heat before then. Finding it is usually harder than killing the Drossbloom was, because a foundry is a very large place to search for one lump of slag.

### Hooks

*The bay that keeps producing the same horror.* A salvage crew has killed the Drossbloom in the lower bay of a foundry twice, and both times it was back within the month. They have begun to suspect, correctly, that it is growing back from what they leave on the floor. They will pay well for someone who can read the heat of the foundry and find the slag-bloom before it finishes growing. Each time the creature returns they lose more of the machinery they came to strip, and the corrosion is spreading toward the bays that still hold anything valuable.

*The race against the corrosion.* A Drossbloom has spent a season eating its way toward the core of the Fornace, and a watcher in one of the galleries has mapped the last machinery standing between them. When that machinery fails, the core will be exposed for the first time in an age. Two factions want to be in the bay when it happens. One means to take the unspent star-fire inside the core, and the other means to destroy the Drossbloom before it gets there. The Drossbloom will lash out at either of them.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. A2 of Batch A. Huge aberration, niche forge-failure / forge-born corruption, role: brute, CR 9, weight standard. Resolution beat (iv): the corpse seeds/becomes the next of its kind. The Slag-Seed trait is the live lever — killing it is trivial relative to FINDING and destroying the cooling bloom before it sets; the hooks turn that into the session's actual problem. Creeping Corruption (passive damage to constructs/metal at range) makes it a strategic threat to the foundry, not just a melee bag of HP — that is the "live lever this session" test: it is actively eating the machinery everyone else wants.

CANON (verified):
- Edge: cosmology/attunedTo → magic-fire (verified id) — the VARIED edge for the batch (A1/A3/A4/A5 sit on inhabits → plane-celestial-forges per the plan; A2 is explicitly allowed magic-fire and I took it to spread the targets). magic-fire = the Yolus fire-current/leyline per the scout report. The fiction (a casting drew the fire-current in and could not stop) and the mechanic (lives on heat, dies chilled) both follow from the fire attunement, so the edge is load-bearing.
- It is NOT daemon-spawned: the corruption is a failed Vyko casting, with no daemon-lineage / createdBy claim and no daemon mechanic. Substrate/knowledge gates untouched. Aberration type, unaligned — no soul, no undead claim (not needed; never stated, per the rotate rule).
- Vyko named in prose only (anchor, not edge).

CROSS-REFERENCES (Batch A cluster): names the Fornace (A1 — throws servitors at it, loses ground) and is the corruption the Forgewraith (A5) resents and the Cinderquill (A3) scavenges in their files. Cousin to B3 (slag-fused malform) and E3 (escaped forge-born corruption) per the cross-link map — left to those files to name outward; kept this file focused on the A-cluster.

DEDUP / what it is NOT (author-notes only): distinct from Slagward/Cogdrudge (intact obedient constructs) — the Drossbloom is the FAILURE, the anti-construct. Distinct from a fire elemental (it is a corroding body, not living flame) and from an ooze (it is fused metal that grew a body, immobile-slow, not amorphous-fast). The new thing is corrosion-as-the-threat plus the seed-cycle. No "what it is not" section in the body.

NAMING-HEAD: head -dross per the plan (A2). "Drossbloom" — dross (forge-waste/slag) + bloom (it grows, it seeds, it spreads). Grep-0; -dross used once in batch. drossanvil/drossfilm exist but are distinct full names. Not a banned head.

STATBLOCK: drossbloom-dnd5e-standard.yaml, CR 9, PB +4. Brute kit: two Slag Fist (reach 10), Slough Dross cone (Recharge 5–6, constructs disadvantage), Creeping Corruption (passive acid aura) + Slag-Seed (death-residue, mechanically distinct + live lever — this is one of the rare earned residue traits). Numbers by hand: STR 22 (+6), CON 20 (+5); saves str 10/con 9 (mod+PB4); HP 150 vs 13d12+65 (avg 149.5, flat 65 = conMod5·13); PP 10 (no perception skill, wisMod 0); Slough DC 17 = 8+PB4+CON5. statlint --strict: ok, 0 warnings.
