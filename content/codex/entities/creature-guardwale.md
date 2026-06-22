---
id: "creature-guardwale"
name: "Guardwale"
entityType: creature
blurb: "A corded fungal warrior that keeps the deep rot-mounds from being looted by carving a wall of white flesh and hard spores around them."
tags: ["creature", "forest", "fungal", "plant", "soldier", "forest-guard"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "its armor and control muscles are fed through song-vibrated decay where Gaeic melodies run through old root channels" }
  - { rel: culture, kind: originatedIn, target: "268", note: "its oldest known nests are in Pathanul's saturated interior, where time-thick rot and old deadfall are constant" }
role: soldier
statblocks:
  - { id: guardwale-dnd5e-standard, system: dnd5e, label: "Standard", cr: 3 }
review:
  aiWritten: false
  action: keep
---
A guardwale is a fungal combatant that rises at the edge of a rot node and wraps itself around any new knotted growth that appears nearby. It stands and hardens; speed is not its tool.

### The wall it builds
When a fresh knotbed appears, the guardwale is often the second body there. Its body is layered bark and hyphae, knotted into ridges. It uses those ridges to strike and block escape routes.

The thing it guards are its kin, mostly mirkmoss and needleknot colonies and the fresh nests of cloudslick when those are within reach. If you break the first knotbed, the guardwale moves into the open and stays until the next one is raised. If you retreat too quickly, it drags the line shut at the next turn and the corridor closes.

### The thing it is not
A guardwale is not a Snagheap. A Snagheap is mindless deadfall moved by the ground-song. The guardwale is minded, and it is mobile enough to choose which patch to defend.

It is not the old deadfall itself either. It is not dead wood pretending to stand. The guardwale has a rhythm. It attacks and withdraws in a fixed rhythm, all designed to keep the core patch of spores covered.

### Why people fear it
The hardest part is that a guardwale kills less than it teaches a patrol where not to step. In the old tracks through Pathanul, one creature can reroute a chase by standing on a narrow line and forcing a party to spend three rounds moving around a knotbed they could have crossed if they were alone. One guardwale does not win a battle. It makes every second creature in the band pay for it twice.

### Hooks
*The line that doubled back.* A ranger in Pathanul found three dead guides around one knotbed and a fourth guide half-dead, alive and trapped in the same line because a guardwale made the safe exit impossible. The line now has a live lever: either clear every active knotbed first, or accept that the route keeps changing until dusk.

*The logging guard.* Two logging crews argued over who gets first right to cut a deadfall line beneath a Pathanul hollow. One crew moved the timber anyway, and in the night a guardwale came for the second knotbed where they dumped spoil. They returned with steel and rope, and the village knows if they cut the line now, they answer a war of knots through the next season.

*The price of training.* A Promisewood training band learned this while testing a blind-route exercise. The first two skirmishes were won, then a guardwale dropped into their spare knot line and turned an easy flank into a three-day retreat with two bitten horses. The commanders kept the exercise, but now they send one knot-breaker and one rot-net before every drill.

<!-- author-notes -->
GM answers / mystery:
- The guardwale is a direct defender of knot ecosystems. It does not roam widely and it does not hunt unless a line is threatened.
- Its behavior is deterministic and patterned: it activates when a nearby knotbed is established or threatened, then moves to cover likely exits.

Canon-coherence:
- `cosmology/attunedTo -> magic-gaeic-melodies` is a valid ecological tie.
- `culture/originatedIn -> 268` is valid and aligned with deep Pathanul rot and old deadfall.
- No added plane edges, no spirit or memory mechanics.

Dedup / what-it-is-not:
- Not a Snagheap: it has directed movement, patterned attacks, and active defense behavior.
- Not a corpse-haunt: it has no language claim, no possession, no undead traits, and no memory transfer.
- Not a sentry spirit: no supernatural command language, no rites to bind or break it.

Food web:
- Defends mirkmoss and needleknot beds by standing between them and raiders.
- Protects cloudslick brood pockets from opportunistic scavenging.
- Helps reroute fangfern ambushes by forcing prey movement and delaying pursuit.

Edge summary:
- `magic-gaeic-melodies` and `268` only.

Difficulty / balance:
- CR3 soldier role because it has a clear single-purpose combat pattern, moderate multiattack damage, and no hard crowd-control core.
- No excessive resistances or bonus actions to keep it tactical but bounded.