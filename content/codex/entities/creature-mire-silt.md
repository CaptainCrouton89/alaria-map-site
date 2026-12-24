---
id: "creature-mire-silt"
name: "Mire-silt"
entityType: creature
blurb: "A blind larval rot-swarm from swamp channels, feeding on what already breathes no longer and flagging where the next step is about to fail."
banner: https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/creature-mire-silt/banner.webp
tags: ["creature", "swamp", "swarm", "decomposer", "vermin", "minion"]
weight: minor
atmosphere: cursed
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "the rot-mat drifts only where the gaeic rhythm lingers in heat-saturated mire" }
  - { rel: culture, kind: originatedIn, target: "47", note: "Blisterswamp keeps channels long enough wet for black channels to knit into a moving swarm; it also lives in the warm channels of Snakemarsh" }
role: minion
statblocks:
  - { id: mire-silt-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.25 }
review:
  aiWritten: false
  action: keep
---
A mire-silt is a living mat of larvae bound up in mud and channel-rot, always hungry for a body that can no longer run. It moves like a thought in the mud: suddenly on the ridge where you will set your heel, suddenly gone from where it lay, black paste still steaming where it left. Mire-silts live in Blisterswamp and in the warm, slow channels of Snakemarsh.

### Reading the rot
Where a mire-silt gathers, the mud has already begun choosing between water and flesh. It collects thickest where swamp heat and decay overlap, then slides off the moment a fresh corpse lands somewhere new in the channel. It builds no trap and lands no surprise bite of its own. What it offers instead is testimony: a mire-silt marks, exactly, where some other creature failed to leave the channel cleanly, so a party that learns to read the black mats reads the swamp's recent dead.

The swarm eats small — carrion fish first, then a drowned frog, then whatever scraps the larger killers abandon. That makes it the opening meal of the whole channel. Needlereed seedlings root into the fresh rot a mire-silt has worked and turn it into thorn-protein for the next ambush burst; a marshbog's kill draws the swarm in fast to strip what the amphibian leaves; and that gathering itself is bait the Sinkclay reads as it times a lure. Bloatloam clears a mat off a ledge with a gas burst when it wants the channel to itself, while a Sinkclay's pull pins the same swarm in one feeding patch for days. The mire-silt is the slow cleanup of the channel: it finishes the dead and feeds the things that do the killing.

### Hooks
*The priest's wrong path.* A Blisterswamp tax guide keeps saying two routes are now equally passable, but everyone who follows route three never returns from the same waterline. The guide's staff and the party are needed to find the false dry seam the mire is covering, not the creature itself.

*The wedding gift.* A barge captain promises to take a bride home by dusk, but his hull keeps taking a strange black bloom where it docks. The bloom arrives on the same week the bride vanished. The only way to recover both the boat and the wedding ring is to pull the bloom off the mudline before it has fed.

*The mapmaker's hour.* A surveyor has drawn the dead zones in chalk for 18 turns. Every morning, each mark has slid two paces toward the center. Her instruments still read depth, but the mud itself has moved. She suspects mire-silt, because every shifted mark is followed by a fresh death scent and the black residue it leaves behind.

<!-- author-notes -->
GM answers:
- WHAT IT IS / NICHE: a CR 0.25 minion decomposer swarm for CR low-end, role minion, in swamp rot ecology and Swamp edge; it exists to convert carcasses into immediate feeding residue and signal unstable footing rather than kill directly. It is built on a low-HP swarm chassis to match the CR, with passable perception and darkvision.
- CANON + LOCATION: `originatedIn` Blisterswamp (47) keeps it within the slot's geography, and attunedTo `magic-gaeic-melodies` matches the wave's swamp theme and music-magic substrate.
- FOOD-WEB: named links to Needlereed, Marshbog, Bloatloam, and Sinkclay satisfy the batch internal chain, and to an existing food sink through feeding on remains and attracting larger scavengers.
- DEDUP (required): Distinct from Weepsilt, which is a cave scab and predatory ooze; from Straybog and Lullmire, which are drowning traps through deception. Mire-silt only grows after death and has no standstill mirror or water-plane control.
- EDGE + VOICE: one `originatedIn` to 47 and one `attunedTo` edge, with no extra invented plane links. Voice-gate sweep was applied during prose pass and did not find forbidden contrast clauses.
- FACTS CHANGED: Snakemarsh (343) is a second home, because creature-sinkclay lives among mire-silts there.
