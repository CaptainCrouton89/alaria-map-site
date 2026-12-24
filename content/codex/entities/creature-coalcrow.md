---
id: "creature-coalcrow"
name: "Coalcrow"
entityType: creature
blurb: "An ash-grey carrion bird that roosts in the abandoned star-forges and follows firestorms through the burnt country to eat what they kill."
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
Coalcrows are ash-grey carrion birds of the Celestial Forges, the abandoned foundry under the astral islands where the Vyko once made the stars. They are larger than ravens and look sooty black at rest. When one dives, a glow like banked coals shows along its flight feathers.

They roost and breed in the drifts of cinder that fill the old forges, and they ride the warm air rising off those drifts when they go out to forage. A colony can follow that heat for hundreds of miles, down into the ruins below and across any burnt country the hot wind reaches. When a Brannvald, one of the walking firestorms the forges left behind, crosses a stretch of land, Coalcrows follow it in their hundreds and pick the scorched ground clean.

### Feeding and flocking

Coalcrows live on what other things kill, and they are clever about finding it. In the forges they eat intruders burned down by the molten slag of a Slagward, one of the iron sentries that still guard the doors there. Out in the burnt country they feed on carcasses that a Corrodewright has rotted down to soft metal, and they search the edges of Scalethorn thickets for small animals choked to death among the roots.

Ordinary fire does not trouble them, and they will feed at the edge of a burn while it is still cooling. A cinder-storm like the Brannvald is different. When one is coming, the whole colony lifts off its ridge at once in a panic. No other creature in the burnt country gives travelers a reliable warning, so caravans watch the birds closely, and a caravan that ignores them is likely to be caught in the open.

A flock will mob anything that tries to take a carcass it has claimed. The birds drop out of the glare in twos and threes, rake with beaks as hot as cinders, and fly clear before anyone can swing back.

### When the carrion runs out

A starving colony attacks living animals. It can strip a penned beast in minutes, and it is bold enough to try a herder who is alone. People in the hill villages along the old ash-roads know that a sky black with Coalcrows out of season means the birds have run out of dead things to eat, and they bring their livestock and children indoors.

### Hooks

*The bird that knows the storm.* A caravan master will pay well for a tame or trained Coalcrow, because a colony taking flight is the earliest warning of a Brannvald on the burnt-country routes, and comes before the first small fires. Someone in the nearest fire-touched town claims to have a clutch raised by hand from the cinder-drifts, and wants the party to go and fetch more. The caravan master does not know whether the birds are tame, whether they are Coalcrows at all, or what the seller is really after.

*Out of season.* Coalcrows have come down to the lowland villages months early and in unnatural numbers. The carrion that should be keeping them in the high burnt country is gone, and the only food left to them is penned livestock with people guarding it. Something has cleared the burnt corridors of their dead. It may be a Brannvald roaming early, or a Corrodewright working a stretch of road that no one travels now.

<!-- author-notes -->
GM answer / lever: a Coalcrow colony is a living early-warning system for the cross-biome fire hazards — its panic-flight is the table's free read on an incoming Brannvald (F5). The live lever runs two ways: a party can exploit the birds (read them, tame them, sell the warning) or be threatened by them (a starved flock turning on livestock and lone travelers when its carrion supply is cleared out). CR 6 skirmisher: Flyby + Flock Tactics + a recharge Cinder Screech, built for hit-and-run mobbing, not a stand-up fight. The statblock is a flock, a Medium swarm of Tiny beasts, and a large colony is several flocks.

Canon: inhabits → plane-celestial-forges (verified id). The Coalcrow nests in the abandoned Vyko star-forges and ranges out on the heat-plumes — consistent with the Celestial Forges as the abandoned forge-plane in the astral underbelly. Beast, not aberration or undead; an ordinary (if fire-adapted) carrion bird, so no strand/soul claim is needed and none is made.

Cluster cross-ref (food-web, required): names Brannvald (F5, follows its burn), Corrodewright (F4, eats what it rots), Scalethorn (F3, eats what it chokes), and the existing Slagward (forge sentry whose slag-cast leaves kills). This is the A3-line ash-raven flock the cross-link map calls for — the wider migratory cousin of the forge-bound ravens.

DEDUP: distinct from any forge construct (it is a live beast, not made), from the A3/C5 forge-bound ash-ravens (the Coalcrow is the migratory, true-scavenger flock that ranges OUT of the forges into the ruins and burnt country — the wandering cousin, stated positively as its range). Skirmisher mobbing flyer is under-filled in the cross-biome set.

EDGE choice: inhabits over attunedTo, because the bird's defining tie is its rookery (the forge-plane it breeds in), not an elemental attunement — it is fire-adapted, not fire-made.

NAMING-HEAD: "-coal" (assigned, locked); grep-0 as a creature name. Coal + crow, a sooted forge-bird. Not -ash, not -slag.

STATBLOCK: coalcrow-dnd5e-standard.yaml, CR 6, PB +3. HP 84 (13d8+26, flat 26 = conMod·N). Beak +7 (2d6+4 pierce + 1d6 fire). Cinder Screech (Recharge 5–6): DC 13 (8+PB+conMod) Con cone, fire + blinded. Flyby + Flock Tactics for the skirmisher role. Saves dex +7 / wis +5, perception +5 → passive 15. Statlint --strict: 0 warnings for this id.

REWRITE NOTE: the earlier text said the birds "do not fear the fire" and also that they flee a cinder-storm in a panic. The page now separates the two: ordinary and cooling fire does not trouble them (fire resistance in the statblock), an oncoming cinder-storm does. OPEN: "The bird that knows the storm" has no recorded GM answer for whether the hand-raised clutch is real or what the seller wants.

FACTS CHANGED. A Brannvald also sends small fires ahead of it (creature-brannvald), so the birds are the earliest warning and no longer the only one. The statblock used to describe one Medium bird.
