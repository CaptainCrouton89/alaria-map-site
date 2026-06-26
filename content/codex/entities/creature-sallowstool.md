---
id: "creature-sallowstool"
name: "Sallowstool"
entityType: creature
blurb: "A fairy-ring of sickly yellow toadstools, one mind beneath the peat, deciding what rots where across its patch and snaring the living into the cycle."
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
A sallowstool is the manager of a patch of bog. It shows as a ring of sickly yellow toadstools standing on a firm hummock in the Plenjorn shallows, twenty or thirty caps in a rough circle, and the ring is the only part of it you can see. The rest is the thing that matters: a single mat of fungus laced through the peat under the whole hummock and out into the soft ground around it, one connected mind that knows where every dead thing in its reach is lying and decides, slowly and deliberately, what rots and how fast and which way the nutrients run. The lesser decomposers of the shallows work inside its decisions without knowing it. It directs them the way a current directs silt.

### The ring underground

Pull the turf inside the circle and you find the mat: pale rope laced through peat and root and bone, threaded out to the caps that are only its mouths and its eyes. The ring is how it fruits and how it senses; the work is done below. Damage the caps and you have mowed a lawn — the mind in the peat loses its fruiting bodies and grows them again within a season, because the thing you struck at was only ever a crop of mushrooms; the creature is the floor of the hummock, and the floor does not die when its mushrooms are cut.

### What it steers

Rooted to its hummock, the sallowstool fights by decision. Within its patch it can wake the rot in the ground on command, calling the buried decomposition up all at once so that the peat softens to a sucking sink, the standing water clouds with risen spore, and a creature caught on the hummock feels the ground come alive and close around its legs in a sudden bloom of fruiting threads. The bogsmuts that burst over the small dead and the dampfelts that creep behind them are working its patch whether they know it or not, and where the ring decides the rot should go, the lesser fungi follow the softened ground to it. A party that fights its way to the caps to cut them down finds the hummock itself turning to a snare under their feet while they swing, which is the whole of the creature's strategy: it holds you in the rot until the rot is done with you, and then it takes you down into the cycle it runs.

### What it costs to clear

Cutting the ring buys nothing and burning the caps buys a season. The mat is the thing, and the mat lives in the peat of the hummock, so the only end is to deny it the ground — to strip and fire the whole hummock down past the root-layer and let it dry, which in a swamp that floods with every rain is a labor that seldom holds. More often the river-folk learn the rings by their sickly color, drive their stock wide of the firm hummocks that should be the safest footing in the shallows, and leave the sallowstool to manage its patch. The cruelty of it is exactly that: the dry, firm ground a tired traveler most wants to stand on in a swamp is the ground the sallowstool has claimed, and it has made the one safe-looking footing the trap.

### Hooks

*The good dry ground.* A drover bringing stock through the Plenjorn shallows lost four head on what looked like the only solid hummock for a mile, the beasts gone down to the knees in ground that turned soft under them and not got up again, and he will pay to have the hummock cleared before he risks the rest of the herd — not knowing that clearing it means firing the only dry standing-ground on the route.

*The cartographer's safe island.* A surveyor mapping a crossing through the shallows has marked a chain of firm hummocks as the safe line and means to sell the route, and three of the marked hummocks are sallowstool rings. Whoever buys the map walks a column of stock and people straight onto a string of snares, and the surveyor does not yet know the sickly-yellow circles he charted as landmarks are the danger he charted around.

<!-- author-notes -->
WHAT IT IS / NICHE. CR 5 controller, biome swamp, niche fungal, weight standard. The MANAGER tier of the swamp decomposer chain (the brief's "mushroom-ring that networks and steers decomposition across a patch; a controller"). Controller = lockdown + battlefield-shaping: Quicken the Rot turns the hummock to restraining sink-ground, holding victims where the cycle finishes them. Live lever: the safest-looking footing in a swamp (a firm dry hummock) is the trap, and clearing it destroys the only dry ground on a route.

FOOD WEB. The coordinating node above bogsmut (CR0.5) and dampfelt (CR2), both this batch: it doesn't eat them, it STEERS the rot they work, softening ground toward where it decides decomposition should run, and they follow. Named explicitly. Distinct rung from cryptlichen (CR10, this batch): sallowstool governs ONE hummock/patch (a local manager); cryptlichen is the bog-spanning sovereign network the patch-rings ultimately sit inside. Co-resident with Plenjorn fauna.

DEDUP (the load-bearing one — there are two "one mind, many fruiting bodies" fungal mats in this swamp). Distinct from pale-congregation: the Congregation PUPPETS the drowned dead, sending hollowed corpses walking; the sallowstool animates NOTHING and sends nothing walking — it governs decomposition in place and snares with live fungal growth, a terrain-controller, not a corpse-puppeteer. Distinct from mirthcap (a grave-meadow ring that kills by a laughing-seizure SPORE in grass over buried dead, grassland biome 636): the sallowstool kills by SNARE/sink-ground in a swamp and its hook is decomposition-management, not a paralytic alkaloid. Distinct from sinkclay (reshapes mud, lures by acoustic rhythm — a clay-mass, not fungal). The "one mind, many bodies / cut the caps and accomplish nothing" frame is shared structurally with pale-congregation by NECESSITY (both are mycelial mats) — I keep the prose POSITIVE and never write a "not the Congregation" line in the body; the distinction is here only.

EDGE (one only, one direction; reverse computes): culture/originatedIn → "993" (Plenjorn Swamp), verified. Reverse NOT authored; prose names Plenjorn / river-folk for auto-link.

CANON. Biological — a fairy-ring fungus (Marasmius-type ring) scaled to a sentient governing mat. No death-strand, daemon, or magic claim; deferred gates untouched. Raises no dead; the "animates nothing" point is woven positively, not as a disclaimer opener.

BEAT none (resolution = deny-the-ground / burn-and-dry the hummock, the same deny-soil shape as a mat needs, but framed around the cruel cost of destroying the only dry footing — NOT cull-buys-a-season as headline, NOT corpse-reseed). RESIDUE none (no death-burst). VOICE: definitional opener ("the manager of a patch of bog"), straight quotes, no boldface, no rule-of-three, burstiness; section order (open → The ring underground → What it steers → What it costs to clear → Hooks) deliberately ordered to differ from festerfrill and cryptlichen. STATBLOCK sallowstool-dnd5e-standard, CR5, PB+3: HP 102 (12d10+36; flat 36 = conMod3·12); AC 13; rooted (walk 0); saves con 6 (3+3) / wis 5 (2+3); perception 5 (wis2+PB3) → passive 15; Frond Lash +4 (str1+PB3); Quicken the Rot DC 14 (8+PB3+con3); blindsight 60; statlint --strict target 0w.
