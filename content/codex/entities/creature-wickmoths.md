---
id: "creature-wickmoths"
name: "Wickmoths"
entityType: creature
blurb: "Blind cave moths of Nykthos that swarm toward heat, biting the living and smothering torches that no spell can relight."
banner: https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/creature-wickmoths/banner.webp
tags: ["creature", "swarm", "vermin", "subterranean", "minion"]
weight: footnote
atmosphere: dangerous
role: minion
statblocks:
  - { id: wickmoths-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.5 }
relations:
  - { rel: culture, kind: originatedIn, target: "916", note: "endemic to the lightless, leyline-cancelled Caves of Nykthos — they thrive precisely where Kethic light won't kindle, so a brought flame is the only warmth in their dark and they go for it" }
review:
  aiWritten: false
  action: keep
---
Wickmoths are pale, eyeless moths that live in the Caves of Nykthos and find their way entirely by heat. A swarm flies toward the warmest thing near it in the dark. Usually that is a living body, and the moths cluster on it and bite. They will also go for an open flame, packing onto a torch or lamp until they smother it.

Losing a light is worse in Nykthos than it would be almost anywhere else. A Nilus working canceled the leylines there, so conjured light and Kethic flame will not kindle, and the only fire a party has is the fire it carried in. A party that loses its last torch to the moths has to feel its way out along the wall. Wickmoths are ordinary vermin, unrelated to the Unmade or to the void working that deadened the caves. They thrive because no magical creature competes with them there.

*The last good torch.* A survey crew of six is deep in Nykthos with one guttering torch, after a swarm smothered the others. The way out is a long crawl through unmarked stone that they only half remember, and their body heat draws more moths every hour. They can start crawling now, while the torch still burns, or stay put and hope that a rescue party can find them in the dark.

<!-- author-notes -->
GM answers: A footnote swarm-vermin (role: minion, CR 1/2) — the CR 1/2 ballast of the Wave-2 barbell, filling the THIN swarm/vermin niche. Tight footnote treatment: one paragraph, no section headers, plus a single hook (per the length-follows-weight rule). NO residue section (forbidden at footnote tier; a killed swarm is just dead moths). Resolution beat = none.

THE LEVER: the swarm's value is environmental, not its bite — it smothers the party's only light in a place where, per canon, you cannot make more. Caves of Nykthos (916): sunless and LEYLINE-CANCELLED by a Nilus/void working — Kethic (elemental) magic FAILS here, so light-spells and conjured flame won't kindle (the brief confirms this). That turns a CR 1/2 nuisance into a real problem: lose your carried fire and you are blind in unmapped stone. Distinct from the existing cave-flavored entries and stated NOT to be the Unmade (the void-bound remnant that dwells there) — the wickmoths are mundane fauna that thrive BECAUSE nothing magical competes in the dead-magic dark, which is the fresh angle on Nykthos. No cosmological claim beyond the established "Kethic magic is cancelled here"; I assert nothing new about the Nilus working or the Unmarked Stone.

DEDUP: not the cavefly-swarm template flavor (those are a lair-action dressing in the black-dragon block); not corpse cloud (carrion scavengers); not grippet (slab-underside carrion swarm). The blind, heat-steering, light-snuffing behavior in a leyline-dead cave is the distinct hook. "Wickmoths" grep-clean.

EDGE: culture/originatedIn → 916 (verified). One direction; reverse computes.

NAMING-HEAD: -moth, used once, no repeat in the batch; not -jack/-hound/-bound.

STATBLOCK: wickmoths-dnd5e-standard.yaml, CR 1/2, Medium swarm, PB +2, standard Swarm trait + condition-immunity set, blindsight only, the light-snuffing behavior as its one distinguishing trait. Statlint --strict: ok, 0 warnings.
