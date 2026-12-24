---
id: "creature-drownsand"
name: "Drownsand"
entityType: creature
blurb: "A buried pocket of a dead goddess's dry-emptiness, warping desert into a bone-dry sink that swallows footing, wells, and prey."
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
A drownsand is a living hole sunk out of sight beneath a stretch of dune that looks ordinary until you are standing on it and it begins to give. Asha's dry-emptiness has lodged deep there: a pocket of dead, dry condition buried in the sand, slow and patient and enormous, warping the ground above it into a sink that does the catching. The desert over it goes wrong.

It is residue of a dead domain. Asha has been dead seventy thousand years, and the dry-emptiness she once presided over gathers, in the deepest and oldest dunes, into a pocket with enough of her absence in it to pull. The drownsand drinks the ground. Fighting one means breaking the dead earth it makes before the dead earth drinks the road.

What it does to a place is the danger long before what it does to a body. The sand within a stone's throw of a buried drownsand warps into a slow sink — footing that slides toward a center, ground that gives where it should hold, a dune that pours a careless traveller downhill toward the thing at its heart. Every well within that reach empties, the water pulled down out of the rock; every spring fails; a water-skin set down on that ground is bone-dry when it is picked up. A drownsand turns a crossable, watered stretch of desert into a patch of dead ground, and it works slowly enough that a caravan road can be lost before anyone understands why the wells along it died one after another.

When the ground delivers something — a beast that wandered the sink, a traveller trapped in the sliding sand — the drownsand takes it the only way it knows. A limb of compacted sand surges up, closes, and drags the catch under, down into the dry sink where breath and moisture both run out. The scavengers of the deep desert avoid the dead ground around a drownsand; its husks are too dry even for them, and they have learned the smell of a place where their food becomes dust.

*The road of dead wells.* A caravan charter has lost four wells along its best Sandreach route in two years, all emptied in a line, and the surveyors it sent to find out why have stopped coming back. The wells are dying inward toward a single stretch of open dune that the guides now refuse, where the sand is said to slide the wrong way. A drownsand is growing under that stretch, and the charter must decide to fight a thing buried in shifting ground it warps in its own favor, or abandon the route and the four-day detour that ruins the trade.

*The two emptinesses.* A necropolis factor arrives with a worse account: the drownsand under the caravan road is spreading faster than an old residue should, because the deep desert around it has lately gone drier than any season accounts for — as if something elsewhere were feeding Asha's emptiness back into the ground. The drownsand is a symptom. Whatever is drying the dominion is the disease, and it is closer to the wells than anyone has wanted to say.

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

ROLE/STATBLOCK. role lurker; creature-drownsand-dnd5e.yaml CR8, PB+3. SRD analog: bulette/roper buried-ambusher chassis upscaled, reflavored to terrain-warp. Desert Residue (not undead/no rest); Earth Glide (buried-lurker stealth, indistinguishable from dune); Dead Ground (the 20-ft sink: difficult terrain + DC 16 STR = 8+PB3+STR5 pull-and-prone, and wells/springs/water-skins in radius run dry — the terrain-corruption lever). Sand-Drag +8 = PB3+STR5, 2d8+5, grapple escape DC 16; Founder (drag under, blinded+restrained+no-breath + 2d8+3 necrotic desiccation/turn). HP 133 (14d12+42, flat 42 = CON+3 × 14 ✓). passivePerception 15 = 10 + perception 5 (WIS+2 +PB3). saves con +6 (3+3), wis +5 (2+3). Hand-verified. No legendary (lurker).

Changed fact: the scavengers that avoid a drownsand are local to the deep desert. Reekbasks live only along the Bone Hills, as `creature-reekbask.md` says.
