---
id: "creature-barrowgrind"
name: "Barrowgrind"
entityType: creature
blurb: "A vast shelled aberration that sleeps under void-breach barrows and grinds tomb floors into sinkholes when it wakes."
tags: ["creature", "cave", "megafauna", "aberration", "void"]
weight: major
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "manual-mplrjh9o-1lpps", note: "the largest known animals den in the lower throats of Vaelthyr Hollows, where void-breach stone has been softened by Nilus seepage" }
  - { rel: cosmology, kind: attunedTo, target: "magic-void", note: "its grinding plates grow in Nilus-softened stone and exploit void-weakened seams without becoming a native void elemental" }
role: lurker
statblocks:
  - { id: barrowgrind-dnd5e-standard, system: dnd5e, label: "Standard", cr: 10 }
review:
  aiWritten: false
  action: keep
---
A Barrowgrind is cave-deep megafauna that sleeps under tomb floors until the floor begins to remember it is hollow. Its shell is a long black vault of overlapping plates, too large for most passages and patient enough to make a passage by eating one. The mouth sits underneath. When it wakes, the plates brace against the ceiling, the body hums, and the grinding mouth turns stone, bone, salt, and old mortar into a slow falling meal.

### The animal under the barrow

The lower Vaelthyr Hollows hold the largest ones because the stone there has already been softened by Nilus seepage. A Barrowgrind does not need the void to feed, and it is still a living animal with a hunger, a gut, and a fear of injury. The seepage gives it leverage. Where ordinary bedrock would fight the mouth for years, void-weakened seams powder under the plates, and every powdering opens fresh cracks for Seamcreep, Gravescuttle, and the saltcrawls that follow them.

That makes the Barrowgrind the cave's accidental architect. A sleeping animal becomes a level floor. A waking one becomes a pit. Whole barrow clusters change shape around its meals, with old corridors slumping downward and new chimneys opening where no map placed them. Delvers blame curses because curses are easier to hate than an animal that has been chewing under the foundation for a decade.

### What eats around it

Smaller creatures thrive on the ruin it makes. Gravescuttle swarms flood the edges of a fresh collapse for bone grit and exposed coffin dust. Saltcrawls arrive after them to clean the wet seams. Hushchitin hunt the traffic overhead, using the new ledges as launch points until the ledges fail. Seamcreep grows last, skinning the new cracks and turning the safe way around the collapse into a guided mistake.

The Barrowgrind eats all of them when they come too close. It has no preference for a swarm over a mule or a tomb door. Tremor is the only menu it understands, and every moving thing in the collapse zone is a note played on its table.

### How people survive one

The warning is a millstone hum underfoot. After that comes dust lifting in still air, then hairline cracks racing ahead of the sound. A party that runs straight back the way it came often dies in the first sag, because the floor behind them is already more hollow than the floor ahead. Cave-guides who know the sign run crosswise to the hum, aiming for wall roots and worked pillars, any structure that bites deeper than the burial floor.

Killing a Barrowgrind is possible and rarely useful in the moment it becomes necessary. The body is armored above and mouth-dangerous below. Flooding can drive one down. Iron wedges hammered into the side plates can jam the grind long enough for a retreat. The old Vaelthyr crews prefer bait: a cargo of salt blocks and shattered grave tile, landed by boat and dumped in a side throat, enough vibration and mineral stink to turn the animal away from a route people need more than they need revenge.

### Hooks

*The floor that hums.* A mapped Vaelthyr chamber holding survey gear begins to hum every dusk, and the chalk grid on the floor no longer lines up with the walls by morning. The crew thinks the void-breach is shifting. The Barrowgrind below is widening its bed, and the next survey day will put the whole party over the mouth.

*The chain tremor.* Under Mpehi, the sealed descents to the Chained Caverns have started carrying a low grinding through the stone. The Gattorini cannot open the way without breaking their oldest rule, and they cannot ignore a sound that might be moving toward Bathemiel's chains.

*The bought collapse.* A claimant to a disputed barrow wants proof that the chamber under it is empty before rivals arrive with witnesses. Someone has offered a faster proof: wake the Barrowgrind and let the floor fall. The rival bones, the true grave goods, and everyone standing on the wrong side of the hum will go down together.

<!-- author-notes -->
GM answers:
- The Vaelthyr hum is a Barrowgrind widening its den under the survey floor. The chain tremor is not Bathemiel stirring; the Barrowgrind follows a warm mineral seam and threatens the Chained Caverns from above. The bought-collapse hook is deliberate sabotage using known bait behavior.
- Canon proof: Vaelthyr Hollows id manual-mplrjh9o-1lpps is the assigned major multi-chamber void-breach. magic-void is Nilus, cancellation/absence; Barrowgrind is attuned to void-softened seams but remains living megafauna, not an elemental and not a plane-inhabitant. The Chained Caverns id 3763 hold Bathemiel and sealed descents; I use only distant tremor near the prison, preserving Bathemiel's entry and the Gattorini rule.
- Dedup / what it is NOT: creature-gravewell is a Slumber Deep Force-pressure ambusher that bends weight and leaves press-stones. Barrowgrind is a terrestrial cave megafauna that grinds mineral floors and creates collapses. creature-choirabyss is a psychic abyssal leader with a court; Barrowgrind has animal hunger and no social command. creature-void-walker is contact-unmaking native Nilus; Barrowgrind uses void-softened stone as habitat and has a body, organs, and ordinary death.
- Food web: Barrowgrind creates cracks and collapses that feed Seamcreep, Gravescuttle, and Saltcrawl; it incidentally eats those creatures plus Hushchitin when tremors bring them close. Existing-fauna references by id: distinct from creature-gravewell, creature-choirabyss, creature-void-walker.
- Edges: culture/originatedIn -> manual-mplrjh9o-1lpps (Vaelthyr Hollows) and cosmology/attunedTo -> magic-void, both verified in wave13-canon-ids.md. One direction only.
- Name/head: Barrowgrind uses locked head -grind. Grep of creature name lines found no existing -grind head use; slug and stat id collision checks were clean. Barrow- signals tomb-floor ecology; -grind signals mouth and sound.
- Beat/weight: CR10 lurker megafauna/aberration, major. No death-residue section; no banned resolution beat. Counterplay is reroute, jam, flood, or bait. The entry does not close on a kill-cycle.

CHANGED FACT. The bait is a cargo landed by boat, because the Vaelthyr Hollows are pinned in the open sea and no wagon can reach them.
