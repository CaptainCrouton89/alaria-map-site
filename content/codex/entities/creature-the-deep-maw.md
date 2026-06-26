---
id: "creature-the-deep-maw"
name: "The Deep Maw"
entityType: creature
blurb: "A subterranean megafauna in the deepest Nykthos galleries that drags whole corridors into its jaw-lifted corridor and feeds where light and sound both fail."
tags: ["creature", "cave", "subterranean", "megafauna", "apex"]
weight: major
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "916", note: "the deepest canceled-leyline galleries where the void-touched dark is stable enough for a megafauna predator to hunt without visual input" }
role: brute
statblocks:
  - { id: the-deep-maw-dnd5e-standard, system: dnd5e, label: "Standard", cr: 9 }
review:
  aiWritten: false
  action: keep
---
The Deep Maw is a cavernous predator without eyes and without sound, a brute that moves by pressure and holds whole corridors closed until it chooses to feed.

### What it is and where it lives

The Deep Maw is a solitary apex lurking in the deepest reaches of the Caves of Nykthos, in places where the canceled leyline has left the dark too thick for anything sighted to survive. It is large enough that its body fills the passage shape, and old miners' maps record it as a natural widening of a gallery because it can hold still for seasons.

What it is: a head and a throat that can unhinge to the width of a full corridor, lined with pressure-sensing pits and lined also with teeth that curve inward. It has no tail and no limbs because it does not need them. It waits in a place and the place becomes its body.

### How it ends things

The Deep Maw hunts by staying still and letting prey read the corridor as safe, then closes every path the prey thought it had out. A group that enters one corridor finds the far end is now the creature's throat. A group that tries to reverse finds the other end closed behind them. It swallows what remains by drawing pressure through the gallery itself, a slow drag-and-pull that takes everything down to a place where pressure ends and the void begins.

When it has finished feeding, the corridor is empty again. The bodies do not remain, and the signs of what happened do not remain either. Only the pressure-map changes — all the little vibrations of a live canyon vanish, and what was there is gone into the dark below.

### What it is not

The Unmade is a half-erased remnant left behind by a Nilus negation and dims with every year. The Deep Maw is fully alive and fully conscious, and its whole strategy is to keep witnesses and competition off the map by controlling who survives.

Quakeburrow breaks stone and creates tunnels that remain open to be crossed. The Deep Maw only uses existing tunnels and closes them by blocking both ends with its body.

### Who knows it lives there

The Mez settlements and the Nykthos expeditions have a saying: the deep galleries are the deep galleries and you either come back or you don't. What they mean is the Maw. Not many people report seeing it because most people who reach it do not come back to report. The ones who do come back say the silence was the warning, and then the way out was gone, and then everything else was gone.

It has a territory, and that territory has boundaries. It does not move from the deepest place, and it does not hunt in the upper galleries. Expeditions that stay in the upper dark, in the shallower reached places, are mostly safe. But expeditions that push for the rumored places around old ritual chambers and the Lyzine caches will eventually find the one corridor that closes from both ends and learn why no one goes back from that decision.

### Hooks

*The empty gallery that shouldn't be.* An expedition mapped the deep chambers last season, and the maps showed a clear route to a sealed chamber below. The same route this season opens with no resistance and no wildlife traces — nothing living in or around the approach, and no corpses of things that tried. The people who ask why it is empty are the ones who understand what emptied it.

*The pressure change.* Miners working in mid-deep galleries start noticing the small vibrations they use for depth-sounding are all gone at one level, and that level is moving deeper. The silence is not random: the corridor closes in one place and opens in another, and the map itself changes underfoot.

*The expedition that returned too quickly.* A team goes into the deep galleries with food for ten days. They come back in three days, still fed and still loud, but with blank names for the last two rooms they crossed. One of them, the leader, asks if it is possible to see something in absolute darkness, something that is known only because everything else is gone from the map.

<!-- author-notes -->
GM answers: the Deep Maw is a mega-predator; the encounter turns on whether the party realizes they are already inside its body before it closes. Once that happens, the best response is to find a secondary gap, map pressure, and move toward a side route the Maw left untouched.

CANON PROOF: 916 is explicitly the place where the void-touched dark is present and sight-based predation has failed. A megafauna predator that hunts by pressure sense alone and needs the deepest, darkest galleries to operate is core-consistent with the region's cosmological signature. The creature does not claim void-binding or planar allegiance; it is a biological apex that simply requires the absence of light and sound to hunt.

DEDUP / WHAT IT IS NOT: The Unmade (`creature-the-unmade`) is explicitly excluded by contrast in "What it is not." The Unmade is void-touched and slowly ceasing. The Deep Maw is alive and expanding. Quakeburrow (`creature-quakeburrow`) is excluded because it builds and breaks; the Maw only closes. No other deep megafauna exist in the corpus at CR9 in Nykthos, so the namespace is clean.

ECOLOGICAL LOGIC: the Deep Maw is at the apex of the subterranean food-web I built across this batch. Silt-Mire (`creature-silt-mire`) feeds in corridors where Maw does not go. Blind-Fang (`creature-blind-fang`) uses Maw-emptied galleries as clean hunting grounds and learns the pressure-map the Maw creates. Spore-Fester (`creature-spore-fester`) is too small a threat to attract the Maw's notice. Bore-Creep (`creature-bore-creep`) feeds on scraps. The Maw feeds on all of them indirectly when they cluster in spaces the Maw has already claimed and then abandoned.

EDGE: one outward relation only, culture/originatedIn -> 916. This is a place-level claim in the deepest galleries of Nykthos where the creature concentrates.

NAME / ID / FILES: id creature-the-deep-maw and stat id the-deep-maw-dnd5e-standard are new and collision-checked. No head reuse within batch (the Maw is standalone and not compound-headed).

BEAT: none; no self-renewal, no rescue-clock, no corpse-seeds, no disgorge. The resolution is pure evasion and pressure-mapping, and corpses do not remain.
