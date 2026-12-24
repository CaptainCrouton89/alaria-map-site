---
id: "loc-the-jahazai-cut"
name: "The Jahazzi Cut"
aliases: ["The Jahazai Cut"]
entityType: poi
blurb: "A shaft camp sunk into the Jahazzi dunes, racing toward a buried Ederhi binding-house that three factions mean to reach."
coordinates: [210, 183]
zoomLevel: 5
tags: ["dig", "expedition", "ederhi"]
atmosphere: dangerous
relations:
  - { rel: spatial, kind: within, target: "652" }
  - { rel: polity, kind: ruledBy, target: "person-davret" }
review:
  aiWritten: false
  action: keep
---
The Jahazzi Cut is a shaft sunk into open desert between Bhutag and the Towers of Ederhi, where a surveyor's auger struck worked Ederhi stone forty feet under the dunes and the digging has not stopped since. A windlass. A spoil-heap going gray-gold in the wind. A board of charcoal rubbings nobody in camp can read, and beneath all of it a timbered shaft dropping toward a sand-drowned hall sealed at the Glassing.

Three factions want what waits at the bottom, and the Cut is the widest way down to it. Two other routes reach the same chamber, one through the deep catacombs at Bhutag and one along a caved-in water-channel under a dry well in the dunes. Both are cramped and dangerous, and few people know of either. The dig first broke through at the edge of the hall weeks ago, and people could crawl in as far as the ring until the sand closed the hole. The crew is now timbering a main shaft wide enough to keep the sand out. At the present pace the shaft will open about four days after the hiring at Yalami. Anyone riding straight from Yalami will have two days at the camp before the crew breaks through. The people pushing hardest to make it go faster are the ones who understand least what they are racing toward, and the few who understand it cannot stop the work without giving themselves away.

The crew is Bhutag labor, dispossessed and underpaid, and a good half of it now prays quietly that the buried thing is a god. One of them is already dead — hauled up from the breach with one arm and half his face turned to dark Ederhi glass, because he cut where he should not have. On paper the expedition answers an antiquarian endowment that asks for nothing but the right to publish. On paper.

While the first hole was open, diggers on the night shift saw a thin line of light below the reach of their lamps. The titan-bone script still glows after all these years, except where the pick broke it.

<!-- author-notes -->
COORDINATE — [210, 183], zoomLevel 5 (site tier). Validated live with the CLI (no build): `map dist --from-coord 210,183 --to 659 --to 658 --to 657` returns 26.7 mi east of Bhutag (659); 26.4 mi from the Towers of Ederhi (658), bearing NE; 8.0 mi west of the Jahazzi Desert wilderness pin (657). That places the Cut squarely between Bhutag and the Towers in the open Jahazzi, on the Kazül side, exactly per design §1.1 ("under the dunes between Bhutag and the Towers"). 8 mi/pin-unit confirmed (3.34 pin-units to Bhutag × 8 = 26.7 mi). `map shot --id 658 --zoom 5 --radius 8` confirmed [210,183] sits on solid desert ground, not water. Distinct from the planned sibling pins the other clusters own (binding-house [210.1,183.1], dry-well ≈[209,182]).

entityType `poi` (registry allowed "ruins acceptable"): the Cut is an active dig camp, not a ruin — the ruin it is breaching is loc-the-binding-house (other cluster), deferred.

EDGES — `within → 652` (Kazül region; matched to siblings Bhutag 659 / Towers 658, which sit within 652, not within the desert wilderness pin 657; within ≤1). `ruledBy → person-davret` (the dig's on-site director; mirrors bestacia → ruledBy → person-oxwen-amberyskos for an administrative leader; surfaces Davret via the computed reverse). The heir's secret patronage is kept in PROSE, deliberately NOT a graph edge — a public funds/ruledBy → person-izeran edge would betray the secret the prince spent money to bury; ruledBy points to the visible director.

DEFERS upward per container/member discipline: the binding-house, the bound Engine, the freeing cult, and Izeran's patronage live in their own entities (loc-the-binding-house, creature-the-prime-engine, faction-the-unbinding, person-izeran). This entry orients only. Did not run the codex build.

CHANGED FACTS:
- The script is more than fifteen thousand years old. It was finished before the Glassing, about 12,000 BSD. The page used to say thirteen thousand.
- The dig sets the deadline for the main shaft only. The Bhutag catacombs and the dry-well channel also reach the chamber (loc-the-binding-house.md). The page used to say nobody could reach it without the dig.
- A first hole reached the ring weeks ago, which is when the rubbings were taken and the stroke was broken. The shaft opens four days after the hiring, two days after a direct ride or one after the trip through Bhutag.
- The dead laborer had one arm and half his face turned to glass, as on `person-sahja`. The page used to give only the arm.
- The name was the Jahazai Cut. It follows the desert, whose painted label reads Jahazzi Desert.
