---
id: "creature-spatewash"
name: "Spatewash"
entityType: creature
blurb: "A caustic ooze that travels on river floods, dissolving whatever it reaches and leaving each floodplain poisoned for years. The town it ruins this year is usually downstream of the one it ruined last year."
tags: ["creature", "ooze", "water", "migratory", "artillery"]
weight: major
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-water", note: "it has no body of its own beyond the flood; the spate is its medium and its appetite, so it answers the Water leyline's pull the way loose silt answers a current" }
role: artillery
statblocks:
  - { id: spatewash-dnd5e-standard, system: dnd5e, label: "Standard", cr: 8 }
review:
  aiWritten: false
  action: keep
---
A spatewash is an ooze that lives in river floods and travels on them. It strips one floodplain down to the mud, then rides the next crest into the basin below before the water it came on has drained. It has no lair and no home stretch of river. Anyone trying to predict where it will turn up next can count on only one thing: it will be somewhere farther downstream, in a place it has never been.

### How it feeds and travels

The spatewash is a sheet of caustic gray sludge, the color of the silt a brown river carries in flood. It is thin while it travels and thickens as it feeds. On still water it is sluggish and stupid. In a current it becomes quick and active, because its body is built for moving water. It spreads itself flat across the flood, lets the water carry it, and reaches onto the drowned land on either side to feed as it passes.

A field under two feet of floodwater is ideal feeding ground. The ooze takes soft things first: worms, drowned vermin, and the swollen carcasses of livestock that did not reach high ground. It dissolves them where they lie and drinks the slurry. By the time the flood drains, the field has been stripped to below the topsoil, and what remains is slick, sterile and poisoned. The ooze is already two basins lower, riding the falling water toward the next flooded land.

It multiplies by splitting. A spatewash that has fed well through a flood will tear in half when it is struck hard, or when it has grown too broad for the channel, and each half travels on as a whole animal. A single ooze can plague an entire watershed this way. One arrives on a hundred-year flood, feeds and splits, and the halves wash down separate channels into separate valleys. If one floodplain was ruined this decade, four may be ruined in the next, and none of them will be the one that was hit before.

### Signs that one has passed

People used to floods tend to blame the weather for what a spatewash does. They bury the people it killed as drowned, and they plant again in ground that will not grow anything.

The clearest sign is the stripped ground itself. The ooze cuts a clean, wet swath down to the subsoil, and the swath follows no channel a surveyor would expect. Nothing planted in it comes up for a long time. The other sign is dead livestock on high ground, above the waterline, with the flesh gone and the bones left clean. The ooze reached up and took them as the water passed.

### The poisoned ground

The damage to the land outlasts the ooze by years. Caustic silt is worked down into the subsoil of the swath. It is too weak to burn a boot, but the first crop sown there fails, the second comes up stunted, and a well dug there runs sour.

A community that knows what crossed its land treats the swath like a salted field. People leave it fallow and fence the stock off the sour grass. They also keep a close watch on their children, because the standing water that looks sweetest is the most fouled. Anyone who knows the method can bring the soil back by liming and turning it over three or four seasons. People who do not know lose the field, and they never learn why a flood ruined it when floods gave their grandparents their richest ground.

### Killing one

A spatewash can be killed. It is low and slow on still water, and if it is burned or frozen on dry land it dies like any other ooze and does not come back. Catching it is much harder. During a flood it moves as fast as the water, which is faster than a rider can manage on the drowned roads alongside, and the churning brown river hides it completely.

The best chance comes at the edges of a flood, in slack water, where the ooze has to slow down to feed before the next crest. Hunters have to know it is there, find the slack reach where it is feeding, and get to it before the water rises again and carries it away downstream.

### Hooks

*Downstream's inheritance.* A prosperous river-town has lost its best bottomland to what the council insists was a freak flood, and planting on the stripped swath has failed two years running. A traveler who asks upstream learns that the next town up was hit the year before this one, and the town above that the year before that. Each blames its own bad luck. Following the pattern up the watershed leads to the place where the ooze first arrived. Following it down shows which town will be hit in the next flood.

*The slack-water hunt.* A floodplain lord has finally been convinced that the ooze is real, and he wants it killed before the snowmelt brings the next high water. The hunters must find it in the slack reaches of the draining flood and cross drowned ground to reach it while it is slow enough to fight. He can offer boats and local watermen who know the channels. If the river rises first, the chance is gone for a year. By then the ooze will have moved down a basin and split, so someone else will have twice as many to deal with.

*The salted ground.* A desperate tenant family has taken on a stripped swath, three seasons fallow, because it was the only land they could afford. They have started planting it without knowing why it was cheap. Someone who understands what poisoned it has to decide whether to warn them that the field will fail for years yet, teach them the long work of liming it back, or stay quiet. Meanwhile the slack water downstream is draining, and the ooze that made the swath is already moving toward the good bottomland of the next valley.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / SLOT. The cross-biome CR8 ooze keystone (batch slot 1), role artillery. The "wide-ranging thing that travels and grows" brief is answered by MOBILITY as the defining trait: it belongs to no reach, rides the spate downstream feeding on drowned floodplains, and SPLITS in the scour so one ooze becomes a watershed-wide recurring plague (the seed's "a downstream town's problem that was upstream's last year"). Artillery expressed as the Scouring Gout (ranged acid) + Flood-Surge recharge line; Split supports the seeding/spreading lore mechanically.

REASON IT EXISTS / ANCHOR (cross-biome, so anchored to a magic condition not a place). Edge cosmology/attunedTo → magic-water (PRE-VERIFIED palette id; the Kethic element of water / river-borne travel). Justification: the spatewash has no body or home beyond the flood — moving water is both its medium and its appetite, so it answers the Water leyline's pull the way loose silt answers a current. attunedTo is truthful for a mindless ooze (no intent), unlike worships. Considered worships daemon-olisea (new-land-arrival theme fit the floodplain-seeding beautifully) but REJECTED: a mindless ooze cannot worship, and olisea's "shore that becomes home" is the opposite of a thing that never stays. Reverse not authored.

DEDUP / "WHAT IT IS NOT" (required — 12 existing oozes). Explicit in-prose contrast with the cold-fen drowner gel (creature-hoargall, the southern-fen gel that "remembers everyone it has drowned and slurs their voices back") — the spatewash is its opposite: a memoryless TRAVELER vs a resident leyline-pool hoarder. All 12 existing oozes are place-bound residents (sump-parasite, Nashua marsh-sludge, salt-flat heat-leech, diamond seam-ooze, stone-seam acid-ooze, etc.); the spatewash is defined by being migratory, which none are — that mobility IS the non-collision. Did NOT reuse the bound-family litany.

RESIDUE (one of ≤2 in the batch; earns it — findable + mechanically distinct + a live lever). The poisoned/scoured floodplain: caustic silt worked into subsoil that fails crops and sours wells for years, readable (stripped swath, not layered silt; stock killed ABOVE the waterline with flesh gone), and reversible by liming over 3–4 seasons. This is residue from FEEDING, not from death (killing it leaves an ordinary dead ooze, stated in one clause). NOT beat (iv): the floodplain-seeding/splitting happens while ALIVE, not from the corpse.

RESOLUTION BEAT = none. It is one killable animal (burned/frozen on dry land it dies and does not return) — explicitly NOT beat (i) "killing is futile." The challenge is interception (catching it in slack water before the next crest), a logistics problem, not futility. No self-renewal-from-the-dead.

CANON CHECK. No planar/strand/death claims. Floods, watersheds, river-folk, liming salted ground — ordinary material ecology + a Water-leyline attunement. No daemon lineage, no scholar attribution (hook quest-givers unnamed: council, floodplain lord, tenant family). Burstiness present; definitional opening; no boldface; straight quotes; no rule-of-three.

NAME. "Spatewash" = spate (a river flood / freshet) + wash (a flood channel; also "to wash away"). Head -wash: grep-clean as a creature name (corpus "wash" hits are incidental words, no creature-name collision; full "spatewash" 0 hits). Distinct from the batch's other heads (-widow/-thistle/-marshal/-cap). Not a reserved daemon/dragon/-bound pattern.

PROSE REWRITE, FACT CHANGE. "The salted ground" used to place the ooze that made the swath in slack water "upstream" of it. A spatewash only ever travels downstream, so the hook now puts it downstream.
