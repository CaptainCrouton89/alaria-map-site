---
id: "creature-the-deep-maw"
name: "The Deep Maw"
entityType: creature
blurb: "A huge eyeless predator in the deepest Nykthos galleries, past the reach of light and sound, that closes a corridor at both ends and swallows whatever is inside."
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
The Deep Maw is a huge, eyeless predator that lives in the deepest galleries of the Caves of Nykthos. It makes no sound. It hunts by lying still in a corridor until something walks in, then closing the way out at both ends and swallowing whatever is trapped between them.

### Body and lair

The Deep Maw is mostly a head and a throat, and its jaw can unhinge to the full width of a corridor. The throat is lined with inward-curving teeth and with pits that sense pressure, which is how it follows prey it cannot see. It has no limbs and no tail. Its body is big enough to fill a passage from wall to wall, and it can hold still for seasons at a time. Old miners' maps mark it as a place where the gallery naturally widens.

It lives alone, and nothing in the deep galleries preys on it. The leyline that once ran through Nykthos was canceled, and in the lowest passages the dark that followed is too thick for any animal that depends on sight. The Deep Maw needs only pressure to hunt, so it does well there. It never leaves that territory to hunt in the upper galleries.

### How it hunts

Quakeburrows dig new tunnels through this rock and leave them open behind them. The Deep Maw uses tunnels that already exist. It waits until a group has come far enough into a corridor to think it safe, then blocks both ends with its body. Those who press on find that the far end is now the creature's throat. Those who turn around find the passage behind them closed.

It feeds by drawing pressure through the gallery. The pull is slow, and it drags everything in the corridor down to the depth where the pressure ends and the void begins. Afterward the corridor is open and empty again, with no bodies and no marks of a struggle. The one sign is in the rock. An occupied gallery carries many small vibrations, which miners use to sound its depth, and where the Deep Maw has fed those vibrations are gone.

The Deep Maw is fully conscious, and it takes care over who gets away. Survivors could mark its corridor on a map or draw competitors to it, so it leaves as few as it can.

### What people know of it

Few people have reported seeing the Deep Maw, because most who reach it die there. The Aqueandrekons clans and the Nykthos expeditions share a saying about the place: "The deep galleries are the deep galleries, and you either come back or you don't." The Deep Maw is what they are talking about. The few survivors all describe the same order of events. The corridor went silent first, and then the way out was gone. After that they lost everything else around them.

Expeditions that stay in the shallower galleries are mostly safe from it. The danger is to those that push down toward the old ritual chambers and the packs and gear that lost expeditions are rumored to have left there, because the Deep Maw's corridor lies among them. A party that keeps searching there will eventually walk into it.

The depths of Nykthos also hold the Unmade, a half-erased remnant left by the Nilus working that canceled the leyline. The Unmade grows fainter every year. The Deep Maw is a living animal at full strength.

### Hooks

*The empty gallery that shouldn't be.* Last season an expedition mapped the deep chambers and found a clear route to a sealed chamber below. This season the same route is still open, but nothing lives in it or near it. There are no animal traces and no corpses of anything that tried to get through. The Deep Maw has emptied the route, and the next party to use it needs to work that out before going in.

*The pressure change.* Miners in the mid-deep galleries sound depth by the small vibrations in the rock. At one level those vibrations have all stopped, and the silent level is moving deeper. The silence follows the Deep Maw, which closes a corridor in one place and opens one in another as it goes, so the miners can no longer trust their maps.

*The expedition that returned too quickly.* A team went into the deep galleries with food for ten days and came back in three, well fed and talking loudly. None of them can name the last two rooms they crossed. Their leader keeps asking whether a person can see something in absolute darkness, if the only way to know it is there is that everything else has gone from the map.

<!-- author-notes -->
GM answers: the Deep Maw is a mega-predator; the encounter turns on whether the party realizes they are already inside its body before it closes. Once that happens, the best response is to find a secondary gap, map pressure, and move toward a side route the Maw left untouched.

CANON PROOF: 916 is explicitly the place where the void-touched dark is present and sight-based predation has failed. A megafauna predator that hunts by pressure sense alone and needs the deepest, darkest galleries to operate is core-consistent with the region's cosmological signature. The creature does not claim void-binding or planar allegiance; it is a biological apex that simply requires the absence of light and sound to hunt.

DEDUP / WHAT IT IS NOT: The Unmade (`creature-the-unmade`) is explicitly excluded by contrast in "What it is not." The Unmade is void-touched and slowly ceasing. The Deep Maw is alive and expanding. Quakeburrow (`creature-quakeburrow`) is excluded because it builds and breaks; the Maw only closes. No other deep megafauna exist in the corpus at CR9 in Nykthos, so the namespace is clean.

ECOLOGICAL LOGIC: the Deep Maw is at the apex of the subterranean food-web I built across this batch. Silt-Mire (`creature-silt-mire`) feeds in corridors where Maw does not go. Blind-Fang (`creature-blind-fang`) uses Maw-emptied galleries as clean hunting grounds and learns the pressure-map the Maw creates. Spore-Fester (`creature-spore-fester`) is too small a threat to attract the Maw's notice. Bore-Creep (`creature-bore-creep`) feeds on scraps. The Maw feeds on all of them indirectly when they cluster in spaces the Maw has already claimed and then abandoned.

EDGE: one outward relation only, culture/originatedIn -> 916. This is a place-level claim in the deepest galleries of Nykthos where the creature concentrates.

NAME / ID / FILES: id creature-the-deep-maw and stat id the-deep-maw-dnd5e-standard are new and collision-checked. No head reuse within batch (the Maw is standalone and not compound-headed).

BEAT: none; no self-renewal, no rescue-clock, no corpse-seeds, no disgorge. The resolution is pure evasion and pressure-mapping, and corpses do not remain.

PROSE REWRITE: the public section "What it is not" was removed. Its facts moved: the Unmade comparison is under "What people know of it", and the Quakeburrow comparison opens "How it hunts". The dedup reasoning above still holds.

FACTS CHANGED. Mez and the Lyzine are on Ve, about 2,760 miles from Nykthos, so the saying now belongs to the Aqueandrekons clans, who keep watch on the caves (caves-of-nykthos), and the Lyzine caches became gear left by lost expeditions. The statblock lost its burrow speed and its Rend (it digs no tunnels and has no limbs), gained Crush, and has Intelligence 8 because it plans who escapes. To fit CR 9 it has 175 hit points (was 229), no resistance to weapon damage, and no legendary actions or Legendary Resistance.
