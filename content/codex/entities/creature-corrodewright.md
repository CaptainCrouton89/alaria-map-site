---
id: "creature-corrodewright"
name: "Corrodewright"
entityType: creature
blurb: "A failed casting from the star-forges that rots metal to slag with its touch and turns the ground it crosses into warped, grasping iron."
tags: ["creature", "aberration", "astral", "corrosion", "controller"]
weight: standard
atmosphere: cursed
role: controller
statblocks:
  - { id: corrodewright-dnd5e-standard, system: dnd5e, label: "Standard", cr: 8 }
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-celestial-forges", note: "born as a failed casting in the abandoned Vyko forges and never unmade; it wandered out of the foundry through the same astral lanes the heat-plumes ride, and now roams the burnt corridors below, drawn always back toward worked metal" }
review:
  aiWritten: false
  action: keep
---
Corrodewrights are failed castings from the dead Vyko forges, slumping, man-high masses of half-melted iron that ruin any metal they touch. Each was meant to become something else. The casting was abandoned mid-pour, with the shape only begun, and the makers' marks can still be read in the slag. The magic that should have finished the piece went wrong and never stopped. It ate away the foundry around the casting until the creature walked out of the forges entirely. Corrodewrights now roam the burnt corridors below the astral islands and the ruins beyond them, leaving a scar of warped grey iron in the ground wherever they have been.

### What it does to metal and ground

A Corrodewright feels neither malice nor hunger. The broken magic inside it corrodes worked metal, and it does this to every piece within reach. A blade that strikes the creature comes back notched and pitted. The second blow weakens it badly, and by the third the swordsman is holding a soft grey ruin. Iron armor softens and sloughs off a fighter who stands too close for too long. Smiths in the ruin-towns who have met one tell people to wear leather and fight with long weapons, because anyone who faces it in iron will lose their gear and then their life.

The damage to the ground is worse because it is permanent. Where a Corrodewright lingers, its magic turns dirt and stone into hummocks of warped grey iron that snare feet and close around anyone who walks in carelessly. In a fight it can do this in a breath, trapping its enemies on what was open ground and holding them there while it beats them down. Coalcrows, the carrion birds of the forges, can spot a fresh scar from a mile off. The colony comes down to feed on the carcasses left in it, which the creature has rotted down to soft metal.

### What draws it

A Corrodewright heads toward worked metal. In empty burnt country it does little harm, but one that turns toward a forge-town, an armory, a smithing caravan, or a fortress gate is a catastrophe. It will reduce a season's ironwork to slag and warp the ground under the walls before anyone drives it off.

The same pull can be used to lead it away, since enough metal placed elsewhere will draw it off its course. Ruin-towns that have learned this keep hoards of scrap downwind to lure a Corrodewright past them.

### Hooks

*The thing walking toward the armory.* A Corrodewright has come down out of the burnt country and is heading straight for a fortified town's arsenal. It is three days away, and nearly everything the town would defend itself with is metal that the creature will ruin on contact. The garrison wants it stopped in the open. That means fighting it without iron armor, at reach, on ground it can warp under them. The other choice is to divert it with a scrap-hoard, but one large enough to pull it off its line would bankrupt whoever provides it.

*The scar that spread.* A stretch of old road has turned to warped grey iron that snares carts and lames horses. The scar is still growing, so a Corrodewright must be working the area or have settled nearby. The carters want the road back. No one has yet asked why the creature stopped wandering here, or whether there is worked metal buried under the road that drew it.

<!-- author-notes -->
GM answer / lever: the Corrodewright is the cross-biome cluster's mobile catastrophe — a CR 8 controller whose live lever is its draw toward worked metal (it walks at a town's armory/forge/gate) and its two control levers in a fight: it ruins metal gear (equipment attrition — fight it out of armor, at reach) and it warps ground into grasping iron that restrains and denies space. The non-combat answer is the lure: a scrap-hoard big enough to pull it off its line, big enough to hurt the one who pays. The "why did it settle here" hook answers to buried worked metal under the road (GM secret).

Canon: inhabits → plane-celestial-forges (verified id). Framed as a failed Vyko casting that escaped the forges — consistent with the Celestial Forges as the abandoned star-forges and with the cluster's creation-scar theme. Aberration (a broken working that kept going), explicitly without will or hunger, so no daemon-substrate or strand claim is implicated — it is a runaway casting, not a soul or a daemon-spawn, and I assert nothing about how the working broke beyond "curdled mid-pour." No daemon-lineage mechanic.

Cluster cross-ref (food-web, required): names the Coalcrow (F2, scavenges its soft-metal kills) and the cross-link to A2/B3/E3 corruption is honored in prose as the wider "creation-scar" family without an edge to them. Origin named: Vyko forges.

DEDUP: distinct from black pudding / rust monster (it is a willless casting-scar with a terrain-warping control kit and a worked-metal homing drive, not a feeding ooze or beast), from the forge constructs (it is a FAILED casting, unmade-but-unstopped, not a working sentry like Slagward). The mobile metal-ruining controller is a thin niche the batch needed at CR 8.

EDGE choice: inhabits over attunedTo — its defining tie is origin (born in the forge-plane), and it corrupts metal rather than channeling fire, so a fire attunement would mislead.

NAMING-HEAD: "-corrode" (assigned, locked); grep-0 as a creature name. Corrode + -wright (a maker/worker, here ironic — it unmakes). Not -slag (capped), not -ash.

STATBLOCK: corrodewright-dnd5e-standard.yaml, CR 8, PB +3. HP 127 (15d8+60, flat 60 = conMod·N). Slam +7 (2d8+4 + 1d6 acid). Corrode trait (nonmagical metal armor −1 AC / weapon −1 damage, cumulative; a weapon is destroyed at −3 and armor at −5). Warp Ground (Recharge 5–6): DC 15 (8+PB+conMod) area, difficult terrain + restrain. Drawn to Metal trait (the homing lever). Saves str/con +7, perception +4 → passive 14. Statlint --strict: 0 warnings for this id.
