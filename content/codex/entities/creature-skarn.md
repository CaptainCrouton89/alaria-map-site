---
id: "creature-skarn"
name: "Skarn"
entityType: creature
blurb: "A beast formed from the Wastes' warped physics. Rock and flesh twist out of shape around it, and its death leaves a valuable skarn-stone."
tags: ["creature", "wastes", "radiation", "controller", "threat"]
weight: standard
atmosphere: dangerous
role: controller
statblocks:
  - { id: skarn-dnd5e-standard, system: dnd5e, label: "Standard", cr: 7 }
relations:
  - { rel: culture, kind: originatedIn, target: "region-the-wastes", note: "formed by the warped physics of the Wastes and nowhere else; a few have crawled through the cracks in the slab into Zylogmus Eternus" }
review:
  aiWritten: false
  action: keep
---
A skarn is a beast formed from the warped physics of the Wastes, and everything close to it bends out of shape. Stone buckles and the air thickens. A thrown spear lands somewhere its thrower did not aim. Flesh twists too, so a fighter who walks up to a skarn may be dying before the creature has touched them. It is alive and it does get hungry, but the warped zone around it kills far more people than its appetite does.

### The warp it carries

The warp leaks out of a skarn the way heat comes off a hot stone. It reaches about twenty feet in every direction, moves with the creature, and never switches off. Inside it the ground rises and folds, so crossing the last stretch to the skarn takes twice the steps it should. Arrows shot through the zone veer off course.

The worst of it is close to the body. Anyone who lingers there feels their own flesh being pulled out of line, a sensation like heat and poison together. Their limbs grow slow, and the wounds they carry away heal slightly crooked. The skarn lets the zone do most of its fighting. It waits while the people inside weaken.

### How a skarn forms

In parts of the Wastes, on the underside of the world, the warped physics winds so tight that it starts to move on its own. It takes on a rough shape and an appetite, and crawls away as a skarn. Skarns form nowhere else. A few have crawled down a crack in the slab as far as Emphathum and then up another, and come out in Zylogmus Eternus, the labyrinth below the Wastes.

The Wastes also produces the [[creature-scoryn|scoryn]], which starts as carcasses. Tornadoes slam the dead together and radiation welds them into one animal. Dead, a scoryn is a heap of irradiated parts. A skarn leaves something worth far more.

### The skarn-stone

When a skarn dies, its warped zone collapses inward onto the cooling body. This takes the better part of a minute. What remains is a fist-sized lump of glassy stone with a knot of bent space frozen at its center, still giving off the same faint, sickly light the living skarn did. The underside-runners call it a skarn-stone, and it is the reason anyone hunts a creature that kills most of its hunters.

A skarn-stone set against a lock melts the lock to slag. Worked into a blade, it ruins any armor the blade so much as grazes. Buried under a rival's gallery, it begins to warp the rock within a season and fouls the workings overhead. The presses of Zylogmus Eternus pay for these stones, and the smiths who can cut them pay more. Nothing passes the Meat Grinder that lies between the Wastes and the labyrinth, so couriers take the stones the long way round, down one crack and up another. Every skarn-stone slowly kills the courier who carries it, warping the body a little at a time.

### Where a skarn dies

A skarn killed in the open leaves a stone that can be carried off, then sold or locked away. If it dies penned inside a vault, a deep gallery or a sealed hold, the collapsing zone can set into the walls instead. The warp is then a permanent part of the structure. No one can pry it loose, and no one can safely live beside it.

The only remedy is to abandon the place, wall it off, and mark the dead zone on the charts. Over the ages this has happened often enough to leave the labyrinth with sealed reaches and with corridors that no longer go where the old maps say. The factions there agree that certain doors are not to be opened, and they rarely explain why.

### Hooks

*The commission for a corpse.* A cutter who works skarn-stones will pay a small fortune for a skarn killed cleanly in open ground, where the zone can set into a portable stone. The skarn in question has backed itself into a flooded gallery. Killing it there would warp the whole chamber to slag and leave nothing to sell, so most of the job is getting it out into the open alive.

*The widening dead.* A skarn has settled across a climb-shaft that three sectors depend on. It feeds on the rock it warps, and its zone is creeping wider by the week, closing the route a span at a time. The sectors cannot wait it out, and their own fighters are ruined before they get close enough to strike. They are looking for anyone who can reach the center.

*The room they will not open.* A faction badly wants something that lies in a sealed hold deep in the labyrinth. Their own forebears welded the door shut and struck the room off every chart. An old hand finally admits the reason: a skarn died in there an age ago, and the warp set into the whole chamber as if it were one huge skarn-stone. Whatever the faction wants is still inside, and the warp has had all that time to deepen.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — the radiation-chimera / controller the batch brief calls for, role controller, CR 7. Designed as a CONTROL/DEBUFF statblock: the whole identity is the Warping Aura (difficult terrain + start-of-turn Con save for necrotic damage and halved speed within 15 ft), Misknit (disadvantage on ranged attacks through the field), and Warp Flesh (the single-target recharge: heavy necrotic + restrained as flesh fuses to warped ground). It "wins by the zone," not by raw damage — the controller fantasy. Delivers the Wastes' promised "horrible chimeric beasts" (region-the-wastes.md) as a physics-warper rather than a body-chimera.

CANON — region-the-wastes.md (endless gray landscape, burning rivers, deadly radiation, chimeric beasts) + planar-stack.md:9-11 (Phlethageros = the physical underside; the Wastes' radiation and torn matter are its native conditions). The skarn is a living locus of that broken physics. "Radiation" rendered mechanically as necrotic + a slow contaminating residue (no real-world rads claim). No daemon, no lineage — gate untouched. No cosmological over-claim about WHY the Wastes' physics is broken (I assert only that it is, which region-the-wastes.md already establishes).

DEDUP / "WHAT IT IS NOT" (required — scoryn is the near-neighbor: both are Wastes radiation-chimerae) — stated in-prose in "Not assembled, but native": scoryn (creature-scoryn.md) = BRUTE, matter the Wastes WELDED from corpses, carries its damage as scars in its body, residue = a heap of irradiated parts that re-forms; skarn = CONTROLLER, the country's brokenness given shape, carries its damage as a FIELD outside its body, residue = a skarn-stone. Different role, different make, different residue. Explicit non-collision per method §8.1.

RESIDUE — YES; this is the ONE residue section across my five (the brief designates slot 4 as the only slot that may carry one, and it earns it: the skarn-stone is findable, mechanically distinct, and a live GM lever a faction covets). Note: NOT a banned resolution beat — the skarn-stone is residue-as-lever (a remnant factions want / a contaminated zone you must wall off), NOT beat (iv) "corpse becomes the next of its kind" (the scoryn already owns the self-renewing-from-the-dead idea; the skarn's death does NOT make another skarn). "Laying to rest" = whether it dies in open ground (portable skarn-stone) or pinned in a vault (a permanent warp set into the structure, which explains the underside's sealed reaches and stale maps). All gameable, all costly. No bound-family litany; no "not undead" disclaimer (irrelevant here, correctly omitted).

FOOD-WEB CROSS-REF — set against the existing scoryn (the contrast IS the dedup) and the Wastes ecology; the skarn-stone economy ties to Zylogmus's factions/presses (region-zylogmus-eternus.md). Same biome cluster as my grippet (slot 1) and the existing Wastes fauna.

EDGE (one, one direction; reverse computes): culture/originatedIn → region-the-wastes (the brief's mandated REGION edge-kind; NOT inhabits). Target verified (region-the-wastes.md). Reverse NOT authored.

NAME — "skarn" = the geology term for contact-metamorphic rock formed where intruding magma alters the surrounding country rock (exactly what the beast does to the matter around it); a geology-rooted coinage in the established Wastes register (cf. scoryn ← scoria). grep-clean (slug + name). No reserved compound head, no reserved cluster.

STATLINT (by hand) — CR 7, PB +3. str +4, con +4, wis +2. slam +7 (4+3); Warping Aura / Warp Flesh DC 15 (8+3+4 con); saves con +7, wis +5; skills perception +5; passive 15; HP 15d10+60 = 142.5 → 142, flat 60 = conMod 4 × 15. VOICE: definitional opening, no boldface, straight quotes, burstiness, no rule-of-three, hook quest-givers unnamed.

FACT ADDED. The page now says how skarns and skarn-stones reach the labyrinth: by the cracks in the slab, down one from the Wastes and up another (region-zylogmus-eternus, plane-material-plane).

The few skarns that reached the labyrinth crossed Emphathum by chance. The demons of the Stalactites of Geth have not found the way (creature-tithewarden).

NAME CHANGED. The stone a dead skarn leaves used to be called a press-stone. That word now means only the crushed body a gravewell leaves (creature-gravewell, creature-hollowbrine, creature-siltgleaner).
