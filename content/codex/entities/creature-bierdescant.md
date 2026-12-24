---
id: "creature-bierdescant"
name: "Bierdescant"
entityType: creature
blurb: "A hunting bird of the passes at the edge of the world. It eats the parasites that drain keenfonts, and so protects them by accident."
tags: ["creature", "celestia", "flyer", "skirmisher", "predator"]
weight: standard
atmosphere: dangerous
role: skirmisher
statblocks:
  - { id: bierdescant-dnd5e-standard, system: dnd5e, label: "Standard", cr: 5 }
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-celestia", note: "a hunting bird of the passes at the world's edge, where Celestia begins; it eats the parasites that drain keenfonts" }
review:
  aiWritten: false
  action: keep
---
A bierdescant hunts by listening for song in the wrong place. It rides the prayer-currents above the seam, the edge of the world where Celestia begins, with its head cocked. A [[creature-keenfont|keenfont]] hangs in the air there, a mass of mourners' voices, and the bird listens for any scrap of that song outside the font. It may be a gallhymn that has fastened on and is drinking, or a drift of wanmatins, the flecks of grief the font sheds. It may be a charmed pilgrim staggering off with a name on his lips that was never his. It cannot hear a creature that is only flying. It hears the one that is carrying song. Then it folds and stoops.

In the air it is long and narrow and built for the dive, more falcon than anything else. It leans into the current and lets the song carry it. It is fast in a straight line and clumsy on the ground, where it almost never goes. When it strikes it strikes through and away, never stopping in reach, which is what makes it so hard to swat out of the sky.

It eats whatever carries scraps of the song, and that is the whole of its diet — it does not hunt people, does not lure them, has none of the glamour-bait a wispshrike uses to draw the curious off a path. It crops gallhymn by the dozen off the underside of the font, where they feed, picks drifting wanmatins out of the air on the wing, and its stoop carries a shriek of the song it has eaten that shreds anything small enough to be made of song itself. Where bierdescants patrol, the gallhymn stay few and the font stays full.

### The useful monster

Here is the complication a GM gets to hand the table. The bierdescant is load-bearing. It is the single reason the keenfont is not drained to failure by its own parasites — drive the bierdescants off, and the gallhymn breed unchecked, and the font thins toward the collapse that births the Requiem. The healthiest thing for the seam is a sky thick with these raptors.

And the seam is where the pilgrims walk. A bierdescant does not hunt people, but some of the pilgrims charmed by a font go on repeating what it says. A pilgrim muttering a dead stranger's name reads to it as a thing carrying stolen song, and it will stoop on that pilgrim, and its shriek does not care that the carrier is a person. Travelers crossing the song-field die under a predator that is, at the same time, the only thing keeping the holy site they came to alive. You cannot clear them without dooming the font. You cannot leave them without burying pilgrims. The right answer is neither, and finding the third thing is the adventure.

### Hooks

*The sky that kills pilgrims.* A shrine route has become lethal — something stoops out of the high air on anyone who lingers, and the death toll has the local order ready to pay for an extermination. The party that takes the contract will find the "monsters" are the only reason the shrine still works, and that the real fix is to leave the sky alone and carry the charmed pilgrims under cover, more than three hundred feet from the font. After an hour there they come to themselves and stop repeating what it says.

*The empty current.* A seam-watcher reports the raptors have abandoned a stretch of the song-field and the font there is visibly thinning, fast. Something drove them off — a rival predator, or a hunter who took the contract above and did the job too well. Whatever it was, the clock is the font's failure, and the failure's name is the Requiem.

<!-- author-notes -->
GM answers / mysteries:
- Why the raptors matter: they are the font's accidental immune system, cropping gallhymn faster than they breed. (Wanmatins are only spray, and eating them does nothing for the font.) The resolution beat is "protect a predator that also threatens you" (the useful-monster / lore-complication beat) — distinct from the other four creatures' beats.
- Why it stoops on pilgrims: a charmed pilgrim reads as a song-carrier; the bierdescant's prey-sense (Hunter of the Stolen) cannot distinguish a person carrying stolen song from a parasite. This is the grounded inversion (lore-complication): the protector is also the hazard.

Canon-coherence proof:
- A native predator of the Celestia seam's prayer-currents; inhabits the song-field. Asserts nothing new about prayer mechanics — it eats parasites and song-carriers, and the keenfont they live on was invented for this group of creatures (see creature-keenfont's notes). Not a daemon, not undead, no daemon-lineage. The seam has day and night like anywhere else (see creature-the-requiem).

Dedup ("what it is NOT" — stated in body, ONE light contrast only per the locked plan):
- wispshrike (flyer): a fae-glamour predator that lures the curious off paths with glamour-bait. Bierdescant has no glamour, does not hunt people, eats song-parasites. (Single contrast, one clause.)
- skirlwing (flyer): exists in the corpus; deliberately NOT referenced and "skirl" deliberately NOT used as a name-front to avoid collision. The head is -descant; "bier" grep-clean per the locked naming ledger.

- *The empty current:* a hunter from the shrine shot two of the birds for stooping on pilgrims, and the rest left. This is the same event as in *The shrine that got quieter*, in creature-gallhymn.

Edge decision: ONE outward edge, one direction — cosmology/inhabits → plane-celestia (verified present in compiled.json). It dwells in the seam's currents; inhabits a plane is the truthful type. Reverse not authored.

5-way cross-link (all in prose): crops gallhymn + wanmatins; haunts the keenfont's song-field and protects it; if driven off, gallhymn overwhelm the font → The Requiem (named in the second hook). Quest-givers unnamed; no scholar attribution.
