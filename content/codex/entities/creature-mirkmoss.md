---
id: "creature-mirkmoss"
name: "Mirkmoss"
entityType: creature
blurb: "A black-green patch that blooms on fresh death, consuming the initial decay before moving on."
banner: https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/creature-mirkmoss/banner.webp
tags: ["creature", "forest", "fungal", "plant", "forest-decomposer", "decomposer", "minion"]
weight: footnote
atmosphere: nature
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "it converts the oldest forest creation-echo into growth only where dead matter has already crossed the threshold" }
  - { rel: culture, kind: originatedIn, target: "298", note: "reported from Promisewood's deeper, managed edge where old logging roads drop heavy leaf rot into soft soil" }
role: minion
statblocks:
  - { id: mirkmoss-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.5 }
review:
  aiWritten: false
  action: keep
---
A mirkmoss is a black-green patch of fungal cordage that blooms when a thing has already begun to fail and the ground is still warm from it. It does not hunt. It does not stalk. It waits for the chemistry of death to start and then turns that beginning into a knotbed that holds and spreads.

### The chemistry that feeds it
In older forests, a fresh carcass does not disappear at once. The wound leaks and the flies come, and the mirkmoss takes those first hours and consumes what it can reach. It feeds on bark and root matter while the smell is strongest, then drops a fresh powder of spores over the path when the carcass no longer feeds it.

A mirkmoss is not an Echomoss. An Echomoss reads a living person and calls them inward. A mirkmoss neither reads nor calls—it only blooms on matter already dead, and when the carrion is consumed, the knotbed collapses.

The first body it touches is the one everyone notices, and that is why people blame the mirkmoss for the death itself. In truth, it is a scavenger of death already done. A fangfern hunter that has fed there leaves behind only stripped bone. The needleknot lure works best where the mirkmoss has already opened a fed path.

What the ground shows you is what matters: a mirkmoss knot appears only where the forest floor has already begun to fail. It is a decomposition engine, no more and no less, working the rot-cycle at the smallest scale where a knotbed is still visible to travelers.

### Hooks
*The one thing the trackers forgot.* A druiding party in Promisewood returned with a clear map of the path and one missing point: two riders vanished near a place where the deer trail narrowed against a ridge. A log-hill scout found a perfect mirkmoss knot bed over the old drag-splats. What they missed was the predator they were watching; the carcass was already consumed by the time they returned. If the party wants a reliable route through rot-marked lands, they need to scrap each knotbed clean with salt and ash before the next body falls nearby.

*The logging cutline.* A timber hand blamed the mirkmoss on bad luck after three horses died from fever after skidding near the same clearing. The knotbed did not infect them. The horse went down in the first cut and rotted in place, then the fungi turned it quickly enough that only one hoofprint remained by dawn. The workers want a clean answer they can sell to patrons, and one answer is simple: no cut line in a rot pocket where mirkmoss already rises with the first bleed of flesh, whether from tool strike or predator.

*The knot trade.* A ritualist in Pathanul claims the mirkmoss can be turned into a paste that keeps old tools from rusting for one season, and the nearest market town is paying for it. The paste works for a while because it is still full of active enzymes, and that only matters while the old matter is still warm. When the paste is mixed wrong, it wakes in the marrow pit and grows the next knot where blood was spilled. The money is real, but every buyer now expects a fresh kill to fuel it.

<!-- author-notes -->
GM answers / mystery:
- The creature is a decomposition link, not a hunter. It does not set a trap, call anyone, or move with intent. It appears on recent deaths and may create one visible knotbed plus one wave of spores.
- The living-cause question is answered as process, not fate: mirkmoss needs dead organic matter, existing fungal mycelium, and warm moisture. None of those are unusual in deep forest floors, which makes the creature common and easy to miss.

Canon-coherence:
- Edge: `cosmology/attunedTo -> magic-gaeic-melodies` is valid, and the mechanics are ecological.
- Habitat: `culture/originatedIn -> 298` is valid and matches a forest with dense floor rot and sustained game movement.
- No daemon, no plane edge, no forbidden death-strand claims.

Dedup / what-it-is-not:
- Not Echomoss: Echomoss moves and reads names from living grief. Mirkmoss never reads anything alive and never moves on its own.
- Not Snagheap: Snagheap animates deadfall and can move whole through the wood. Mirkmoss is static beyond its knots and never rises as a block of wood.
- Not Loamheave: Loamheave is a grazer tuned to earth-song pull. Mirkmoss is a fungus at the carcass site.

Food web:
- Consumes the remains left by fangfern hunts and occasional misses by cloudslick pod bursts.
- Provides active knotbeds for needleknot to anchor lure routes and for guardwale to patrol.
- Signals where carrion pressure is high enough that Heartwode-saturated ridges and other large movers can be crossed with caution.

Edge summary:
- `magic-gaeic-melodies` and `298` only. One direction each; reverse is not authored.

Difficulty / stat decisions:
- CR 0.5 chosen because it is a low-tier decomposition hazard with a small stat envelope.
- 1d6+1 melee bite and `Recharge 6` burst stay in the minion lane and keep this creature as nuisance feed in the ecosystem.
- No skills or saves added to avoid lint ambiguity and keep the block clean: only passive Perception when not needed.
