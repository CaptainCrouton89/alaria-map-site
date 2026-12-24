---
id: "creature-hidefret"
name: "Hidefret"
entityType: creature
blurb: "A swarm of biting flies on the Gilded Plains that torments the grazing herds and gathers in a tall column over anything bleeding or freshly dead."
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
A hidefret is a swarm of biting blood-flies that lives on the great grazing herds of the Gilded Plains. Each fly is a fat grey speck with mouthparts that open a bead of blood, and one alone is harmless. They travel ten thousand at a time, thick enough to dim the light over a patch of grass, and a swarm that size can bleed an animal badly.

Travelers usually smell a hidefret first, a warm reek given off by all those small bodies. Then they hear it. The drone is flat and unbroken, which sets it apart from the rise and fall of the wind. By the time they can see the flies, the swarm is hanging in the air above whatever blood it has found.

### How it works the herds

A swarm settles on the flank of a herd and bites the animals raw. Strong beasts shrug it off and go on grazing. The flies stay longest on weak animals, such as the sick and the young, or any that have gone foot-sore. Sooner or later one of them is driven half-mad by the biting and breaks from the herd, bolting in whatever direction first gets it clear of the cloud.

An animal that runs this way ends up alone, tired and bleeding, and the plain's other hunters notice. Gristleskulk packs will usually have it before nightfall. The stillswell, which hunts by the vibration of hooves, can feel it running from a mile off. The hidefret gains nothing from where the animal goes. On the Steppe of Aziirn, a drovetide will steer a whole herd to ground where predators are waiting, but a hidefret only bites, and the herd loses its weakest members as a result.

### The bloom over blood

A hidefret can smell blood and broken skin from half a mile away. It heads for any open wound or fresh carcass and gathers above it in a dense, slowly turning column called a hidefret-bloom. In clear air the bloom can be seen from a long way off, hanging low and staying in one place.

A bloom is the plainest sign on the steppe that something beneath it is bleeding, dying or freshly dead. Carrion birds and gristleskulks watch for it. People who know the plains do too, because it often marks a kill that nobody has reached yet. Anyone who goes to look should expect scavengers to be on their way.

### Hooks

*Follow the flies.* A scout reports a tower of hidefret two miles out, over open ground where there should be nothing dead. Something is bleeding under it. It could be a lost outrider or a downed mount, or the first animal from a herd that a stillswell has begun to feed on. The scavenger packs have seen the flies as well, and they will get there at about the same time as the party, if the party gets there at all.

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
