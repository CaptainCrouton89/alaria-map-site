id: "creature-chasmshaper"
name: "Chasmshaper"
entityType: creature
blurb: "A daemon-crafted deep-seam architect that drags pressure down new ways, then feeds on the silence while the deep roads close and open around it."
tags: ["creature", "subterranean", "controller", "apex", "aberration", "abyssal"]
weight: major
atmosphere: dangerous
relations:
  - { rel: origin, kind: createdBy, target: "daemon-qhytheryx", note: "shaped under daemon-qhytheryx's echo-and-depth discipline for seam control" }
role: controller
statblocks:
  - { id: creature-chasmshaper-dnd5e-standard, system: dnd5e, label: "Standard", cr: 11 }
review:
  aiWritten: false
  action: keep
---
Chasmshaper is the seam that gets old in the same instant, and then younger elsewhere. It is large enough to cast a shadow over a gallery mouth, and patient enough to turn that shadow into a command. It writes pressure by stepping on one side of a wall and pulling the other side inward, then sends the rest of the deep-road through the changed seam.

### What it does when it arrives
Its body reads gravity like a language. Under inverted pull, most predators move where the fall drags them. Chasmshaper makes the fall happen where it wants, and the corridor follows. One lift, one drop, one new line to a seam that was solid minutes before; that is enough to move a patrol into a dead throat or keep a rival from leaving the one line they thought made them safe.

A close look shows a strange blend of flesh and chamber. No armor marks it. No shell, no crown. It is pressure made visible, all cartilage and hollow plates, and the way it exhales is not breath but the sound of a tunnel changing shape. In that sound, the deep roads shift. That is where its control starts.

It is not a quakeburrow. The quakeburrow opens roads and keeps them open long enough to walk. Chasmshaper does not offer stable roads. It chooses the opposite: roads that close the moment the wrong choice is made. It is not The Unmade. A creature that is unmade cannot keep a plan in motion; Chasmshaper can hold a plan until its body fails and then make the same plan with different angles.

Its appetite is tied to that control. A party that learns Chasmshaper's rhythm has a clean hook: it knows where it cannot be where it is. If they move a route through the wrong seam and then stop to watch, the deep itself closes the route and drops the watch into a dark run where the only lift is a climb it cannot win.

*The wrong lift.* A patrol sent to break a deep-road collapse finds Chasmshaper at a crossing and thinks they can wait for the roar to pass. The roar is the pattern, not the danger. The long road they took to cross stays open until the third step, then the fourth steps into a sealed seam and the wall they thought was left behind is now ahead of them. The way out is never the way they came in, because Chasmshaper has rewritten that seam before they can turn.

<!-- author-notes -->
GM answers (mysteries must-have-answers):

WHAT IT IS — required slot 5, CR11 controller, aberration/megafauna. Chasmshaper is the apex of deep-seam control: not only an ambusher but an ecology-level pressure shaper that can change which route exists after it moves. Resolution lever is route rewrite: the creature is easiest when its targets are trapped by its chosen road closures.

CANON — edge is `origin/createdBy -> daemon-qhytheryx` per slot requirement. qhytheryx is the required anchor for deep echo/depth daemon touch. This stays within wave constraints by avoiding any claim of new daemonic mechanics; this is a singular creature born of a specific maker.

CANON COHERENCE — this slot sits in the Argysis/deep-seam interface of existing map ecology. Inverted gravity and seam fluidity already support pressure-based hazards; the creature extends that with a new controller apex. No additional plane, death-strand, or spirit claims are needed.

DEDUP — explicit in-body:
- NOT The Unmade: The Unmade is a half-erased remnant and a silence-bringer. It cannot direct movement, cannot hold a plan, and does not retain active agency. Chasmshaper retains continuous agency and command over terrain response.
- NOT quakeburrow: quakeburrow is a slow tunnel-opening digger and stable room-shaper that leaves safe passages. Chasmshaper reshapes existing spaces in response to movement and closes them for control, making routes lethal after passage.

EDGE — one relation only. `origin/createdBy` to `daemon-qhytheryx` is target-verified and satisfies the slot anchor.

NAMING/STATBLOCK — descriptive non-reserved head, statblock id `creature-chasmshaper-dnd5e-standard`, role `controller`, CR11.

STATBLOCK consistency — CR11 gives PB +3; hp and ability setup are tuned for controller density with terrain-control actions and multiattack, and checks were set with the PB/ability formula in mind.