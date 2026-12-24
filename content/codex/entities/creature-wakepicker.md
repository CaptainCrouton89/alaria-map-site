---
id: "creature-wakepicker"
name: "Wakepicker"
entityType: creature
blurb: "A scavenging bird of the Kalamesh dunes that follows a gyrepinion to its kills in packs. A circling column of them means death."
tags: ["creature", "desert", "flyer", "scavenger", "pack", "soldier"]
weight: minor
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "3683", note: "endemic to the Dunes of Kalamesh, ranging the dune-stretches in packs behind the resident sky-lords" }
role: soldier
statblocks:
  - { id: creature-wakepicker-dnd5e, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A wakepicker is a scavenging bird of the Kalamesh dunes that flies in packs and finds its food by following a bigger hunter. The hunter is the gyrepinion, a huge bird of prey that circles high over one stretch of the dunes and dives on whatever gathers below. Wakepickers watch it all day. They learn its route from where it circles and where it dives, and when it folds its wings to drop, the pack starts moving and is on its way before the kill is finished. The pack leaves the search for prey to the bird.

Packs are thickest around the mirage-grounds, the dry hollows where a noonmirage throws up a false oasis and thirsty animals crowd in to drink. The gyrepinion hunts there because the prey is weak and bunched together, and the wakepickers live by cleaning up what it kills.

The desert folk read wakepickers as an omen. A column of them circling and dropping over a far dune means that something there has just died or is about to, and a caravan that sees one goes around. A large gathering is a warning of its own, because it means that a gyrepinion is hunting that stretch and that there is a mirage-ground below.

Wakepickers turn vicious once they reach a carcass. The pack holds it against all comers, snapping at anything that comes close and dragging stragglers down into the crowd. It will face down a beast that could kill any one of them, because a wakepicker is never alone.

*The column on the horizon.* A relief caravan is racing water to a stranded party when it sees wakepickers circling exactly where the party should be. Wakepickers gather for the dead and the dying alike, so the column does not tell the caravan which it will find. The party may be dead already, or the killing may still be going on, in which case a fast push might arrive in time to save someone. The caravan has to decide whether to risk it.

<!-- author-notes -->
GM answer: the wakepicker is a pack scavenger whose defining behavior is reading the gyrepinion's hunting (statblock Reads the Wake: always knows the bearing to the nearest fresh kill/dying creature within a mile). The lever is the living omen — its wheeling column reliably marks death, a readable battlefield sign. The hook's answer is deliberately open at the table (dead already, or a rescue-clock still running) — the GM decides which by where the party actually is; the wakepickers are an honest detector either way.

CANON: edge originatedIn 3683 (Dunes of Kalamesh — verified, dunes-of-kalamesh.md; originatedIn validly targets a PLACE). Ordinary beast; no planar/strand/magic claim. References the sibling court (gyrepinion, noonmirage) and existing wastes scavengers bonegorge + saltharrier by name (plan-sanctioned cross-links).

DEDUP vs §4 + the wastes scavenger set: bonegorge (CR2 soldier, carrion-pack FOLLOWER that "kills nothing, follows everything," wastes) is the nearest neighbor and the real collision risk. Distinction (kept as ONE positive prose clause, not a "what it is not" section): bonegorge follows EVERYTHING by smell across the necropolis margins; the wakepicker is the SPECIALIST of the mirage-courts that reads a specific sky-lord's hunt-wake, a behavioral/sensory niche tied to the gyrepinion-and-mirage outcropping rather than general carrion-following. saltharrier (CR4 skirmisher) actively HERDS and kills its own prey onto salt-crust — the wakepicker kills almost nothing. duskseethe is a vermin tide (minion). CR2 fills the ≤2 band; role soldier (holds the carcass; Pack Tactics + First to the Carcass + Dragdown).

RESOLUTION BEAT: live-omen beat (its wheeling reveals where death is) — distinct from A3's corpse-trail SIGN beat, A1's "buys a season," A2's "kill the engine," A4's "can't leave the grounds." The hook flirts with a rescue-clock but leaves it the GM's call rather than resolving on it (≤1 of each beat per batch preserved). No death-residue section; no "not undead" clause.

FOOD-WEB CROSS-LINKS (by name, in prose): trails the gyrepinion (A1) and cleans its kills; gathers at the noonmirage (A2) grounds; A3 (fleethaze) corpses are its meat (stated in fleethaze's entry); contrasted with existing bonegorge/saltharrier. Completes the four-way Mirage Court link (A5 scavenges A1's kills at A2's grounds).

EDGE DECISION (one, one direction): culture/originatedIn → 3683. Chose originatedIn (species endemism claim) over inhabits to vary the edge family within the batch (A1 uses inhabits-place, A3 uses inhabits-place, A2 createdBy, A4 attunedTo) and because the claim is a geographic-origin/endemism one. Reverse (inhabitedBy) not authored on the place. Verified on disk.

NAME: "Wakepicker" — wake (the gyrepinion's hunting-wake it follows; also a death-wake) + picker (a carrion-picker). Head -picker: 0 prior creature-name uses (grepped corpus + /tmp/w14-names.txt; Batch A exclusive pool). "wake" prefix: 0 prior as a name-prefix. Slug grep-clean.

VOICE: definitional opening; no boldface; straight quotes; burstiness; no rule-of-three; no "not X but Y"; no AI-vocab; one italic hook; unnamed NPCs.

CORRECTION: wakepickers are flying birds. Statblock speed is walk 20, fly 50.
