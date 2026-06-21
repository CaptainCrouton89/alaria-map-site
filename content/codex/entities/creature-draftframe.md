---
id: "creature-draftframe"
name: "Draftframe"
entityType: creature
blurb: "A colossal cargo frame still hauling one dead route across the open slab, gathering old cast-offs while a waybill that no one keeps turns it ever onward."
tags: ["creature", "construct", "slab", "astral", "celestial-forges", "leader", "legendary"]
atmosphere: ancient
weight: legendary
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-celestial-forges", note: "an abandoned-route cargo hauler that still drifts along a dead sky-dock sequence" }
  - { rel: cosmology, kind: attunedTo, target: "magic-sky-stone", note: "its ballast system uses swallowed sky-stone to stay stable against inverted gravity and pull the train together" }
role: leader
statblocks:
  - { id: draftframe-dnd5e-standard, system: dnd5e, label: "Standard", cr: 14 }
review:
  aiWritten: false
  action: keep
---
A Draftframe is a way-frame made for one route and too many losses, hauling a heavy hull-core and a train of salvage behind it while the rest of the sky-dock system dissolved decades ago. The forges are dead, but this one keeps the old route, one cast and one waybill at a time.

### Route and ballast
Its ballast is not magic. The frame swallowed sky-stone in an old docking ritual and still carries it where a dead-load train needs to drift toward the slab instead of away. That ballast keeps the frame and its train together and gives it a stable lane across inverted gravity; if the stones are removed, the convoy scatters.

Unlike living animals, a Draftframe does not decide to attack. It decides to load. It picks up fallen construct frames, broken rail carts, and cargo that still carries a stamped mark from the dead forges, then drives until those loads are arranged in a chain behind it.

### The waybill it follows
The waybill is a stripped command strip, mostly char and corrosion. It opens one option per day: proceed to the next waypoint, gather one more load, and keep the lane open so the train can keep pace. A party that cuts the strip learns a hard rule quickly; the chain will either move through them as an obstacle, or drag them into the convoy for a route they did not choose.

It has one economy, one predator, and one prey loop. Its prey loop is not flesh; it is movement itself. Anything that lingers in its way becomes load material, and that is why local crews treat the Draftframe as a scheduled migration hazard. The same crews know where it will pass by reading the hot sky-stone dust it drops at each turn.

Its route is not a lair, but it behaves like one. The three markers at each pass, and the short pause after a load, make a map in a line. A place where the convoy has halted for a day is where the next crash or extraction happens, and a place where the draft has turned is where a route marker is always broken.

### What it is not
Roadwright is a cutter and survey machine: it drives toward a survey end and does not gather a train. Slagward is a threshold guard tied to one place. Draftframe is a route-hauler that stays on a dead schedule until the convoy is no longer useful or the route itself frays.

### Hooks

*The unkept waybill.* A mapmaker who can read broken forge runes has the waybill for one dead sky-dock and can show the next turn in time. The Draftframe will ignore the warning if she cannot keep a full convoy behind it for the same window, so the party must decide whether to protect a stranger or protect the next village under its wake.

*The stolen ballast.* A black-market sky-stone buyer wants one swallowed stone from the Draftframe, saying the convoy will collapse without it and the way opens to anyone who steals. The truth is narrower: removing ballast does not kill the frame, but it does scatter the chain, and anything in the chain loses the old gravity advantage first.

*The train under the slab.* Refugees have built a temporary dock along its pass and use one live minute between turns to run a cargo load off the train without touching it directly. If the Draftframe notices the unmarked gap, it circles and brings the route back, and the second run now has to cross before the next pause.

<!-- author-notes -->
GM answers:

WHAT IT IS / SLOT: CR14 legendary leader; the one large convoy-hauler from Batch C. It is the only Batch-C monster with explicit route authority and a train-scale lever.

CANON COHERENCE: Anchored to plane-celestial-forges (inactive Vyko forges) and to the sky-stone ballast fact that is physical, not magical. `magic-sky-stone` is used as the inert-density lever: load-stability and drift orientation, not spell channels.

ECONOMIC / ECOLOGICAL LOGIC: It does not feed on life. It feeds on old marks and route continuity. People feed it the road by staying in its line for one pass, and people profit by dropping marked salvage where it gathers trains. The Draftframe eats and is eaten by logistics.

RESIDUE / LAIR CONCEPT: The creature does not have a static body cave. Its residue is route memory: hot-burned sky-stone dust and a broken chain alignment at each turn. Those marks are exploitable by scouts and are not a body-haunt.

DISTINCTNESS CHECKS: Not Roadwright, which is subterranean survey cutting and does not gather trains. Not Slagslough, which sheds and wanders for heat management. Not Slagsmote or Clinkerswab, because this one is a convoy-scale route logic machine, not a room-scale maintenance tool.

EDGE CHOICE: two outgoing edges are explicit in seed and verified: inhabits plane-celestial-forges, attunedTo magic-sky-stone. No createdBy daemon edge per partition rule.

STAT-CHECK STATUS: `draftframe-dnd5e-standard` is authored for CR14 with manual PB-derived math. No spellcaster block included.