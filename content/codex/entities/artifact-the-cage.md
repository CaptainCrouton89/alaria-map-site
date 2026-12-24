---
id: "artifact-the-cage"
name: "The Cage of Specificity"
entityType: artifact
aliases: ["The Score"]
blurb: "The prison Azus made for Melera by writing her living music down as a fixed Score. Time passes in Alaria because the Score is being read."
weight: legendary
atmosphere: ancient
tags: ["artifact", "cosmology", "Melera", "Azus", "time"]
relations:
  - { rel: origin, kind: createdBy, target: "person-azus" }
  - { rel: possession, kind: imprisons, target: "person-melera" }
review:
  aiWritten: true
  action: keep
---
The Cage of Specificity is the prison that holds Melera, and it is the reason time passes. Azus made it after the two of them forged Ezz together and fell out over what her music was doing to it. Everything she created left a cost behind in the Ezz that his laws could not account for, and he wanted it stopped.

Melera is made of music. Before the Cage, every part of her sounded at once, and she never repeated herself. Azus wrote that music down in his command-tongue, the ancestor of the Deoric that mortals use now. He gave each note one position in a sequence, to be played once. The finished transcription is called the Score, and the world has been moving through it ever since. The present moment is the note being played.

### How the lock holds

Melera can only sound the note the present has reached. By the time she could do anything with it, the Score has moved on to the next one. She would need many notes at once to act as herself, and she is never given more than one, so waiting does not help her.

Nobody has to stand guard over this. Azus finished his work on Alaria about twenty-three and a half million years ago and left to order the rest of the cosmos. The Score keeps playing without him, the way a music box runs on after the person who wound it has left the room. He could still come back. If he did, he would find the Ezz Rift, a crack in his finished work that he may never have noticed, and he would want to repair it.

### Time magic and the Score

Shapers who work the Izzus leyline can stretch or hasten time inside a small pocket. They change how fast things happen in that pocket, and the Score plays on at its usual pace around it. The strongest time-shaper alive could slow a room to a crawl and Melera would be no closer to free.

Astronomers measure true time by the Great Cycle, the slow drift of Aurus and Nydus. The Great Cycle is like the face of a clock, and the Score is the machinery that turns the hands.

The Labyrinth under the Evertorch is therefore no use to anyone trying to reach her. Its corridors change length and its lamps burn out of order because Izzus surfaces in the rock. Melera's music does not pool there, so a singer has nothing to work with.

### Where the lock runs thin

The Cage is weakest where Melera's music already leaks into the world. This leaked music is Faesong, and it collects in uncut groves, in certain springs, and along the crack left by the Ezz Rift, which she tore open twelve million years ago with the one great cry that got out. In the deepest of these places her live music is almost as strong as the written version, and time becomes unreliable. An hour's walk may take a morning, and the walk back may take ten minutes.

Two of these places matter most. Enera Savaci, in the middle of Amholia Greras, is the deepest pool in the world and the seat of the fae court. Melera Skeyad, a ruined city in the Green Wilds, is easier to reach, but its music has been souring since the Surrey Mahaila sickness spread to it. Anyone who tries to free her there has to hold a true melody while the ruins sing a false one back.

> A plaza at Melera Skeyad, paved in stone that fits too closely to take a knife blade. A surveyor's cord lies across it, knotted at every pace. There are forty knots from the east side and fifty-two from the west. The air hums hard enough to shake the dew off the vines.

### How the cage breaks

Melera can be freed by playing Faesong in one of these places, loudly enough and for long enough that the world there follows the live music and stops following the Score. It has to be true Faesong. Most bards who touch it only reproduce fragments, so a party will probably need a druid who can hear the whole melody, and enough people to protect the players until it takes hold.

If it works, time stops running in order in that place. Things that happened years apart may happen together, and what is real there depends on what Melera is singing. The change cannot be undone, and it can spread beyond the grove where it began. A GM should treat success as the end of the current age. Melera owes nothing to the people who freed her, and she has had more than a billion years of captivity to come out of.

### Who stands in the way

The fae will try to stop it. They are Faesong that pooled so thickly it grew bodies and minds, and if Melera were whole again she would draw that music back into herself. Every fae would cease to exist. The Queen of the Forest would go first, because she holds more of the song than any of them.

The Queen cannot strengthen the Cage or repair it, and she never leaves Enera Savaci. She feels any disturbance in the song, however distant, and sends lesser fae to deal with it. Most trespassers in her forest are never found. One king who pushed toward its heart was sent home alone, mute, with every desire taken out of him.

The druids want the opposite. Their oldest prayer asks for someone who will break Melera's chains, and many of them tend groves alongside fae who would die if it were answered. A party that sets out to free her can find allies among the druids, and any druid who joins them may lose the fae of their own grove by succeeding.

<!-- author-notes -->
Authoring notes — private; deferred threads and wiring for the orchestrator (not public lore).

- Edges authored here (per the writer-brief edge table, this file owns these two only): `origin/createdBy → person-azus`, `possession/imprisons → person-melera`. No `spatial/within` — the Cage has no location; it is the form of time itself, pervasive across the stack. No `cosmology/attunedTo` — deliberately NOT attuned to `magic-time`, because the Cage is the world's TRUE clock and `magic-time` is the Kethic LOCAL rate that "never touches" it; an attunedTo edge would muddy exactly the contrast the page draws.
- No `<!-- mechanics -->` block: the free-her lever is narrative/lore a GM reads in the public codex (WHERE/WHAT/WHO-opposes/CONSEQUENCE), not a stat block or charge table. Per `.pi/rules/artifact.md`, lore stays above the sentinel; nothing here is dice-mechanics, so no sentinel is used.
- Lore-complication applied once, on the page's central claim (the free-her lever): rule = "play true Faesong at a thin place to break the line"; grounded named inversion = the fae, apex the Queen of the Forest at Enera Savaci (`3515`), who would be unmade by success and guard exactly those thin places; left unresolved (druids pray for the breaker; the fae they live beside would die of it).
- Cross-references the orchestrator may want to wire in a LATER pass (NOT authored here, to avoid both-ends lint and out-of-table edges): `enera-savaci` (3515) is the named guardian-inversion and could gain a `possession/guards → artifact-the-cage` edge if desired; `melera-skeyad` (2683), `misery-river` (245), and `enera-savaci` could each gain a relation to `person-melera` in a follow-up (already flagged in the writer-brief). `artifact-the-labyrinth` is referenced in prose only, no edge.
- Judgement call beyond the canon doc: reconciled magic-time's "Great Cycle = the world's true clock (drift of Aurus and Nydus)" with the cosmology canon's "the Score IS the true clock" by casting the Great Cycle as the DIAL (the observable face/measure) and the Score's forward reading as the MOVEMENT behind it. This enriches both pages without contradiction — the river/stone metaphor is lifted straight from magic-time. Also rendered Azus's transcription-tongue as "the command-tongue Deoric is the worn remnant of" to honor both magic-deoric (Deoric = reconstruction of the titans' tongue) and the Contraction canon ("an ancient ancestor of Deoric").
- The Labyrinth is NOT a thin place. Izzus bends local rate only and never touches the Score (`magic-time`), and no Faesong pools there. Weak points require pooled or leaking Faesong, matching the list on `person-melera`.
