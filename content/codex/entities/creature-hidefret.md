---
id: "creature-hidefret"
name: "Hidefret"
entityType: creature
blurb: "A biting blood-fly swarm of the Gilded Plains that torments the grazing herds, bleeds the weak from a column, and blooms over anything freshly dead."
tags: ["creature", "swarm", "insect", "grass", "parasite"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "340", note: "a biting blood-fly swarm of the Gilded Plains, where it torments the great grazing herds through the warm months" }
role: soldier
statblocks:
  - { id: hidefret-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A hidefret is first a smell, then a sound, then a stinging fog standing over the grass. The smell is the warm reek of a great many small bodies; the sound is a flat unbroken drone that does not rise and fall like wind; and the fog is the swarm itself, a column of biting flies thick enough to dim a patch of the golden plain, hung in the air above whatever blood it has found. Each fly is nothing — a fat grey speck with mouthparts that open a bead of blood. Ten thousand of them are a weather front that bleeds.

### How it works the herds

The hidefret does not herd the way a thing that herds on purpose does; it torments, and the torment moves animals. A swarm settles on the flank of a grazing herd and works it raw, and a beast driven half-mad by the biting will break from the herd and bolt blind in whatever direction first carries it clear of the cloud. The strong shrug it off and graze on. The weak, the sick, the young, the foot-sore — those are the ones the swarm rides longest and the ones it bleeds down, and a straggler run ragged and bleeding by a hidefret is a straggler the gristleskulk packs will have before nightfall and the stillswell will read from a mile off. The drovetide steers a herd on purpose, to a chosen ground; the hidefret only makes a herd miserable, and the culling is a side effect of the misery.

### The bloom over blood

What makes a hidefret worth knowing is where it goes. The swarm can smell blood and broken skin across half a mile, and it pours toward any open wound or fresh carcass and stands over it in a dense slow-turning column. That column is legible from a long way off. A cloud of hidefret hanging low and unmoving in clear air is the steppe's plainest sign that something below it is bleeding, dying, or freshly dead — and the gristleskulk reads it, the carrion birds read it, and so does anyone who has learned that a hidefret-bloom over the grass marks a kill nobody has reached yet.

*Follow the flies.* A scout reports a tower of hidefret standing two miles out over open ground where there should be nothing dead, and whatever is bleeding under that cloud — a lost outrider, a downed mount, the first of a herd the apex has begun to take — will be found by the scavenger packs at the same time the party reaches it, if the party reaches it at all.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. CR2 soldier, niche swarm-vermin/parasite, weight minor, biome grass (Gilded Plains, east). Soldier role = a swarm that holds a space and grinds (bite + a torment-debuff), NOT a directional control move. Short skeleton (open → How it works the herds → The bloom over blood → one hook), distinct from #1's headerless shape. Live lever: the hidefret-bloom is a findable, readable marker of fresh blood/death the GM hangs over the plain.

ECOLOGY / FOOD-WEB. Torments the grazing herds, bleeds weak/young stragglers (feeding scavenger + apex), and blooms over blood/fresh kills — marking them for the scavenger. Cross-referenced IN PROSE (named): a hidefret-run straggler feeds the gristleskulk packs and is read by the stillswell (links #2→#3,#5); explicit contrast with drovetide (the deliberate herder) so the two grass swarms don't converge.

WHY HERE. originatedIn 340 (Gilded Plains) — verified wilderness in compiled.json; a blood-fly swarm belongs to the great grazing herds of the fresh eastern plain. One edge, one direction; reverse computes. Prose names the Gilded Plains for auto-link.

CANON. Purely biological: a swarm of biting flies. No planar/strand/death/daemon claim. NOT undead; no disclaimer needed.

DEDUP. NOT drovetide (the CR4 controller swarm of grass-RUNNERS that herds game by sound onto a chosen kill-ground — drovetide owns deliberate herding; the hidefret's culling is incidental torment, mechanic is bite + Goad to Madness disadvantage, not a directional push). NOT skirlwing (a grass-stripping wind-front insect controller). NOT chordmidge (a cave song-pool gnat). NOT hushfluke (a fen blood-parasite — different biome, single-host). Name/slug grep-clean.

RESIDUE / BEAT. NO death-residue (forbidden on minor weight); resolution beat = none.

NAME. "Hidefret" = hide (the animal skin it works) + -fret (to gnaw/chafe/wear away). Naming-head -fret: grep-clean, 0 prior slug uses, distinct within batch, not retired/at-2; appended to the repo ledger Wave 10 block.

STATBLOCK. hidefret-dnd5e-standard, CR2, PB+2. Standard swarm chassis (Swarm trait + the swarm condition-immunity set + b/p/s resistance) reflavored: Drawn to Blood (pinpoint the wounded/carcasses, the bloom tell) + Biting Cloud (4d4/2d4 swarm bite) + Goad to Madness Recharge 5–6 (the soldier debuff = disadvantage on attacks/checks, breaks grazers). HP 52 = 8d10+8 (con+1·8); skill perception 3 (wis1+PB2); blindsight 10; passive 13; all hand-computed. Statlint --strict clean.
