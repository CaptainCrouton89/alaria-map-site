---
id: "creature-mournbrack"
name: "Mournbrack"
entityType: creature
blurb: "A memory-eating lurker of the Forgotten Sea that hangs like brackish dusk until a mind swims close."
tags: ["creature", "ocean", "aberration", "lurker", "memory"]
weight: major
atmosphere: cursed
relations:
  - { rel: culture, kind: originatedIn, target: "749", note: "claimed by the Forgotten Sea's old memory-loss reputation; it feeds on living recollection around the routes near Pii" }
role: lurker
statblocks:
  - { id: mournbrack-dnd5e-standard, system: dnd5e, label: "Standard", cr: 9 }
review:
  aiWritten: false
  action: keep
---
A mournbrack is a mid-water aberration that eats the memories a living mind uses to find its way home. It hangs in the Forgotten Sea as a stain of brackish dusk, too thin for a body and too dark for clean water, with tendrils that trail upward like drowned hair. Fish pass through it and come out startled. People come out missing the last safe direction.

### How it hunts
The mournbrack waits where routes repeat. The water around Pii is calm enough for merchants to trust their charts, and trust is what the creature fattens on. It lets a ship pass once. On the return it rises beneath the hull, touches a dreamer through the boards, and eats the memory of the reef-mark and the order of turns through the current. The ship still has maps. The crew still has eyes. The person who knew which mark mattered now feels only a grief he cannot place.

A driftglyph (`creature-driftglyph`) nicks one stray memory out of the Psywinds-thick air of Zylogmus. A mournbrack feeds in water and takes navigational memory from living prey, then keeps the victim alive long enough to make the same mistake again. That is the trap. A killed sailor is meat for gallowskua. A living pilot who has forgotten one turn can bring a whole hull back through the same dark patch tomorrow.

### What follows it
Glasspetrels hate mournbrack water. They settle too early, wings flat, and refuse to rise until the stain has sunk again. Needlekelp benefits from the wrecks, because lost crews bleed near the surface. Gallowskua benefit faster. They have learned to follow a mournbrack at a distance and take the throats of swimmers whose fear has been eaten clean.

The creature has no court. A slackweir (`creature-slackweir`) bends channels, and a hollowbrine (`creature-hollowbrine`) chills hollows. A sunkite (`creature-sunkite`) grazes the sky-trade far above this water. Those distinctions matter to anyone hired to clear a route, because the countermeasure is memory discipline. A pilot crossing mournbrack water speaks each mark aloud to a second pilot, who speaks it back. If both voices falter on the same mark, the ship turns around before anyone argues.

### What it leaves behind
A slain mournbrack collapses into a palm-sized knot of dark cartilage called a brackseed. The seed holds the last few memories it ate as salt-smelling flashes: a reef seen at dusk, a child's voice from a pier, the exact shape of a murderer's hand on the rail. It dissolves in fresh water within an hour. Kept in seawater, it can be pressed to a sleeper's tongue and made to show one stolen memory as a dream.

That makes every brackseed evidence and contraband. Families of the lost and merchant houses fight over them for different griefs: last moments and proof of sabotage. The Verucan prefer them burned in dry salt, since a sea that stays forgotten is easier to govern than a sea whose monsters give testimony.

### Hooks
*The remembered reef.* A pilot accused of wrecking a convoy insists the route vanished from his mind. A brackseed taken from a slain mournbrack contains the missing reef-mark, plus a glimpse of the person who paid to have the convoy pass that water at dusk.

*The captain with two maps.* A captain crossing the Forgotten Sea now keeps a spoken map in a second pilot's memory, and someone on board has begun altering one version so the two disagree exactly where the mournbrack feeds. The creature is real. The betrayal aboard is using it as cover.

*The seed market.* Brackseeds have begun appearing in Doga as dream-evidence, and three families are bidding for the same seed because each claims the memory inside belongs to their dead. The seed will dissolve soon. The truth inside is one memory, and it will not satisfy all three.

<!-- author-notes -->
GM answers:

WHAT IT IS — C5 mid-water lurker, CR 9, aberration, major weight. It is the batch's memory-eater and high-CR threat. Live levers: route sabotage, recovered brackseed memories as evidence, and double-pilot memory discipline as a countermeasure.

CANON COHERENCE — edge to The Forgotten Sea `749`, verified in wave13-canon-ids. The memory theme is local and Material, tied to the place's name and old chart reputation. It does not touch Celestia's true-name/spirit mechanic, and it does not invent a void plane. Memories here are living recollections and recent navigation, not the death-strand itself. No daemon-lineage claim.

GM ANSWERS TO HOOK MYSTERIES — The convoy was sent through mournbrack water by a rival house agent who knew the pilot would lose the reef-mark. The two-map captain has a first mate altering the spoken-map version after being bribed in Doga. The disputed brackseed contains the memory of a murdered deckhand whose last sight implicates one family and clears another.

DEDUP / WHAT IT IS NOT — Distinct from `creature-driftglyph`: driftglyphs are tiny Psywinds-attuned motes that graze one memory in Zylogmus; mournbrack is a large Material-ocean lurker that removes route-memory and uses living prey as repeat bait. Distinct from `creature-choirabyss`: no court, no pressure-song leadership, no Slumber Deep. Distinct from `creature-hollowbrine`: it hangs in open mid-water and eats memory, not heat from cavities. Distinct from `creature-slackweir`: it does not control water or ground ships directly. Distinct from `creature-sunkite`: no Astral stone, no sky-trade grazing.

FOOD WEB — preys on pilots/swimmers and disorients glasspetrels; its wrecks feed needlekelp and gallowskua. Existing fauna ids named in public prose: `creature-driftglyph`, `creature-slackweir`, `creature-hollowbrine`, `creature-sunkite`.

RESOLUTION BEAT — Uses the batch's only death-residue/live-remnant section. It is not corpse-seeds-next; the brackseed is evidence containing stolen memories, not reproduction. No killing-is-futile, no disgorged catch, no rescue-clock.

EDGE — `culture/originatedIn` → `749` The Forgotten Sea. One direction only; target verified in canon-ids.

NAME / HEAD — Mournbrack locks head `-brack`; grep-confirmed zero existing creature name-line uses. Mourn names stolen grief and last memories; brack names the dusky brine-stain shape.

VOICE — Public prose has no boldface, no scholar hedge, straight quotes only, sentence-case headers, hooks with italic titles, and no banned "not X but Y" construction.
