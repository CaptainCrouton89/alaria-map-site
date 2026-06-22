---
id: "creature-rustquill"
name: "Rustquill"
entityType: creature
blurb: "A knuckle-sized wastes parasite that flicks a barbed, rot-tipped quill into a passing host, seeding a wasting blight that spreads from beast to beast."
tags: ["creature", "wastes", "parasite", "vermin"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "manual-mpkmfw20-zmzyd", note: "breeds in the radiation-fouled necropolis dunes of Al G'hesh, where the slow-rotting dead let its broods mature undisturbed in the hosts it infects" }
role: artillery
statblocks:
  - { id: rustquill-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
A Rustquill is a knuckle of armored parasite that fights from a distance no parasite its size has any business fighting from. It does not crawl onto a host and bite. It braces on the hardpan, draws a barbed quill back along a flexor of its own carapace, and flicks it — a hard, rot-tipped dart that buries itself in hide ten feet away or more. The quill carries the thing's young and the thing's blight in the same wound. After that the Rustquill is in no hurry. It has already done the only work that matters.

### The rust it carries

The wound a quill leaves does not heal clean. It crusts and scales, then spreads outward in a dry red-brown crust the wastes-folk call rust, after the look of it, and the larvae the quill carried feed in the soft margin of the sore while the crust widens. A beast carrying a few quills is irritable and thinning. A beast carrying many is dying on its feet, shedding scale and crust as it walks, and every flake it sheds is live — rub it into a graze or breathe it off a shared trough, and the rust takes hold in something new. That is the whole danger of the Rustquill, and it is a danger out of all proportion to the animal. One quilled draft-ox walked through a waystation corral can leave the corral crusting by the next moon. The parasite that started it is long gone, flicked off on the wind to brace on the next warm shadow it can feel coming.

It is not a marker and it serves no hunter. A Rustquill flicks for itself, to plant its brood and its rot in a body it can use; the sore is a nursery, not a flag, and nothing trails the quill to a kill. Put down the Rustquill and you have killed one knuckle of vermin. The rust it already set walks on without it.

### Hooks

*The crusting corral.* A waystation on the Al G'hesh road has lost half its draft-string to a dry red crust the drovers cannot stop, and the survivors are spreading it to every animal stabled near them. Burning the afflicted beasts halts it; the drovers cannot afford to burn the whole string, and have not yet found the knuckle-sized thing flicking quills from the dune-shadow at the edge of the yard each dusk.

*The salvager's rash.* A relic-crew working the necropolis dunes has come back wearing the same scaling sores their pack-animals carry, and the crust is widening faster on the people than the camp healer can cut. Someone took a quill meant for an ox. Whether the rust answers to fire and a hard quarantine or has to be cut to the bone is what the camp is arguing while it spreads down the line.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / concept. CR1 artillery parasite (B6 #1), the bottom-of-the-curve ranged parasite. A knuckle-sized armored vermin of the Wastes whose whole strategy is ONE ranged act: it flicks a barbed, brood-and-rot-laden quill into a passing warm body, then disperses. The live lever is the BLIGHT, not the bite — a quilled host becomes a walking contagion ("rust," a dry scaling crust) that spreads beast-to-beast through shed flakes and shared quarters. It is a disease/infestation VECTOR. Resolution beat: NONE (it is simple ecology; killing the parasite does nothing about the rust already set — but this is stated as fact, not framed as a futility-beat). NO residue section (forbidden on minor weight, and unneeded). Weight minor, deliberately short: definitional opener, one mechanism section, two hooks.

WHY HERE. originatedIn manual-mpkmfw20-zmzyd (Wastes of Al G'hesh, the necropolis-dunes sub-region — a strong open anchor with no creature yet). The radiation-fouled, slow-rotting necropolis register is the reason its broods can mature: the dead there don't rot fast, so larvae in a sore are undisturbed. Canon consumed: region-the-wastes radiation + Al G'hesh necropolis dunes (scout findings §4A). No daemon, no strand, no planar claim.

DEDUP / WHAT IT IS NOT (acute cross-batch convergence risk — checked live against the shared tree):
- NOT creature-clotspit / creature-wanspit (W10-1 Malstaris pillar, both CR3 artillery parasites that SPIT a cold shade-CLOT to MARK prey for a predator pack). Sharp differences stated in body ("not a marker and it serves no hunter"): different biome (Wastes surface vs Malstaris bloom); different projectile (a SOLID barbed quill vs a spat fluid clot); different payload/purpose (a self-serving INFESTATION + spreading blight vs a target-mark relaying prey to a pack); nothing trails it to a kill. Re-designed this creature off an earlier "blight-clot spitter" concept precisely to clear Clotspit/Wanspit.
- NOT my own B6 #5 (Bloodsaddle): that is a LARGE buried ambush blood-DRINKER that rides one megafauna host for a season. Rustquill is tiny, ranged, spreads a contagion across many small hosts, drinks nothing of note. Opposite scale and method (the brief's required "tiny ranged blight-spitter vs large ambush blood-drinker" split).
- NOT a tick/leech: it doesn't attach to feed; it plants brood + rot and leaves.

FOOD-WEB CROSS-REFERENCE. Its quill-sick, foundering hosts are exactly the failing prey B6 #3 (Glarepace) coursers trail and run down first (named in Glarepace's "host that founders" register). Beasts the rust kills are cleaned by Wastes carrion-eaters (W10-2 Bonegorge by role). A Bloodsaddle-ridden, wasting apex is prime ground for rust infestation.

EDGE (one, one direction; reverse computes): culture/originatedIn -> manual-mpkmfw20-zmzyd. Verified region (scout findings §4A). Reverse NOT authored.

NAME. "Rustquill" — rust (the dry scaling blight-crust it spreads; also the rusty Wastes palette) + quill (the barbed brood-dart it flicks). Head "-quill": grep-clean, 0 prior corpus use; not retired (-hound/-burr/-jack) or at-2. Ledger-appended under Wave 10 / W10-6.

STATBLOCK: rustquill-dnd5e-standard, CR1, role artillery. Tiny monstrosity. Ranged Flick Quill (+4, 30/60), Rust-Blight disease trait (DC 11 Con; HPmax drain + contagious spread; curable by lesser restoration / burning the sores), Spring Free bonus-action reposition (artillery kiting). All mods/saves/skills/HP/passive/DC computed by hand; statlint-clean target.
