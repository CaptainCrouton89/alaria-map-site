---
id: "creature-gorsewhirr"
name: "Gorsewhirr"
entityType: creature
blurb: "A covey ground-bird of the open steppe whose panicked clattering flush is the plain's alarm-bell — and the thing that gives a hidden herd away."
tags: ["creature", "beast", "bird", "grass", "prey"]
weight: minor
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "752", note: "a covey ground-bird of the Plains of Eregnar, and also of the Gilded Plains far to the east; on both its explosive flush is read as the steppe's alarm-network" }
role: minion
statblocks:
  - { id: gorsewhirr-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
A gorsewhirr is a heavy-bodied ground-bird of the open steppe whose nerve-breaking flush gives hidden herds away faster than any scout. It is the colour of dead grass, a poor flier that would rather run or freeze than wing, and it lives in coveys of a dozen or more dug down into the scrub where its mottling makes it part of the ground. A covey will let a rider pass within a few feet, motionless, betting on its camouflage — until the bet breaks. Then the whole covey goes up at once in a clattering roar of wings, a wall of noise and beating that erupts straight out of empty grass and is gone in a few low, labouring yards.

That flush is the only thing about the gorsewhirr that matters, and it matters a great deal. It is involuntary and it is loud. The bird lives on the Plains of Eregnar and on the Gilded Plains far to the east, and on both everything that hunts or travels reads the flush. A scout watching a far ridge knows that a sudden burst of birds means something is moving through the grass below the skyline; a herder reads a flush the way a sailor reads a gull. The same eruption that startles a wolf off its stalk will panic a green horse into bolting, and a covey put up under the hooves of a column has thrown more than one rider and broken more than one charge. The gorsewhirr feeds half the plain — the gristleskulk packs dig out its nests, the hidefret clouds settle on its wounded — and on the Gilded Plains its flush, meant to scatter a single predator, carries far enough that a covey going up near a stillswell's range has told the grass-leviathan exactly where a herd is grazing.

*The flush that answered.* A raiding party creeping a draw at dawn to fall on a sleeping camp puts up a covey forty yards short of the pickets, and the roar of wings does the sentries' work for them — but the same flush, heard a mile off by something far larger that hunts by it, means the raiders are now the loudest thing on the plain and no longer the only ones moving toward the camp.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. CR1 minion, niche prey, weight minor, biome grass — the food-web base of batch W10-4. Minion role = a weak individual whose value is as a unit of an ecology, not a fight. Live lever: the flush IS an alarm/signal the whole plain reads, which a GM can use both ways (it saves the party from an ambush, or it betrays the party to something bigger). No section headers, ~2 tight paragraphs + 1 hook, per the minor-weight discipline.

ECOLOGY / FOOD-WEB. The base of the eastern grass web: eaten by everything, its flush is the plain's alarm-network. Cross-referenced IN PROSE (named): gristleskulk packs dig out its nests (link #1→#3), hidefret clouds settle on its wounded (link #1→#2), and a flush near a stillswell's range betrays a herd's position to the apex (the locked #1→#5 link). Scouts/herders read flushes.

WHY HERE. originatedIn 752 (Plains of Eregnar) — verified wilderness in compiled.json; an open-steppe ground-bird belongs to the wide western grass. Edge kind culture/originatedIn accepts a place target (precedent: cairnsnap→636, sodkin→440). One edge, one direction; reverse computes. Prose names the Plains of Eregnar for auto-link.

CANON. Purely biological: an ordinary if oversized galliform. No planar/strand/death/daemon claim. NOT undead; no disclaimer needed or used.

DEDUP. NOT dawnlope (the migratory antelope prey-base predators "live on") — the gorsewhirr is a small bird, not the herd-grazer. NOT sodkin (a burrowing colony grazer whose warrens collapse under cavalry) — the gorsewhirr's hazard to mounts is the startle-flush, not a foundering crust. No existing grass bird-prey collides (skirlwing is an insect; highstrider is a giant predatory raptor). Name/slug grep-clean.

RESIDUE / BEAT. NO death-residue (forbidden on minor weight); resolution beat = none. No bound-family litany.

NAME. "Gorsewhirr" = gorse (the scrub it hides in) + -whirr (the clattering wing-burst of the flush). Naming-head -whirr: grep-clean, 0 prior slug uses, distinct within batch (fret/skulk/cap/swell), not a retired/at-2 head; appended to the repo ledger Wave 10 block.

STATBLOCK. gorsewhirr-dnd5e-standard, CR1, PB+2. Reflavored ground-bird: Cryptic Stillness (hide advantage while still) + Keen Sight and Hearing + Explosive Flush reaction (the signature — startle save + mount-bolt). HP 33 = 6d8+6 (con+1·6); skills perception 3 (wis1+PB2), stealth 4 (dex2+PB2); passive 13; all hand-computed. Statlint --strict clean.

Changed fact: the gorsewhirr lives on two plains, the Plains of Eregnar and the Gilded Plains about 2,500 miles east of them. The stillswell, which hunts by its flush, lives only on the Gilded Plains.
