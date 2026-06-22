---
id: "creature-wreckbarnacle"
name: "Wreckbarnacle"
entityType: creature
blurb: "A fist-sized reef scavenger that locks into armored colonies on Shadowreap wrecks and drags the drowned back under."
tags: ["creature", "aquatic", "scavenger", "soldier", "wreck"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "manual-mph5bnva-jpnni", note: "colonizes wreckage in Shadowreap, where the underwater dark-leyline crossing keeps carrion cold and hard to recover" }
role: soldier
statblocks:
  - { id: creature-wreckbarnacle-dnd5e, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A wreckbarnacle is a scavenger colony that fights like a shield wall. Each animal is small enough to fit in a fisherman's palm, all hook-foot and grinding mouth, but a feeding colony plates itself over drowned timber and dead armor until it becomes one moving mass of shell. In Shadowreap the colonies grow fast. The dark-leyline crossing keeps the lower wrecks lightless and cold, and the wreckbarnacles turn that hidden timber into reefs with teeth.

They feed after the larger hunters finish. Nullcraws leave scraped seams of dissolution in the lowest wrecks; shadowmills drop torn foolgulls and riggers into the water; memorydrains leave fish stunned and drifting in the upper dark. Wreckbarnacles take the remains, lock shell to shell, and make the dead difficult to recover. A diver who tries to pull a body free finds the colony pulling back.

### The living reef
A mature colony has two habits that make it more than carrion. First, it anchors. A wreckbarnacle mass can set itself across a hatch, a cracked hull, or a drowning person's mail and become too heavy for one diver to move. Second, it answers injury as a unit. Break one shell and the nearest dozen clamp harder, sealing the wound with their own bodies while the outer edge crawls toward the warm thing that struck them.

This makes them useful in ugly ways. Shadowreap salvors sometimes seed a claimed wreck with scraps to draw wreckbarnacles onto rival lines, then arrive a week later with hooked scrapers and cold chisels. The practice kills people. It also works, and the wrecks under Shadowreap have started to carry private reefs whose owners will deny they placed them.

### Hooks
*The reef on the bell.* A rescue bell sent down after a wreck has come back coated in living shell, with the trapped sailors still audible beneath it for one tide longer than the charts allow. Cutting the colony free will draw every scavenger in the water to the noise. Waiting will make the bell quiet.

*The seeded claim.* Two salvage crews accuse each other of planting wreckbarnacles on a shared wreck, and both are right: a third claimant seeded the hull, then lured a nullcraw underneath it to erase the marks that would prove ownership. The wreck now holds the legal proof and the thing that has begun eating proof as a habit.

<!-- author-notes -->
GM answer: the rescue-bell sailors are alive at hook start because the wreckbarnacle colony sealed the bell's cracks while anchoring it. The live lever is a rescue clock, this batch's only rescue-clock beat.

Canon-coherence proof: Shadowreap id manual-mph5bnva-jpnni is the assigned Batch F anchor. Its only established facts in the control docs are wrecking dark and an underwater dark-leyline crossing. I use that as local darkness/cold/shipwreck ecology, and I do not name a dark magic id or make darkstone here. Darkstone Caves id 406 remains the sole known darkstone source.

Dedup / what it is NOT: vs hollowbrine, the wreckbarnacle is a shell-armored scavenger colony that anchors bodies and hatches; it does not mimic water, leech warmth, or fill cavities as an ooze. Vs slackweir, it can make wreck recovery deadly, but it does not move currents or ground ships. Vs ironfathom, it is living carrion reef rather than a command-bound construct guardian. Vs void-walker, it never erases matter; it only feeds and anchors.

Food web: creature-wreckbarnacle scavenges foolgull carcasses dropped by creature-shadowmill, bodies left after creature-memorydrain feeding slicks, and scraps around creature-nullcraw's lower wreck-lairs. It competes with existing creature-hollowbrine only for cavities in wrecks; hollowbrine fills them in the Slumber Deep, while wreckbarnacle plates over them in Shadowreap.

Edge: culture/originatedIn -> manual-mph5bnva-jpnni (Shadowreap), verified in wave13-canon-ids. One direction only. Place-origin edge fits the shell colony's endemic wreck ecology.

Name/head: Wreckbarnacle locks head -barnacle. Grep found 0 existing creature name lines with -barnacle. The head is literal and blunt, which fits salvage crews.

Resolution beat: rescue-clock, used once in this batch. No residue section; shells and carrion are ordinary salvage complications, not a distinct mechanical remnant.
