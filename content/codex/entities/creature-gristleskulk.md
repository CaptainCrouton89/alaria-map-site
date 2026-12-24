---
id: "creature-gristleskulk"
name: "Gristleskulk"
entityType: creature
blurb: "A small, fast pack scavenger of the Gilded Plains that trails the large predators and steals meat from their kills."
tags: ["creature", "beast", "grass", "scavenger", "pack"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "340", note: "a scavenger pack of the Gilded Plains that trails the plain's large killers to their leavings" }
role: skirmisher
statblocks:
  - { id: gristleskulk-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
A gristleskulk is a lean, long-legged scavenger about the size of a jackal, and it lives on what the larger predators of the Gilded Plains kill. It is very quick over short ground and can trot all day without tiring. Its jaw is strong enough to tear meat off a carcass but too weak to bring down a healthy animal, so it follows the hunters and steals from them.

### How a pack finds its food

Gristleskulks run in loose packs of eight or ten, spread wide across the grass with their noses up. They can smell a fresh kill or an open wound from miles off, and they read the signs of the plain better than any tracker. A tower of hidefret, the biting flies that gather over blood, tells them where something is bleeding or dead. So does the long smear left where a predator ran its prey down, or the sudden quiet after a herd has panicked.

The richest kills belong to the stillswell, the huge predator that swims beneath the grass. When one has taken a herd-bull and lies gorged, the pack drifts in and waits just at the edge of its reach. Then the skulks dart to the carcass in ones and twos, tear off a mouthful each, and bolt before the stillswell can shift its bulk. They fight each other over the scraps as often as they share them.

A pack will finish off one kind of living prey, which is a straggler that the hidefret have already bled ragged. An animal in that state is too weak to fend off a quick pack, and the carrion birds leave it alone because it is still alive. If no other predator has claimed it, the skulks swarm it and drag it down by numbers.

### Hooks

*The pack that came early.* A column finds a gristleskulk pack circling a stretch of grass where nothing has died yet. The animals are agitated and refuse to leave, because they can tell that a kill is coming here soon. Only one predator on the eastern plain makes kills big enough for a whole pack to wait on, and that is the stillswell, whose territory the herds refuse to cross.

*The stolen evidence.* A caravan guard was killed in the night and his body is gone. Drag marks and scattered hidefret lead to a skulk pack that reached the corpse before anyone else and carried it off in pieces. The party needs the body to learn how the man really died, and the pack is now fleeing with the remains in its bellies, spread across a mile of grass.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. CR1 skirmisher, niche scavenger, weight standard, biome grass (Gilded Plains, east). Skirmisher role = a fast hit-and-run striker (Snatch and Bolt bonus-action Disengage/Dash; single Worrying Bite, no Multiattack — the pack supplies the math). Live lever: a skulk pack's behavior is a readable forecast — they gather where a kill is about to happen, and they reach corpses first. Skeleton (open negative-def → Reading the kill → What it is not → Hooks ×2) shares no order with #1/#2/#4/#5.

ECOLOGY / FOOD-WEB. Shadows the apex's herd-kills, snatches-and-bolts, fights over scraps, finishes hidefret-bled stragglers nothing else has claimed. Cannot make a kill — waits for the killers. Cross-referenced IN PROSE (named): trails the stillswell to its carcasses (link #3→#5), reads the hidefret-bloom and finishes hidefret-bled stragglers (link #3→#2), reads the gorsewhirr-flush silence among the plain's signs.

WHY HERE. originatedIn 340 (Gilded Plains) — verified wilderness; a scavenger needs an apex to scavenge, and the stillswell-fed eastern plain supplies it. One edge, one direction; reverse computes. Prose names the Gilded Plains via the food web.

CANON. Purely biological: an ordinary canid-analogue scavenger. No planar/strand/death/daemon claim. NOT undead; no disclaimer needed.

DEDUP. The explicit "What it is not" section retires the two near-neighbors: NOT sicklehound (pony-sized courser-pack LEADER that MAKES kills by hamstringing live prey — small+many+leaderless+can't-kill vs pony-sized+few+matriarch-led; matched to creature-sicklehound's facts exactly). NOT cairncur (heavy long-jawed daemon-made battlefield bone-crusher/undertaker — skulk crushes nothing and ignores the human dead; matched to creature-cairncur). NOT murrain-hound (a disease-vector — skulk carries no plague). NOT highstrider/swathe (solo apex predators). Name/slug grep-clean.

RESIDUE / BEAT. NO death-residue; resolution beat = none.

NAME. "Gristleskulk" = gristle (the scrap-meat it works) + -skulk (its furtive, snatch-and-flee manner; also a collective for a group of foxes/jackals). Naming-head -skulk: grep-clean, 0 prior slug uses, distinct within batch, not retired/at-2; appended to the repo ledger Wave 10 block.

STATBLOCK. gristleskulk-dnd5e-standard, CR1, PB+2. Reflavored jackal/dhole: Pack Tactics + Carrion Sense (smell advantage, winds kills miles off) + Snatch and Bolt (BA Disengage/Dash, the skirmisher signature) + Worrying Bite (1d8+3, +1d6 on prone/bloodied). Small, HP 44 = 8d6+16 (con+2·8); skills perception 3 (wis1+PB2), stealth 5 (dex3+PB2); darkvision 60; passive 13; all hand-computed. Statlint --strict clean.

SIZE. The statblock was Medium with 52 hit points. It is now Small, to match a body the size of a jackal. Its challenge rating is 1, was 3, because one skulk has 44 hit points and a single bite.
