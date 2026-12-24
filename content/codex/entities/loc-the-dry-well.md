---
id: "loc-the-dry-well"
name: "The Dry Well"
entityType: poi
blurb: "A long-dry desert well marked with a dead goddess's signs, where the Unbinding prays and a caved-in Ederhi channel drops toward the buried hall."
coordinates: [209, 182]
zoomLevel: 5
tags: ["poi", "kazul", "jahazzi", "cult"]
relations:
  - { rel: spatial, kind: within, target: "652" }
review:
  aiWritten: false
  action: keep
---
The Dry Well stands in the dunes between Bhutag [[659]] and the Jahazzi Cut [[loc-the-jahazai-cut]]. It went dry tens of thousands of years ago. Its lip is cut with a skull and an empty well, the marks of Asha [[daemon-asha]], a Golden Age goddess of dry places who has been dead for tens of thousands of years. Her worshippers prayed only at wells that had failed, because she listened through the empty air in the shaft, so this one was already dry in her time. Nobody worships her now, but the Unbinding [[faction-the-unbinding]], a cult of laborers from the dig at the Cut, has taken over her well. At noon its leader, Sahja [[person-sahja]], and her people kneel at the lip and speak a recovered form of the old prayer down the shaft. Asha's rite needed a shaft with nothing at the bottom to answer. This one now opens into a tunnel that leads to a bound demon.

The tunnel is one of the stone water-channels that the Ederhi, a lost people of glass-builders, buried across this country when it was still green. They ran it beneath the well long after the well had gone dry. It caved in an age ago, and the collapse left an opening at the foot of the shaft. Anyone willing to climb down can follow the broken channel as it drops in stages toward the sand-drowned hall where the demon, a colossus of dark glass, kneels in its bonds [[loc-the-binding-house]]. The other two ways into the hall are the dig's guarded shaft and the catacombs under Bhutag. The Unbinding found this third one first and means to keep it.

The cult learned where the channel led only weeks ago. The dig's first shaft broke into the hall, and cultists on the crew saw the channel's broken end in the wall. They have dug through one fall of sand after another since then, and have just cleared the last. Sahja is gathering her people for a final noon rite, and then they will go down.

The channel runs for twelve miles. Most of it is high enough to walk, with a crawl through each fall. It is unshored, and in places the floor drops away without warning. It is also the quietest way to reach the colossus.

<!-- author-notes -->
- Coordinate validation (no build run; map dist/shot read files live). Locked at [209, 182], zoomLevel 5, within → 652 (Kazül), matching the id-registry pattern (Bhutag 659, Towers 658, Jahazzi 657 all sit within → 652, not within the desert wilderness). map dist from 209,182: Bhutag (659) 22.3 mi SW, Jahazzi Desert (657) 17.9 mi SE, Towers of Ederhi (658) 31.4 mi E. map shot --id 659 --zoom 5 --radius 8 confirms [209,182] sits in solid desert interior NE of Bhutag, Kazül side, on land (not water). Sits between Bhutag and the Cut/binding-house cluster (Cut ≈[210,183] ~11 mi SE, binding-house [210.1,183.1] ~12 mi SE) — distinct pin, no collision. 8 mi/pin-unit. Verified live with map shot --id loc-the-dry-well after writing.
- Edge: one frontmatter relation, spatial/within → 652. NO culture/worships edge despite the religious marks: Asha is DEAD (no live worship to edge), the Unbinding only borrows her rite, and the demon below is never given a worships edge (hard canon fence). Asha cited in prose, never staged.
- Route 3 of 3 into the climax (design §3 shuffle-test): the caved-in Ederhi water-channel under the well drops toward loc-the-binding-house. Grounded on canon — Ederhi buried channels "carried water across country that is now open sand" (jahazai-desert.md, event-the-glassing.md). The physical affordance (climb-down + crawl, unshored, drops) is written in per the brief.
- The horror beat (Asha's rite required an EMPTY shaft; this one is not empty now) is the cited-not-staged use of daemon-asha. The cult's full theology + the misreading live in faction-the-unbinding.md; this file gives the place and the route and defers (Wikipedia model). [[loc-the-jahazai-cut]] and [[loc-the-binding-house]] are sibling new entities (locked ids per id-registry) — links resolve in the consolidation build.
- CHANGED FACT: the channel has been open to the hall only since the cult cleared the last sandfall, just before the adventure starts. The first shaft showed them where it led.
- CHANGED FACT: the well was already dry in Asha's time, and the Ederhi ran their channel beneath it later. The page used to say that the channel's collapse drained it.
