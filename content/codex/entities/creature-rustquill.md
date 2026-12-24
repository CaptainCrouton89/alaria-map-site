---
id: "creature-rustquill"
name: "Rustquill"
entityType: creature
blurb: "A knuckle-sized desert parasite that flicks a barbed, rot-tipped quill into a passing host, infecting it with a blight that spreads from beast to beast."
tags: ["creature", "desert", "parasite", "vermin"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "manual-mpkmfw20-zmzyd", note: "breeds in the poisoned dunes around the tomb-cities of Al G'hesh, where the slow-rotting dead let its broods mature undisturbed in the hosts it infects" }
role: artillery
statblocks:
  - { id: rustquill-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
A Rustquill is an armored parasite the size of a knuckle, and it infects its hosts from a distance. It braces itself on the hardpan, draws a barbed quill back along a flexor in its carapace, and flicks it at a passing animal. The quill is hard and tipped with rot, and it can bury itself in hide from ten feet away or more. It leaves both the Rustquill's larvae and a wasting blight in the wound. The Rustquill has no further use for that host, and it moves off to find another.

### The rust it carries

The wound crusts and scales over, and then a dry red-brown crust spreads outward from it. The people of Al G'hesh call this crust rust because of how it looks. The larvae feed in the soft margin of the sore while the crust widens around them.

A beast carrying a few quills is irritable and losing weight. A beast carrying many is dying, though it may still be walking, and it sheds scale and crust as it goes. Every flake can infect another animal that gets it in a graze or breathes it in at a shared trough. One quilled draft-ox walked through a waystation corral can leave the other animals there crusting by the next moon. By then the Rustquill that started it is long gone. It springs into the wind to be carried off, then braces somewhere new and waits until it feels the next warm body coming.

Killing a Rustquill stops it from flicking more quills, but the animals it has already infected stay sick and go on spreading the rust.

### Hooks

*The crusting corral.* A waystation on the Al G'hesh road has lost half its draft-string to a dry red crust the drovers cannot stop, and the survivors are spreading it to every animal stabled near them. Burning the afflicted beasts halts it, but the drovers cannot afford to burn the whole string. They have not yet found the cause, a Rustquill that flicks quills from the shadow of a dune at the edge of the yard each dusk.

*The salvager's rash.* A relic-crew working the necropolis dunes has come back with the same scaling sores their pack-animals carry, and the crust is widening on the people faster than the camp healer can cut it away. It began when one of them was hit by a quill meant for an ox. Some of the camp want to burn the sores and keep the sick under a hard quarantine, and others want to cut the rust out to the bone. It is spreading down the line while they argue. Burning the sores out thoroughly does cure it.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / concept. CR1 artillery parasite (B6 #1), the bottom-of-the-curve ranged parasite. A knuckle-sized armored vermin of Al G'hesh whose whole strategy is ONE ranged act: it flicks a barbed, brood-and-rot-laden quill into a passing warm body, then disperses. The live lever is the BLIGHT, not the bite — a quilled host becomes a walking contagion ("rust," a dry scaling crust) that spreads beast-to-beast through shed flakes and shared quarters. It is a disease/infestation VECTOR. Resolution beat: NONE (it is simple ecology; killing the parasite does nothing about the rust already set — but this is stated as fact, not framed as a futility-beat). NO residue section (forbidden on minor weight, and unneeded). Weight minor, deliberately short: definitional opener, one mechanism section, two hooks.

WHY HERE. originatedIn manual-mpkmfw20-zmzyd (Al G'hesh, a surface desert with tomb-cities in its dunes). The ground there is fouled by poisoned groundwater that the sun draws up (`creature-barrowtusk`), and the slow-rotting necropolis register is the reason its broods can mature: the dead there don't rot fast, so larvae in a sore are undisturbed. Canon consumed: the poisoned groundwater and necropolis dunes of Al G'hesh. No daemon, no strand, no planar claim.

DEDUP / WHAT IT IS NOT (acute cross-batch convergence risk — checked live against the shared tree):
- NOT creature-clotspit / creature-wanspit (W10-1 Malstaris pillar, both CR3 artillery parasites that SPIT a cold shade-CLOT to MARK prey for a predator pack). Sharp differences stated in body ("not a marker and it serves no hunter"): different biome (Al G'hesh desert vs Malstaris bloom); different projectile (a SOLID barbed quill vs a spat fluid clot); different payload/purpose (a self-serving INFESTATION + spreading blight vs a target-mark relaying prey to a pack); nothing trails it to a kill. Re-designed this creature off an earlier "blight-clot spitter" concept precisely to clear Clotspit/Wanspit.
- NOT my own B6 #5 (Bloodsaddle): that is a LARGE buried ambush blood-DRINKER that rides one megafauna host for a season. Rustquill is tiny, ranged, spreads a contagion across many small hosts, drinks nothing of note. Opposite scale and method (the brief's required "tiny ranged blight-spitter vs large ambush blood-drinker" split).
- NOT a tick/leech: it doesn't attach to feed; it plants brood + rot and leaves.

FOOD-WEB CROSS-REFERENCE. Its quill-sick, foundering hosts are exactly the failing prey B6 #3 (Glarepace) coursers trail and run down first (named in Glarepace's "host that founders" register). Beasts the rust kills are cleaned by Al G'hesh carrion-eaters (W10-2 Bonegorge by role). A Bloodsaddle-ridden, wasting apex is prime ground for rust infestation.

EDGE (one, one direction; reverse computes): culture/originatedIn -> manual-mpkmfw20-zmzyd. Verified region (scout findings §4A). Reverse NOT authored.

NAME. "Rustquill" — rust (the dry scaling blight-crust it spreads; also the rusty desert palette) + quill (the barbed brood-dart it flicks). Head "-quill": grep-clean, 0 prior corpus use; not retired (-hound/-burr/-jack) or at-2. Ledger-appended under Wave 10 / W10-6.

STATBLOCK: rustquill-dnd5e-standard, CR1, role artillery. Tiny monstrosity. Ranged Flick Quill (+4, 30/60), Rust-Blight disease trait (DC 11 Con; HPmax drain + contagious spread; curable by lesser restoration / burning the sores), Spring Free bonus-action reposition (artillery kiting). All mods/saves/skills/HP/passive/DC computed by hand; statlint-clean target.

PROSE REWRITE. The "not a marker and it serves no hunter" line quoted under DEDUP is no longer in the body, which now describes the Rustquill positively; the design distinction from Clotspit/Wanspit still holds. The salvager's-rash hook now states that burning the sores out cures the rust, taken from the statblock's Rust-Blight trait.

Al G'hesh is a desert on the surface and has no radiation. The Wastes, under the world, are a different place.
