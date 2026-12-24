---
id: "creature-ledgenip"
name: "Ledgenip"
entityType: creature
blurb: "A hare-sized Crags of Geth cliff-grazer that freezes flat under shadows, bottom course of the vertical-rock food web."
tags: ["creature", "mountain", "grazer", "prey", "crags-of-geth", "minion"]
weight: footnote
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "536", note: "native to the sheer faces of the Crags of Geth, with colonies in the Majesty Mountains; the cliff-tier prey-base the pass predators all draw on" }
role: minion
statblocks:
  - { id: ledgenip-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.5 }
review:
  aiWritten: false
  action: keep
---
The ledgenip is the small change of the high cliffs, a sure-footed, wool-clad grazer no bigger than a hare that lives where the rock goes vertical, cropping rock-tripe and cushion-saxifrage off ledges a goat would not chance. It keeps to the sheer faces of the Crags of Geth and the distant Majesty Mountains in loose scattered companies, each animal to its own seam, and it does the opposite of the mosscony that whistles and scatters across the open scree: when a shadow crosses, a ledgenip clamps flat to the stone and goes still, its wool the same dead gray as the rock, and it waits the danger out without a twitch, because nearly everything that hunts the heights hunts by movement. It is the bottom course of the cliff food web, below the yak-horned imalayka that a hunter takes for meat and hide, and almost every predator of the passes lives partly off it — a crestdrove pack drives whole seams of them off the ledges to break on the scree below, and a grimtor settled into a notch takes a colony at a swallow. The Geth pass-wardens read an empty cliff the way the Wurmspine herders read a silent mosscony slope: a face that should be dotted with little gray grazers and is suddenly bare is a face that something heavier has moved onto, and a warden would far rather learn it from the rock than from the thing itself.

<!-- author-notes -->
GM answers:

WHAT IT IS / SLOT. Batch W10-5 #1: CR 0.5, role MINION, niche PREY, footnote weight. The cliff-tier prey-base of the alpine food web — the bottom the wave is told to build. A small woolly vertical-rock grazer that crops lichen/rock-tripe off sheer ledges and survives by a camouflage FREEZE (clamps flat and motionless, wool gray as the stone) rather than flight, because the heights' hunters cue on movement. Behavior authored straight off the statblock: Cliff-Born (climbs sheer rock, can't be shoved/knocked prone off a face), Stone Stillness (advantage on Stealth while motionless, indistinguishable from rock). It barely fights — a token headbutt — it is prey, not a fighter.

SHAPE (footnote). One paragraph, no section headers, no Hooks, NO residue (footnote weight forbids residue; the batch residue cap is honored — only Grimtor #5 carries one). This is the structural floor of the batch so it shares no silhouette with the four sectioned siblings.

RESOLUTION BEAT = NONE. It is the prey-base, not an encounter with a resolution — nothing futile, disgorged, clock-bound, or corpse-seeding.

DEDUP / "WHAT IT IS NOT" (in-body, one clause). Distinguished HARD from creature-mosscony, the near-neighbor: mosscony is a colonial whistle-and-SCATTER lichen-grazer of the open SCREE (Wurmspine); the ledgenip is a vertical-FACE grazer that does the OPPOSITE — clamps flat and freezes — and lives in loose per-seam companies, not whistling herds. Different microhabitat (sheer cliff vs scree slope), different anti-predator strategy (freeze vs scatter), different social tier. Also placed below the larger mountain grazer it is explicitly NOT, creature-imalayka (yak-unicorn), which is taken singly for hide/meat; the ledgenip is reckoned by the colony.

FOOD-WEB (the cluster's base; named links). Eaten by sibling creature-crestdrove (#3, which drives seams of them off the ledges) and sibling creature-grimtor (#5, which swallows colonies). Parallel-tier to creature-mosscony (scree base) and below imalayka. The one quiet live lever is the closer: a cliff bare of ledgenips is a tripwire the Geth pass-wardens read, the same signal mosscony silence gives the Wurmspine — the prey feels a new predator before people do.

EDGE (one, outward, verified, reverse computes): culture/originatedIn → 536 (The Crags of Geth; wilderness, confirmed in compiled.json — NOT 591 Griselia). Reverse not authored. Prose names mosscony / imalayka / crestdrove / grimtor / Wurmspine for auto-link.

NAMING. "Ledgenip" — ledge (the vertical-rock ledges it grazes) + nip (it nips lichen and cushion-plants). Head -nip is fresh corpus-wide (grep-clean; "nip" appears in no slug head). All 5 batch heads distinct (-nip/-pall/-drove/-levin/-tor); none retired (-hound/-burr/-jack) or at-2. Ledger-appended (repo + grandparent).

STAT MATH (CR 0.5, PB +2): str12(+1) dex14(+2) con12(+1) wis12(+1). HP 13 = 3d6+3, flat 3 = 1·3 ✓, avg 10.5+3=13.5≈13 ✓. perception +3 = wis1+PB2, stealth +4 = dex2+PB2, pp 13 = 10+3 ✓. Headbutt +3 = str1+PB2, 3 (1d4+1). statlint --strict target: clean.

VOICE. No boldface; straight quotes; definitional opener; burstiness; no rule-of-three triads; no AI-vocab; no scholar attribution; not-undead disclaimer not invoked (irrelevant — a plain beast).
- Removed the kimril from the food web, because they are a people.
- Colonies also live in the Majesty Mountains (was only the Crags of Geth), because `creature-grimtor` eats them there.
