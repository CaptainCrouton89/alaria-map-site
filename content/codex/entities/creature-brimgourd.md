---
id: "creature-brimgourd"
name: "Brimgourd"
entityType: creature
blurb: "A giant cactus whose deep pulp draws up the water that fills Esedin Lake. Kill it and the oasis Dustforge depends on sinks within days."
tags: ["creature", "desert", "plant", "megafauna", "brute"]
weight: standard
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "3684", note: "the great cereus rooted into the Esedin Lake aquifer at Dustforge; its pulp regulates the seep that keeps the oasis on the surface, making it the literal water-table of the city-state" }
role: brute
statblocks:
  - { id: brimgourd-dnd5e, system: dnd5e, label: "Standard", cr: 9 }
review:
  aiWritten: false
  action: keep
---
A brimgourd is a giant cereus, a columnar cactus, that keeps an oasis supplied with water. The one at Dustforge keeps Esedin Lake full. Its trunk is as tall as a watchtower, fluted, covered in spines and swollen with stored water. Its taproot goes deeper than any well in the city, into the aquifer under the lake. The pulp deep in the plant draws that water up, and it seeps out through the roots into the lake. Without the brimgourd the water would stay locked in the rock. Dustforge was built on the shore of Esedin Lake, and its people have only slowly come to understand that the lake depends on the plant.

### The water in the trunk

The trunk holds tonnes of clean, cool water in a spongy core. A careful cut yields a few gallons. A deep wound spills the store and weakens the plant's draw on the aquifer, so less water reaches the lake. In a bad drought people are sorely tempted to cut anyway, and the brimgourd has nearly been killed that way more than once. The desert peoples who understand the plant treat tapping it as theft from everyone who drinks from the oasis.

The brimgourd is slow and stupid, and it is rooted in place, so it only fights what comes within reach. Its rind is thick and its limbs are as heavy as roof beams. It swings them at anything that climbs up to cut the trunk, and the spines along them open skin to the bone. If it can wrap a limb around an attacker, it crushes them against its side. When it is badly pressed it flexes the whole trunk and shoots a sheet of spines across everything in front of it.

### If it dies

Fire is the surest way to kill a brimgourd, because it heals other wounds quickly and cannot heal while it burns. Once it is dead, the seep fails. Over a week or so the lake sinks and Dustforge's wells drop. The underground caverns where the city farms its mushrooms go dry from the roof down. A new brimgourd can take root over the drained aquifer, but it needs a human lifetime to reach the deep water, and Dustforge does not have that much water stored.

Everyone with a stake in the city has to plan around the plant. The water-guilds want it watched and left alone. A besieger who learned what it does could threaten to burn it, and that threat would put more pressure on Dustforge than an assault on its walls. There is also always someone who would rather have the water in the trunk now than the oasis later.

Hunters kill a [[creature-cisternback|cisternback]] for the gallons of water in its hump, and the cost is one animal. Killing a brimgourd for its water costs the whole oasis. A [[creature-wellwidow|wellwidow]] hides in an oasis pool and preys on whatever comes to drink, so killing it makes the oasis safer. Killing the brimgourd leaves no pool to drink from.

### Hooks

*The siege lever.* An army is moving on Dustforge, and its spy has worked out what the brimgourd does. The war council is split between storming the walls and burning the plant, which would let thirst open the gates in a week. The city does not know that its enemy knows, and it has never thought to post a guard. Whoever reaches the brimgourd first, to burn it or to protect it, will decide the siege.

*The drought tap.* In a dry year the outer wards of Dustforge are rationing water by the cup. One guild faction is quietly arguing for tapping the brimgourd's trunk now, and the water-keepers refuse. A few deep cuts would supply the city for a season and weaken the seep for a generation. The two sides have begun to argue over who controls the knife. The water-keepers might have allowed one careful cut, and they fear the faction will make a deep one first.

<!-- author-notes -->
GM answer / mystery: none hidden — the lever is explicit (the plant IS the oasis; killing or bleeding it dries Dustforge). Resolution beat = killing-it-makes-things-worse / counterproductive (destroying the creature is the catastrophe, not the cure). This is the ONLY "killing makes it worse" beat in batch C and is distinct from C1's clearing-buys-a-season, C2's rescue-clock, and C4's corpse-seeds-next.

Canon coherence: originatedIn 3684 (Dustforge, verified content/codex/entities/dustforge.md). Dustforge canon (from the entity): a city-state in SW Luquihn, on the shore of Esedin Lake, "a large oasis fed by underground aquifers," largely underground, with cavern mushroom-farms "fed by the moisture seeping from Esedin Lake." The brimgourd is authored as the regulator of exactly that aquifer-to-surface seep — it adds a creature WITHOUT contradicting the canon (the lake is still aquifer-fed; the brimgourd governs how much of the aquifer reaches the surface). No cosmological/planar/strand/magic claim; a mundane (if huge) megafaunal succulent. originatedIn validly targets a place.

Dedup vs extant: the brief's anti-clone is the cisternback (existing desert water-hoarder). Split IN PROSE by positive contrast: cisternback is a MOBILE HERD GRAZER that carries water in a back-hump and whose felling is a WINDFALL (one animal's water); the brimgourd is a ROOTED GIANT PLANT that IS the oasis's water table and whose felling is a CATASTROPHE (the whole oasis). Opposite scale, opposite mobility, opposite consequence-of-killing — the contrast is the entry's point and is stated as a live lever, not a negation-section. Distinct from creature-wellwidow (named: the predator AT the pool vs. the plant that MAKES the pool). No existing creature is an oasis-anchoring water-table organism.

Food-web cross-links (prose, by name, no edge): cisternback (the windfall/catastrophe contrast); wellwidow (the predator-at-the-pool vs. maker-of-the-pool contrast). Megafauna touch satisfied (Huge, tower-tall, ecosystem-keystone) while holding niche=plant.

Edge decision: culture/originatedIn → 3684 (place). One outward edge, one direction, reverse not authored. Chose Dustforge/Esedin (3684) over Benshu's Promise (2652) deliberately: 2652 is already crowded (wellwidow + lureshuck + this batch's slakesap), and anchoring the water-table creature to a CITY-STATE that depends on the oasis maximizes the live lever (a siege/drought decided by the plant). Chose originatedIn over inhabits because the plant grew there from the aquifer over a lifetime and is endemic to that specific water-system — it originated as Esedin's regulator.

Naming head: -gourd (first corpus use; grep-verified 0 prior name-suffix uses; "Brimgourd" 0 collisions). Brim- prefix (full to the brim with water) names the hoard. Distinct from existing "Brimsump" (head -sump) — different head, different name.

Statblock note: CR 9 brute, PB +4. Rooted (walk 0), Rooted Regeneration suppressed by fire (the plant kill-lever and the reason burning it is the only sure kill — ties to the "burn it out" siege hook). Water Table + Living Cistern are the two lore-bearing traits carrying the live lever. fire vulnerability per the standard plant lever. Numbers hand-verified for statlint.
