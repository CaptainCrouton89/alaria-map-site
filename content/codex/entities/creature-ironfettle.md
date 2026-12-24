---
id: "creature-ironfettle"
name: "Ironfettle"
entityType: creature
blurb: "A walking hulk of corroded pact-iron, left by a binding that failed in the casting. It crushes whatever it can grip and bursts into fire when it dies."
tags: ["creature", "daemon-spawned", "ruins", "corruption", "brute"]
weight: standard
atmosphere: cursed
role: brute
statblocks:
  - { id: ironfettle-dnd5e-standard, system: dnd5e, label: "Standard", cr: 10 }
relations:
  - { rel: cosmology, kind: inhabits, target: "3677", note: "the failed binding wandered out of the deep forge-corruption into the Shtaneres ruins, where the fire-and-air leyline junction keeps its leaking bound fire fed and it has nowhere it is trying to go" }
review:
  aiWritten: false
  action: keep
---
An Ironfettle is a failed magical binding in the shape of a walking iron hulk. It is made of pact-iron closed around a trapped piece of fire-power, and it was closed so badly that the fire still leaks out. It stands a head taller than a horse. Every seam is corroded, and the cracks glow dull where the fire bleeds through.

The strain began in the Celestial Forges, when a working went bad in the casting and became the forge-corruption. Most of that corruption stayed in the machinery and ate it. One piece tore loose, walked out, and came down into the Shtaneres ruins, where Ironfettles now wander the rubble. The leak keeps them moving. An Ironfettle grabs any moving body it can reach and crushes it, because gripping and holding is the only thing the failed casting still knows how to do.

### What went wrong

The smiths of the forges bound power into objects as their ordinary craft. When a binding closes properly, the power is sealed inside and the object goes quiet. In an Ironfettle the binding failed at the last step, while the power was still moving. The casting keeps trying to finish, and it tightens a little more each time without ever closing. Fire seeps out through the corroded seams, the iron draws it back in, and the cycle starts again.

The original casting was also built to reject foreign power, and that part still works. When a spell hits an Ironfettle, the binding throws some of its leaking fire back at the caster. The creature does not choose to do this and cannot stop it.

### When one is killed

An Ironfettle is most dangerous at the moment it dies. While it stands, the leak is slow and most of the fire stays inside the iron. When the frame breaks, the binding gives way and all of that fire bursts out at once in every direction. A party that finishes one at close range in a narrow ruin corridor will be caught in the blast.

People who hunt Ironfettles on purpose wear them down from a distance, then strike the last blow from as far back as they can manage.

### What follows its trail

An Ironfettle sheds slag and scatters cinder wherever it stands for a while, and other things in the ruins live on what it leaves. Scrapclout packs follow the warm metal as the slag cools. Thornchar grows thick in the cinder. Cindershards, a kind of slag-crusted vermin, nest in the seams of whatever the Ironfettle has crushed.

None of them will go near a living Ironfettle. They keep to the trail behind it, so a tracker who knows the ruins can follow the scavengers forward to find one. It will be just past the point where they refuse to go any farther.

<!-- author-notes -->
GM answer: the in-text question — why it walks and crushes with no purpose — is answered in body: the leak drives it and "hold/crush" is the only behavior the failed binding left it. No hidden mystery beyond that; it is a brute, and the live lever is the death-rupture (kill it wrong and the corpse detonates), plus the spell-reflection that punishes casters.

CANON: daemon-spawned niche, but I author NO daemon-lineage mechanic and NO createdBy edge — there is no confirmed daemon-id maker for forge-corruption, and the daemon-lineage / parent-child mechanic is explicitly deferred in the invariants. The corruption origin (a botched binding-casting in the Celestial Forges that escaped into the ruins) lives entirely in prose, exactly the fallback the batch spec names. The "bind power into iron" craft is consistent with the forges as a place that made bound constructs (cf. slagward), and "understands Deoric but can't speak" ties it to the command-tongue without claiming the thing casts or commands. No strand/soul claim — it is a leaking working in iron, not a haunt.

This is the escaped cousin of the deep forge-corruption (Batch A's slag-horror) — named in prose as the same kind of casting-gone-wrong, the piece that "tore loose and walked out" rather than the piece that stayed to eat the machinery. Cross-links to siblings: Scrapclout (E5), Thornchar (E1), Cindershard (E4) all named as the low ecology working its trail. Lore-complication: rule "a forge-binding closes clean and seals quiet" inverted by the grounded failure case (closed-wrong, never-completing) that IS the creature.

RESIDUE: the death-rupture is a statblock trait (Unbound Detonation), not a prose residue section — it is a combat lever, not a harvestable drop. The trail-ecology paragraph is food-web cross-reference, not a what-it-leaves-behind harvest. No residue header.

EDGE: cosmology/inhabits → 3677 (Shtaneres, verified). One direction. Batch spread: E3 takes Shtaneres; E1=1041, E2=magic-fire, E4=2501, E5=originatedIn 3677 (one intentional repeat, not whole-batch).

NAMING-HEAD: "-fettle" used once in batch (Ironfettle); fettle is a real forge term (dressing the rough edges off a fresh casting), apt for a botched casting. Grep-clean (0 prior uses on disk). Prefix "Iron-" not a reserved head.

STATBLOCK: ironfettle-dnd5e-standard, CR 10, PB +4. Brute: AC 17, HP 189 (18d10+90, flat 90 = conMod 5 × 18). Saves str 10 (6+4) / con 9 (5+4); perception 5 (wis 1 + PB 4), passive 15. Two Slams +10 (str 6+4), Molten Disgorge line DC 17 (8+4+con 5), Unbound Detonation DC 17. Botched Binding = advantage vs magic + spell-reflection; Siege Monster; fire + nonmagical-bps resistance, poison immune. statlint --strict: 0 warnings.
