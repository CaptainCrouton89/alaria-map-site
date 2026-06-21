---
id: "creature-chordmidge"
name: "Chordmidge"
entityType: creature
blurb: "Tiny vermin that breed in the standing Faesong of a cave spring and rasp a maddening wrong-note at anything that comes to drink."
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
A chordmidge is the pool-vermin of a song-spring — a tiny gnat-thing that breeds in standing Faesong and rasps a wrong-note at anything that comes to drink. They bloom only where the song has gone still, in a cave-pool that has stopped flowing and pooled stagnant, so a druid who finds a chordmidge swarm reads it at once: the current here is no longer moving. The swarm itself is a low grey haze over the water that lifts and turns when something approaches, and its only real weapon is the sound it makes, a maddening dissonant rasp that scrapes under the nerves and fouls the concentration of anything caught in it. They are not fae. They breed in the song but are not made of it, no more sprites than the gnats over any other still water, and they do not guard the pool so much as infest it. A spring that swarms with them is a spring no one can drink from or attune to, which in a cave where the only clean water is a pooled song-spring is reason enough to clear them — except that clearing the midges does nothing to make the still water flow again, and another bloom comes the moment it stands long enough.

### Hooks

*The spring gone sour to drink.* A party sheltering in the Deception Creek sinkholes finds the one clean pool deep in the caverns hazed over with rasping midges, undrinkable, the sound of them wrong enough to set everyone on edge before they even reach the water. The swarm is the symptom: the pool has gone still, and a druid in the party would know the real problem is upstream, where the song stopped flowing — the midges only moved in after.

*The bloom that marks a dying pool.* A druid tracking a sickness through the cave-springs uses chordmidge blooms as her map, because they thicken worst exactly where a current has half-died — a pool a sweetsough left part-drained, or one beginning to sour — and the densest swarm she has ever seen is rasping over a spring that ought to be the healthiest in the system, which tells her something has been at it that she has not yet found.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CANON. A CR1 swarm-vermin lurker, FOOTNOTE weight, the cluster's pool-vermin, aimed at the cave biome. Per magic-faesong.md, Faesong "moves like water and it pools"; a healthy pool is a flowing/living current. The chordmidge breeds in STANDING Faesong — a pool that has stopped flowing and gone stagnant — so a bloom is the ecological TELL that a current has gone still (a druid reads it instantly). Their rasp is a maddening dissonant SOUND/wrong-note (an emotional-harmonic effect — the felt wrongness register Faesong carries), fouling concentration; CRITICAL guardrail honored — no thought-reading, no visual illusion. They breed IN the song but are NOT made of it (vs. fae, which ARE condensed song): explicitly NOT sprites/fae — ordinary vermin that infest a song-pool the way gnats infest any still water.

DEDUP / WHAT IT IS NOT. One clause in-body ("They are not fae … no more sprites than the gnats over any other still water"). Footnote weight = no titled sections; the not-a-fae line is folded into the single body paragraph. Distinct from every standard cluster member by being mindless prey-tier vermin, not a predator or a haunt.

CLUSTER CROSS-REFS (light, prose only). The standing pool + the song (the still-current tell). One sibling nod in hook 2: chordmidge blooms thicken worst where a current has half-died — a pool a sweetsough left part-drained, or one beginning to sour (the dirgeroot's souring) — so the footnote vermin doubles as a tracking-sign for the bigger cluster threats. No edges to siblings (attunedTo targets the magic, kin ties are prose only).

ROLE = lurker. A still-water swarm that hazes over the pool and turns on whatever comes to drink (the Maddening Drone debuff + Swarm body). Honest lurker at swarm scale, not artillery/brute.

RESOLUTION / BEAT = NONE. Clearing the midges does nothing to make the still water flow again, and another bloom returns once it stands — but this is the ecological tell (still water breeds them), deliberately NOT framed as the "clearing-buys-a-season" beat (i): the fix is to get the current flowing/healthy again, not to periodically cull. No disgorge, no rescue-clock, no corpse-seeds-next. NO death-residue section.

EDGES (one direction; reverse computes). (1) cosmology/attunedTo → magic-faesong — the spine; they breed in the standing song, so attunedTo is the truest single edge. (2) culture/originatedIn → "1982" (Deception Creek, verified water — flows from the Hills of the Moon Goblins and vanishes into a sinkhole cavern system, the seed's cave anchor; a creek that disappears underground gives exactly the still cave-pools they bloom in). Reverse not authored.

NAME. "Chordmidge" — chord (the song-pool's held harmony, here gone dissonant) + midge (the tiny biting gnat-swarm). Grep-clean across content/codex/entities/; head "-midge" first corpus use (≤2 gate); not a retired/at-2 head. Slug creature-chordmidge collision-checked clean.

ROLE/STATBLOCK. chordmidge-dnd5e.yaml CR1 lurker swarm, Medium swarm of Tiny beasts, unaligned. PB+2. SRD analog: swarm of insects (CR1/2) scaled up to CR1 with the standard swarm condition-immunity set + a Maddening Drone Wisdom-save concentration-foul. DC 10 = 8+PB2+WIS0. Rasps +4 = DEX2+PB2 (4d4, 2d4 bloodied). HP 36 = 8d8 (flat 0 = conMod0·8). passivePerception 10 = 10+0. statlint clean, 0 warnings.
