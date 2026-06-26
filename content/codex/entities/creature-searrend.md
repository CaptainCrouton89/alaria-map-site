---
id: "creature-searrend"
name: "Searrend"
entityType: creature
blurb: "A ranked deep-road hunter of Argysis that turns a first kill into a repeating seam corridor for larger crews"
tags: ["creature", "subterranean", "soldier", "predator", "seam-road"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: culture, kind: worships, target: "daemon-ixvranok", note: "bound by daemon-ixvranok's succession-hunt rite, where the first blood marks the next one in line" }
role: soldier
statblocks:
  - { id: creature-searrend-dnd5e-standard, system: dnd5e, label: "Standard", cr: 4 }
review:
  aiWritten: false
  action: keep
---
Searrend is a ranked seam predator of Argysis, built for the interval between one bloodline kill and the next. It thrives on sequence, and every first injury gives it the next lane.

### Hooks
- *First-link pressure.* Break the initial bodymark quickly and the chain often pauses; the next creature can lose an initiative advantage.
- *Lane read discipline.* Keep the party on the oldest bloodline mark and force the Searrend to choose between holding position and abandoning a still-live seam.
- *Crossing windows.* If the crew clears one victim trail before the mark cools, the entire chain can be delayed long enough to move people out of a blind sector.
- *Chain denial.* Watching when the line fails to repeat is often the first lever on breaking a chain.

A wound appears, a Searrend claims it, and it repositions where the next hunter can inherit the path without searching. Corridors around an active Searrend feel like a rhythm, not randomness.

A Charnjamb defends one anchored seam and drives people off it. A Searrend drives a sequence across connected seams and then drifts forward.

### Passage gate
A clean first strike starts the chain. The party that kills with controlled timing denies that strike and can force the next hunter into exposed dead space.

<!-- author-notes -->
GM answers (mysteries must-have-answers):

WHAT IT IS — required slot 3: CR4 soldier-beast, predator, head `-rend`. The creature is a rank-order seam predator that converts one injury into a shared hunting corridor for the chain.

CANON — `culture/worships -> daemon-ixvranok` is valid. The creature remains in the Argysis deep-road ecology with no outside-plane lore or extra daemon mechanics added.

CANON COHERENCE — the chain behavior is ecological, with repeated pressure-driven movement under inversion, and no extra physics needed.

DEDUP — explicit in-body:
- Compared to Charnjamb, Searrend follows a blood chain across seams instead of guarding a single post.
- Compared to Quakeburrow, Searrend manipulates prey flow with strike timing rather than structural tunneling.

EDGE — one relation only. Worship relation `daemon-ixvranok` is target-verified and fits the slot requirement.

NAMING/STATBLOCK — `-rend` head is unique in current corpus and compliant with at-cap rules. Statblock: `creature-searrend-dnd5e-standard`, role `soldier`, CR4.