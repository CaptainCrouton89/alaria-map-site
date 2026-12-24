---
id: "creature-stillswell"
name: "Stillswell"
entityType: creature
blurb: "A Gargantuan grass-leviathan swims beneath the Gilded Plains and swallows herd-bulls whole. Migrating herds go around its territory."
tags: ["creature", "monstrosity", "grass", "predator", "apex"]
weight: major
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "340", note: "the apex of the Gilded Plains; its territory is a no-go stretch the herds' migration bends around" }
role: lurker
statblocks:
  - { id: stillswell-dnd5e-standard, system: dnd5e, label: "Standard", cr: 15 }
review:
  aiWritten: false
  action: keep
---
A stillswell is a Gargantuan grass-leviathan of the Gilded Plains, and the largest hunter on the eastern grass. Herds will not enter the territory it lies in, so grazing migrations and trade tracks bend around it. The grass there is as good as anywhere on the plain, and better in places, yet it stands empty under the sun while the herds graze around it in a wide arc. The herders gave up fighting their animals about this long ago, and they go around too. Few of them have ever seen the stillswell itself.

### How it moves

A stillswell is a long-bodied beast, as wide as a barn and longer than a barge. Living grass, lichen, and packed soil have grown over its hide, so its back looks like any other piece of the plain. It avoids walking on open ground. It swims just under the surface of the grassland, pushing forward so slowly and steadily that it breaks no stems and startles no birds.

The only sign of it is a long, low swell that rolls through the grass against the wind, with a faint shudder in the ground beneath. Drovers call that swell the one thing that moves the grass when there is no wind. A drover who sees it coming toward his herd has time to move the animals if he is quick, and not much time for anything else.

### How it hunts

The stillswell does not hunt by sight. It feels vibrations through the ground, and it can read the drumming of a herd's hooves from a mile off. It also listens for gorsewhirrs, ground-birds that burst out of the grass in a clattering covey when something disturbs them. A flush tells it that a herd is moving, and roughly where.

It works its way toward the herd under the grass, then stops and lies still for as long as it needs to. At rest it looks exactly like a low rise with grass growing on it. When the herd grazes close enough, a head as wide as a barn bursts out of the ground, takes a herd-bull or a mounted rider whole, and is back under before the rest of the herd has finished bolting. Unless someone spotted the swell on its way in, the strike is the first warning. A stillswell can take the largest animals on the plain, grown mammoths included, and it hunts a column of armed riders the same way it hunts a small, noisy herd.

### Why the migration bends

Year after year the drovers and traders who follow the great grazing migration of the Gilded Plains take the same long detours around stillswell territory.

The trouble comes when a stillswell shifts its territory. A settlement can lose a grazing range it has counted on within a single season. A trade track that has run straight for a generation can be forced into a long detour through worse country. Along the Kugotori, north of the worst of it, herders choose their grazing grounds according to where they last saw the swell. In a year when the stillswell ranges wide, their stock goes hungry with good grass in plain view.

### When one dies

The only time anyone sees a whole stillswell is when it is dead. Its carcass lies in the open on ground the herds avoided while it lived there. The tons of meat draw every scavenger on the eastern grass.

The hidefret arrive first. These biting flies stand over the body in a swarm so tall and thick that it can be seen for miles. Gristleskulk packs follow from every quarter and fight over the meat for weeks, alongside carrion birds and larger scavengers. For a season the plain's scavengers are crowded around the one carcass in numbers never gathered there before, and they are scarce everywhere else.

The ground the stillswell held also opens up. The herds are slow to trust it, but they begin to cross within a year, and the grazing range or trade track that the living beast had closed can be used again. Anyone who kills a stillswell to reopen a route should expect a dangerous season around the carcass first.

### Hooks

*The closing road.* A trade track has run straight across the Gilded Plains for a generation. Now the caravan beasts refuse to go past a certain mile, and the long detour is bleeding a merchant house dry. A stillswell has shifted its territory across the road. The house can move the route at ruinous cost, or it can pay someone to kill the largest hunter on the plain.

*The swell against the wind.* The party is crossing the plains with a herd and its drovers from along the Kugotori. A long, low wave rolls through the grass toward the column, though there is no wind. The drovers are already running the herd the other way and shouting for the outriders to come in now. The stillswell will reach the slowest rider first, or the one who is too far out to hear.

*The windfall.* Word comes that a stillswell has died, and no one is sure whether it was old or was killed. Its carcass lies in the open on the grazing range the herds have been avoiding. A herding settlement wants the range back, and wants the carcass gone before the scavenger packs turn on its stock. A rival wants the range to stay closed. Nothing on the plain is known to kill a stillswell, and something about this death is wrong.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. CR15 lurker, niche predator/megafauna apex, weight major, biome grass (340 Gilded Plains, east). Lurker role = ambush from concealment (One With the Grass: motionless = a low rise; advantage vs not-yet-acted creatures; surprise-breach bonus damage). Live lever (the load-bearing one): its territory is a no-go stretch the herd migration AND the trade/grazing bend around — a regional/economic fact a GM can move, close, or re-open. Skeleton (open definition/economic → How it moves → How it hunts → Why the migration bends → When one dies [residue, formerly The one time you see it whole] → Hooks ×3) is scrambled vs #4 so the two heavy entries share no silhouette; within-batch silhouettes (bird / fly-swarm / small-pack / fungus-mat / leviathan) are all distinct and the apex shares none.

ECOLOGY / FOOD-WEB. The apex that makes the big kills the whole web lives off; hunts by the herd-drum and the gorsewhirr flush. Cross-referenced IN PROSE (named): hunts by the gorsewhirr flush (the locked #1→#5 tell), its kills draw the hidefret-bloom and the gristleskulk packs (links #5→#2,#3), and the residue windfall reshapes the whole scavenger ecology a season.

WHY HERE. originatedIn 340 (Gilded Plains) — verified wilderness in compiled.json; the fresh, un-fauna'd eastern plain with its great grazing herds has an open apex niche, which this fills. One edge, one direction; reverse computes. Prose names the Gilded Plains and the herders along the Kugotori (map: ~25mi N of 340) whose grazing it threatens. The painted map labels the river by Tatchiyama, and `kugotori.md` gives its type as water. The earlier description of a verified settlement was mistaken.

CANON. A natural megafaunal predator (entityType monstrosity for the Gargantuan grass-leviathan scale). No planar/strand/death-cosmology/daemon claim — its hidden movement and turf-back are biological camouflage, not magic. NOT undead; no disclaimer needed. The herders along the Kugotori read the swell; the Japanese-coded region's culture is left untouched.

DEDUP. The proposed "Not the grass-thatch ambusher" section is absent. The comparisons are recorded here: NOT swathe (a FLAT ambush reptile of the Silwyn west that takes the LONE STRAY and leaves a pressed-grass swathe — a doorway-sized opportunist; the stillswell is Gargantuan, takes whole bulls, and sets the herd's whole route; the locked "swathe takes the stray / stillswell decides where the herd may go" contrast is recorded here, and they are not even sympatric — different region). NOT highstrider (a giant flightless RAPTOR brute apex of the Rakite fords that STRIDES in plain sight and stamps prey — the stillswell avoids walking in the open and only the swell gives it away before the strike, and the Gilded Plains are about 4,515 miles from Rakite; matched to creature-highstrider's facts). NOT sicklehound (a courser-pack leader — not an ambusher at all). Name/slug grep-clean.

RESIDUE / BEAT. This is the ONE residue in the batch (≤2 allowed; only on #5, never on the minor entries) — the windfall carcass: findable (a hill of meat, hidefret-tower visible for miles), mechanically/ecologically distinct (concentrates the plain's scavengers for a season, thins them elsewhere), and a live GM lever (killing one re-opens the closed route/range AND triggers the carrion-glut). It is NOT one of the four banned beats — not killing-is-futile, not holds-and-disgorges-on-death, not a rescue-clock, not corpse-seeds-the-next. No bound-family litany.

NAME. "Stillswell" = still (its motionless lurk) + swell (the wave it pushes through the grass, the food-web tell). Naming-head -swell: grep-clean, 0 prior slug uses, distinct within batch (whirr/fret/skulk/cap), not retired/at-2; appended to the repo ledger Wave 10 block.

STATBLOCK. stillswell-dnd5e-standard, CR15, PB+5. SRD analog: Purple Worm, reflavored as a grass-leviathan and given Wis 14 (a sense-hunter, raised from the worm's 8). Drum-Reader (tremorsense, reads herd-drum + gorsewhirr flush) + One With the Grass (the lurker concealment + surprise-breach 6d6) + Swell Through the Grass (hidden slow movement, the swell tell) + Siege Monster. Multiattack (Bite + Body Slam); Bite grapples then Swallows (escape DC 19); Body Slam DC 22 Str prone; Swallowed = restrained/blinded, 6d6 crush+acid, 30-dmg regurgitate at DC 21 Con. No legendary actions (a CR15 ambush apex, not a legendary solo). HP 247 = 15d20+90 (con+6·15); saves con 11 (6+PB5) / wis 7 (2+PB5); skills perception 7 (wis2+PB5), stealth 3 (dex-2+PB5); blindsight 30, tremorsense 60; passive 17 (10+7); all hand-computed. Action save/escape DCs are advisory-only to lint (not checked). Statlint --strict clean.

Possible answers: What killed the stillswell in "The windfall"?

Poison. The merchant house from "The closing road" tethered dosed bulls just outside its range and left them stamping there, and the bulls in its gullet still carry the house's brand. The meat is poisonous, and the first gristleskulks to feed are dying.

Another stillswell. The wounds are bites as wide as a barn door. The winner lies still under the grass beside the carcass and takes the scavengers that come to feed, so the packs are smaller every night.

The Gilded Apex walked over it. The body is crushed along one side and the track runs on past it. The Apex will come back along the same lane, across the range the settlement wants to reclaim.
