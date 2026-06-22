---
id: "creature-gristleskulk"
name: "Gristleskulk"
entityType: creature
blurb: "A small, fast, many-strong scavenger pack of the Gilded Plains that never makes its own kill — it shadows the killers and steals from their carcasses."
tags: ["creature", "beast", "grass", "scavenger", "pack"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "340", note: "a scavenger pack of the Gilded Plains that trails the plain's large killers to their leavings" }
role: skirmisher
statblocks:
  - { id: gristleskulk-dnd5e-standard, system: dnd5e, label: "Standard", cr: 3 }
review:
  aiWritten: false
  action: keep
---
A gristleskulk never makes the kill it eats. It is built wrong for it — a lean, leggy, jackal-sized thing, quick as a thrown stone over short ground and tireless at a trot, but with a jaw that can worry meat off a carcass and not much that can bring one down. So it doesn't try. The gristleskulk lives by other animals' violence, and it has made an art of being wherever the violence just was.

### Reading the kill before the killers do

A skulk runs in loose packs of eight or ten, spread wide across the grass, noses up. They wind a fresh kill or an open wound from miles off, and they read the plain's own signs better than any tracker: a tower of hidefret standing over the grass, the long smear of a coursing-kill, the sudden silence after a herd's panic. When the stillswell takes a herd-bull and lies up gorged, the skulks are already drifting in, hanging at the edge of its reach, darting to the carcass in ones and twos to tear a mouthful and bolt before the great thing can shift. They fight each other over the scraps as readily as they share, and a straggler that the hidefret has bled ragged — too weak to fend off a quick pack but too alive for the carrion birds — is the one thing a skulk pack will finish itself, swarming it and worrying it down by numbers because nothing else has claimed it yet. They cannot run anything healthy to ground. They wait for the killers, and the killers are never long.

### What it is not

A gristleskulk is not a sicklehound. The sicklehound is a pony-sized courser that runs prey to ruin over miles and opens it with the dewclaw — a maker of kills, few and large and led by a matriarch. The skulk is its opposite at the same table: small, many, leaderless, and incapable of the kill, present only after it. Nor is it a cairncur. The cairncur is a heavy, long-jawed bone-crusher that comes to battle-dead and grinds the fallen to cairn-stone; it is a daemon-made undertaker of the high holds. The skulk crushes nothing — it snatches soft meat and flees — and it has no interest in the dead of men except as one more carcass on a plain full of them.

### Hooks

*The pack that came early.* A column finds a gristleskulk pack already circling a stretch of grass where nothing has died yet, agitated, refusing to leave — which means the skulks know something the column does not: a kill is coming here, soon, and the only thing on the eastern plain that kills on the scale a whole pack will wait for is the one the herds refuse to cross.

*The stolen evidence.* A caravan guard was killed in the night and his body is gone, and the trail of drag-marks and scattered hidefret leads not to a murderer but to a skulk pack that reached the corpse first and carried it off in pieces — and what the party needs to know about how the man actually died is now spread across a mile of grass in the bellies of a fleeing pack.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. CR3 skirmisher, niche scavenger, weight standard, biome grass (Gilded Plains, east). Skirmisher role = a fast hit-and-run striker (Snatch and Bolt bonus-action Disengage/Dash; single Worrying Bite, no Multiattack — the pack supplies the math). Live lever: a skulk pack's behavior is a readable forecast — they gather where a kill is about to happen, and they reach corpses first. Skeleton (open negative-def → Reading the kill → What it is not → Hooks ×2) shares no order with #1/#2/#4/#5.

ECOLOGY / FOOD-WEB. Shadows the apex's herd-kills, snatches-and-bolts, fights over scraps, finishes hidefret-bled stragglers nothing else has claimed. Cannot make a kill — waits for the killers. Cross-referenced IN PROSE (named): trails the stillswell to its carcasses (link #3→#5), reads the hidefret-bloom and finishes hidefret-bled stragglers (link #3→#2), reads the gorsewhirr-flush silence among the plain's signs.

WHY HERE. originatedIn 340 (Gilded Plains) — verified wilderness; a scavenger needs an apex to scavenge, and the stillswell-fed eastern plain supplies it. One edge, one direction; reverse computes. Prose names the Gilded Plains via the food web.

CANON. Purely biological: an ordinary canid-analogue scavenger. No planar/strand/death/daemon claim. NOT undead; no disclaimer needed.

DEDUP. The explicit "What it is not" section retires the two near-neighbors: NOT sicklehound (pony-sized courser-pack LEADER that MAKES kills by hamstringing live prey — small+many+leaderless+can't-kill vs pony-sized+few+matriarch-led; matched to creature-sicklehound's facts exactly). NOT cairncur (heavy long-jawed daemon-made battlefield bone-crusher/undertaker — skulk crushes nothing and ignores the human dead; matched to creature-cairncur). NOT murrain-hound (a disease-vector — skulk carries no plague). NOT highstrider/swathe (solo apex predators). Name/slug grep-clean.

RESIDUE / BEAT. NO death-residue; resolution beat = none.

NAME. "Gristleskulk" = gristle (the scrap-meat it works) + -skulk (its furtive, snatch-and-flee manner; also a collective for a group of foxes/jackals). Naming-head -skulk: grep-clean, 0 prior slug uses, distinct within batch, not retired/at-2; appended to the repo ledger Wave 10 block.

STATBLOCK. gristleskulk-dnd5e-standard, CR3, PB+2. Reflavored jackal/dhole: Pack Tactics + Carrion Sense (smell advantage, winds kills miles off) + Snatch and Bolt (BA Disengage/Dash, the skirmisher signature) + Worrying Bite (1d8+3, +1d6 on prone/bloodied). HP 52 = 8d8+16 (con+2·8); skills perception 3 (wis1+PB2), stealth 5 (dex3+PB2); darkvision 60; passive 13; all hand-computed. Statlint --strict clean.
