---
id: "loc-the-binding-house"
name: "The Binding-House"
entityType: ruins
blurb: "The sand-drowned Ederhi hall where the empire's prime mover kneels bound in a titan-bone circle, one stroke freshly broken."
coordinates: [211, 184]
zoomLevel: 5
atmosphere: dangerous
tags: ["ederhi", "ruins", "binding-house"]
relations:
  - { rel: spatial, kind: within, target: "652" }
  - { rel: origin, kind: ruinsOf, target: "event-the-glassing" }
  - { rel: possession, kind: imprisons, target: "creature-the-prime-engine", note: "the kneeling colossus and its titan-bone circle; the binding holds on its remaining strokes" }
---
Between Bhutag and the Towers of Ederhi, under dunes that have moved over it for the whole life of the desert, lies a hall the Ederhi built to bind. The Glassing sealed it. A dig has lately broken back in. It is not a tomb and was never a dwelling — it is a binding-house, the room the lost empire raised around its prime mover to hold the thing to its work, and the great kneeling colossus of dark glass at its center is still held, by a circle of titan-bone with one stroke freshly broken.

### What it was
The Ederhi did not store their prime mover here. They chained it here, in the only way a thing of its kind can be chained: by writing what it is and what it must do into a circle of titan-bone in absolute Deoric, and standing the hall up around the circle. The room is the lock. The colossus is the bound thing. Everything load-bearing about the place is the floor — the ring of script the empire's binders laid down and never meant to be read again, let alone cut. What that colossus actually is, and what the circle says, the Engine's own account carries; the hall is the setting, and the setting was built for one purpose and has served it without a break since the makers died.

### Sealed, and opened again
The hall went under when the Ederhi did. When the Blight made the shapers' own magic lethal and the channels that watered the coast failed, the green died in a generation and the sand came over everything the towers had held back, the binding-house with it. The circle needed no tending and got none. Titan-bone keeps its Deoric charge without decay, and a master-binding costs nothing to hold once it is finished, so the statement on the floor went on holding in the dark while the desert aged above it. The people who knew how to finish one died in the Glassing and had taught nobody else.

What reopened it is the dig — the Jahazai Cut, a shaft camp driving down through the sand toward the circle for reasons that have nothing to do with keeping it intact. A first, narrow shaft broke through at the edge of the hall weeks ago, and people could crawl in as far as the ring until the sand closed it. In that time a laborer's pick knocked the titan-bone paste out of one stroke of the script. The hall that held without fail for an age is, as of this season, holding on what is left of its inscription.

### Three ways down
There is no single door. The hall sits in old Ederhi works that run wider than the chamber, and three separate descents reach it. The dig's main shaft is the obvious one, straight down the Cut's own diggings, and it is about two days from opening. Bhutag's deep catacombs, where the necropolis town keeps the Ederhi dead the desert did not take, connect through galleries the locals will not enter to the works below. And out under the dry well in the sand, a caved-in water-channel — one of the empire's broken aqueducts — drops toward the hall from a third side. Lose any one of the three and the chamber is still reached by the other two.

### What is dangerous here
The danger is the floor, not the colossus — until the floor fails, and then the danger is the thing the floor was holding. The circle is a true-statement in a charged language, and a charged Deoric inscription on titan-bone does not suffer a wrong cut quietly. The laborer who broke the first stroke was carried up half-turned to dark glass, killed not by the bound thing but by the binding biting the hand that wounded it. The same glass that took the shapers in the Towers takes whoever cuts the circle wrong, where the cut is made, and goes no further.

One stroke is already gone. The strokes that remain are all that stand between the desert and a freed Malstaris demon, and more than one party is converging on the hall to make the next cut — one to free it, one to re-key it, one to send it home — each a different stroke and a different future, and any of them, done wrong or done in a panic, looses the thing entirely. This is the floor the whole reckoning converges on. What the cuts are and where they lead the Engine's account carries; the hall is where the hands meet.

<!-- author-notes -->
COORDINATE — [211, 184], zoomLevel 5. Validated with `map dist` (read live, no build):
- Rough target was [211,183], but that cell collides EXACTLY with the Jahazai Desert pin (657 = [211,183]). Nudged one row south to the nearest free cell that still reads as "directly beside/below the Cut."
- From [211,184]: Cut [210,183] = 11.3 mi NW (beside/just below it); Jahazai Desert pin [211,183] = 8.0 mi N; dry well [209,182] = 22.6 mi NW; Towers of Ederhi (658) = 25.7 mi NE; Bhutag (659) = 34.5 mi W. Between the two canon anchors (25.7 vs 34.5 mi), firmly in the southern Jahazai desert (y=184 = Bhutag's latitude band), well south of the Zintacas canyon belt, on the Kazül side. `map shot --id 658 --zoom 5 --radius 8` confirmed the terrain is open dune here, not water/canyon.
- Scale 8 mi/pin-unit.

EDGES:
- `spatial/within → 652` (Kazül) + `origin/ruinsOf → event-the-glassing` — mirrors the Towers (658) exactly, per the locked id-registry.
- `possession/imprisons → creature-the-prime-engine` — the Engine↔hall link. creature.md does NOT sanction `spatial/within` on a creature (verified: zero creatures in the corpus carry one), so the location relationship is authored on the PLACE, following the Bathemiel precedent (bathemiel.md SITE → `guards → creature-bathemiel`) and artifact-the-cage (`imprisons → person-melera`). `imprisons` over `guards` because the hall holds the bound thing but has no living wardens. JUDGMENT CALL: the registry specified the Towers' two edges and left the Engine link as "spatial/within-on-creature OR prose"; since creature.md forbids the former, I realized the link as the canonical place→being edge rather than prose-only, which also keeps the creature off the orphan sweep. Veto-able in consolidation.

WIKIPEDIA MODEL: the Engine's nature, the circle's two clauses, and the three-cut model live in creature-the-prime-engine.md and are deferred to here, not restated. The Glassing is deferred to event-the-glassing (ruinsOf). The Cut, Bhutag catacombs, and the dry-well channel are named lightly — those entities (loc-the-jahazai-cut, 659, loc-the-dry-well) are other writers' to flesh out.

GM-TRUE / KNOWABLE ANSWERS (ruins rule — answers in author-notes, no mechanics block on a ruins):
- The half-glassed laborer died of the BINDING discharging into the hand that cut a stroke wrong, not of the demon (still bound). Bounded to the one cutter at the cut; does NOT spread. No contagion/contamination mechanism invented (premise B's lever; the Glassing's cause stays unrecorded).
- The three routes in (shaft / Bhutag catacombs / dry-well channel) satisfy the climax's no-chokepoint shuffle test — lose any one, two remain.
- Intact because completed pre-Blight on titan-bone (no upkeep) — canon-consistent with the ring and the Towers. Used the qualitative Glassing framing rather than the docs' "13,500 years" to avoid contradicting event-the-glassing (~12,000 BSD).

FENCES: no god/daemon staged; the Engine is never worshipped here; the king does not appear; the three fronts are gestured by their wants (free/re-key/send home), not staged by name.

CHANGED FACTS:
- The master-bindings cannot be replaced because their makers died in the Glassing without teaching the craft. The Blight did not make Deoric lethal (era-lost-ages.md).
- The dig reached the ring once, weeks ago, through a hole the sand has since closed. The main shaft is about two days off.
