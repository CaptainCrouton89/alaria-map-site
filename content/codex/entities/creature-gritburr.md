---
id: "creature-gritburr"
name: "Gritburr"
entityType: creature
blurb: "A stone-shelled tick of the Wurmspine passes that looks like a fist of gravel until something warm walks close enough to bite."
tags: ["creature", "mountain", "parasite", "wurmspine", "skirmisher"]
weight: minor
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "2462", note: "endemic to the Wurmspine passes; a scree-mimic ectoparasite that latches onto warm hosts crossing the high roads" }
role: skirmisher
statblocks:
  - { id: gritburr-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.25 }
review:
  aiWritten: false
  action: keep
---
A gritburr is a stone-shelled parasite that lives in the loose rock of the Wurmspine passes. At rest it keeps its shell drawn shut and looks like any other fist of gray gravel. It feels footfalls and the heat of blood through the ground, so it knows a warm body is coming before it can see one. When the body is close enough, the gritburr makes a short leap onto a leg or flank, bites through the hide and sets the hooks on its shell. It feeds on warmth and blood until something pries it loose or it has had its fill, and then it drops back into the scree to digest.

A gritburr leaves its host alive, so the same animal can be bled again. It has no interest in the dead, which it leaves to scavengers like the highland cairncur. A traveler who finds a single gritburr can pick it off and crush it underfoot. The danger comes when a pass is thick with them and every animal in a caravan is carrying several.

### The neglected passes

The Wurmspine is the long, broken range along Tarkhon's northern frontier, and its passes are all that separates the empire from the orcs of Hedroscobb. The Uline dwarves of Vogenfeld garrison those passes. Tarkhon owes them a yearly tribute for it, but the empire dislikes paying for anything that turns no profit, and it remembers its northern frontier only when something comes over it. What it sends now is late and short. The garrisons are smaller, poorer and more resentful every year.

Keeping a road open through the passes means scouring the vermin out of the scree, which is slow work that nobody thanks the dwarves for. Too few of them are left with any reason to do it, so the gritburrs are spreading. They feed on the mossconies that graze the high scree, and they ride a caravan's pack-mules just as readily. A mule-train that crosses an infested pass gets slower each day as its animals lose blood, and some of the mules lie down and never get up. This is the main road over the Wurmspine, and it gets a little worse each season.

*The road no one is paid to keep.* One Vogenfeld pass is so thick with gritburrs that the last two caravans lost half their mules. The carriers now refuse the route, which closes the main road between the empire's north and the country beyond. Traders can still try the narrow valleys of the Wurn Mountains, where the Stone Men take tolls and turn people back. The dwarves who garrison the pass know exactly how to scour it clean, but they have not been paid for the work in three years. They will clear the road for a party that makes it worth their while, or for one that turns up with the back-pay Tarkhon never sent.

*What the mules are really carrying.* A caravan reaches a town in Tarkhon, and days after the crossing its mules begin to sicken and die. The merchant who owns them can ill afford the loss and is sure a rival poisoned them. The real cause is gritburrs, which latched on in the passes and rode down into town hidden under the packs. They have since spread into the town's stable-yards, and there are already more of them there than anyone wants to count.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CANON. A small stone-shelled ectoparasite (niche parasite, CR 1/4, role skirmisher) endemic to the Wurmspine passes (id 2462, within Tarkhon, id 2455). At rest it is indistinguishable from a fist of loose gravel (False Scree, DC16 to spot, can Hide while observed amid stone); it senses a warm body by footfall and heat through the ground (Heat-Sense, tremorsense 30, surprise burst); it springs (Spring bonus-action leap), latches and bites in (Latch +3, attaches, drains while attached, host pries it off DC12), feeds, then detaches and scuttles back into the scree. The body's behavior is authored straight off those statblock features.

WHY HERE / LIVE LEVER (canon integration). The Wurmspine is canonically Tarkhon's forgotten northern frontier wall against the orcs of the Hedroscobb/Wildwood; Tarkhon is a chokepoint empire that pays only while trade pays, and its Uline dwarves of the Vogenfeld passes are increasingly few, unpaid, and resentful. The live lever: there are no longer enough paid dwarves to keep the scree scoured, so the main road over the Wurmspine is quietly degrading — singly the gritburr is harmless, but an infested pass bleeds a pack-train white over days, and Tarkhon will not pay to fix what it has forgotten. This is the unpaid-frontier / decaying-route hook stated plainly, no daemon, no cosmology.

RESOLUTION BEAT = NONE. It does not kill (host left alive), does not disgorge a victim on death, no rescue-clock, no corpse-seeds-next. NO RESIDUE SECTION — a dead gritburr is one clause: a cracked empty shell, nothing to harvest. Minor weight, so the residue section is forbidden anyway.

DEDUP / "WHAT IT IS NOT" (in-body, one clause). Distinguished from a scree-camouflaged ambush PREDATOR and from a carrion-beast — it neither kills nor scavenges; it feeds and leaves the host alive. Light contrast with creature-cairncur (the existing highland carrion-beast, which works the already-dead) sharpens the line. Own phrasing, not echoing Quernmaw's or Cragstoop's contrast closers.

NAMING. "Gritburr" — grit (the scree it hides in / its stone shell) + -burr (a thing that catches and clings to a passing body). Slug + name grep-clean (gritburr: 0). HONEST head-check: the -burr head is NOT unused corpus-wide — creature-sickleburr and creature-mercyburr already carry it — but this BATCH contributes exactly one -burr (gritburr), which satisfies the ≤1-of-any-head-per-batch gate; the batch heads are -maw / -stoop / bare / -burr / -cony, all distinct from one another. The name was locked by the build spec and its statblock already ships, so it is fixed regardless.

FOOD-WEB (Wurmspine cluster). Parasitizes creature-mosscony (this batch, the colonial grazer base) and caravan pack-mules; named ties to the Uline dwarves (race-dwarf-uline) of the Vogenfeld passes and the Tarkhon frontier. Bottom-of-web cluster with mosscony; both feed the passes' predators.

EDGE (one, outward, verified). culture/originatedIn 2462 (The Wurmspine; confirmed in compiled.json). Reverse not authored; prose names Tarkhon / Uline dwarves / Vogenfeld / Hedroscobb / mossconies / cairncur for auto-link. statlint --strict clean for gritburr-dnd5e-standard.

VOICE / SHAPE. Minor weight = short: definitional opener + one section + two folded *italic-title* hooks, deliberately with NO "### Hooks" header (a structural divergence from the standard-weight siblings, which all close on ### Hooks). No boldface; straight quotes; no rule-of-three triads; no AI-vocab; unnamed quest-givers.

PROSE PASS. One fact changed to match other pages: the body used to call the Vogenfeld dwarves "unpaid" by the empire. vogenfeld.md, middle-sea.md and tarkhon.md have the yearly tribute still arriving, late and at a fraction of what was promised, so the body now says that. The three years without pay in the first hook stay, as money owed to one garrison for clearing its own pass. The contrast with ambush predators and carrion-beasts is now stated as what the gritburr does (leaves its host alive, ignores the dead).

CORRECTIONS. The statblock is now a Tiny beast with 7 hp (2d4 + 2) at CR 1/4, to match a fist-sized animal that a traveler can crush underfoot; Latch is +3 to hit (PB 2, Str +1). The road is the main road over the Wurmspine and no longer the only one, because traders also use the Wurn valleys (vogenfeld, wurn-mountains).
