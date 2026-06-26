---
id: "creature-corrodewright"
name: "Corrodewright"
entityType: creature
blurb: "A walking casting-scar off the star-forges that rots metal to slag with its touch and reshapes the ground it crosses into warped, grasping iron."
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
Corrodewrights are wrong castings from the dead Vyko forges, slumping man-high masses of half-melted iron that keep working and ruin metal wherever they set their weight. Each one was meant to become something; the makers' marks are still legible in the slag, a shape begun and abandoned mid-pour. The finishing working curdled and kept going, eating the foundry around it until the creature walked out of the forges entirely. Now it roams the burnt corridors below the astral islands and the ruins beyond them. The ground takes a warped grey scar wherever it has been, and the worked iron of anything it touches goes soft and runs.

### What it does to metal and ground

The Corrodewright corrupts the made the way rot corrupts the living, and it does this without malice or hunger, because the broken working at its core does only one thing and does it to everything. A blade that strikes it comes back notched and pitted; a second strike and the blade is failing; a third and the swordsman is holding a soft grey ruin. Armor sloughs off a fighter who stands too long in its reach. This makes it a slow death for anyone who fights it in iron and a manageable one for anyone who fought it in leather and reach — the smiths of the ruin-towns who have met one teach the second lesson hard.

The ground is worse, because the ground is permanent. Where a Corrodewright lingers, the dirt and stone reshape into a grasping warped iron the working pulls up out of nothing, a hummocked grey scar that snares feet and closes around the unwary. The thing can call this up under a fight in a breath, turning open ground into a trap that holds its enemies still while it works them over. A Coalcrow colony reads a fresh scar from a mile off and comes down to the soft-metal carcasses left in it.

### What draws it

The broken casting steers toward worked metal the way water runs downhill, and that is the lever and the danger both. A Corrodewright that wanders into empty burnt country does little; one that turns toward a forge-town, an armory, a smithing caravan, or a fortress gate is a catastrophe walking, because it will reduce a season's ironwork to slag and warp the ground out from under the walls before anyone drives it off. Metal elsewhere can pull it away. The ruin-towns that have learned this keep scrap-hoards downwind specifically to lure a Corrodewright past them.

### Hooks

*The thing walking toward the armory.* A Corrodewright has come down out of the burnt country on a line that ends at a fortified town's arsenal, three days off and closing, and everything that makes the town defensible is metal the creature will ruin on contact. The garrison wants it stopped in the open, which means fighting a corrosion that eats iron — out of armor, at reach, on ground it can warp — or diverting it with a scrap-hoard large enough to pull it off its line, and large enough to bankrupt whoever provides it.

*The scar that spread.* A stretch of old road has gone to warped grey iron that snares carts and lames horses, and the scar is growing, which means a Corrodewright is still working the area or has settled nearby. The carters want the road back. No one has yet asked why the creature stopped wandering here, or what worked metal under the road it might have been drawn down to.

<!-- author-notes -->
GM answer / lever: the Corrodewright is the cross-biome cluster's mobile catastrophe — a CR 8 controller whose live lever is its draw toward worked metal (it walks at a town's armory/forge/gate) and its two control levers in a fight: it ruins metal gear (equipment attrition — fight it out of armor, at reach) and it warps ground into grasping iron that restrains and denies space. The non-combat answer is the lure: a scrap-hoard big enough to pull it off its line, big enough to hurt the one who pays. The "why did it settle here" hook answers to buried worked metal under the road (GM secret).

Canon: inhabits → plane-celestial-forges (verified id). Framed as a failed Vyko casting that escaped the forges — consistent with the Celestial Forges as the abandoned star-forges and with the cluster's creation-scar theme. Aberration (a broken working that kept going), explicitly without will or hunger, so no daemon-substrate or strand claim is implicated — it is a runaway casting, not a soul or a daemon-spawn, and I assert nothing about how the working broke beyond "curdled mid-pour." No daemon-lineage mechanic.

Cluster cross-ref (food-web, required): names the Coalcrow (F2, scavenges its soft-metal kills) and the cross-link to A2/B3/E3 corruption is honored in prose as the wider "creation-scar" family without an edge to them. Origin named: Vyko forges.

DEDUP: distinct from black pudding / rust monster (it is a willless casting-scar with a terrain-warping control kit and a worked-metal homing drive, not a feeding ooze or beast), from the forge constructs (it is a FAILED casting, unmade-but-unstopped, not a working sentry like Slagward). The mobile metal-ruining controller is a thin niche the batch needed at CR 8.

EDGE choice: inhabits over attunedTo — its defining tie is origin (born in the forge-plane), and it corrupts metal rather than channeling fire, so a fire attunement would mislead.

NAMING-HEAD: "-corrode" (assigned, locked); grep-0 as a creature name. Corrode + -wright (a maker/worker, here ironic — it unmakes). Not -slag (capped), not -ash.

STATBLOCK: corrodewright-dnd5e-standard.yaml, CR 8, PB +3. HP 142 (15d10+60, flat 60 = conMod·N). Slam +7 (2d8+4 + 1d6 acid). Corrode trait (nonmagical metal armor −1 AC / weapon −1 damage, cumulative, classic reflavored). Warp Ground (Recharge 5–6): DC 15 (8+PB+conMod) area, difficult terrain + restrain. Drawn to Metal trait (the homing lever). Saves str/con +7, perception +4 → passive 14. Statlint --strict: 0 warnings for this id.
