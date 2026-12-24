---
id: "creature-hearthember"
name: "Hearthember"
entityType: creature
blurb: "A furnace-tender's last shift, still burning in the cold forges: a coal-ghost stoking a dead fire and flinging embers at anyone who crowds its grate."
tags: ["creature", "bound-haunt", "astral", "fire", "artillery"]
weight: standard
atmosphere: ancient
role: artillery
statblocks:
  - { id: hearthember-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-celestial-forges", note: "the residue of a furnace-tender's labor, left in the Ezz of the cold Vyko forges; it keeps to the stretch of hearths it once worked" }
review:
  aiWritten: false
  action: keep
---
A Hearthember is the last shift of a furnace-tender, still burning in the dark of the dead forges with no fire left to feed. It hangs over a cold grate as a fist of banked coals the size of a man's head, throwing a low red light that climbs and dips the way a worked fire does, because the work is what it remembers. The fire it tends went out when the Vyko abandoned the Celestial Forges. The Hearthember has not stopped tending it.

It keeps to its own stretch of hearths and will not be drawn off them. Walk the gallery and it pays you no mind, a sullen glow bobbing along a row of furnaces no one has lit in an age. Reach for the grate, or scuff the dead coals it broods over, and it answers by flinging a fistful of live embers at your face and stoking a phantom blaze to sudden roaring life around your feet. The thing is fragile. A solid blow scatters it like a kicked fire, and a dash of cold water staggers it worse than steel does. It is the crowding-in that sets it off, and a careful party can cross its whole row untouched by simply leaving its fire alone.

What hangs in the coals is the residue of labor, the shape one tender's hours pressed into the Ezz of a place that never cooled all the way, and no soul is trapped in it to free. A working that lays the dead to rest finds nothing here to settle. The Hearthember is one furnace among hundreds along the deep galleries, and where the furnace-spirits gather thick the foreman that drove them gathers too. A Musterbellows works that floor, and when it sounds the old quota in the forge-cant every Hearthember within earshot flares hotter and throws farther, a slack scatter of coal-ghosts snapping into a worked line. Down past them, in the lowest gallery, sits the Eldcrucible, beside which a single tender's shift is a candle in a furnace.

### Hooks

*The grate that must be crossed.* A salvage crew needs the doorway a Hearthember broods in front of, and the cheap read is to scatter the thing and walk through. The trouble is the noise. Break one furnace-spirit and the flare carries down the row, and the Musterbellows at the far end of the floor hears it break and comes to see who is working its line.

<!-- author-notes -->
GM answer / what it is: a CR 1 artillery bound-haunt — the lesser furnace-spirit of Batch C, the working-floor minion the foreman (Musterbellows, C4) musters. The live lever is non-combat-adjacent: it ignores anyone who leaves its grate alone, so the cost of fighting one is the alarm it raises (ties C1→C4 mechanically and as a hook). Resolution beat = none.

CANON: Celestial Forges = abandoned Vyko (astral elf) star-forges in the underbelly of the astral islands (verified, plane-celestial-forges). The "residue of labor held in the Ezz of a place" framing matches the Ezz-substrate invariant (Melera's Ezz Rift flooded the world with Ezz; spirit/emotion are forces within it) and the slagward exemplar's place-haunt logic. No soul/strand claim — explicitly stated it is not a bound soul and turning/laying-to-rest does nothing (the "not undead" hygiene, stated once, mid-body, varied, not as opener — rotated per anti-convergence). No daemon mechanic.

DEDUP: distinct from emberwick / forgestoker / cindertongs (forge constructs and tools, made things with bodies) — the Hearthember is a labor-residue haunt with no body, only banked coals. Distinct from the Eldcrucible (C2, the largest Forgewraith, now part of that entry) and Musterbellows (C4, foreman) by scale and role: it is the single-shift minion both of them dwarf. No residue-on-death section (footnote-weight working-stock; rule says skip).

EDGE: cosmology/inhabits → plane-celestial-forges (verified). One direction; reverse computes. Prose names siblings Musterbellows + Eldcrucible (batch food-web) and existing forge creatures for verisimilitude; no second edge.

NAMING-HEAD: "-ember", assigned C1, grep-0 as a name-ending across content/codex/. Prefix "Hearth-" (forge-hearth) grep-0 as a creature name. Not a banned head.

STATBLOCK: hearthember-dnd5e-standard.yaml, CR 1, PB +2. Fragile glass-cannon artillery: AC 13, 22 hp, fly/hover, two ranged Fling Coal (2d6 fire each) + Stoke-Burst AoE (Recharge 6). Cold vulnerability is the doused-fire lever. Fire/poison immune, fire-mote condition set. statlint --strict: 0 warnings.
