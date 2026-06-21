---
id: "creature-sallowfen"
name: "Sallowfen"
entityType: creature
blurb: "A roving Elder Wilds elemental that drinks a country's groundwater into itself, leaving a dry ring that forces those in it to bargain or die."
tags: ["creature", "elemental", "forest", "elder-wilds", "gaeic-melodies", "controller"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "it works the old earth-song's mastery of the water table, pulling groundwater into its own mass the way the Gaeic Melodies turn root and water" }
  - { rel: culture, kind: originatedIn, target: "1806", note: "condensed out of the Elder Wilds' own saturated ground where the creation-echo runs strong; it forms where the water table is richest and follows it from there" }
role: controller
statblocks:
  - { id: sallowfen-dnd5e-standard, system: dnd5e, label: "Standard", cr: 9 }
review:
  aiWritten: false
  action: keep
---
A Sallowfen is a thirst that walks. It is a wild elemental of waterlogged root and sucking mud, condensed out of the Elder Wilds where the ground is wettest and the old creation-echo runs strongest, and the one thing it does is take water. Not drink it. Take it, the way the Gaeic Melodies are known to turn root and groundwater, pulling the whole water table of wherever it stands up into its own swelling body and holding it there. Where a Sallowfen is, the springs stop. The wells go dry. And the people who lived off that water have a season, at most, to come to terms with the thing that took it.

### The dry ring

The danger of a Sallowfen is not its reach but the country it kills behind it. Within a thousand feet of where it sits, every spring and dug well runs dry, the water drawn down through the ground into the elemental's mass faster than rain can replace it. A party that beds down in the ring wakes thirsty no matter how full the canteens were the night before, because the moisture is being pulled out of the very ground beneath them, and out of them, while they sleep. The ring is not fixed. It moves with the Sallowfen, slow as a grazing animal, so that a village whose well has just failed can watch the green die outward from the wood and know the thing is coming nearer and that staying means dying of thirst in a rainforest.

People bargain. That is the strange grammar of a Sallowfen, and the reason the Elder Wilds tribes treat it as a creature to be negotiated with rather than fought. It is not hunting. It has no appetite for flesh and no interest in killing anyone. It is simply holding water, and a Sallowfen that has taken enough will sometimes loose a measure of it back into a seep if the ground around it is broken and rich enough to be worth settling into, the way a beast accepts a salt-lick. The tribes have learned to lead it: to break and flood a patch of low ground on its path, give it somewhere better to sit, and steer it away from a village by offering it a wetter country a valley over. It works as often as it fails. When it fails, the village moves.

### Not the grove that rations

A traveler who knows the Elder Wilds will think first of the Heartwode, and the mistake is a fatal one. A Heartwode also owns the water under its reach and also withholds it, but a Heartwode is a rooted living grove that rules fixed acres, judges who passes, and rations water as one lever among many. The Sallowfen rules nothing and judges no one. It does not stay. It is a wandering body of elemental mud that takes all the water there is, leaves nothing dispensed and no road open, and moves on when the ground is wrung out. You cannot earn passage from it the way you can from a grove, because it is not keeping anything for you to be granted. It is just full, and walking, and the country it crosses goes to dust.

The two do not share ground. A Heartwode grove and a Sallowfen cannot draw on the same water table at once, and where one is moving toward the other's acres the grove hardens its margins, dries its own outer reaches to deny the elemental anything to take, and pens travelers harder than it ever has. The river-folk read a suddenly cruel grove as a sign that a Sallowfen is somewhere upslope, and they are usually right.

### Breaking the hold

You do not kill a Sallowfen by drying it out. It is the dryness; thirst and heat do nothing to a thing whose whole body is stolen water held inside, not worn outside. The country recovers only when the water it took comes back, and there are two ways that happens. The slow way is to drive it off, harry it out of a settlement's reach and over a ridge into uninhabited country, and let the wells refill behind it once the ring has moved on. That is the rescue the tribes actually run: not a kill but a clock, the failing wells of a village counting down while a war-band pushes the elemental far enough away, fast enough, that the people do not have to abandon their homes. Push it clear in time and the springs come back within days. Fail, and the village is gone before the water is.

The fast way is the cruel one and it is rarely worth the cost. A Sallowfen is full to its limit; force more water into it than it can hold, breach a dam above it or fight it in a flood, and the held water bursts out of it all at once in a wall that drowns the low ground for a mile. It ends the elemental. It also visits on the valley, in one afternoon, every drop the Sallowfen took over a season, on whoever happens to live downhill.

### Hooks

*The well that failed at midsummer.* A logging settlement on the Elder Wilds margin has watched its wells fail one after another over six weeks, the dry edge creeping in from the wood, and the elders know a Sallowfen is coming and know they have perhaps a fortnight of stored water left. They want it driven off, not killed near the village, and the only war-band that knows the old steering trick wants paying in a thing the settlement cut from a grove last winter and should not have.

*The grove gone cruel.* A Heartwode the river-folk have crossed safely for generations has turned vicious overnight, drying its margins and penning travelers, and a faction wants it burned for it. An old tracker says the grove is not evil but afraid, that a Sallowfen is moving toward its acres from upslope and the grove is starving its own edges to deny the elemental a drink. Finding out who is right means going up into the wet country between them, where the loser of that contest will be whichever the party reaches second.

*The dam above the valley.* An engineer has worked out that the Sallowfen sitting on the headwater can be ended in an afternoon by breaching the old log-dam above it and drowning the thing in its own stolen water. He is right that it will kill the elemental. He has not counted the farms on the valley floor, and the people who live there have not been told what the season of water the Sallowfen is holding will do to them when it comes down all at once.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. A CR9 wild-elemental, role: controller, the gaeic-melodies cluster's water-table competitor (the CR9 slot of Batch A's 1/3/6/9/15 spread; the SECOND CR≥8 anchor alongside the Lithany). A roving body of waterlogged root/mud that hoards a region's groundwater into itself, controlling the battlefield (and the map) by where water is and is not — thirst, dry rings, sudden floods, sinkholes. RENAMED Sallowroot → Sallowfen per orchestrator mqd18flb (cross-wave -root head collision: dirgeroot shipped Wave-4 + almsroot existing = -root at the corpus-2 cap; -fen verified 0 corpus uses, not reserved). Rename applied EVERYWHERE: entity id creature-sallowfen, statblock id sallowfen-dnd5e-standard (filename matches), all in-prose names, and sibling cross-links (Loamheave's stat trait and lore name the gaeic earth-singers generically + this creature). Stale content/codex/stats/sallowroot-dnd5e.yaml DELETED. Stats/CR/role/niche/edges unchanged from the original spec.

CANON / MECHANISM. attunedTo magic-gaeic-melodies — the Sallowfen works the earth-song's known mastery of root and the water table (magic-gaeic-melodies.md; the same embodied-residue extension as heartwode/lornsward — see the Lithany author-notes for the logged canon-conflict on "residue not directed by any will," which applies identically here). Purely Gaeic earth/water mastery; NOT Faesong, NOT death-strand, NOT daemon, no lineage mechanic. The "Withhold the Water" husk-kill is moisture-drawing (the earth-song pulling water from flesh), not necrotic undeath; flavored necrotic for the 5e damage type only.

WHY HERE. Elder Wilds (id 1806, verified region — ancient saturated rainforest). The wettest, oldest ground where the creation-echo runs strong is exactly where an elemental of held groundwater would condense. Edge culture/originatedIn → 1806.

DEDUP ("what it is NOT", in-body, REQUIRED — Heartwode is a true near-neighbor): creature-heartwode (CR9 leader, also Elder Wilds, also gaeic, also withholds groundwater) is the dangerous confusion. Axis of difference stated in "Not the grove that rations": Heartwode is ROOTED, LIVING, JUDGES who passes, and rations water as one lever among many over FIXED acres you can earn passage from; the Sallowfen is MOBILE, an elemental with no appetite/judgment, takes ALL water and dispenses none, grants no passage, and moves on. Plus a food-web cross-link: the two cannot share a water table, so a Heartwode hardens/dries its margins when a Sallowfen approaches — the river-folk read a suddenly-cruel grove as a Sallowfen sign (this also seeds the Lithany/Loamheave cluster connectivity and Hook 2).

RESIDUE / BEAT. NO titled "what it leaves behind" section (deliberate non-convergence with the Lithany, the only Batch-A residue closer). BEAT = (iii) rescue-clock — the explicit resolution is a CLOCK: a village's failing wells count down while a war-band drives the elemental out of reach; push it clear in time and the springs refill, fail and the village dies. This is the ONE rescue-clock in Batch A (the four beats each ≤1: Lithany none, Sallowfen iii, Quarrelhorn none, Cairnlull i, Loamheave none). The flood-kill is a deliberately-costly alternative folded into resolution, NOT a disgorge-on-death beat (it is a player-forced flood, not the creature's own death-throe release).

EDGES (two, one direction; reverses compute): cosmology/attunedTo → magic-gaeic-melodies (verified magic-type); culture/originatedIn → 1806 Elder Wilds (verified region-type). No reverse authored. Prose names Heartwode/Elder Wilds/Gaeic for autolink; NO reverse edge to heartwode.

VOICE. No boldface, straight quotes, definitional opening ("A Sallowfen is a thirst that walks"), burstiness, no rule-of-three, no scholar hedges (elders/tracker/engineer unnamed). Section order: definitional → danger-first (the dry ring) → dedup → resolution → hooks. Deliberately danger-first, differing from the Lithany's shape.

ROLE/STATBLOCK. role controller (it shapes the field and the map by water placement). sallowfen-dnd5e-standard CR9. Large elemental. Thirst/withhold/seep DCs all CON-based 17 (8+PB4+CON5); HP 137 (13d10+65, flat 65 = CON5×13); Root-Slam +8 (STR4+PB4). statlint --strict 0 warnings confirmed.
