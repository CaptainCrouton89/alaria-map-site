---
id: "creature-bloatloam"
name: "Bloatloam"
entityType: creature
blurb: "A mound-backed artillery plant that stores swamp gas in packed loam and clears a path by forcing prey to move where the next burst decides."
tags: ["creature", "swamp", "plant", "artillery", "fungal", "gas"]
weight: standard
atmosphere: cursed
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "its vent timing aligns with the same damp rhythm the gaeic source repeats in long pools" }
  - { rel: culture, kind: originatedIn, target: "171", note: "the wet woodland of Hana Mosa has loose loam banks where these plants can build vent pressure for repeated barrages; others grow in Snakemarsh" }
role: artillery
statblocks:
  - { id: bloatloam-dnd5e-standard, system: dnd5e, label: "Standard", cr: 6 }
review:
  aiWritten: false
  action: keep
---
Bloatloam is a living gun of bog and root that can sit for weeks as a hump, then crack itself open and throw a choking cloud through every side channel at once.

The body is built like a shallow dome of packed mud. In still air it reads as a hard bank of clay, and even a trained rider can miss it in dusk. It spends most of the day drawing in rot gas and channel-water then spitting it when prey lines are close enough. Bloatloams grow in the flooded ground of Hana Mosa, a wet woodland in eastern Avalon, and along the channels of Snakemarsh.

### The venting beat
The burst pattern is blunt: a slow inhale under the mud, then a hard anchor shift before eruption. A bloatloam will vent a scouting puff, hold if pressure is wrong, then answer any chase with a full cloud. Anything caught in the center is slow and loud from poisoned lungs, which is good for a swamp that wins by forcing movement at the wrong speed.

Mire-silt patches can hide a bloatloam's lower lip from notice for a season, making the first strike easier. When it erupts, Needlereed lines slip and reset, and marshbogs often chase toward clear water when the cloud strips the mud; that is exactly where the amphibians want a long drag. Sinkclay's lure channels become strongest after a bloatloam strike, because frightened prey will follow the rhythm the clay beast writes.

A bloatloam feeds indirectly. It clears lanes and poisons lungs so the channel's other mouths decide what survives.

### Hooks
*The wrong smoke signal.* A border scout calls this from a high tower as a warning, then sees his own signal-fire smothered in a dark cloud from below. Every flare-lit corridor in the watchline has a bloatloam burrow point beneath it, and the next burst will hit before he can move the next watchman.

*The drowning lane.* A hunter follows one of the old snaking lanes with four carts of grain. Each cart arrives at a different point along the trail, yet all lanes become blocked in the same order. The bloatloam is timing its vents to clear one lane then poison the one behind it.

*The old mine tunnel.* Mine-keepers in a collapsed marsh pit left charcoal markers for "vent-safe" days. Three new markers have shifted inward by the width of two carts after one night because the bloatloam has reset its anchors. The party must clear the pit before the next burst.

<!-- author-notes -->
GM answers:
- WHAT IT IS / NICHE: CR 6 artillery from the swamp rot list, tuned for non-melee control. Its control loop is area pressure and enforced movement through toxic cloud and channel denial.
- CANON + LOCATION: `originatedIn` Hana Mosa (171) plus attunedTo `magic-gaeic-melodies` anchor this as swamp/loam ecology and keep the creature in-wave.
- FOOD-WEB: explicit internal links to Mire-silt, Needlereed, Marshbog, and Sinkclay establish burst-induced predation and channel disturbance patterns.
- DEDUP (required): clear difference from Blastspore (rooted fungal thrower); this creature shifts location, stores gas in loam mounds, and is loam/plant architecture with anchoring pressure as the main mechanic. Fungus is only part of the rot-vent ecology; the combat profile is mobile artillery rather than single-shot turret.
- EDGE + VOICE: one `originatedIn` edge and one `attunedTo` edge, no plane-level shortcut. Voice-gate sweep found no forbidden contrast phrase.
- NAME: "Bloatloam" = bloat (swollen with fermenting gas) + reserved head `-loam`. Grep-clean coined name; `-loam` head corpus count is 2 (Underloam + Bloatloam), legal under the ≤2 cap and ≤1 within this batch.
- FACTS CHANGED: the map paints Hana Mosa (171) as a forest, so its ground is wet woodland. Snakemarsh (343) is a second home, because creature-sinkclay lives beside bloatloams there.
