---
id: "creature-grippet"
name: "Grippet"
entityType: creature
blurb: "Thumb-sized scavenger-vermin that swarm the Wastes and the labyrinth beneath in living mats, eating fallen debris. Everything larger feeds on them."
tags: ["creature", "wastes", "scavenger", "vermin", "swarm"]
weight: footnote
atmosphere: dangerous
role: minion
statblocks:
  - { id: grippet-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
relations:
  - { rel: culture, kind: originatedIn, target: "region-the-wastes", note: "endemic to the Wastes, where it eats ash, grit and carrion; it has spread down the cracks into Zylogmus Eternus" }
review:
  aiWritten: false
  action: keep
---
A grippet is a thumb-sized scavenger that swarms the rock of the Wastes in living mats, eating the endless fall of debris: ash and grit that drops from the Stalactites of Geth overhead, and whatever scraps of the dead the tornadoes scatter. Grippets have also spread down the cracks in the slab and up again into the labyrinth of Zylogmus Eternus, where they eat dust and carrion. In both places they are the bottom of the food web, the moving carpet that everything bigger feeds on or feeds through. The scoryn strips what the grippets have already cleaned to bone, the gallowstrides pick clusters of them off the labyrinth's ceilings, and a hauling Undermaul carries whole nations of them crusted on its hide. Where the grippets thin out on a stretch of rock they would otherwise blanket, something larger has moved in and cleared them, so a careful traveler learns to read a bare patch of stone as the first quiet warning that the country ahead is no longer empty.

<!-- author-notes -->
GM answer / lever (footnote, no mystery to resolve): the live lever is the early-warning read — grippets blanket the underside, so a BARE stretch means a larger predator (scoryn, gallowstride, a tithewarden's patrol, or worse) has cleared and now holds it. A GM hands players the bare-rock tell and lets them decide whether to cross. No residue section (footnote/minor weight forbids it; a killed grippet-swarm is just so much dead vermin the rest of the mat eats).

WHAT IT IS — the prey-base / scavenger niche the slab-underside lacks (method §3 THIN prey + scavenger rows; cosmology-culture-seeds.md:153-155 "underside bestiary ... things that clean"). Delivers the "base the bigger horrors feed on" called for in the batch brief. Emergent vermin, no maker, no cosmology claim beyond the underside's known physics.

CANON — region-the-wastes.md (gray landscape, burning rivers, near-daily tornadoes, radiation) + creature-stalactites-of-geth.md (ash and lava fall from overhead) + plane-material-plane.md (weight on the underside pulls toward Emphathum). Nothing passes the Meat Grinder, so the labyrinth's grippets came round by the cracks in the slab. No daemon, no lineage — daemon-gate untouched.

FOOD-WEB CROSS-REF (required within a biome cluster) — explicitly tied to my own batch (scoryn-existing scavenges what grippets strip; gallowstrides eat grippet-mats; the Undermaul apex hosts them) AND to the existing scoryn (creature-scoryn.md). Names the links in prose per method §8.5.

EDGE (one, one direction; reverse computes): culture/originatedIn → region-the-wastes (the batch brief's mandated edge-kind for a REGION; inhabits is reserved for planes per the brief and entity-relations.md). Target verified to exist (region-the-wastes.md). Reverse NOT authored.

NAME — "grippet" = grip (it clings to the rock) + -et (diminutive, vermin register). grep-clean across content/codex/entities/ (slug + name). Not a reserved naming pattern, no reserved compound head.

ROLE/STATBLOCK — role minion (swarm prey-base); grippet-dnd5e-standard, CR 1, a Tiny-beast swarm (SRD swarm chassis reflavored to the underside). statlint computed by hand: dex +2, perception 0+2=2, passive 12, HP 8d8=36, bite +4. VOICE: definitional opening, no boldface, straight quotes, burstiness, two-item lists (no rule-of-three), no headers (footnote register), no residue.

FACTS CHANGED. Debris used to fall off the burning rivers overhead; the rivers run along the ground, and it falls from the Stalactites of Geth. The page now says how grippets came to be in the labyrinth.
