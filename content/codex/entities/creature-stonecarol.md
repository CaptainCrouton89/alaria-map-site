---
id: "creature-stonecarol"
name: "Stonecarol"
entityType: creature
blurb: "A stone-crusted sapling that sings the creation-note into bare rock, hardening into a rooted soldier that holds a slope no living thing crosses cleanly."
tags: ["creature", "plant", "gaeic-melodies", "highland", "soldier"]
weight: standard
atmosphere: nature
role: soldier
statblocks:
  - { id: stonecarol-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "it carries part of the creation-echo in its own body and sings it down into mineral, which no bard can do — the part of the old song that worked the ground while Gaea made her creatures, sung now into bare stone to make new singing rock" }
  - { rel: culture, kind: originatedIn, target: "350", note: "first recorded on the fresh scree of the Steadfast quarry-faces, where broken rock and the close-running deep song meet and the carol takes hold" }
review:
  aiWritten: false
  action: keep
---
A stonecarol is the sapling that carries the highland song into rock that has none. It begins where a heathbrae leaves off, a young root-singer that has hardened past cropping, its lower stems crusted over with mineral it has drawn up and sung into place until the plant is half wood and half stone. Where it roots, the rock learns the note. That is the whole of its work, and the reason the deep network keeps it.

### The note in the rock

The stonecarol sings the same creation-echo a bard catches by ear, except that a bard lets the music go and the stonecarol drives it down into mineral and holds it there. A fresh slope of broken stone is dead to the song. Quarry-spoil, a rockslide's run-out, the gray fan a scarpfall leaves when its charge runs out and the moving cliff slumps back into ordinary scree — all of it is silent rock the network cannot reach. The stonecarol roots in that silence and works it. Over a season the crust it lays down spreads from its own base into the surrounding stone, and the stone begins to ring faintly with the note, and where the rock rings the deeper singers can take hold. A slope the stonecarols have worked for a few years is no longer dead ground. It is tuned ground, the leading edge of the network creeping across the Steadfast a quarry-face at a time, and the quarriers of the highland towns have learned that a worked face left untended for a winter is a face that fights back the next spring.

### What it does to a crossing

A grown stonecarol is built to hold a place, and it holds the way a rank holds. It does not chase. It anchors on the line it has tuned and lets the slope do the chasing for it: the crusted roots run out under the loose stone, and a foot set wrong among them is gripped and held while the bough comes around. A single stonecarol is a nuisance a careful climber works past. A worked face carries dozens, spaced the way a wall is spaced, and a party trying to cross one is fixed in place a step at a time, each stonecarol holding what it has caught until the thing it was holding for arrives — a scarpdrone thicket below, or worse, further down the slope. The carol is brittle for all its stone, and that is the one mercy in it: a hard ringing blow, a thunderclap, the right note struck back at it, and the crust shatters and the singer with it. Quarriers who must clear a face go at it with picks and shouting and do not bother with blades.

### Hooks

*The face that came back.* A Steadfast quarry-town worked a grey-stone face for three generations and let it lie one hard winter when the crew was short, and the spring crew that went up to reopen it could not get a footing on their own quarry — the spoil-slopes have crusted and gripped and begun to ring, and two cutters are already held fast somewhere on the face. The town wants the slope cleared before the cutting season is lost, and no one has yet asked what the ringing is calling up from below.

*The tuned border.* A highland holding has noticed that the dead scree along its disputed upper boundary has greened and crusted into a band no flock will cross and no surveyor can stake, and the neighbor across the line says the same of their side. Neither moved a marker. The stonecarols are drawing the border now, along the slope they have tuned, and both holdings would like to know whether the thing creeping up their mountain can be argued with or only burned.

<!-- author-notes -->
GM answer / what it is: the propagation front and soldier rank of the highland root-singer network. Its function is to convert dead/silent rock (quarry-spoil, rockslide run-out, the scree a scarpfall leaves) into "tuned" singing stone the deeper singers can colonize — so it is the mechanism by which the whole network spreads across the Steadfast. Combat identity is soldier: it does not pursue; it anchors a tuned line and roots-grips crossers in place (Stonebinding) so the line holds and so prey is fixed for the slope's predators below. The live GM lever: a worked quarry-face left untended turns hostile and grips the cutters who reopen it (hook 1), and the network draws contested borders by tuning the scree between holdings (hook 2).

Food web (within batch + existing fauna): grows up out of creature-heathbrae mats once a sapling hardens; tunes the ground that creature-scarpdrone and creature-lodechord then colonize; relays the deep tone of creature-bedrockstave. Cross-ref existing fauna: explicitly colonizes the fresh scree that a creature-scarpfall leaves when its charge runs out (scarpfall's residue is "a vast new fan of fresh scree" per its file) — a clean ecological handoff between a wild rock-elemental and the song-network. Distinct biome-niche from creature-lornsward (grass field) and the W12 swamp seed-singers.

Beat check: NO resolution beat i (that is reserved for lodechord in this batch). Its weakness (brittle, shatters to a hard ringing blow / thunder / the right note) is a combat detail, not a "killing-is-futile, clearing-buys-a-season" beat — a killed stonecarol stays dead. The thunder vulnerability in the statblock realizes "the right note struck back at it."

Canon coherence: attunedTo magic-gaeic-melodies per magic-gaeic-melodies.md — the creation-echo is the residue of Gaea's making, whose lowest part worked the ground that was already there; the stonecarol working it "downward into mineral" is an extension consistent with the echo being present in the living world, framed as a craft of the plant rather than a channeling of Gaea. NOT Faesong, NOT Bryn, no death-strand or daemon claim. The Steadfast grey-veined quarry-stone and quarry-towns are taken straight from steadfast-mountains.md (350).

Edges: attunedTo magic-gaeic-melodies (verified) + originatedIn "350" (verified pin; varied from heathbrae's inhabits to spread edge-kinds across the batch). Both on this file, no reverse, target ids confirmed.

Dedup: -carol head grep-clean. Distinct from creature-needlereed (swamp reed-soldier that surges and strikes from mud; the stonecarol is highland, stone-crusted, and holds rather than strikes) and from creature-stonecarol's near-neighbor heathbrae (which is grazed, not a holder). Name: stone + carol (a song) — a singing stone-sapling. Slug clean.

Stat: CR 2 soldier (stonecarol-dnd5e-standard). SRD plant chassis reflavored: sticky front-liner (Stonebinding restrain), brittle (thunder vulnerability = the ringing-blow weakness), Carol trait for the propagation flavor. Numbers computed by hand; passive Perception 10 = 10 + wisMod 0. No scholar attribution; hook quest-givers unnamed.

Changed fact: Gaea's song worked ground that was already there and did not bind matter into shape. Singing into stone is the stonecarol's own power, which no bard has.
