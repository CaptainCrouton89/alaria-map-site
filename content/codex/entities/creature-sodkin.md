---
id: "creature-sodkin"
name: "Sodkin"
entityType: creature
blurb: "A colony grazer of the savanna whose vast warrens collapse under a galloping horse — a cavalry charge across a sodkin town is a catastrophe."
tags: ["creature", "beast", "grassland", "prey"]
weight: minor
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "440", note: "endemic to the Azawahasi savanna; warrens range the southern grass belt" }
role: minion
statblocks:
  - { id: sodkin-dnd5e-standard, system: dnd5e, label: "Sodkin", cr: 0.25 }
review:
  aiWritten: false
  action: keep
---
A sodkin is a stout, chisel-toothed burrowing grazer of the Azawahasi grass, no larger than a fat hare, that lives in colonies thousands strong beneath the open savanna. It crops the grass at dawn and dusk and spends the heat underground, and it is near the bottom of the food chain — the Sharabha barely note it, the lions take it without thought, and the coursing packs of the wider grass belt dig it out by the litter. On its own a sodkin is nothing. A sodkin town is a feature of the landscape, and an unmarked one is a trap.

### The warren is the danger

A long-settled colony hollows out the top few feet of soil for acres — a honeycomb of runs, chambers, and grain-caches packed so dense that the turf above is held up by little more than root-mat and habit. A walking person crosses it without noticing. A galloping horse does not. The hoof punches through the crust, the leg goes into a run to the hock, and at speed that means a snapped cannon-bone and a thrown rider, repeated across a whole line of horse in the space of a few strides. The grass-nomads' herds learn to skirt the colonies; the Sharabha read the low, cropped, faintly mounded ground at a glance and steer wide. An outsider's cavalry, charging across what looks like clean flat grass, founders its whole front rank into the dirt — and the histories of more than one over-confident incursion into the open country end, without a battle, at the edge of a sodkin town nobody mapped.

A colony posts sentries. At any threat a sentry looses a shrill whistle and the surface empties in a heartbeat, every grazer pouring down the nearest hole. The larger warrens also keep a soldier-caste — broader-skulled, heavier in the jaw, slow to flee and quick to swarm — that will mob a digging predator with chisel-teeth until it gives up the litter and leaves. It is rarely enough to save the pups. It is enough to make a lone hunter bleed for them.

### Hook

*The mapped ground.* A mercenary company hired to ride down a Sharabha camp wants a guide who can lead its horse across the Plains of Eregnar at the gallop. The honest guides have all refused, and the one who agreed has quietly steered the route straight over the largest sodkin town in the district, meaning to be on foot and well clear when the charge reaches it. The party can be the guide, can be the company, or can be the Sharabha who left the ground unmarked on purpose.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — an ordinary low-tier colony prey animal (role: minion, CR 1/4), filling the "bottom-of-the-food-chain prey/herd" gap the bestiary scout flagged as nearly empty. No cosmological grounding claimed or wanted; depth is one sharp gameable lever.

THE LEVER (load-bearing hook) — the warren-collapse-under-cavalry hazard. A sodkin town is unmarked difficult/hazardous terrain that wrecks a mounted charge; the locals (Sharabha, herd-nomads) read and avoid it, outsiders don't. The statblock is the individual grazer; the real "encounter" is the warren as terrain. GM ruling suggested: a mounted creature moving faster than half speed across a sodkin town makes a DC 12 Dexterity save each round or the mount falls prone and both it and rider take falling/trample damage; the rider is thrown. Tune to table.

SOLDIER-CASTE — noted in lore per the seed (broader-skulled jaw-heavy mobbers). Not separately statted; a warden runs as a sodkin with a slightly stronger bite. Kept to lore to honor the "tight/minor weight" instruction.

CANON COHERENCE — Azawahasi (id 440) is canon Sharabha (race-sharabha) savanna homeland, no settlements, big herds of antelope/wildebeest/elephants, real lions hunting alongside the lion-folk (azawahasi.md). The sodkin sits under all of that as small prey and invents nothing about the Sharabha. Cross-belt link: the Azawahasi sodkin and the Silwyn sicklehound (creature-sicklehound) share the southern grass belt; the sicklehound file names colony-burrowers as coursing prey and this file names the grass-belt packs as predators — prose-only being↔being cross-reference (no edge-kind fits predator↔prey). The culture seed's "Grasstusk bull" is the Sharabha's prized MEGA-prey; the sodkin is deliberately the opposite end of the size scale, so no dedup collision.

EDGE (one only, one direction; reverse computes):
- culture/originatedIn → 440 (Azawahasi). Verified target resolves to azawahasi.md. Reverse NOT authored on Azawahasi. Prose names Sharabha/Plains of Eregnar for readability; no second edge.

NO scholar hedges; no boldface; straight quotes; no rule-of-three triads. Hook NPCs unnamed. Statblock validated at 0 statlint warnings (sodkin-dnd5e-standard).
