---
id: "creature-sodkin"
name: "Sodkin"
entityType: creature
blurb: "A small burrowing grazer of the Azawahasi savanna. Its colonies hollow out acres of ground, which collapses under a galloping horse and can wreck a cavalry charge."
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
A sodkin is a stout, chisel-toothed burrowing grazer of the Azawahasi grass, no larger than a fat hare. It lives in colonies thousands strong beneath the open savanna, crops the grass at dawn and dusk, and spends the heat of the day underground. Lions eat sodkins whenever they come across them, and the coursing packs of the wider grass belt dig them out by the litter. The Sharabha barely take notice of a single sodkin, but they do watch for its colonies, called sodkin towns, because the ground over one can collapse under a galloping horse.

### The warren is the danger

A long-settled colony hollows out the top few feet of soil for acres. The runs, chambers, and grain-caches are packed so densely that little more than matted roots holds up the turf above them. A person can walk across without noticing. When a horse gallops across, its hoof punches through the crust and its leg drops into a run up to the hock. At that speed the cannon-bone snaps and the rider is thrown, and in a cavalry line the same thing happens to horse after horse within a few strides.

From a distance a sodkin town looks like clean, flat grass. Up close the grass is cropped low and the ground is faintly mounded, and the Sharabha recognize it at a glance and steer wide. The herds of the grass-nomads learn to skirt the colonies too. Outsiders rarely know what to look for. More than one invasion of the open country has ended without a battle, when the whole front rank of a charge went down at the edge of a sodkin town that was on nobody's map.

### How a colony defends itself

A colony posts sentries. When one sees a threat it gives a shrill whistle, and every grazer on the surface runs for the nearest hole. The ground is empty within a heartbeat.

The larger warrens also keep a soldier-caste, with broader skulls and heavier jaws. Soldiers are slow to flee and quick to swarm. They mob a predator that is digging for a litter and bite it with their chisel-teeth to drive it off. That is rarely enough to save the pups, but a predator hunting alone will be badly bitten before it leaves.

### Hook

*The mapped ground.* A mercenary company has been hired to ride down a Sharabha camp, and it wants a guide who can lead its horses across the Plains of Eregnar at the gallop. The honest guides have all refused. The one who agreed has quietly steered the route straight over the largest sodkin town in the district, and means to be on foot and well clear when the charge reaches it. The party can be the guide, the company, or the Sharabha who left the ground unmarked on purpose.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — an ordinary low-tier colony prey animal (role: minion, CR 1/4), filling the "bottom-of-the-food-chain prey/herd" gap the bestiary scout flagged as nearly empty. No cosmological grounding claimed or wanted; depth is one sharp gameable lever.

THE LEVER (load-bearing hook) — the warren-collapse-under-cavalry hazard. A sodkin town is unmarked difficult/hazardous terrain that wrecks a mounted charge; the locals (Sharabha, herd-nomads) read and avoid it, outsiders don't. The statblock is the individual grazer; the real "encounter" is the warren as terrain. GM ruling suggested: a mounted creature moving faster than half speed across a sodkin town makes a DC 12 Dexterity save each round or the mount falls prone and both it and rider take falling/trample damage; the rider is thrown. Tune to table.

SOLDIER-CASTE — noted in lore per the seed (broader-skulled jaw-heavy mobbers). Not separately statted; a warden runs as a sodkin with a slightly stronger bite. Kept to lore to honor the "tight/minor weight" instruction.

CANON COHERENCE — Azawahasi (id 440) is canon Sharabha (race-sharabha) savanna homeland, no settlements, big herds of antelope/wildebeest/elephants, real lions hunting alongside the lion-folk (azawahasi.md). The sodkin sits under all of that as small prey and invents nothing about the Sharabha. Cross-belt link: the Azawahasi sodkin and the Silwyn sicklehound (creature-sicklehound) share the southern grass belt; this file names the grass-belt packs as predators, and the public text of the sicklehound page does not mention sodkins — prose-only being↔being cross-reference (no edge-kind fits predator↔prey). The culture seed's "Grasstusk bull" is the Sharabha's prized MEGA-prey; the sodkin is deliberately the opposite end of the size scale, so no dedup collision.

EDGE (one only, one direction; reverse computes):
- culture/originatedIn → 440 (Azawahasi). Verified target resolves to azawahasi.md. Reverse NOT authored on Azawahasi. Prose names Sharabha/Plains of Eregnar for readability; no second edge.

NO scholar hedges; no boldface; straight quotes; no rule-of-three triads. Hook NPCs unnamed. Statblock validated at 0 statlint warnings (sodkin-dnd5e-standard).

CORRECTION: statblock is Tiny, 10 hp (3d4 + 3), to match an animal no larger than a fat hare.
