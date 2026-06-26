---
id: "creature-ironfettle"
name: "Ironfettle"
entityType: creature
blurb: "A binding-casting that closed wrong and never stopped leaking, stalking the ashen ruins as a hulk of corroded pact-iron that ruptures when it dies."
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
Ironfettles are failed bindings in pact-iron, each one closed around a trapped piece of fire-power so poorly that the casting still leaks and tries to finish itself. The strain began the way the forge-corruption began: a working in the Celestial Forges went bad in the casting. The worst of that corruption stayed in the machinery and ate it; this piece tore loose and walked out. It came down into the Shtaneres ruins as a hulk a head taller than a horse, corroded along every seam, glowing dull at the cracks where the trapped fire bleeds. The leak drives it through the rubble. Every moving body becomes something to grip, and every gripped thing is crushed because holding is the only behavior the wrong casting left it.

### What went wrong

The forges bound power into things on purpose — that was the craft. A binding that closes clean is a sealed thing, quiet, finished. The Ironfettle is what happens when the close goes wrong at the last turn: the power is caught in motion, forced through the same unfinished bind again and again, and the casting keeps tightening around a conclusion it can never reach. The leak is the symptom. Fire-current weeps out of the corroded seams, and the iron drinks it back, and the cycle has no end built into it because the end was the part that failed. Strike it with a working of your own and the botched bind spits the interference straight back at the caster, a reflex it cannot help — the casting was built to reject foreign power.

### The danger in the dying

The thing to know before fighting one is that killing it is the most dangerous moment. While it stands, the leak is slow and the bound fire stays mostly inside the iron. Break the frame and the binding that was holding all of it at once lets go at once. An Ironfettle that drops releases everything it was carrying in a single rupture, a gout of the bound fire thrown out in every direction, and a party that put it down at close range standing in a tight ruin corridor learns this the hard way. The ones who hunt Ironfettles deliberately bleed them down at reach and then put the last blow in from as far back as they can manage, because the corpse is the trap.

### What feeds on the leak

It leaves a trail, and the trail has a low ecology of its own. Where an Ironfettle has stood a while, the slag it sheds cools into the warm metal the Scrapclout packs follow, and the Thornchar comes up thick in the cinder it scatters, and the Cindershard vermin nest in the seams of whatever it has crushed. None of them go near it living. They work the line behind it, the way scavengers work behind any large dangerous thing, and a tracker who can read a ruin can find an Ironfettle by following its scavengers forward to the place they will not go.

<!-- author-notes -->
GM answer: the in-text question — why it walks and crushes with no purpose — is answered in body: the leak drives it and "hold/crush" is the only behavior the failed binding left it. No hidden mystery beyond that; it is a brute, and the live lever is the death-rupture (kill it wrong and the corpse detonates), plus the spell-reflection that punishes casters.

CANON: daemon-spawned niche, but I author NO daemon-lineage mechanic and NO createdBy edge — there is no confirmed daemon-id maker for forge-corruption, and the daemon-lineage / parent-child mechanic is explicitly deferred in the invariants. The corruption origin (a botched binding-casting in the Celestial Forges that escaped into the ruins) lives entirely in prose, exactly the fallback the batch spec names. The "bind power into iron" craft is consistent with the forges as a place that made bound constructs (cf. slagward), and "understands Deoric but can't speak" ties it to the command-tongue without claiming the thing casts or commands. No strand/soul claim — it is a leaking working in iron, not a haunt.

This is the escaped cousin of the deep forge-corruption (Batch A's slag-horror) — named in prose as the same kind of casting-gone-wrong, the piece that "tore loose and walked out" rather than the piece that stayed to eat the machinery. Cross-links to siblings: Scrapclout (E5), Thornchar (E1), Cindershard (E4) all named as the low ecology working its trail. Lore-complication: rule "a forge-binding closes clean and seals quiet" inverted by the grounded failure case (closed-wrong, never-completing) that IS the creature.

RESIDUE: the death-rupture is a statblock trait (Unbound Detonation), not a prose residue section — it is a combat lever, not a harvestable drop. The trail-ecology paragraph is food-web cross-reference, not a what-it-leaves-behind harvest. No residue header.

EDGE: cosmology/inhabits → 3677 (Shtaneres, verified). One direction. Batch spread: E3 takes Shtaneres; E1=1041, E2=magic-fire, E4=2501, E5=originatedIn 3677 (one intentional repeat, not whole-batch).

NAMING-HEAD: "-fettle" used once in batch (Ironfettle); fettle is a real forge term (dressing the rough edges off a fresh casting), apt for a botched casting. Grep-clean (0 prior uses on disk). Prefix "Iron-" not a reserved head.

STATBLOCK: ironfettle-dnd5e-standard, CR 10, PB +4. Brute: AC 17, HP 189 (18d10+90, flat 90 = conMod 5 × 18). Saves str 10 (6+4) / con 9 (5+4); perception 5 (wis 1 + PB 4), passive 15. Two Slams +10 (str 6+4), Molten Disgorge line DC 17 (8+4+con 5), Unbound Detonation DC 17. Botched Binding = advantage vs magic + spell-reflection; Siege Monster; fire + nonmagical-bps resistance, poison immune. statlint --strict: 0 warnings.
