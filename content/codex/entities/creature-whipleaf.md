---
id: "creature-whipleaf"
name: "Whipleaf"
entityType: creature
blurb: "A swarm of animate whip-vine tendrils in the Grera canopy that lashes a passing climber and recoils out of reach before a blade can answer."
tags: ["creature", "swarm", "plant", "forest", "skirmisher"]
weight: minor
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "3540", note: "endemic to Iyaklomori Grera's old-growth canopy, where the tree-bound ecology gives it an unbroken road through the branches" }
role: skirmisher
statblocks:
  - { id: whipleaf-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
A whipleaf is a loose swarm of vine-tendrils that hunts as one animal without a body you can kill. Each tendril is a length of barbed canopy-vine no thicker than a finger, and a few hundred of them drifting together through the high branches of Iyaklomori Grera make a thing that strips small prey off the boughs and is gone before the bough stops swaying.

### How it hunts
It feeds on what the canopy carries: roosting birds, tree-frogs, the climbing rodents, and the egg-clutches other things tend. A whipleaf does not close and grapple the way a constrictor does. It lashes, takes what the lash tears loose, and recoils through the branches on the recoil of its own stroke, so that a climber who has just been opened across the shoulder looks up to find nothing within reach and the swarm already three trees over. Hack at it and the blade parts a curtain of vine that closes behind the stroke; the swarm loses a handful of tendrils and does not appear to notice. Its only real enemy is the ground. A whipleaf driven down out of the canopy onto open earth is slow, exposed, and quickly taken apart, which is why the Grera's tree-bound predators that can force one to drop have the eating of it, and why the swarm will abandon a meal rather than be made to come down for it. The tendrils it sheds in a season of hunting fall to the floor and rot, feeding the leaf-mould oozes and the litter below — the swarm is a hunter at the top of the canopy and a supplier to the bottom of the wood at once.

### Hooks
*The roost that emptied.* A clan of Illronese poachers has taken canopy-bird down from the outermost trees of the Grera for generations. The treaty forbids elves to take anything from the forest. Elven law does not punish them for it, but the fae do, so the poachers never step under the trees. They stand outside the treeline and use long hooked poles to pull nests from the branches that overhang it. Now the roosts are stripped and silent, and the income from the down is gone with the birds. A whipleaf has moved into the reach and is eating the colony faster than it breeds. The clan wants it dealt with quietly. That means going under the trees, which they have never dared to do. The whipleaf has to be driven down to the ground where it can be killed, and that means working out what already on the forest floor a whipleaf is afraid of.

*The climb you cannot make.* A surveyor needs a particular Anchor-marked tree at the Grera's heart read from its crown, and every route up passes through a stretch of canopy a local guide flatly refuses, because a whipleaf hunts it and a climber on a rope is exactly the slow, committed target the swarm opens first. Going up means clearing the swarm or finding the one season it has gone quiet to breed.

<!-- author-notes -->
WHAT IT IS / NICHE. A CR1 skirmisher swarm of animate plant-tendrils, filling the THIN subterranean/vermin/insectoid/SWARM row (method §3) and the THIN pure-canopy ecology gap. Hit-and-run by design: the statblock pairs a 10-ft Lashes attack with a Whip and Withdraw bonus action (move 20 ft through canopy, no opportunity attacks) — the mechanical signature of a skirmisher, not a brute-grappler. Swarm trait + b/p/s resistance + the standard swarm condition-immunity set, climb 40 (its road is the branches).

WHY HERE / FOOD WEB. Iyaklomori Grera (id 3540, wilderness — "old-growth, tree-bound ecology," verified byId), whose unbroken canopy gives a tendril-swarm a continuous road no ground-bound predator can follow. The ecological logic is fully closed: it EATS small canopy life (roosting birds, tree-frogs, climbing rodents, egg-clutches); it is EATEN BY the Grera's tree-bound predators that can force it to drop to open ground (its one vulnerability — slow and exposed off the branches); it DOES-to-people (ruins the poachers who take canopy-bird down, opens roped climbers); people-DO-back (drive it down to kill it). Cross-link to the batch: the tendrils it sheds rot on the forest floor and feed the leaf-mould oozes (the mulchsop, this batch) and the litter below — the swarm supplies the decomposer base it sits above. Anchor-marked tree referenced (Anchor Trees, creature-anchor-trees.md, canon old-growth feature).

EDGE (one only, one direction; reverse computes): culture/originatedIn → 3540 (Iyaklomori Grera). Target verified in compiled.json byId (wilderness/place — a valid originatedIn target). Default endemic edge per the seed. No daemon, no cosmology claim.

DEDUP. "Whipleaf" slug + name grep-clean across content/codex/entities/. Naming head "-leaf" — not a reserved head, the only "-leaf" coinage in the batch. No existing tendril/vine-swarm creature to collide with; distinct from the canopy ambush-mimic limbsnare (this batch) — the whipleaf is a mobile swarm that lashes and flees, the limbsnare a single sessile drop-ambusher; they are different forests (Grera vs Forest of Avarice) and different hunting modes, noted so the two canopy entries don't read as one.

BEAT = none. RESIDUE = none (minor weight; its shed-tendril rot is one ecological clause, not a titled section). VOICE: definitional opener ("hunts as one animal without a body you can kill"), straight quotes, no boldface, no rule-of-three, burstiness. Two hooks (lean, matching minor weight), quest-givers unnamed. STATBLOCK: whipleaf-dnd5e-standard, CR1, role skirmisher. SRD swarm chassis reflavored. hp 22 = 5d8 (CON 11 → flat 0); AC 13 (DEX +3); +5 Lashes (DEX+3 +PB2); 4d4 / 2d4-at-half; passive 13 (10 + perception 3). statlint target 0w.

- The trapping clan are poachers, because the treaty in iyaklomori-grera forbids elves to harvest there.
