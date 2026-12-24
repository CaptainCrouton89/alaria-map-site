---
id: "creature-almsroot"
name: "Almsroot"
entityType: creature
blurb: "A fen-spanning root that lures the living into its cradle and keeps them alive for weeks; the marsh villages tithe it to be spared."
tags: ["creature", "plant", "swamp", "lure"]
weight: major
atmosphere: sacred
relations:
  - { rel: origin, kind: createdBy, target: "daemon-uihona", note: "Uihona's domain is the death that grows leaves; the Almsroot is that renewal grown a single bole and turned on the living, taking them in to feed a cycle that never gives back" }
role: controller
statblocks:
  - { id: almsroot-dnd5e, system: dnd5e, label: "Standard", cr: 9 }
review:
  aiWritten: false
  action: keep
---
The Almsroot is a single plant the size of a small lake, and almost all of it is underwater. It grows in the Ogzwad fen, at the wild southeastern edge of Phirexes, where the swamp-queen's control is weakest and the marsh villages have to make their own arrangements with the things that live there. It lures people into the water and keeps them alive there for weeks while it feeds on them. When it goes hungry it reaches further out for victims, so over the generations the villages around it have taken to feeding it.

### The cradle

A single bole, the plant's trunk, stands at the center of the fen. From it a web of root and pale lure-flowers runs out under acres of black water. The plant controls what the fen looks like to anyone crossing it. A channel deep enough to drown a horse looks like firm reed-mat, and a hummock that looks solid gives way underfoot. Travelers who trust their eyes are steered toward the deep places where the tendrils wait, and they never notice they are being led.

There the flowers open and breathe out a sweet, heavy cloud. Anyone who breathes it feels neither fear nor pain. They become certain that the kind and reasonable thing to do is lie down in the soft water and stop. The tendrils draw them under into the root-cradle, the mass of roots where the Almsroot holds its victims. They stay there in a stupor, drained a little at a time over weeks, while the marsh closes over the place where they went in.

### The tithe

The fen-villages of Ogzwad worked out long ago how to keep the plant off them. A fed Almsroot sends its lures no further than its own water. A hungry one reaches for the villages. So once a season they give it a person, usually a condemned murderer or a war-captive. In lean years it may be a volunteer too old or too sick to live through another winter. The villagers walk the offering to the water's edge and let the cloud take them. None of them will quite call this worship, and none of them will skip it.

They call it mercy, because the people who go in go in smiling. They also tell themselves they are planting their dead the way the Uihonaii orcs do, whose dead are planted in long groves and become trees. The villagers avoid saying aloud that the orcs plant people who have already died. The Almsroot takes the living, and all that grows from them is more fen.

The likeness to the orcs' custom has a cause. The Almsroot was made by Uihona, the daemon of tree-rebirth whom the Uihonaii worship. Her renewal always has to be worked for: the orcs dig every spring, and she gives them trees. The Almsroot demands the same kind of regular labor from the villages, and all they get for it is to be left alone until the next season.

### Reaching the cradled

Everyone the Almsroot has taken and not yet finished is still alive, held underwater in the roots. If the central bole is burned or broken, the cradle loosens. People who have been under for fewer than nine days or so can then be cut out, dragged to the surface and revived. They come up dazed and half-drowned, missing a few weeks of memory. Anyone held longer is too far gone into the root to save, and only the outline of a body is left.

The villages know almost to the day how long each tithe has been under. They could go in after their own people while there is still time, and every season they choose not to. Outsiders willing to burn the bole can give a fen back a dozen living people it had already grieved.

The difficulty is the fire. The plant grows back from any damage except burning, and the bole sits in standing water. A party has to find a way to get a very hot blaze into the middle of a wet fen, past the false footing and the flowers, before the nine days run out.

### Hooks

*The season's tithe.* A fen-village has chosen its offering for the year, and it is someone the party has reason to want alive: a witness, a guide, or a child whose mother has followed the party out of Ogzwad and is hammering on doors for help. The villagers take no pleasure in it, and they will be hard to persuade. They have lost people to a hungry Almsroot before, and they expect it to reach their wells if they skip the tithe. The party can burn the bole, which the village will not thank them for, or look for another way to keep the plant away. Nobody in living memory has found one that lasted.

*Nine days.* Word reaches a town upriver that a caravan vanished into the Ogzwad fen eight days ago. The lone survivor says the others walked into the water smiling. If the survivor counted right, six of them are still down in the root, and their time runs out tomorrow or the day after. The party can just reach the bole, burn it and pull them up if nothing goes wrong on the way. The queen will send no soldiers. A party that arrives a day late will find nobody left to save.

*The custom that spread.* A second fen, a long way from Ogzwad, has started keeping the tithe. Each season its people choose an offering and walk them to a stand of pale water, though nobody has found an Almsroot there. A bole may have taken root unseen and begun to reach. Or the custom may have come with a refugee from Ogzwad who could not give up what had kept his village alive, and who now has his neighbors feeding living people to an ordinary swamp. If there is a bole, the party has to burn it. If there isn't, they have to convince the village to stop. To find out which, they will have to watch the next offering walk into the water and see whether anything takes them.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CANON. A CR9 plant keystone (role: controller), filling the THIN plant niche in a sanctioned swamp slot. A single fen-spanning organism (one bole, acres of root) that LURES and IMMOBILIZES the living and holds them alive as a slow larder — a controller built on terrain-illusion (False Footing), a charm-lure (Soporific Bloom), grapple-and-pull tendrils, and the Engulfing Cradle. It does NOT make puppets, does NOT animate the dead, and CAN be killed (destroy the bole). Placed in Ogzwad Swamp (id 3104), canonically "the southeastern corner of Phirexes, a remote marshland where the queen's control is weakest" (ogzwad-swamp.md) and Phirexes itself "creeping dread disguised as salvation" (phirexes.md) — both consumed directly: the queen can't protect Ogzwad, so the villages make their own bargain, and the lure literally is dread-as-salvation (the cloud feels like merciful permission).

WHY HERE / EDGE (one, one direction; reverse computes): origin/createdBy → daemon-uihona (verified in compiled.json). Uihona is the current-cohort daemon of "tree-rebirth, cyclic renewal, the death that grows leaves," whose Uihonaii orcs lay their dead in the sacred soil, where the bodies become trees, so a village reads as "a forest of dead family," and whose "renewal is labor" (daemon-uihona.md). I did NOT claim the Ogzwad villages ARE Uihonaii or that they formally worship Uihona — the createdBy edge is "daemon as MAKER" (explicitly sanctioned by the wave brief; NOT a daemon-spawned NICHE — the niche is plant). The lore-complication (set a rule, invert it): Uihona's gift is the GENTLE planting of the DEAD into trees; the Almsroot is that same domain grown to one hungry bole and turned on the LIVING, "renewal that demands feeding... a cycle that takes and gives back nothing but more fen." That extends Uihona's canon ("renewal is labor, never a free gift") to its dark limit without contradicting it. The marsh frames the tithe as planting-its-dead (a deliberate, false comfort the text flags); the real difference is living vs. dead, stated in-prose.

DISTINCTNESS ("what it is NOT" in-body, required — two near-neighbors):
- race-rusalka.md: solitary swamp predator that wears a desire-shaped beautiful face and EATS human FLESH. The Almsroot wears no face, reads no one, is a PLACE not a person, holds catches ALIVE, and can't be escaped by seeing through a disguise. Stated in-body.
- creature-pale-congregation.md (the swamp/fungal exemplar, originatedIn 993 Plenjorn): a distributed FUNGAL mind that fruits walking puppets from the DEAD and is unkillable because it is the forest floor; beat = corpse-seeds-next. The Almsroot is deliberately its opposite on every axis — ONE plant with ONE killable heart, holds the LIVING not the dead, makes no puppets, and resolves on a RESCUE-CLOCK not a corpse-seed. Stated in-body ("the drowned-wood fungus... cannot be killed because it is the whole forest floor"). This is the load-bearing dedup: I placed it in Ogzwad/Phirexes, NOT Plenjorn (993), precisely to avoid stacking a second distributed-organism on the Pale Congregation's fen.

RESOLUTION (beat = rescue-clock (iii), used ONCE in this batch). The cradled are held ALIVE; destroy the bole and those under ~9 days can be revived, longer = gone. A real, gameable rescue clock with a hard limit, and a live lever (a fen's grieved dead are recoverable; the villages keep the count). NO death-residue section (a killed Almsroot is a mass of rotting root and a drained fen — implied, not given a "what it leaves behind" closer). "Not undead" disclaimer not needed (it never touches the dead) — avoided entirely, which also keeps it off the Pale Congregation's register.

CANON SAFETY. No death-strand claim, no necromancy, no daemon-lineage (Uihona is only the MAKER via edge; nothing depends on parent/child daemon teaching). Phirexes "queen" referenced exactly as canon frames her (a swamp-queen whose control is weakest in Ogzwad) — no new claim about her identity. No scholar attribution; hook quest-givers unnamed.

NAME. "Almsroot" — alms (a tithe/charity given) + root (the plant). A root fed by alms; the tithe-economy in one word. Grep-clean; head "-root" unused by any creature slug; not -jack/-hound or a reserved head. Unaligned (it is a hungry plant, not a malice — the horror is the bargain around it, which is why atmosphere is "sacred," the false-holiness of the tithe).

ROLE/STATBLOCK: CR9 controller; rooted (walk 0); fire vulnerability + Regeneration as the kill-lever (forcing the "fire in a wet fen" problem); Living Larder trait carries the rescue-clock arithmetic; DC 16 = 8 + PB4 + CHA4 on Soporific Bloom / False Footing; Root Tendril +9 = STR5+PB4, grapple escape DC 16. SRD analog: a shambling-mound / treant-style plant grappler reflavored to a lure-larder controller. statlint clean at 0 warnings.

PROSE PASS: the body now names the Uihonaii (previously "the orcs of the long groves") and states outright that Uihona made the Almsroot, matching the createdBy edge. No other facts changed.

STATBLOCK FACT CHANGED: Engulfing Cradle used to deal damage every turn without end. The damage now stops once the victim falls into the stupor or drops to 0 hit points, so people survive in the cradle for weeks as the page says.
