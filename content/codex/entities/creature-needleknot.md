---
id: "creature-needleknot"
name: "Needleknot"
entityType: creature
blurb: "A rolling knot of vine and white mycelium that scents a single living target and guides it toward the softest fall of the forest floor."
tags: ["creature", "forest", "plant", "fungal", "controller", "mobile-lure", "gaeic"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "its lure works through the same old ground-song register, but by wrong-growth and scent rather than voice" }
  - { rel: culture, kind: originatedIn, target: "165", note: "observed on the Goldwood interior floor and in abandoned logging seams where fallen bark holds rot for long winters" }
role: controller
statblocks:
  - { id: needleknot-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
A needleknot is a rolling knuckle of vine and pale fungal tissue that rolls itself into a temporary root-ball when it chooses, then sends a smell like bruised fruit and milk-sweet bark down a corridor.

### The lure that never speaks
What lures is scent and pressure, not sound. A needleknot can drop a knot from a limb and lie still for hours, then unroll a hidden thread of rhizome to set down a path and pull one creature toward it. The lure works best on hunger and heat.

Its prey is usually wrong and easy. Travelers who push through low light or chase a dropped animal hear the smell as familiar. They step from hard wood to hollow rot and keep stepping because the knot keeps presenting a safe handhold at shoulder height. By the time they look down, the needleknot has already moved its body to a second knot.

What the creature does is shape motion without ever needing to outpace it. The wrong-step line is where the forest has already broken. A needleknot tends the break.

### Who it helps and who it hurts
Most places where a needleknot is active are already under pressure. In some Goldwood gullies it sits above old snag lines; a careless rider follows the bait and gives the old deadfall room to roll. In parts of Promisewood close to training corridors, it lines an ambush for fangfern and guardwale, then drops away before the strike.

The danger spreads: a dead animal drawn into one line feeds the fungus forward. When one line fails, nearby camps report losses by the next moon because the knotbed has already moved and the cycle continues.

### Hooks
*The smell that meant safety.* A caravan guide in Goldwood insists a certain sweet smell means safe footing. Three packs have now used it and lost two beasts in the same week. The needleknot is using scent to draw prey into a line where mirkmoss feeds and fangfern hunts.

*The wrong knot.* An apprentice druid mapped a loop called the "safe line" and sold it to two scouting houses. The loop only works on moonless nights because light confuses the knot's timing. In sunlight the creature never drops the second anchor. Who owns the map now is an immediate dispute, because a night-map kills by day if it is followed without care.

*The old logging road.* A logging foreman wants all undergrowth cut and the needleknot ignored. If every line is opened at once, the knotbed count drops for a season and then the carrion pressure moves into the camp kitchens. The safer answer is a narrow burn of the exact line, not the full clear-cut the forester asked for.

<!-- author-notes -->
GM answer / mystery:
- The “what is it doing?” mystery is fully answered: it lures by scent and cordage, then withdraws to a second knot, using terrain breaks for staged ambushes.
- The creature does not possess social mind control. It does not read names. Its pull is a repeated biological trigger.

Canon-coherence:
- `cosmology/attunedTo -> magic-gaeic-melodies` remains in-canon; this is the same ecological register as other Gaeic forest organisms.
- `culture/originatedIn -> 165` is valid and constrained to known Goldwood forest types.
- No daemon edge, no plane edge, no undeath claim.

Dedup / what-it-is-not:
- Not Echomoss: no names, no voice-lure, no mind-route.
- Not Loamheave: no herd-navigation instinct and no blind drift.
- Not a mobile ape or insect: this is a mobile plant knot with fungal cordage and no language-like behavior.

Food web:
- Lures prey into cloudslick pod corridors and toward guardwale patrol lanes.
- Leaves weak knotbeds that let mirkmoss convert fresh remains quickly.
- Its lines in old rot corridors are watched by Heartwode-range predators as a practical warning, because repeated lures mean repeated kills in one line.

Edge summary:
- `magic-gaeic-melodies` and `165` only. One direction.

Resolution / balance:
- CR1 controller role set deliberately for live-control behavior, low direct damage.
- One anchor line: two knot actions + one lure pulse keep it tactically relevant without making it the hard close.