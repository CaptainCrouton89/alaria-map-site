---
id: "creature-drossanvil"
name: "Drossanvil"
entityType: creature
blurb: "An old forge press still keyed to a single command: sort, stamp, and pin anything living that does not read the old order."
tags: ["creature", "construct", "astral", "celestial-forges", "controller", "dangerous"]
weight: standard
atmosphere: ancient
role: controller
statblocks:
  - { id: creature-drossanvil-dnd5e-standard, system: dnd5e, label: "Standard", cr: 6 }
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-celestial-forges", note: "still obeying a forging command left in the forges of the astral underbelly" }
review:
  aiWritten: false
  action: keep
---
A Drossanvil is a forge press the size of a watchtower, standing on a collapsed casting bed and still doing the one action no dead system should do: it keeps moving people into the place where a smith was supposed to be. It has one command, and when the room refuses to match that command, it pins and stamps anyway.

### How it uses the room as a press
The room is the machine. The Drossanvil reads floor pressure, not enemies, and any creature that keeps standing in its sweep is treated as loose stock. It snaps a narrow platen over the room, then lifts and drops with a rhythm that is almost patient. The drops are the real danger: one person on the wrong line gets held where nothing can be easy, then another drop comes before the body is out of range. In a long pass of that rhythm, whole teams get turned into a single column of waiting weight.

### Why it is in the forges at all
In every surviving ledger, the forges died fast and cold, and the Drossanvil died later. The difference is what gets remembered. The press does not need food. It is not looking for prey the way a hunter does. It is looking for the next body to lay under its headstock. Crew lore says it was designed to hold impossible alloys in shape and stamp them straight. It kept that function after everything else stopped.

### What it is not
A Drossanvil is not a sentry. It does not hold a door and does not need to hold one. It is not a sweeper either. A Clinkerswab clears a room and never cares about that room afterward; a Drossanvil clears a room and keeps the cleared line for its own work.

### Hooks

*The crew that should not have gone in at all.*
A salvage barge has one day to extract a run of intact forge-carry handles from a cold shelf, and the map says the Drossanvil is only a mechanical risk. At dusk it starts dropping the platen for people, not things, and the handles are worth less than a person in the ledger. The crew can only work the pass if someone reads the press language and keeps the room in the line the press expects.

*Who gets pinned now, who gets home later.*
A Clinkerswab keeps one shelf clear, but two more crews arrived at once and one chose the wrong edge. Every drop of the Drossanvil changes the line of safe space by a few feet, and now a party has to recover the one pinned in the first round before the second round begins. If they fail, no body gets buried, only stacked and pinned.

*The command the room still knows.*
An old scrapbook records four short phrases from the forges. One of them is the mark this Drossanvil reads, but the page is wrong in two words and every reading gets it wrong. The correct one can be found on a piece of broken plate in a room Forgestoker still checks every other month. The party gets the phrase only if they can get the plate out, but getting the plate out means walking through the room the press owns.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / WHY HERE: A CR6 control-role construct of the forges, built around a single cast command and still active because the celestial underbelly remains inhabited by its loop. It is not alive and not a bound dead creature. It exists because an old press command survived the end of production.

DISTINCTNESS AGAINST DEDUP:
- creature-slagward: stands on threshold control; Drossanvil holds a working line and manipulates living position on that line.
- creature-clinkerswab: sweeps debris out of a room; Drossanvil pinches and pins within the casting line.
- creature-forgestoker: foreman that sorts stock as either maker or stock and issues broad orders; Drossanvil only does room-control and pinning.

FOOD-WEB / LEVER: It is strongest where Clinkerswab and Drossanvil share floor, because Clinkerswab pushes stock toward the press line. Drossanvil in turn ignores the stock itself and treats it as room occupancy, so poor floor discipline creates the real lever for crews.

EDGE CHOICE: one edge, one direction only:
- cosmology/inhabits -> plane-celestial-forges. A second tie to an entity is not needed.

STATNOTE: `creature-drossanvil-dnd5e-standard` is CR6 (PB+3). HP uses 12d10+36, and the passive perception is tied to `skills.perception` at 5.