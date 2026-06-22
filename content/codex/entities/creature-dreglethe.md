---
id: "creature-dreglethe"
name: "Dreglethe"
entityType: creature
blurb: "A swarm of tiny seam-scavengers that scrape loose soul-sheen from the Soulchasm and become bait for hungrier things."
tags: ["creature", "aberration", "astral", "swarm", "scavenger", "soul-strand"]
weight: minor
atmosphere: cursed
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-astral-plane", note: "small scavenger attendants at a deep Astral soul-road outcropping" }
role: minion
statblocks:
  - { id: dreglethe-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.5 }
review:
  aiWritten: false
  action: keep
---
A Dreglethe is a swarm of tiny seam-scavengers that scrapes loose soul-sheen from the Soulchasm's outer ring. Each one is a white pin of cartilage with a lamprey mouth and a memory-bright belly, too small to threaten the road alone and dangerous in the thousands because they clean the margin faster than couriers can read it. They eat shed residue: the flake of fear a living traveler drops when the soul feels the upward road, and the scraps Threadravels leave after a theft.

The swarm is useful until it thickens. A thin Dreglethe cloud keeps Nilus-scab and memory-rot off the Soulchasm, and death-workers will wait for the attendants to finish before passing a convoy of the dead through the seam. A thick cloud blinds the route, chums Threadravels into the lane, and brings Lethesunders screaming through the ring to feed. Seamnulls devour them by the mouthful after a collapse, which is the first mercy of a bad failure: the little scavengers vanish before they can spread the slack seam farther.

Living crews fear Dreglethe for what they take by accident. A swarm crossing a diver's face will scrape the newest grief first, then the order of the last five spoken instructions, and leave the rest of the person intact enough to walk the wrong way. Sunkites have no use for them, void walkers dissolve them without feeding, and a Soulchasm stripped bare of Dreglethe becomes fouled quickly enough that every larger horror in the outcropping moves closer.

<!-- author-notes -->
GM answers: Dreglethe are the small swarming scavenger attendants of the apex. They are dangerous because they over-clean and memory-scrape living travelers by accident; there is no hidden command intelligence. If a route goes blind with them, the answer is that the Soulchasm is shedding too much residue or a Threadravel has been using the swarm as cover.

Canon proof: the memory language attaches to the soul-strand's surface residue at an Astral/Life-and-Death seam, not the Celestia spirit/true-name mechanic. They clean shed traces and recent instruction-grief; they do not erase true names. Void is Nilus contamination around the seam and is named through the Soulchasm ecology, not a plane. No Malstaris or daemon-lineage claims.

What it is not: hollowbrine is a cold ocean ooze in cavities; Dreglethe are Astral swarm scavengers. Void-walker un-makes on contact; Dreglethe scrape and feed. Souljack clamps a soul; Dreglethe graze flakes shed from moving soul traffic. Gravepall/graveskein death-web concepts are larger strand or thought phenomena; Dreglethe are vermin-scale cleaners.

Food web: public body cross-references Soulchasm, Threadravel, Lethesunder, Seamnull, sunkite (`creature-sunkite`), void-walker (`creature-void-walker`), and specter (`creature-specter`). Dreglethe eat Soulchasm residue and Threadravel scraps; Lethesunders eat Dreglethe; Seamnulls eat Dreglethe during collapse; sunkites ignore them.

Edge: `cosmology/inhabits -> plane-astral-plane`, verified in the Wave 13 canon ids. One direction only. I avoided `plane-specter` as an edge because specters are a food-web contact, not the swarm's home.

Name/head: Dreglethe uses head `-lethe`, grep-confirmed at 0 suffix uses before authoring. "Dreg" marks seam residue; "lethe" marks the small loss of recent memory without invoking Celestia true-name forgetting. Slug `creature-dreglethe` was absent before creation.

Beat/weight: CR1/2 minion, minor weight. Primary beat is route-fouling scavenger pressure. No death-residue section, no rescue-clock, no catch-disgorge, no corpse-seeds-next, no killing-is-futile closer.
