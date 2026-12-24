---
id: "creature-drownsand"
name: "Drownsand"
entityType: creature
blurb: "A living sink buried under desert dunes, left over from a dead goddess's power, that dries up wells and drags travelers under the sand."
tags: ["creature", "desert", "daemon-spawned"]
weight: standard
atmosphere: cursed
role: lurker
statblocks:
  - { id: creature-drownsand-dnd5e, system: dnd5e, label: "Standard", cr: 8 }
relations:
  - { rel: origin, kind: createdBy, target: "daemon-asha", note: "a buried pocket of Asha's dead domain of dry-emptiness, lodged in the deep sand and warping the ground around it; residue of a goddess seventy thousand years gone, not an active miracle" }
review:
  aiWritten: false
  action: keep
---
A drownsand is a living sink buried deep under the desert. The dune above it looks ordinary until someone stands on it and the sand begins to give way. The creature is enormous and slow. It dries out the ground around it, empties the wells, and drags down whatever slides within its reach.

Drownsands are left over from the power of Asha, the Golden Age goddess of deserts and dry-emptiness. She has been dead for seventy thousand years, but the lifeless dryness she ruled over still gathers in the deepest and oldest dunes. Where enough of it collects in one place, it becomes a drownsand and starts to pull at the sand and water around it.

The damage to the land comes first. Within a stone's throw of a buried drownsand, the sand slides slowly toward a center, and a careless traveler is carried downhill toward the creature. A full waterskin set on the ground there is bone-dry when its owner picks it up. The wells and springs fail over a much wider area, up to about a day's travel away, as the water is pulled down out of the rock. They fail one after another over months or years, slowly enough that a caravan road can be lost before anyone understands why.

When a beast or a traveler is trapped in the sliding sand, a limb of compacted sand surges up and closes around the catch. It drags its victim down into the sink, where there is no air to breathe and the dry sand draws the moisture out of the body. The scavengers of the deep desert stay away from the ground around a drownsand. The husks it leaves are too dry even for them, and they have learned to recognize the smell of the place.

Killing a drownsand means fighting it on the ground it controls. Its attackers have to break up the sink before it swallows any more of the road, and the sand keeps pulling them toward the creature while they work.

*The road of dead wells.* A caravan charter has lost four wells in two years along its best route through the Sandreach. They failed in a line, each one closer to a single stretch of open dune, and the surveyors sent to find out why have stopped coming back. The guides now refuse to cross that stretch, where they say the sand slides the wrong way. A drownsand is growing under it. The charter must either pay someone to fight the creature in its own shifting ground or give up the route for a four-day detour that will ruin the trade.

*The two emptinesses.* A trade agent brings the charter worse news. The drownsand under the caravan road is spreading faster than such an old remnant should, because the deep desert around it has lately become drier than the season can explain. The cause is the Long Noon, an elemental that holds part of the Sandreach in constant midday and dries up its water. The drought it makes is feeding the drownsand, and the Long Noon is closer to the wells than anyone at the charter has been willing to say. Even if the drownsand is killed, the wells will not be safe while that drought goes on.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / SLOT. F4, Wave 14 Batch F: CR8 lurker, niche daemon-spawned, biome desert. Standard weight. The live GM lever: it is TERRAIN-CORRUPTION, not an ambush-eater — the threat is the dead ground (a sink that slides toward it + every well/spring in reach emptied), so it kills a CARAVAN ROAD by drying it well-by-well long before it kills a person, and the table-problem is locating/fighting a thing buried in ground it warps in its favor (or abandoning the route). Hook 2 threads it to F5 (the Long Noon feeding the emptiness back into the deep desert — drownsand as symptom).

DEAD-DAEMON COHERENCE (load-bearing; daemon-asha DEAD = createdBy RESIDUE only). Identical logic to welldredge/pallshimmer and stated in-body ("nothing reaches down to make a drownsand and nothing tends it"): Asha dead ~75,000 ya, no reserve, no miracle; the drownsand is the material dry-emptiness lodging DEEP and gathering into a pocket. createdBy is an origin/causal claim about her dead domain, no lineage downstream, no breeding (it gathers, it does not reproduce).

WHY createdBy daemon-asha NOT worships daemon-zarn-ik (the brief's explicit fork: "createdBy daemon-asha OR worships daemon-zarn-ik (if living-devotion framing) — pick ONE and justify"). Chose createdBy daemon-asha. Justification: a drownsand has NO will, NO prayer, NO devotion — it is mindless residue (INT 5, an elemental pocket of dead condition). worships is an active-devotion relation (a creature venerating a LIVING daemon, as Sunscour worships the living Zarn'ik); applying it here would falsely impute agency/piety to a thing that has none, and would mis-frame dead-domain residue as living religion. Zarn'ik is the daemon of desert SURVIVAL and the watch the sand keeps — the drownsand is the opposite (a thing that kills survival, empties the watch's wells), so even thematically it is Asha's death-residue, not Zarn'ik's living gift. createdBy daemon-asha is the one truthful edge; daemon-zarn-ik is deliberately NOT used here.

DEDUP (anti-clone vs §4):
- creature-wellwidow (CR8 lurker, desert, aberration): BURIED at an oasis, lets thirst deliver prey to its tendrils, keeps the spring SWEET so the thirsty keep coming. Drownsand is the inverse — it EMPTIES every well/spring (makes water impossible, doesn't bait with good water), and its primary threat is terrain-corruption over a whole stretch, not a single ambush at a single oasis. Same CR8 + lurker but opposite water-relationship (preserves water to lure vs destroys water to deny) and opposite scope (one spring vs a road of wells). Logged so the read-five sees the deliberate inversion.
- creature-sandshroud (desert lurker, ambush): a flat SAND-SWIMMER that rises under bunched crowds to eat massed feet. Drownsand does not swim or hunt crowds — it is a fixed buried pocket warping a region; the sliding sink, not a strike from below, is the lever. Different mechanic, different scale.
- creature-blightauger (CR7 wastes lurker, parasite): buried, bores into megafauna and rides it draining. Drownsand bores into nothing; it corrupts ground, not hosts. No overlap beyond "buried."
- creature-welldredge / pallshimmer (Asha residue): same maker, deliberately a THIRD distinct form — well-bottom salt-body (artillery) vs noon-flat air-front (soldier) vs deep-sand buried sink (lurker). Three expressions of one dead domain, each its own role/mechanic/habitat; logged as intentional family, not repetition.

EDGE (one, one direction; reverse computes): origin/createdBy → "daemon-asha" (verified on disk: content/codex/entities/daemon-asha.md). Reverse NOT authored. Prose names Asha, welldredge, pallshimmer, the Long Noon's "dominion" for readability/auto-link.

CANON. Death-hygiene clause folded mid-body (not undead, no rest, no rite), one varied clause, not the opener — rotated vs pallshimmer's wording. No new Asha cosmology. "Seventy thousand years" = locked ~75,000-ya death. No claim downstream of the deferred daemon-lineage mechanic.

FOOD-WEB CROSS-LINKS (prose, by name): local scavengers refuse the dead ground around a drownsand (no edible carrion); faregust (F2) founders at the sliding rim of its sink (named in faregust notes/hook); the Long Noon (F5) feeds the emptiness that grows it (hook 2). Welldredge + pallshimmer named as sibling Asha-residue.

NAME. "Drownsand" — drown (it drowns its catch in dry sand — the irony: drowning where there is no water) + sand. Head -sand: grep-verified 0 prior uses as a SUFFIX in creature-*.md and corpus-names.txt (the only "sand" hits are PREFIXES — Sandshroud, Sand Dragons; -sand as a head is fresh; Batch F exclusive head). Slug creature-drownsand collision-checked clean.

ROLE/STATBLOCK. role lurker; creature-drownsand-dnd5e.yaml CR8, PB+3. SRD analog: bulette/roper buried-ambusher chassis upscaled, reflavored to terrain-warp. Desert Residue (not undead/no rest); Earth Glide (buried-lurker stealth, indistinguishable from dune); Dead Ground (the 20-ft sink: difficult terrain + DC 16 STR = 8+PB3+STR5 pull-and-prone, and water-skins in it run dry; wells and springs fail slowly within about a day's travel — the terrain-corruption lever). Sand-Drag +8 = PB3+STR5, 2d8+5, grapple escape DC 16; Founder (drag under, blinded+restrained+no-breath + 2d8+3 necrotic desiccation/turn). HP 133 (14d12+42, flat 42 = CON+3 × 14 ✓). passivePerception 15 = 10 + perception 5 (WIS+2 +PB3). saves con +6 (3+3), wis +5 (2+3). Hand-verified. No legendary (lurker).

Changed fact: the scavengers that avoid a drownsand are local to the deep desert. Reekbasks live only along the Bone Hills, as `creature-reekbask.md` says.

PROSE PASS. Hook 2 now names the Long Noon as the cause of the drying. The page used to say only that something elsewhere was feeding the emptiness; these notes already gave the Long Noon as the answer, and the public text of `creature-the-long-noon.md` says a drownsand grows faster in its drought.

Changed fact: a drownsand dries wells and springs up to about a day's travel away, over months or years. The sliding sand and the drying of waterskins stay close to it. The page used to keep all of it within a stone's throw.

Changed fact: the statblock's speed is now 0 feet on the surface and 10 feet burrowing, because the creature is slow and stays buried in one place.
