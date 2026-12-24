---
id: "creature-chordmidge"
name: "Chordmidge"
entityType: creature
blurb: "Tiny gnat-like vermin that breed where Faesong stands still in a cave spring and make a maddening, discordant rasp at anything that comes to drink."
tags: ["creature", "swarm", "cave", "faesong", "vermin"]
weight: footnote
atmosphere: nature
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-faesong", note: "it breeds in standing Faesong — a song-pool that has stopped flowing and gone still — and a bloom of them is the tell that a current has stagnated" }
  - { rel: culture, kind: originatedIn, target: "1982", note: "swarms the still song-pools where Deception Creek vanishes into its sinkhole caverns" }
role: lurker
statblocks:
  - { id: chordmidge-dnd5e, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
Chordmidges are tiny gnat-like vermin that breed in cave springs where Faesong, the music of the imprisoned Melera, has pooled and stopped flowing. A swarm looks like a low grey haze over the water. When something comes to drink, the haze lifts and turns toward it, and the midges begin to rasp. The sound is a maddening wrong note that grates on the nerves and ruins the concentration of anyone caught in the swarm. It is their only real weapon.

Fae are made of Faesong, but chordmidges are ordinary vermin that breed in it the way gnats breed in any still water. No one can drink from an infested spring or attune to it. In a cave where a song-spring is the only clean water, that is reason enough to clear them out. Killing the swarm does not start the song flowing again, though, and another one breeds once the pool has stood long enough.

A druid who finds chordmidges knows at once that the current in that spring has stopped. One druid tracking a sickness through the cave springs uses the swarms as her map, because they are thickest where a current has half died. A sweetsough may have drunk part of the pool, or a dirgeroot's soured song may have run into a side channel. The older kind of wrong song, the kind the Soothfell sings, can also begin to stall a current. The densest swarm marks the spring where something larger has been at work.

A party sheltering in the sinkhole caves of Deception Creek may find the one clean pool hazed over with chordmidges and undrinkable. The cause is upstream, where the current stopped moving.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CANON. A CR1 swarm-vermin lurker, FOOTNOTE weight, the cluster's pool-vermin, aimed at the cave biome. Per magic-faesong.md, Faesong "moves like water and it pools"; a healthy pool is a flowing/living current. The chordmidge breeds in STANDING Faesong — a pool that has stopped flowing and gone stagnant — so a bloom is the ecological TELL that a current has gone still (a druid reads it instantly). Their rasp is a maddening dissonant SOUND/wrong-note (an emotional-harmonic effect — the felt wrongness register Faesong carries), fouling concentration; CRITICAL guardrail honored — no thought-reading, no visual illusion. They breed IN the song but are NOT made of it (vs. fae, which ARE condensed song): explicitly NOT sprites/fae — ordinary vermin that infest a song-pool the way gnats infest any still water.

DEDUP / WHAT IT IS NOT. One clause in-body ("They are not fae … no more sprites than the gnats over any other still water"). Footnote weight = no titled sections; the not-a-fae line is folded into the single body paragraph. Distinct from every standard cluster member by being mindless prey-tier vermin, not a predator or a haunt.

CLUSTER CROSS-REFS (light, prose only). The standing pool + the song (the still-current tell). The folded hook sentence names the bigger causes a chordmidge bloom can mark: a sweetsough left the pool part-drained, a dirgeroot souring carried into a side-channel, or the older Soothfell kind of wrong-song began to stall the flow. The footnote vermin doubles as a tracking-sign for the bigger cluster threats. No edges to siblings (attunedTo targets the magic, kin ties are prose only).

ROLE = lurker. A still-water swarm that hazes over the pool and turns on whatever comes to drink (the Maddening Drone debuff + Swarm body). Honest lurker at swarm scale, not artillery/brute.

RESOLUTION / BEAT = NONE. Clearing the midges does nothing to make the still water flow again, and another bloom returns once it stands — but this is the ecological tell (still water breeds them), deliberately NOT framed as the "clearing-buys-a-season" beat (i): the fix is to get the current flowing/healthy again, not to periodically cull. No disgorge, no rescue-clock, no corpse-seeds-next. NO death-residue section.

EDGES (one direction; reverse computes). (1) cosmology/attunedTo → magic-faesong — the spine; they breed in the standing song, so attunedTo is the truest single edge. (2) culture/originatedIn → "1982" (Deception Creek, verified water — flows from the Hills of the Moon Goblins and vanishes into a sinkhole cavern system, the seed's cave anchor; a creek that disappears underground gives exactly the still cave-pools they bloom in). Reverse not authored.

NAME. "Chordmidge" — chord (the song-pool's held harmony, here gone dissonant) + midge (the tiny biting gnat-swarm). Grep-clean across content/codex/entities/; head "-midge" first corpus use (≤2 gate); not a retired/at-2 head. Slug creature-chordmidge collision-checked clean.

ROLE/STATBLOCK. chordmidge-dnd5e.yaml CR1 lurker swarm, Medium swarm of Tiny beasts, unaligned. PB+2. SRD analog: swarm of insects (CR1/2) scaled up to CR1 with the standard swarm condition-immunity set + a Maddening Drone Wisdom-save concentration-foul. DC 10 = 8+PB2+WIS0. Rasps +4 = DEX2+PB2 (4d4, 2d4 bloodied). HP 36 = 8d8 (flat 0 = conMod0·8). passivePerception 10 = 10+0. statlint clean, 0 warnings.
