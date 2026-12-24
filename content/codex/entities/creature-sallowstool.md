---
id: "creature-sallowstool"
name: "Sallowstool"
entityType: creature
blurb: "A fungal mind in the peat beneath a ring of sickly yellow toadstools. It controls what rots on its hummock and traps whoever stands there."
tags: ["creature", "fungal", "swamp", "controller"]
weight: standard
atmosphere: cursed
relations:
  - { rel: culture, kind: originatedIn, target: "993", note: "rings the firmer hummocks of the Plenjorn shallows, where it governs the decomposition of a whole patch of bog at once" }
role: controller
statblocks:
  - { id: sallowstool-dnd5e-standard, system: dnd5e, label: "Standard", cr: 5 }
review:
  aiWritten: false
  action: keep
---
A sallowstool is a fungus that controls how things rot across a patch of bog. All a traveler sees of it is a ring of sickly yellow toadstools, twenty or thirty caps in a rough circle, standing on a firm hummock in the Plenjorn shallows. The rest is a single mat of fungus laced through the peat under the whole hummock and out into the soft ground around it. The mat has one mind. It knows where every dead thing in its reach is lying, and it decides slowly and deliberately what rots, how fast, and which way the nutrients run.

### The ring underground

Pull up the turf inside the circle and you find the mat, a mass of pale ropes threaded through peat, root and bone and running up into the caps. The sallowstool uses the caps to fruit and to sense what is around it, and does the rest of its work below ground. Cutting them down does not kill it. The mat survives under the hummock and grows a new ring within a season.

### What it steers

Two smaller fungi of the shallows work the sallowstool's patch without knowing it is there. Bogsmuts are puffballs that burst over small carcasses, and dampfelts are creeping orange stains that arrive afterward to eat what the bogsmuts have softened. When the sallowstool wants something to rot, it softens the ground there, and the lesser fungi follow the soft ground to it.

It cannot move from its hummock, so it fights by using the ground. It can set off all the buried rot in part of its patch at once. The peat softens until it sucks at the feet, spores rise in a cloud off the standing water, and a sudden growth of fungal threads closes around the legs of anyone standing there. A party that fights its way to the caps to cut them down has to do it while the hummock gives way underfoot. The sallowstool tries to hold its victims in place until the rot kills them, and then their bodies rot into the bog along with everything else in its patch.

### What it costs to clear

Burning the caps works no better than cutting them, because they grow back within a season. Killing a sallowstool means destroying the ground it lives in. The whole hummock has to be stripped and fired down past the root layer, then left to dry. That is heavy labor, and it seldom lasts in a swamp that floods with every rain.

Most river-folk leave the sallowstools alone. They learn to spot the rings by their color and drive their stock wide of those hummocks. Strangers are in more danger, because a firm, dry hummock looks like the safest footing in the shallows and is the first place a tired traveler wants to stop.

### Hooks

*The good dry ground.* A drover bringing stock through the Plenjorn shallows stopped on what looked like the only solid hummock for a mile. The ground turned soft under the herd, and four head sank to the knees and never got up again. He will pay to have the hummock cleared before he risks the rest of the animals. He does not know that clearing it means firing the only dry standing ground on the route.

*The cartographer's safe island.* A surveyor mapping a crossing through the shallows has marked a chain of firm hummocks as the safe line, and he means to sell the route. Three of the marked hummocks are sallowstool rings. He charted the sickly yellow circles as landmarks and does not yet know what they are. Whoever buys the map will lead a column of stock and people straight onto them.

<!-- author-notes -->
WHAT IT IS / NICHE. CR 5 controller, biome swamp, niche fungal, weight standard. The MANAGER tier of the swamp decomposer chain (the brief's "mushroom-ring that networks and steers decomposition across a patch; a controller"). Controller = lockdown + battlefield-shaping: Quicken the Rot turns the hummock to restraining sink-ground, holding victims where the cycle finishes them. Live lever: the safest-looking footing in a swamp (a firm dry hummock) is the trap, and clearing it destroys the only dry ground on a route.

FOOD WEB. The coordinating node above bogsmut (CR0.5) and dampfelt (CR2), both this batch: it doesn't eat them, it STEERS the rot they work, softening ground toward where it decides decomposition should run, and they follow. Named explicitly. Distinct rung from cryptlichen (CR10, this batch): sallowstool governs ONE hummock/patch (a local manager); cryptlichen is the bog-spanning sovereign network the patch-rings ultimately sit inside. Co-resident with Plenjorn fauna.

DEDUP (the load-bearing one — there are two "one mind, many fruiting bodies" fungal mats in this swamp). Distinct from pale-congregation: the Congregation PUPPETS the drowned dead, sending hollowed corpses walking; the sallowstool animates NOTHING and sends nothing walking — it governs decomposition in place and snares with live fungal growth, a terrain-controller, not a corpse-puppeteer. Distinct from mirthcap (a grave-meadow ring that kills by a laughing-seizure SPORE in grass over buried dead, grassland biome 636): the sallowstool kills by SNARE/sink-ground in a swamp and its hook is decomposition-management, not a paralytic alkaloid. Distinct from sinkclay (reshapes mud, lures by acoustic rhythm — a clay-mass, not fungal). The "one mind, many bodies / cut the caps and accomplish nothing" frame is shared structurally with pale-congregation by NECESSITY (both are mycelial mats) — I keep the prose POSITIVE and never write a "not the Congregation" line in the body; the distinction is here only.

EDGE (one only, one direction; reverse computes): culture/originatedIn → "993" (Plenjorn Swamp), verified. Reverse NOT authored; prose names Plenjorn / river-folk for auto-link.

CANON. Biological — a fairy-ring fungus (Marasmius-type ring) scaled to a sentient governing mat. No death-strand, daemon, or magic claim; deferred gates untouched. Raises no dead; the "animates nothing" point is woven positively, not as a disclaimer opener.

BEAT none (resolution = deny-the-ground / burn-and-dry the hummock, the same deny-soil shape as a mat needs, but framed around the cruel cost of destroying the only dry footing — NOT cull-buys-a-season as headline, NOT corpse-reseed). RESIDUE none (no death-burst). VOICE: definitional opener ("the manager of a patch of bog"), straight quotes, no boldface, no rule-of-three, burstiness; section order (open → The ring underground → What it steers → What it costs to clear → Hooks) deliberately ordered to differ from festerfrill and cryptlichen. STATBLOCK sallowstool-dnd5e-standard, CR5, PB+3: HP 102 (12d10+36; flat 36 = conMod3·12); AC 13; rooted (walk 0); saves con 6 (3+3) / wis 5 (2+3); perception 5 (wis2+PB3) → passive 15; Frond Lash +4 (str1+PB3); Quicken the Rot DC 14 (8+PB3+con3); blindsight 60; statlint --strict target 0w.
