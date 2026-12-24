---
id: "creature-reckling"
name: "Reckling"
entityType: creature
blurb: "A parasite that spits burning tally-marks from walls and ceilings. The marks keep draining life even after the reckling dies."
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
A reckling is a parasite that hunts the corridors of [[region-zylogmus-eternus|Zylogmus Eternus]] and feeds from across the room without approaching or biting its prey. Most victims are marked before they have seen it. A row of short, hard strokes appears on an arm, the back, or the face, glowing like a cooling brand. From that moment the victim's life drains out through the marks and across the dark to the reckling. A reckling that is feeding unseen spits marks without a barb, which set under the skin without breaking it. The barbed ones it spits in a fight leave a wound. Each month the labyrinth takes one life from each grid square. A person chosen at random dies in their sleep unless someone is burned alive in a brazier to spare that square. A reckling takes the same life-tithe a little at a time.

### How it feeds

A reckling perches high in the lightless galleries, flattened to a wall or ceiling on a dozen hooked legs, and spits. What it spits is a glowing tally that latches on and sinks in. Once set, the tally pulls life out of the victim slowly and constantly, along a line too thin to see.

A barbed mark drains fastest, for as long as the reckling is close by and still spitting. When it stops, leaves or dies, the mark slows to the same small daily loss as one without a barb. A single mark brings on a fever and a weakness over an hour, and it can kill an ordinary person in four days if nobody takes it off. The reckling keeps spitting, and each tally drains the victim separately. A dozen at once can kill by the next dawn.

Recklings feed on the labyrinth's travelers and on its livestock. They brand the [[creature-tallowclerk|tallowclerk]] herds with unbarbed marks where they graze and take the slow ones down over days. They also favor the places where rolls and registers are kept and the [[creature-mothcensus|mothcensus]] swarms thick. The vermin crawl over a fresh mark and carry its glow to other creatures, which spreads the marks farther than the reckling could spit them.

### The marks do not lift

Killing a reckling stops it from feeding, but the marks it has set stay where they are. Each one goes on draining its victim with nothing at the other end of the line, so a person covered in a dead reckling's marks keeps weakening until they are removed.

A healer can scour, cut or burn the marks out of the flesh. A spell of lesser restoration also works. Either way, the marks come off one at a time. Life already drained is spent, as if it had burned in a brazier, and neither removing the mark nor killing the reckling brings it back. The victim recovers only by resting once the last mark is off. The sooner the marks come off, the less the victim loses.

### Hooks

*The wasting watch.* A salvage crew posted at a corridor junction is sickening one by one. They are fevered and hollow-cheeked, and weaker each watch. The healers have found no wounds, only a scatter of faint glowing strokes that nobody remembers getting, and the strokes fade so slowly that the crew took them for old scars. A reckling has been marking the watch for a week from the high stone above the junction, where no one has thought to look. Someone has to find it and bring it down, and the crew will still need treatment for the marks afterward.

*The brander for hire.* Someone in the sector has learned to keep a reckling penned and starved, then loose it on a chosen corridor. They are selling the service to a faction that wants a rival's caravan to arrive a week late, weak, and short-handed, with no wound on anyone to point to a culprit. Proving who set the parasite means tracing an animal that kills from across a room and leaves only marks. The broker would rather the players ended up wearing tallies of their own than finished the trace.

*The mark that spread.* A reckling's tally has turned up on a clerk who was never in the same gallery as the creature. Mothcensus crawled over a marked register, then over the clerk, and carried the mark with them. Anyone who handles an infested register can be drained by a reckling that never came near them. Whoever works out how far it has spread has to decide whether the infested registers can be saved or have to burn.

<!-- author-notes -->
WHAT IT IS / ROLE. Batch-2 #4, the tally-spitter (CR 6, role artillery, niche parasite). A ranged creature that fires marks/tallies; each brand drains a measure of the victim's life-tithe at range, and marks stack. Standard weight. Section order leads with WHAT IT DOES TO YOU (the marks appear) before the creature's biology — deliberately different from the taker's definitional-creature opener and the binder's mechanism-first build, so the read-five does not converge on one shape. NO dedup section (no near-neighbor requires "what it is NOT" — the brief only mandates it for the binder and the taker; the reckling's niche, ranged parasitic life-drain, collides with none of the 13). NO residue section (the "marks do not lift" section is a BEHAVIORAL/feeding note, not a death-residue/carcass section).

CANON SAFETY. The "life-tithe" it drains = the Deoric life-cost made into a slow remote tax — grounded in magic-deoric (Deoric spends life; the daemon prayer-economy is a life-tithe). The reckling does not pray, is no daemon, sheds no lineage — it is a beast that collects life at range, the same life the braziers burn and the grid spends (region canon). Three-strand death untouched: draining life-tithe is NOT a true-name/spirit-strand operation (that cluster is owned elsewhere) — it is a physical life-drain (necrotic), explicitly distinct from name-death. No fourth strand, no daemon, no lineage.

BANNED-BEAT DISCIPLINE (deliberate avoidance). I specifically built the reckling NOT to resolve on beat (ii) "holds its catch and disgorges on death" — sinktap owns (ii) in the corpus, and a life-drainer is the obvious place it would recur. So: killing the reckling does NOT release/restore the drained life; the marks OUTLIVE the creature and the spent tithe is gone for good (stated in §"The marks do not lift" and the statblock's "The Marks Outlive It"). The resolution is the ordinary "kill the parasite, then cut the marks off one by one" — not a rescue-clock, not a disgorge, not a self-renewal, not a corpse-seed. Zero banned beats here; the batch's one allowed banned beat (iii, rescue-clock) is spent on the Quorum (#5) only.

CROSS-LINKS (required web). tally-spitter → brands the counted: it brands the tallowclerk herds (#2) and favours mothcensus-thick rolls (#1), and the mothcensus spread its marks (closing the brief's "the tally-spitter and binder both depend on [the swarm]" — the spitter literally uses the swarm as a vector). Hook 3 makes the swarm-vector a live lever. Two of my own batch-mates named.

EDGES (two, one direction each; reverses compute): cosmology/attunedTo → magic-deoric (the brief's mandated life-tithe-drain edge; verified, entityType magic). culture/originatedIn → region-zylogmus-eternus (verified, entityType region) — the corridor parasite's home. Both load-bearing, non-redundant. Neither reverse authored.

NAME. "Reckling" — a folk/single-word name (per brief: #4 takes a folk/single-word name, NOT a compound head). reck (to count / reckon — it recks you down, mark by mark) + the -ling of a folk creature-name (cf. changeling, weakling); resonant with the real dialect word "reckling," the weakest/runt of a litter — the reckling marks you toward becoming the one counted out to die, the labyrinth's culled weak. NOT a reserved/retired compound head (-ling is a diminutive, not on any list). grep-clean across entities/stats (0 hits). Distinct from the bare-word "The Tally" (creature-tally, a desert plague-swarm — different partition, different morphology) and from -tally (Dregtally, sibling Batch 1) — the reckling carries no count-head at all.

STATLINT (by hand) — CR 6, PB +3. dex 18 (+4) → Tally-Brand / Barb +7 (4+3). HP 13d8+26 = 84.5 → 84 (flat 26 = conMod 2 · 13 ✓). saves dex +7 (4+3) / con +5 (2+3). skills stealth +7 (dex4+3), perception +4 (wis1+3) → passivePerception 14 = 10 + 4. The drain is automatic-on-hit (no save) and the scour-off is a fixed DC 13 check by the victim (free text, lint-blind, deliberately not tied to the creature's stats since it is the victim's action). Artillery primary = the ranged Multiattack (two Tally-Brands); melee Barb is the cornered fallback only. VOICE: definitional opener (the marking), no boldface, straight quotes, no rule-of-three, burstiness, hook quest-givers unnamed.

FACTS CHANGED. There are two kinds of shot (reckling-dnd5e-standard). The barbed one is for fights: it wounds, and it drains every turn while the reckling is alive, near and still hitting. The unbarbed one is for feeding unseen: it leaves no wound and drains only at dawn. The crew, the herds and the caravan in the hooks got unbarbed marks, and mothcensus carry unbarbed marks from papers.
Every mark lowers the victim's hit point maximum by 1 at each dawn, and at 0 the victim dies. One mark kills a person with 4 hit points in four days, and a tallowclerk has 19. The daily loss used to be ordinary damage, which a night's rest healed. The maximum comes back after a long rest with no marks left.
In *The wasting watch* the crew are guards with about 11 hit points each. The worst of them have carried one mark all week and a second for the last day or two, and have a day or two left.
