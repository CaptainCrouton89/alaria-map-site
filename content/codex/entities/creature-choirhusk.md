---
id: "creature-choirhusk"
name: "The Choirhusk"
entityType: creature
blurb: "A fungal ring in the Elder Wilds that catches creation-echo from nearby fruiting bodies and turns it into movement instructions for anything nearby."
tags: ["creature", "fungal", "forest", "elder-wilds", "gaeic-melodies", "keystone"]
weight: major
atmosphere: cursed
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "The Choirhusk is a living choir-body that echoes the old earth-song through connected fruiting nodes." }
  - { rel: culture, kind: originatedIn, target: "1806", note: "Endemic to the Elder Wilds, where old rain-forest moisture keeps this network anchored." }
role: leader
statblocks:
  - { id: creature-choirhusk-dnd5e-standard, system: dnd5e, label: "Standard", cr: 8 }
review:
  aiWritten: false
  action: keep
---
The Choirhusk is a mat of connected fruiting columns and root-thin cords that tunes one small band of undergrowth to a shared note.

### A living broadcast ring
The network is not one trunk and not one body. It is a cluster of old fallen wood overgrown by one fungal line that learned to send one command per patch. The patch nearest the oldest trunk calls and the rest follow. A single call can redirect movement for hours in a storm without anyone lifting a tool.

The Choirhusk is anchored by the Elder Wilds floor around the root-shadow channels that still carry dense water memory. The patches pull Spore Finch into its routes, and they call Briarrot to the first carcasses. The Choirwretch slips inside those routes when it wants to borrow a note for hunting, and The Choirblight is the way the same network sounds when the pulse outruns its own decay. The Choirhusk answers itself by feeding those four links because it cannot survive if any of them are missing.

### What it is, and what it is not
The Choirhusk has no single trunk-mind and no root judgment like Heartwode. It does not hold all forest decisions by hunger or thirst. It gives short instructions through pulse-cells, so its danger is local and tactical. It can hold one game trail open while sealing the next by making the way underfoot feel wrong, and it can reroute a hunting line that has already committed.

### Food web
When the Choirhusk ripens, Spore Finch arrives in predictable flights and strips the sweet fruiting caps. Briarrot follows those strips and feeds on the dead rings they leave behind. The Choirwretch steals one borrowed pulse to pull small prey toward a prepared knot in the mycelium. If that knot catches and holds, The Choirblight comes in the silence after the first failed hunting run.

### Hooks
*The track that never goes the same way.* A band of hunters follow one old game trail at the edge of the Elder Wilds and the marker poles now stand at odds with themselves. Each morning the path points one side of the camp, then the other, and everyone who follows the wrong direction is gone from view. The tracks show no violence, only the same two kinds of fungi: one normal, one in the same growth pattern but with a hard center ring. The ring is a Choirhusk.

*The ring in the water.* A healer hears repeated reports from nearby outposts that flood routes fail for one season and then return. The timing matches the Choirhusk's pulsed flowering. Breaking the pulse line by fire does not stop movement through the ring for everyone. One wrong move in the wrong dusk can put a cart in a dead-end swale.

*The choir in the wrong key.* A druidic scout from the neighboring grove claims the Elder Wilds now answers with one voice over two ridges, and the same voice appears whenever a Spore Finch flock circles low twice and then lifts. The voice is not a song of warning. It is one choir trying to hold the ring open for The Choirwretch.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. Creature role is leader, CR8 (major), slot A1 source-singer / network node. The creature is not one body; it is a cluster organism that shapes a local understorey as a repeating command ring. The lore and mechanics map this as a CR8 plant-like leader that can issue repeated command actions and punish wrong movement near its network.

REASON IT EXISTS HERE. Originated and rooted in Elder Wilds (1806). The old rainforest has enough humidity and decomposing wood to sustain the mature canopy of fruiting columns that let a fungal chorus persist. The relation `culture/originatedIn -> 1806` is the location edge. `cosmology/attunedTo -> magic-gaeic-melodies` is the operating edge; the creature exists because it is able to read and transmit that old echo.

DEDUPE / NON-COINCIDENCE.
The required near-neighbor in this wave is Heartwode. Heartwode is a root-mind that judges pathing and water at acre scale. The Choirhusk is a fungal network that edits local movement only where its colonies can keep a stable pulse. Both can redirect travel, but one works through root-thick terrain control, the other through a short-lived spore chorus. The distinction is in mechanism and scale.

CROSS-LINKS WITHIN BATCH.
The creature explicitly ties to every slot-A member: it is fed by Spore Finch, cleaned by Briarrot, hijacked by The Choirwretch, and the corrupted form appears as The Choirblight if one ring is allowed to feed too long.

MECHANISM / EDGES.
No reverse edges authored. Outward edges chosen: cosmology/attunedTo and culture/originatedIn. Both are verified, non-optional canonical keys. Any relation to Heartwode is intentionally omitted as the reverse is maintained in existing source entities.

VOICE / STYLE CHECKS. No boldface in public prose, no AI vocabulary, no three-part causal chain used as the only rhythm driver. Definitional opening sentence present.

ROLL-ROTATION / BEAT. No banned beat used in this entry. Resolution is containment, route control, and targeted interruption.