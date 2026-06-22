---
id: "creature-saltharrier"
name: "Saltharrier"
entityType: creature
blurb: "A pack hunter of the Wastes that herds prey onto brittle salt-crust where heavier animals founder, then closes once the ground has done the killing."
tags: ["creature", "the-wastes", "predator", "pack"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "region-the-wastes", note: "runs on the salt-blighted hardpan where the gray flats meet the necropolis fringe; light enough to cross the crust that swallows its prey" }
role: skirmisher
statblocks:
  - { id: creature-saltharrier-dnd5e, system: dnd5e, label: "Standard", cr: 4 }
review:
  aiWritten: false
  action: keep
---
A Saltharrier pack does not run prey down. It runs prey onto the crust. The harriers are long-legged gray runners of the Wastes' inner fringe, where the open flats meet the salt-blighted ground below the necropolis, pale as the hardpan and built light on broad splayed feet. A pack has not got the wind to chase a grazer to exhaustion and does not try. It cuts the animal's line, turns it, and drives it a few hundred yards onto ground the harriers know and the prey does not — then waits out the short while the ground takes to do the killing.

### The crust

The crust is a skin of caked salt and powdered bone over hollow fill, laid down where the necropolis salt bleeds out into the flats and the daily tornadoes sift grave-dust across it. It looks like more of the same gray pan. It is not. Under a Saltharrier the crust holds — they are light, their splayed feet spread the load, and a pack crosses the thin ground at a flat run without a single print breaking. Under a grazer's hoof it goes. The animal punches through to the soft fill beneath, founders to the hock, throws itself sideways trying to climb out and breaks through wider, and inside a dozen heartbeats it is down and stuck and blowing hard. That is when the pack closes. A harrier knows the thin ground the way it knows its own littermates — which pans will bear weight and which will swallow it, where last season's crust has healed over and where it is only a shell — and the whole craft of the hunt is in the herding, in putting a panicked animal's next stride exactly where the ground is a lie.

### What the flats keep

A foundered kill on the crust is an ordinary carcass, and it does not stay one for long. The Bonegorge packs read a Saltharrier muster the way they read any other death-sign and come in behind to crack what the harriers leave; after dark the Duskseethe tide boils up out of the necropolis ground and takes the rest down to clean bone by morning. The harriers themselves hunt the chimeric grazers of the gray country and the strayed calves of the Barrowtusk herds — never a grown Barrowtusk, which is too heavy to herd and too armored to founder, and which would crater the crust and simply walk out of the hole. The trap has one ground it must not work. Where a Blightauger lies buried under the pan, a pack that founders prey over it loses the kill and a harrier with it: the auger takes the stuck animal and the predator stooping over it both, and the makers of the trap walk into a better one.

### Not a wolf of the flats

It is tempting to read a Saltharrier as the Wastes' wolf, and the read is wrong in the way that gets people killed. A wolf is a creature of the chase, of wind and stamina and weight of numbers spent out over open ground; a Saltharrier on open ground is a mediocre hunter that breaks off rather than spend itself. Its danger is the terrain and nothing else, and the danger is purely local. Strand a pack on honest footing and it is no great matter. Meet it on its own crust, with the thin pans lying between you and anywhere safe, and the pack is not chasing you at all — it is steering you, and the ground is the thing that means to put you down.

### Hooks

*The narrowed road.* The one viable crossing of the salt-fringe below the necropolis runs a quarter-mile over a pan a Saltharrier pack has learned, and the pack has stopped waiting on wild grazers — it has started cutting a caravan's own pack-animals out of the line and onto the thin ground, where they founder and the drovers must choose between the lost beast and going in after it onto crust that will not hold a laden man. The caravan-master wants the pack cleared off the crossing before his next train, and he cannot move the road, because there is no other line the salt has not already eaten.

*The thin-ground map.* A salt-cutting crew needs a route it can walk loaded across the blighted pan, and the one thing in the Wastes that reliably knows where the crust will bear weight is the pack that hunts on it. Trail a Saltharrier pack at distance and it reads the safe ground for you, pan by pan — but the pack is reading you back the whole while, and a crew that lets the harriers learn its route is teaching its own hunters exactly where it will be standing when the ground is wrong.

*The kills that vanish.* A scavenger crew has been trailing Saltharrier musters to rob the foundered carcasses, easy meat the harriers cannot hold the way a Bonegorge line can, and it works everywhere but one stretch of pan, where the kill is gone before they reach it and twice a harrier has gone with it. They think a rival crew is beating them to the carcasses. What is taking both the prey and the predator from underneath is a Blightauger buried in that ground, and the crew's route ends, sooner or later, with the people on it standing over a fresh founder on exactly the pan the auger owns.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. Standard-weight pack predator, skirmisher (role: skirmisher, CR4). A long-legged pack hunter of the salt-blighted hardpan at the Wastes/necropolis fringe whose entire identity is the trap, not the chase: it herds prey onto brittle salt-crust where heavier animals founder, is itself light and sure-footed on that crust, and closes once the ground has done the killing. The live GM lever is the terrain dependency — its danger is purely local to the crust; on honest footing it is a poor hunter that breaks off. A party that learns this can deny it the ground; a party that doesn't gets steered onto the pans.

REASON IT EXISTS HERE. originatedIn region-the-wastes (verified in compiled.json, entityType region). The salt-blighted crust at the necropolis fringe (necropolis salt bleeding into the gray flats + the canon daily tornadoes sifting grave-dust over hollow ground) is the specific terrain that makes the trap possible and that only a light, splay-footed runner can exploit — a predator whose hunting method is keyed to one country's ground, not generic global fauna.

FOOD-WEB LINKS (required, §8.5). Names four ties in prose AND here: it leaves an ordinary carcass that the Bonegorge (#2) packs crack behind it and the Duskseethe (#1) tide strips to bone after dusk; it is itself ambushed by a buried Blightauger (#4) when it founders prey over auger ground (the trap-maker trapped — also the answer to hook 3); it hunts the chimeric grazers of the Wastes (region canon prey) and strayed Barrowtusk (#5) CALVES but never the armored adults, which crater the crust and walk out. Distinct from the existing Wastes fauna it cross-refs: NOT the Bonegorge (a scavenger that follows kills, not a killer), NOT the Wracklimb (a blind tremor-tracking debris construct), NOT the Scaldwhirl (a wild radiant-grit dust-devil).

RESOLUTION / BEAT. Beat NONE. NO residue section — it leaves an ordinary carcass, stated in one clause ("a foundered kill on the crust is an ordinary carcass, and it does not stay one for long"), then handed straight to the scavenger chain. Its resolution is behavioral/terrain: deny it the crust (strand it on honest footing) and it is no threat; the danger is the ground it steers you onto. Not any of the four banned beats.

DEDUP (cross-5 + neighbors). Opener is the assigned verbatim two-sentence trap-statement ("does not run prey down / runs prey onto the crust") — shared with none of the other four. Section skeleton held exactly to the assigned shape: open → ### The crust → ### What the flats keep (food-web folded into its own header) → ### Not a wolf of the flats (the dedup paragraph, exactly ONE para) → ### Hooks (3). Differs from Duskseethe (headerless tide) and Bonegorge (muster/holding skeleton). The "Not a wolf" paragraph is the explicit "what it is NOT" check — contrasts against the ordinary chase-predator/wolf read once, by the terrain-vs-stamina axis, not a litany. Not undead, not a haunt, not a construct — a living animal pack; the disclaimer is omitted entirely because nothing about it invites the confusion (rotated per §5). Head -harrier is fresh: grep of content/codex/entities shows "harrier" only as the verb "harrying"/"Flock Harrier" in creature-tatterdusk, never as a creature-name head; no head repeat across the five.

EDGE. culture/originatedIn → region-the-wastes (verified). One direction; reverse computes. No second edge — a mundane terrain-specialist predator needs no cosmology or maker.

STATBLOCK. creature-saltharrier-dnd5e, CR4, PB+2. DEX-based finesse pack-predator chassis. Pack Tactics; Run to Ground (advantage vs a prone or restrained creature — synergizes with its own Pounce knockdown and the crust-foundered/restrained prey); Sure-Crusted (ignores the brittle salt-crust as difficult terrain and does not break through where prey founders — the trap mechanized as the predator's own immunity). Multiattack bite + claw; finesse Bite +5 (DEX 3 + PB 2), 14 (2d10+3); Claw +5, 10 (2d6+3); Pounce charge (≥20 ft → bite; on hit DC 14 STR save or prone, then bonus-action claw). All saves/skills/HP-vs-hitDice/passive computed by hand and statlint --strict clean; the Pounce knock-prone DC is set at 14 as the briefed signature value (statlint does not validate action save DCs). Hook NPCs (caravan-master, salt-cutting crew, scavenger crew) unnamed.
