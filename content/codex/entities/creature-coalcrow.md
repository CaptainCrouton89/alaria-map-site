---
id: "creature-coalcrow"
name: "Coalcrow"
entityType: creature
blurb: "An ash-grey carrion bird of the star-forges that flocks down the burnt wind between the dead foundry and the ruins, eating what the fire leaves."
tags: ["creature", "beast", "astral", "flyer", "skirmisher"]
weight: standard
atmosphere: nature
role: skirmisher
statblocks:
  - { id: coalcrow-dnd5e-standard, system: dnd5e, label: "Standard", cr: 6 }
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-celestial-forges", note: "nests in the cinder-drifts of the abandoned Vyko forges and rides the heat-plumes outward to forage, returning to the forge-galleries to roost and breed; the foundry is its rookery and the burnt corridors are its range" }
review:
  aiWritten: false
  action: keep
---
Coalcrows are ash-grey carrion birds of the Celestial Forges, larger than ravens and sooted black to the eye until they stoop and the banked-coal glow shows along their flight feathers. They roost in the cinder-drifts of the dead Vyko foundry and ride the warm plumes off it to forage. A colony can follow that heat for hundreds of miles down into the ruins and out across whatever burnt country the fire-wind touches. Where a Brannvald has passed, the Coalcrows come behind it in their hundreds to pick the scorched ground clean.

### What it eats and what follows it

The bird is a true scavenger, and a clever one. It works the same kills a Slagward's slag-cast leaves, the carcasses a Corrodewright rots down to soft metal, the small things a Scalethorn chokes to death in its roots. It is also the only creature on the burnt corridors that reliably reads the forge-fire ahead of a traveler — a Coalcrow colony lifting off a ridge in a panic, all at once, is the cheapest warning a caravan gets that a cinder-storm is coming, and the costliest to ignore. The birds themselves do not fear the fire. They feed in the cooling edge of it, and they will mob anything that fights what they have already claimed, dropping out of the glare in twos and threes, raking with cinder-hot beaks and breaking off before a blade can answer.

A starving colony turns from carrion to the living. The hill villages along the old ash-roads know to bring in livestock and children when the sky goes black with them out of season, because a Coalcrow flock that has outrun its dead will strip a penned animal in minutes and is bold enough to try a lone herder.

### Hooks

*The bird that knows the storm.* A caravan master will pay well for a tame or trained Coalcrow, because a colony's panic-flight is the only early warning of a Brannvald that the burnt-country routes have. Someone in the nearest fire-touched town claims to keep a clutch hand-raised from the cinder-drifts; whether the birds are tame, whether they were ever Coalcrows, and what the seller actually wants from a party willing to go fetch more, are all open.

*Out of season.* The Coalcrows have come down to the lowland villages months early and in unnatural numbers, and the carrion that should be holding them in the high burnt country is not. Something has cleared the corridors of the dead the flock lives on — a Brannvald roaming early, a Corrodewright working a stretch of road no one travels now — and the birds have followed the absence down to where the only food left is penned and watched.

<!-- author-notes -->
GM answer / lever: a Coalcrow colony is a living early-warning system for the cross-biome fire hazards — its panic-flight is the table's free read on an incoming Brannvald (F5). The live lever runs two ways: a party can exploit the birds (read them, tame them, sell the warning) or be threatened by them (a starved flock turning on livestock and lone travelers when its carrion supply is cleared out). CR 6 skirmisher: Flyby + Flock Tactics + a recharge Cinder Screech, built for hit-and-run mobbing, not a stand-up fight. The statblock represents the colony's fighting strength as a single flock-creature (the standard 5e abstraction), not a swarm template.

Canon: inhabits → plane-celestial-forges (verified id). The Coalcrow nests in the abandoned Vyko star-forges and ranges out on the heat-plumes — consistent with the Celestial Forges as the abandoned forge-plane in the astral underbelly. Beast, not aberration or undead; an ordinary (if fire-adapted) carrion bird, so no strand/soul claim is needed and none is made.

Cluster cross-ref (food-web, required): names Brannvald (F5, follows its burn), Corrodewright (F4, eats what it rots), Scalethorn (F3, eats what it chokes), and the existing Slagward (forge sentry whose slag-cast leaves kills). This is the A3-line ash-raven flock the cross-link map calls for — the wider migratory cousin of the forge-bound ravens.

DEDUP: distinct from any forge construct (it is a live beast, not made), from the A3/C5 forge-bound ash-ravens (the Coalcrow is the migratory, true-scavenger flock that ranges OUT of the forges into the ruins and burnt country — the wandering cousin, stated positively as its range). Skirmisher mobbing flyer is under-filled in the cross-biome set.

EDGE choice: inhabits over attunedTo, because the bird's defining tie is its rookery (the forge-plane it breeds in), not an elemental attunement — it is fire-adapted, not fire-made.

NAMING-HEAD: "-coal" (assigned, locked); grep-0 as a creature name. Coal + crow, a sooted forge-bird. Not -ash, not -slag.

STATBLOCK: coalcrow-dnd5e-standard.yaml, CR 6, PB +3. HP 85 (13d8+26, flat 26 = conMod·N). Beak +7 (2d6+4 pierce + 1d6 fire). Cinder Screech (Recharge 5–6): DC 13 (8+PB+conMod) Con cone, fire + blinded. Flyby + Flock Tactics for the skirmisher role. Saves dex +7 / wis +5, perception +5 → passive 15. Statlint --strict: 0 warnings for this id.
