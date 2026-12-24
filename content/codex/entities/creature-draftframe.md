---
id: "creature-draftframe"
name: "Draftframe"
entityType: creature
blurb: "A colossal cargo frame still hauling one dead route under a star-forge island, gathering old cast-offs on the orders of a waybill nobody keeps."
tags: ["creature", "construct", "astral", "celestial-forges", "leader", "legendary"]
atmosphere: ancient
weight: legendary
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-celestial-forges", note: "an abandoned cargo hauler that still follows a dead sequence of sky-docks under one of the lowest forge islands" }
  - { rel: cosmology, kind: attunedTo, target: "magic-sky-stone", note: "its ballast is swallowed sky-stone, which holds it and its train up against the underside of the island" }
role: leader
statblocks:
  - { id: draftframe-dnd5e-standard, system: dnd5e, label: "Standard", cr: 14 }
review:
  aiWritten: false
  action: keep
---
A Draftframe is a cargo frame made for one route. It hauls a heavy hull-core and a train of salvage along the underside of a forge island, one of the few low enough for sky-ships to reach, although the rest of the sky-dock system fell apart an age ago. The forges are dead, but this one keeps the old route, one cast and one waybill at a time.

### Route and ballast
Its ballast is not magic. The frame swallowed sky-stone in an old docking ritual and still carries it. Sky-stone pulls upward, so the ballast holds the frame and its train up against the rock, and the Draftframe walks along the underside of the island upside down. If the stones are removed, the train falls.

Unlike living animals, a Draftframe does not decide to attack. It decides to load. It picks up fallen construct frames, broken rail carts, and cargo that still carries a stamped mark from the dead forges, then drives until those loads are arranged in a chain behind it.

### The waybill it follows
A strip of corroded metal bears the Draftframe's orders for the day. It must reach the next waypoint and pick up another marked load. If someone cuts away the waybill, the Draftframe circles the nearest intact waypoint, then takes the nearest abandoned route. It rams whatever blocks its path or drags it into the train.

Crews can follow the trail of hot sky-stone dust to each turn. Three markers show where the train will pass. The safest time to get across is the short pause after it takes on a load.

### Hooks

*The unkept waybill.* A mapmaker has worked out where the Draftframe will turn next. A salvager is caught in the last wagon, and the train is about to pass over a village. Cutting the wagon loose will free it from the train, but the wagon and the salvager will fall on the houses below. The mapmaker can show the party where to board during the next loading stop.

*The stolen ballast.* A black-market sky-stone buyer wants one swallowed stone from the Draftframe, saying the convoy will collapse without it and the way opens to anyone who steals. The truth is narrower. With one stone fewer the frame still holds itself up, but it can no longer hold up its whole train. The rearmost loads break away and fall to the ground a few thousand feet below, along with anyone who is standing on them.

*The train under the island.* Refugees have built a temporary dock along its pass and use one live minute between turns to run a cargo load off the train without touching it directly. If the Draftframe notices the unmarked gap, it circles and brings the route back, and the second run now has to cross before the next pause.

<!-- author-notes -->
GM answers:

WHAT IT IS / SLOT: CR14 legendary leader; the one large convoy-hauler from Batch C. It is the only Batch-C monster with explicit route authority and a train-scale lever.

CANON COHERENCE: Anchored to plane-celestial-forges (inactive Vyko forges) and to the sky-stone ballast fact that is physical, not magical. `magic-sky-stone` is used for its upward pull, which holds the frame and its train against the underside of the island. It is not a spell channel.

ECONOMIC / ECOLOGICAL LOGIC: It does not feed on life. It feeds on old marks and route continuity. People feed it the road by staying in its line for one pass, and people profit by dropping marked salvage where it gathers trains. The Draftframe eats and is eaten by logistics.

RESIDUE / LAIR CONCEPT: The creature does not have a static body cave. Its residue is route memory: hot-burned sky-stone dust and a broken chain alignment at each turn. Those marks are exploitable by scouts and are not a body-haunt.

DISTINCTNESS CHECKS: Not Roadwright, which is subterranean survey cutting and does not gather trains. Not Slagslough, which sheds and wanders for heat management. Not Slagsmote or Clinkerswab, because this one is a convoy-scale route logic machine, not a room-scale maintenance tool.

EDGE CHOICE: two outgoing edges are explicit in seed and verified: inhabits plane-celestial-forges, attunedTo magic-sky-stone. No createdBy daemon edge per partition rule.

STAT-CHECK STATUS: `draftframe-dnd5e-standard` is authored for CR14 with manual PB-derived math. No spellcaster block included.

FACTS CHANGED. The Draftframe used to cross the slab in inverted gravity. It works the underside of a forge island in the sky, where weight is ordinary, and its sky-stone holds it up. The island is one of the few that ships can reach (plane-celestial-forges). The sky-docks fell apart an age ago, when the forges were abandoned, not decades ago.
