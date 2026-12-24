---
id: "creature-searbrood"
name: "Searbrood"
entityType: creature
blurb: "Finger-long colony vermin that live in the warm radiation seams of the Wastes and swarm anything that disturbs their heat."
tags: ["creature", "slab-underside", "wastes", "fire", "swarm", "vermin", "minor"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-fire", note: "endemic to the radiation seams; the colony's whole biology is built around banking and defending the seam-heat, and it cannot live away from it" }
role: soldier
statblocks:
  - { id: searbrood-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
Searbrood are finger-long vermin that live in colonies in the Wastes, on the underside of the world, packed into the cracks where heat leaks out of the rock. When anything disturbs a colony's crack, its soldiers pour out in a sheet and swarm the intruder. They want it driven away from the heat, and they have no interest in hunting it.

### What the warmth is worth
The cracks are called radiation seams, and they give the only steady heat that small animals can use. The burning rivers give off far more, but nothing can live close to them. A seam that vents reliably can keep a great deal of small life alive, so a searbrood colony that finds one seals itself inside and defends it.

The colony feeds on the same mineral crust that the crustgnaw rasps off the rock. It also breeds a caste of soldiers, which are larger and harder than the rest. Their only work is to boil out and mob whatever opens the seam to the cold. They are protecting the heat as much as the young, and the colony will sacrifice itself to keep the seam warm.

### How the mobbing goes
Searbrood bite to hold on. The soldiers swarm up a leg in a gnawing mat that gets heavier by the second, until a creature that meant to step over the seam can't lift its foot to step away. The larger animals that live around the seam then have time to reach it in the dark. Most of the danger comes from being stuck there when they arrive.

### Neighbors and predators
Searbrood compete with crustgnaws for the warm crust near a seam. The parasite called the thrallcyst will bore into a searbrood as readily as any other host, then steer the infested animal toward a hotter crack. The vaulthulk, a hill-sized grazer that creeps along the ground, sweeps whole colonies out of their cracks as it feeds.

Mobbing works well against the small predators of the Wastes, and a party of adventurers is a much bigger intruder than it is suited to stop. The colony will still fight them for the seam. A party that tries to clear it out will take injuries it could have avoided by going around.

### Hooks

*The seam that won't reopen.* A salvage route runs through a warm seam-crossing that a searbrood colony has sealed. Every convoy now loses an hour and a few people peeling the vermin off boots and faces before it can cross. Burning the colony out would open the crossing, but the seam would cool, and no new colony will bother to hold a cold seam. The small life that lived on its warmth would go too, and the route has quietly depended on it.

*The blastspore in the brood's seam.* A crew reports a warm seam held by an unusually fat, untroubled searbrood colony. A blastspore, a fungus that fires pods of choking spores, has rooted in the same crack and is fruiting hard. The searbrood graze around its base, and its spores drive off the larger animals they can't handle themselves. A party that comes expecting only vermin will walk into a spore cloud with the searbrood already on their legs.

*The warmth that moved.* A caravan has used one seam as a safe, warm halt for years. Now the searbrood there swarm travelers they never troubled before, although nothing about the seam itself has changed. A vaulthulk a mile off has died, and the warm pocket it sheltered went cold. Every searbrood colony for some distance has crowded onto the few seams left, and three broods' worth of soldiers now defend this one.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — the swarm-vermin SOLDIER of batch W10-3's slab-underside food web: CR 2, role soldier, niche swarm-vermin (both deficit-priority per the wave steering). A colony vermin of the radiation seams whose soldier caste boils out and MOBS intruders to hold the seam-warmth. The design lever is the soldier fantasy expressed as a swarm: it does not kill, it FIXES prey in place (speed-halving, clinging weight) at a seam-mouth where worse residents arrive — a creature that holds ground and turns a crossing into a chokepoint. Live GM lever: it closes a warm seam-crossing, and the only ways to reopen it cost the warmth that made the route worth using.

CANON COHERENCE (plane-material-plane.md; region-the-wastes.md): weight on the underside pulls toward Emphathum, so the seams are cracks in the ground of the Wastes, and the burning rivers run across the same ground. Radiation seams are a real feature there (the seam register is already established corpus-wide — hushknap/nullrasp/heatvent/coldwane all work seams). The "radiation seam vents steady warmth" is a small, consistent extension. attunedTo magic-fire = the seam-heat / burning-river register. No daemon, no lineage.

DEDUP / WHAT IT IS NOT (stated in-prose, "Not the grippet" — the required contrast): the near-neighbor is creature-grippet (Tiny clinging swarm, slab underside). Distinguished: grippet = MINION scavenger, takes the falling debris, holds no ground, a passive mat that flees bigger things; searbrood = SOLDIER, holds its warm seam and attacks outward to defend it. Different role, different behavior, opposite disposition (flee vs hold). The crustgnaw appears only as an ecological competitor for the crust, NOT as the dedup beat (that is grippet's job). Also not creature-cinderspark (darting fire-MOTES, skirmisher) — searbrood is a sessile colony of jointed vermin, not free fire-motes.

FOOD-WEB CROSS-REFERENCE (named in-prose, "Where it sits in the web" + hooks): grazes the crust alongside crustgnaw (#1, competitor); shares/defends the hot seam that blastspore (#3) roots in (a named symbiosis — brood grazes fungus base, fungus spores cover the brood); is a host pool and prey for thrallcyst (#4); crowds onto fewer seams when a vaulthulk (#5) dies and a warm pocket goes cold (hook 3, ties the whole web together).

RESOLUTION-BEAT: none (no death-residue, no banned beat). The "seam cools if you burn them out" in hook 1 is a live ecological trade-off, not beat (i) futility — clearing them WORKS, it just costs you the warmth.

NAME: "searbrood" = sear (the searing seam-heat / radiation) + brood (the colony and its soldier caste). Head -brood, fresh single-use (corpus 0, grep-confirmed). Slug + name grep-clean. Appended to repo Wave 10 ledger.

VOICE: definitional open (not cosmology — keeps the batch's one cosmology-opener for the vaulthulk), straight quotes, no boldface, burstiness, no rule-of-three, no scholar hedge, no "not undead" line. Section order distinct from the other four (open → worth → mechanism → dedup → web → hooks).

FACTS CHANGED. The burning rivers run across the ground of the Wastes, not overhead. A dead vaulthulk is carried off by the tornadoes and does not fall.
