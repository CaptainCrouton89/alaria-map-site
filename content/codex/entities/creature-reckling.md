---
id: "creature-reckling"
name: "Reckling"
entityType: creature
blurb: "A ceiling-perched parasite that spits burning tally-marks across a room; each mark draws a measure of its victim's life-tithe back to it until cut away."
tags: ["creature", "zylogmus", "parasite", "life-tithe", "artillery"]
weight: standard
atmosphere: dangerous
role: artillery
statblocks:
  - { id: reckling-dnd5e-standard, system: dnd5e, label: "Standard", cr: 6 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-deoric", note: "each mark draws a measure of the victim's life — the Deoric life-cost made into a slow tax it feeds on at range" }
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "a corridor parasite of the labyrinth; perches in the dark over the herds and the traffic to brand and feed" }
review:
  aiWritten: false
  action: keep
---
The first thing a reckling does is mark you, and the marking is done from across the room before you have seen the thing at all. A row of burning strokes appears on your arm, your back, your face — short hard tally-cuts that did not break the skin so much as appear under it, glowing like a brand cooling — and from that moment a thread of your own life runs out of you and across the dark to the thing that set them. A reckling does not bite and does not close. It is a parasite that feeds at the length of a corridor, and what it draws off you, stroke by stroke, is the same life the braziers burn and the grid spends: your measure of the tithe, taxed out a little at a time by a creature that has worked out how to collect at range.

### How it feeds

A reckling perches high in the lightless galleries, flattened to a wall or a ceiling on a dozen hooked legs, and it spits. The mark it spits is a barbed glowing tally that latches and sinks, and once set it draws — a slow constant pull of life, paid out of the victim and into the reckling along a line too thin to see. One mark is a nuisance, a fever and a weakness that comes on over an hour. The horror is that a reckling adds marks. It spits again and again from its perch in the dark, scoring its target with stroke after stroke, and the marks count up, and the pull of them counts up with them, until a creature carrying a dozen tallies is being emptied faster than it can stand. It feeds on the labyrinth's traffic and on the labyrinth's herds — it brands the [[creature-tallowclerk|tallowclerk]] droves where they graze and takes the slow ones down over days, and it favours the rolls and registers where the [[creature-mothcensus|mothcensus]] swarms thick, because the vermin crawl over a fresh mark and carry its glow to others, spreading a reckling's count further than its own spitting ever could.

### The marks do not lift

Killing a reckling stops the thing from growing fat on what it has marked. It does not unmark anyone. A tally is its own small engine once set, and it goes on drawing after the creature that spat it is dead — the line simply runs to nothing now instead of to a feeding parasite, but it runs all the same, and a person left covered in a dead reckling's marks still weakens and still has to get them off. They come off one at a time, scoured or cut or burned out of the flesh, each one fighting to stay, and what each has already drawn is gone for good. The tithe a tally has spent does not come back when the mark is lifted or when the reckling dies; it was drawn off and burned the way the braziers burn, and there is no disgorging it. The only mercy is speed: the fewer marks a victim wears and the faster they are taken off, the less of them the corridor keeps.

### Hooks

*The wasting watch.* A salvage crew posted at a corridor junction is sickening one by one — fevered, hollow-cheeked, weaker each watch — and the healers find nothing in them but a scatter of faint glowing strokes none of them remember getting, which fade so slowly that the crew took them for old scars. A reckling holds the high stone above the junction and has been marking the watch for a week from a perch no one has thought to look up at. It must be found and dropped, and the marks already set must be cut off the crew besides, because killing the thing will not lift them.

*The brander for hire.* Someone in the sector has learned to drive recklings — to keep one penned and starved and loose it on a chosen corridor — and is selling the service to a faction that wants a rival's caravan to arrive a week late, weak, and short-handed, with no wound on anyone to point to a culprit. Proving who set the parasite means tracing a thing that kills from across a room and leaves only marks, and the broker would rather the trace ended with the players wearing tallies of their own.

*The mark that spread.* A reckling's tally has turned up on someone who was never in the same gallery as the creature — carried, it seems, by the mothcensus that crawled a marked register and then crawled a clerk — and if a reckling's brand can travel on the vermin through the rolls, then the count itself has become a way to bleed a person no predator ever needed to reach. Whoever works out how far it has spread has to decide whether the infested registers can be saved or have to burn.

<!-- author-notes -->
WHAT IT IS / ROLE. Batch-2 #4, the tally-spitter (CR 6, role artillery, niche parasite). A ranged creature that fires marks/tallies; each brand drains a measure of the victim's life-tithe at range, and marks stack. Standard weight. Section order leads with WHAT IT DOES TO YOU (the marks appear) before the creature's biology — deliberately different from the taker's definitional-creature opener and the binder's mechanism-first build, so the read-five does not converge on one shape. NO dedup section (no near-neighbor requires "what it is NOT" — the brief only mandates it for the binder and the taker; the reckling's niche, ranged parasitic life-drain, collides with none of the 13). NO residue section (the "marks do not lift" section is a BEHAVIORAL/feeding note, not a death-residue/carcass section).

CANON SAFETY. The "life-tithe" it drains = the Deoric life-cost made into a slow remote tax — grounded in magic-deoric (Deoric spends life; the daemon prayer-economy is a life-tithe). The reckling does not pray, is no daemon, sheds no lineage — it is a beast that has evolved to collect life at range, the same life the braziers burn and the grid spends (region canon). Three-strand death untouched: draining life-tithe is NOT a true-name/spirit-strand operation (that cluster is owned elsewhere) — it is a physical life-drain (necrotic), explicitly distinct from name-death. No fourth strand, no daemon, no lineage.

BANNED-BEAT DISCIPLINE (deliberate avoidance). I specifically built the reckling NOT to resolve on beat (ii) "holds its catch and disgorges on death" — sinktap owns (ii) in the corpus, and a life-drainer is the obvious place it would recur. So: killing the reckling does NOT release/restore the drained life; the marks OUTLIVE the creature and the spent tithe is gone for good (stated in §"The marks do not lift" and the statblock's "The Marks Outlive It"). The resolution is the ordinary "kill the parasite, then cut the marks off one by one" — not a rescue-clock, not a disgorge, not a self-renewal, not a corpse-seed. Zero banned beats here; the batch's one allowed banned beat (iii, rescue-clock) is spent on the Quorum (#5) only.

CROSS-LINKS (required web). tally-spitter → brands the counted: it brands the tallowclerk herds (#2) and favours mothcensus-thick rolls (#1), and the mothcensus spread its marks (closing the brief's "the tally-spitter and binder both depend on [the swarm]" — the spitter literally uses the swarm as a vector). Hook 3 makes the swarm-vector a live lever. Two of my own batch-mates named; sits cleanly under the census-taker (a tellchart counts it like anything else).

EDGES (two, one direction each; reverses compute): cosmology/attunedTo → magic-deoric (the brief's mandated life-tithe-drain edge; verified, entityType magic). culture/originatedIn → region-zylogmus-eternus (verified, entityType region) — the corridor parasite's home. Both load-bearing, non-redundant. Neither reverse authored.

NAME. "Reckling" — a folk/single-word name (per brief: #4 takes a folk/single-word name, NOT a compound head). reck (to count / reckon — it recks you down, mark by mark) + the -ling of a folk creature-name (cf. changeling, weakling); resonant with the real dialect word "reckling," the weakest/runt of a litter — the reckling marks you toward becoming the one counted out to die, the labyrinth's culled weak. NOT a reserved/retired compound head (-ling is a diminutive, not on any list). grep-clean across entities/stats (0 hits). Distinct from the bare-word "The Tally" (creature-tally, a desert plague-swarm — different partition, different morphology) and from -tally (Dregtally, sibling Batch 1) — the reckling carries no count-head at all.

STATLINT (by hand) — CR 6, PB +3. dex 18 (+4) → Tally-Brand / Barb +7 (4+3). HP 13d8+26 = 84.5 → 84 (flat 26 = conMod 2 · 13 ✓). saves dex +7 (4+3) / con +5 (2+3). skills stealth +7 (dex4+3), perception +4 (wis1+3) → passivePerception 14 = 10 + 4. The drain is automatic-on-hit (no save) and the scour-off is a fixed DC 13 check by the victim (free text, lint-blind, deliberately not tied to the creature's stats since it is the victim's action). Artillery primary = the ranged Multiattack (two Tally-Brands); melee Barb is the cornered fallback only. VOICE: definitional opener (the marking), no boldface, straight quotes, no rule-of-three, burstiness, hook quest-givers unnamed.
