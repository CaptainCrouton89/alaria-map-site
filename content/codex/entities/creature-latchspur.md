---
id: "creature-latchspur"
name: "Latchspur"
entityType: creature
blurb: "An Elder Wilds louse-parasite that rides large game deep into the wood, keeps its host alive on purpose, and answers grooming with barbed egg-spurs."
tags: ["creature", "parasite", "forest", "elder-wilds"]
weight: minor
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "1806", note: "endemic to the Elder Wilds understory; it spreads only as far as the rainforest's large game will carry it, which is as far as the wood opens a path" }
role: skirmisher
statblocks:
  - { id: latchspur-dnd5e, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
A latchspur is a parasite that has worked out it is better off if you live. It is a flat, barbed, dog-sized slab of the Elder Wilds understory, all hooks and patience, and its whole life is spent boarding something large and warm and riding it deep into the rainforest while it feeds slow and lays its eggs slower. It takes care never to take too much, because a host that drops is a host that strands it, and the latchspur is in the business of going places. The barbs are for staying aboard, and for the one bad day when something tries to pull it off.

### Riding the wilds

The latchspur waits low on the barbed underbrush of the deep wood and hooks onto whatever blunders past, a boar, a forest giant's flank, an unlucky traveler, and once it is on it goes where the host cannot reach, the back of the shoulder, the nape, the spine. There it settles in and feeds, sublethally and without hurry, and over the days it works barbed spurs into the host's hide that carry its eggs down under the skin to incubate. The host walks on, carrying the next generation into new country, which is exactly the point. A latchspur spreads no faster and no farther than the wood's big game will carry it, which is why it has never left the Elder Wilds, and why a season when the wood crowds its game onto a few open trails is a season the latchspurs board in numbers no one has seen before.

This is the thing that sets it apart from the Wildwood's stagtick, which a careless traveler will mistake it for. The stagtick is a seed that rides to kill: it drinks its host down, and when the host dies it sprouts a sapling from the wound and the next clutch comes off that. The latchspur wants the opposite. A dead host is a failure to it, a thing that roots in place and rots with the parasite still aboard, so it never feeds enough to fell what carries it. The stagtick plants its victims. The latchspur keeps them walking. And where a stagtick latches and drains, a latchspur that feels a hand or a beak go for it flicks a hard volley of its barbed spurs into whatever is reaching, lodges its eggs in the new flesh as a bonus, and is already scrabbling to the host's far side before the groomer has stopped swearing.

### Hooks

*The game that rides too deep.* An Elder Wilds hunter finds every animal he takes this season carrying latchspurs, and carrying them on game that has wandered far deeper into the wood than it ever should, as if something is herding the big animals down a few narrow trails where the parasites lie thickest. The latchspurs are only the symptom he can see. What is moving the game is the question worth following, and it leads upslope toward whatever is opening and closing the paths of the deep wood.

*The festering team.* A caravan that cut through the Elder Wilds margin comes out with its draft-beasts boarded, the barbed spurs worked deep and the wounds going hot, and the animals failing from the festering wounds around the spurs. Pulling the spurs is grim, slow work, each one barbed to tear coming out, and leaving them means losing the team a mile from anywhere, and the eggs already under the hide mean the job is not done when the visible parasites are gone.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. A CR1 parasite, role: skirmisher, weight minor, aimed at the THIN parasite + prey-base/vermin niche (and it fills the batch's required CR≤1 low-end slot). An ARTHROPOD louse-parasite (deliberately NOT a seed/plant), whose distinct lever is host-preservation: it disperses by keeping its host alive and walking, and defends with a thrown barbed-egg-spur volley (hit-and-run = skirmisher, not a sit-and-drain lurker). Tight, minor-weight entry (two short body sections, two hooks) per the length-by-weight rule.

REASON IT EXISTS HERE. Elder Wilds (id 1806, verified — "one of the oldest, least-tamed ancient rainforests"). Its spread is self-limited to the range of the wood's large game, which is why it is endemic. Edge culture/originatedIn → "1806" (verified numeric place id), the truest edge for a footnote/minor endemic parasite with no cosmological binding. Reverse not authored. NO daemon/strand/death claim.

DEDUP (REQUIRED in-body — the near-neighbor). creature-stagtick.md is a Wildwood seed-tick that rides forest grazers, KILLS them, and sprouts a sapling from the kill (skirmisher CR1). The latchspur is the explicit OPPOSITE and the body says so by mechanism: an animal not a seed; it keeps the host ALIVE (a dead host strands it); it plants nothing; and its signature move is a defensive spur-volley, not a sit-and-drain latch. Different biome (Elder Wilds vs Wildwood), different lever (disperse-on-the-living vs kill-and-plant). This is the mandated "what it is NOT" contrast, in the second body section. Also distinct from corpse-cloud (swarm on the dead) and eelapede (giant swamp centipede) — far enough not to need in-body mention.

FOOD WEB. The latchspur rides the large game that the batch's Heartwode (this batch, also Elder Wilds) concentrates onto its open paths by water-rationing — hook 1 is exactly that cross-link ("something is herding the big animals down a few narrow trails," "leads upslope toward whatever is opening and closing the paths"), pointing at the Heartwode without naming it, so the two Elder Wilds entries interlock as required for a shared-biome cluster.

RESOLUTION / BEAT. Beat = NONE. The resolution is mundane and grim (pull the barbed spurs, treat the festering, the eggs are the real job) — a gardener's/veterinarian's answer, not a creature self-renewing. NO death-residue section (minor weight forbids it anyway).

VOICE. No boldface, straight quotes, definitional opening ("A latchspur is a parasite that has worked out it is better off if you live"), burstiness, no rule-of-three, no scholar attribution (hunter / caravan unnamed). Short skeleton (open → one body section with the stagtick contrast → 2 hooks), deliberately the briefest of the five.

ROLE/STATBLOCK. latchspur-dnd5e.yaml CR1 skirmisher. Small beast. Host-Keeper trait (the anti-stagtick lever — never reduces a host below 1 hp), Nimble Escape, Cling. Latching Bite (attach + ongoing barb damage), Spur Volley (the ranged egg-spur defense, DC 11 to remove), Spring Free (skirmisher detach-and-relocate bonus action). HP 28 / 5d6+10. +5 = DEX3+PB2 (PB +2 holds across CR 0–4). Flat HP 10 = conMod2·5 dice. statlint target 0w.
