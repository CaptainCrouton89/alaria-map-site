---
id: "creature-gritburr"
name: "Gritburr"
entityType: creature
blurb: "A fist of gravel on a Wurmspine pass that is really a stone-shelled tick, waiting for something warm to walk close enough to spring."
tags: ["creature", "mountain", "parasite", "wurmspine", "skirmisher"]
weight: minor
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "2462", note: "endemic to the Wurmspine passes; a scree-mimic ectoparasite that latches onto warm hosts crossing the high roads" }
role: skirmisher
statblocks:
  - { id: gritburr-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A gritburr is a stone-shelled parasite that spends most of its life pretending to be a rock. At rest it is a fist of gray gravel like any other on a Wurmspine pass, shell drawn shut, and nothing about it gives the lie until a warm body comes within reach — it reads footfall and the heat of blood straight through the ground before it can see a thing. Then it springs, an ugly short leap onto leg or flank, bites in through hide, sets its shell-hooks, and feeds on warmth and blood until something pries it loose or it has had its fill and drops back down into the scree to digest. One is a nuisance you crush underfoot. A pass gone thick with them is a different problem.

### The unwatched passes

The Wurmspine is Tarkhon's northern wall, the long broken range that holds the empire's back door shut against the orcs of the Hedroscobb — and Tarkhon, which pays for a thing only while the thing turns a profit, has all but forgotten it. The passes are held by the Uline dwarves of the Vogenfeld garrisons, fewer and poorer every year, and more resentful for it, unpaid by an empire that remembers its northern wall only when something comes over it. Scouring vermin out of the scree is the slow, thankless work that keeps a road open, and there are no longer enough dwarves with reason to do it. So the gritburrs spread. They drop onto the mossconies that graze the high scree and ride them feeding; they drop onto the pack-mules of the caravans and ride those just as well. A single one a traveler picks off and crushes. A mule-train crossing a pass riddled with them arrives at the far side a little slower each day, bled gray, some animals gone down and not getting up — and the only land road over the Wurmspine gets a fraction worse each season, because the empire will not pay to keep it good and the men who once did are drifting away.

Do not take a gritburr for an ambush-hunter, and never for a carrion-beast. It does not kill what it lands on and will not touch what is already dead, the way the highland cairncur do; it takes its meal of warmth and blood and leaves the host alive to be bled again.

*The road no one is paid to keep.* A Vogenfeld pass has gone so thick with gritburrs that the last two caravans lost half their mules to them, and the carriers now refuse the route — which shuts the only land road between the empire's north and everything beyond the Wurmspine. The dwarves who garrison it know exactly how to scour a pass clean and have not been paid in three years to do it. They will clear the road for a party that makes it worth their while, or that turns up with the back-pay Tarkhon never sent.

*What the mules are really carrying.* A caravan reaches a Tarkhon town with its mules sickening and dying days after the crossing, and a merchant who can ill afford the loss is sure a rival poisoned them. The truth is duller and worse: the animals came in riddled with gritburrs that latched on in the passes and rode down under the packs, and by now there are more of the things loose in the town's own stable-yards than anyone wants to count.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CANON. A small stone-shelled ectoparasite (niche parasite, CR2, role skirmisher) endemic to the Wurmspine passes (id 2462, within Tarkhon, id 2455). At rest it is indistinguishable from a fist of loose gravel (False Scree, DC16 to spot, can Hide while observed amid stone); it senses a warm body by footfall and heat through the ground (Heat-Sense, tremorsense 30, surprise burst); it springs (Spring bonus-action leap), latches and bites in (Latch +4, attaches, drains while attached, host pries it off DC12), feeds, then detaches and scuttles back into the scree. The body's behavior is authored straight off those statblock features.

WHY HERE / LIVE LEVER (canon integration). The Wurmspine is canonically Tarkhon's forgotten northern frontier wall against the orcs of the Hedroscobb/Wildwood; Tarkhon is a chokepoint empire that pays only while trade pays, and its Uline dwarves of the Vogenfeld passes are increasingly few, unpaid, and resentful. The live lever: there are no longer enough paid dwarves to keep the scree scoured, so the only land road over the Wurmspine is quietly degrading — singly the gritburr is harmless, but an infested pass bleeds a pack-train white over days, and Tarkhon will not pay to fix what it has forgotten. This is the unpaid-frontier / decaying-route hook stated plainly, no daemon, no cosmology.

RESOLUTION BEAT = NONE. It does not kill (host left alive), does not disgorge a victim on death, no rescue-clock, no corpse-seeds-next. NO RESIDUE SECTION — a dead gritburr is one clause: a cracked empty shell, nothing to harvest. Minor weight, so the residue section is forbidden anyway.

DEDUP / "WHAT IT IS NOT" (in-body, one clause). Distinguished from a scree-camouflaged ambush PREDATOR and from a carrion-beast — it neither kills nor scavenges; it feeds and leaves the host alive. Light contrast with creature-cairncur (the existing highland carrion-beast, which works the already-dead) sharpens the line. Own phrasing, not echoing Quernmaw's or Cragstoop's contrast closers.

NAMING. "Gritburr" — grit (the scree it hides in / its stone shell) + -burr (a thing that catches and clings to a passing body). Slug + name grep-clean (gritburr: 0). HONEST head-check: the -burr head is NOT unused corpus-wide — creature-sickleburr and creature-mercyburr already carry it — but this BATCH contributes exactly one -burr (gritburr), which satisfies the ≤1-of-any-head-per-batch gate; the batch heads are -maw / -stoop / bare / -burr / -cony, all distinct from one another. The name was locked by the build spec and its statblock already ships, so it is fixed regardless.

FOOD-WEB (Wurmspine cluster). Parasitizes creature-mosscony (this batch, the colonial grazer base) and caravan pack-mules; named ties to the Uline dwarves (race-dwarf-uline) of the Vogenfeld passes and the Tarkhon frontier. Bottom-of-web cluster with mosscony; both feed the passes' predators.

EDGE (one, outward, verified). culture/originatedIn 2462 (The Wurmspine; confirmed in compiled.json). Reverse not authored; prose names Tarkhon / Uline dwarves / Vogenfeld / Hedroscobb / mossconies / cairncur for auto-link. statlint --strict clean for gritburr-dnd5e-standard (unchanged this session).

VOICE / SHAPE. Minor weight = short: definitional opener + one section + two folded *italic-title* hooks, deliberately with NO "### Hooks" header (a structural divergence from the standard-weight siblings, which all close on ### Hooks). No boldface; straight quotes; no rule-of-three triads; no AI-vocab; unnamed quest-givers.
