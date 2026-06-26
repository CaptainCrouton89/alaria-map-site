---
id: "creature-cleftwretch"
name: "Cleftwretch"
entityType: creature
blurb: "A thumb-length scavenger that appears where Argysis seams opened with fresh flesh and leaves trails of the aftermath"
tags: ["creature", "subterranean", "scavenger", "minion", "seam-road"]
weight: footnote
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "918", note: "a deep-road follower in the Argysis collapses, scavenging right behind larger seam hunters" }
role: minion
statblocks:
  - { id: creature-cleftwretch-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
A cleftwretch is a thumb-length scavenger that arrives where a seam has torn open and exposed fresh flesh. It strips the soft layers before the pull drags them away, then vanishes before another hunter notices the new scent.

Clever crews read two signals after it passes: a clean run of tracks and the shape of the residue. Quiet rock with none usually means the route was crossed by a cleaner that leaves no trail, or by a different hunter that keeps less residue.

### Hooks
- *Signal economy.* Track cleftwretch movement, then bargain with a crew or caravan: the creature ignores the loudest noise and goes for the warmest fresh split first. Teams that understand this can time a delayed approach instead of crossing an active seam immediately.
- *False calm bait.* Plant a bait source behind a controlled delay and let the nearest cleftwretch reveal where it chooses to feed; the exposed bodyline becomes a valid map marker for the next group hour.
- *Counter-labor.* A party can keep one sweeper pair back and send one line-clearer forward. If the pair loses the trail, nearby paths usually close on a different rhythm and the patrol loses efficiency.
- *Route debt.* If your group wants to pass the wet seam immediately, they can pay for a detour and avoid creating a new track that a larger hunter can exploit.

A deep-road passage becomes a costed decision when cleftwretch dust stays in the seam. A party that pauses to map confirms one route and pays one resource tax; a party that ignores it usually inherits the same delay under a larger hunter.

<!-- author-notes -->
GM answers (mysteries must-have-answers):

WHAT IT IS — required slot 1 and CR 1 minion, role MINION. The cleftwretch is the deep-road scavenger for this batch: it follows fresh wounds, turns remains into short-lived route information, and lets parties infer what moved recently without opening a combat first.

CANON — culture/originatedIn is `"918"` (Argysis deep-roads), matching the anchor requirement. The creature sits in the inverted-seam ecology as a mobile aftermath cleaner with no daemon-level dependency.

DEDUP — explicit in-body:
- Compared to Charnjamb, the cleftwretch remaps the seam after others pass and turns residue into a short-lived signal.
- Compared to Crustgnaw, the cleftwretch strips soft tissue only and leaves hard crust untouched.

EDGE — one relation only. `culture/originatedIn` to `"918"` is target-verified.

NAMING/STATBLOCK — head `-wretch` (`Cleftwretch`) is unique in current corpus and compliant with the slot rule. Statblock: `creature-cleftwretch-dnd5e-standard`, role `minion`, CR1.

STATBLOCK consistency (by hand): CR1 gives PB +2, AC 14/HP 11 from 2d8+2, dex-based attacks +5, skills/senses keep `passivePerception 13`.