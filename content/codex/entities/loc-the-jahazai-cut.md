---
id: "loc-the-jahazai-cut"
name: "The Jahazai Cut"
entityType: poi
blurb: "A shaft camp sunk into the Jahazai dunes, racing toward a buried Ederhi binding-house — the dig whose pace every faction needs and fears."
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
The Jahazai Cut is a shaft sunk into open desert between Bhutag and the Towers of Ederhi, where a surveyor's auger struck worked Ederhi stone forty feet under the dunes and the digging has not stopped since. A windlass. A spoil-heap going gray-gold in the wind. A board of charcoal rubbings nobody in camp can read, and beneath all of it a timbered shaft dropping toward a sand-drowned hall that was sealed at the Glassing and has been dark ever since.

What makes the Cut worth pinning is that it is the only hand actually breaching the chamber. Three factions want what waits at the bottom and not one of them can reach it without the dig; the speed of the descent is the single dial that slows or hurries every plan that turns on the hall. Left to its own rhythm the Cut breaks into the inner ring in about two days. The people pushing hardest to make it go faster are the ones who understand least what they are racing toward, and the few who understand it cannot stop the work without giving themselves away.

The crew is Bhutag labor, dispossessed and underpaid, and a good half of it now prays quietly that the buried thing is a god. One of them is already dead — hauled up from the breach with the skin of one arm turned to dark Ederhi glass, because he cut where he should not have. On paper the expedition answers an antiquarian endowment that asks for nothing but the right to publish. On paper.

After dark you can see the reason the desert holds its breath over this place: a thin line of light coming up out of the ground where the lamps do not reach, the glow of titan-bone script that has kept its charge for thirteen thousand years, with one stroke of it freshly scratched through.

<!-- author-notes -->
COORDINATE — [210, 183], zoomLevel 5 (site tier). Validated live with the CLI (no build): `map dist --from-coord 210,183 --to 659 --to 658 --to 657` returns 14.1 mi W of Bhutag (659); 16.0 mi from the Towers of Ederhi (658), bearing NE; 4.4 mi E of the Jahazai Desert wilderness pin (657). That places the Cut squarely between Bhutag and the Towers in the open Jahazai, on the Kazül side, exactly per design §1.1 ("under the dunes between Bhutag and the Towers"). ~4.44 mi/pin-unit confirmed (3.16 pin-units to Bhutag × 4.44 = 14.1 mi). `map shot --id 658 --zoom 5 --radius 8` confirmed [210,183] sits on solid desert ground, not water. Distinct from the planned sibling pins the other clusters own (binding-house ≈[211,183], dry-well ≈[209,182]).

entityType `poi` (registry allowed "ruins acceptable"): the Cut is an active dig camp, not a ruin — the ruin it is breaching is loc-the-binding-house (other cluster), deferred.

EDGES — `within → 652` (Kazül region; matched to siblings Bhutag 659 / Towers 658, which sit within 652, not within the desert wilderness pin 657; within ≤1). `ruledBy → person-davret` (the dig's on-site director; mirrors bestacia → ruledBy → person-oxwen-amberyskos for an administrative leader; surfaces Davret via the computed reverse). The heir's secret patronage is kept in PROSE, deliberately NOT a graph edge — a public funds/ruledBy → person-izeran edge would betray the secret the prince spent money to bury; ruledBy points to the visible director.

DEFERS upward per container/member discipline: the binding-house, the bound Engine, the freeing cult, and Izeran's patronage live in their own entities (loc-the-binding-house, creature-the-prime-engine, faction-the-unbinding, person-izeran). This entry orients only. Did not run the codex build.
