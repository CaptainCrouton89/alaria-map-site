---
id: "creature-driftscorch"
name: "Driftscorch"
entityType: creature
blurb: "Spent forge-heat that slipped its gallery to roam the astral lanes, a wandering cinder-wind that scorches a black trail before thinning to nothing."
tags: ["creature", "wild-elemental", "astral", "fire", "artillery", "cross-biome"]
weight: standard
atmosphere: dangerous
role: artillery
statblocks:
  - { id: driftscorch-dnd5e-standard, system: dnd5e, label: "Standard", cr: 4 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-fire", note: "a loose remnant of the Yolus fire-current banked in the Vyko forges that has drifted free of the galleries and roams the astral lanes" }
review:
  aiWritten: false
  action: keep
---
Driftscorch begins as forge-heat with nowhere left to go. The Celestial Forges run on the Yolus current, the fire leyline the Vyko tapped to hammer out their stars, and where that current pooled and went unspent it sometimes knots itself into a wandering thing: a turning column of cinder and hot air, a body's worth of fire with no fire underneath it, drifting out the broken gallery-mouths into the air between the islands. A few of the forge islands hang low enough for sky ships to reach, and from those it can drift into the lanes where the ships fly. It does not stay where it was made. That is the whole danger of it. The other forge-haunts hold their galleries; this one travels.

On the lanes it reads as a heat-shimmer with weight, a slow cyclone of glowing ash that ships and waystations learn to watch the horizon for. It leaves a trail anyone can follow, a scorched black smear across decking and sail and stone, brush gone to ash, paint blistered, anything dry along its path already alight by the time the crew smells smoke. It fights at range, flinging lashes of packed cinder and, when crowded, flattening into a scouring gust that strips a corridor of fire down a whole line at once. There is no malice in it and no mind to bargain with. It burns the way a loose coal burns, which is to say it burns whatever it touches and asks nothing.

It is also dying the entire time you watch it. Cut off from the galleries that fed it, a Driftscorch has only the charge it left with, and that charge bleeds off into the cold of the open lanes a little more with every mile. A young one, fresh out of the forges, is a serious fire that can gut a waystation; an old one, weeks adrift, is a warm haze that scorches the paint and moves on. The trick the lane-pilots have learned is to wait it out where they can, because a Driftscorch chased out into empty air thins and gutters on its own, while a Driftscorch cornered against a hull has nowhere left to go but through. The loftsears, small ash-grey birds of the forges, ride the same heat on purpose and outlive it by knowing when to climb away.

### Hooks

*The thing that came down the lane.* A waystation on one of the few astral islands low enough for sky ships has burned twice in a season, the same scorched trail leading in and out both times, and the keepers think something is hunting them. The trail says otherwise: a Driftscorch is drifting a slow circuit of the lane and crossing their island each pass. It will keep crossing until it thins out, unless someone drives it off course and into the inhabited lanes downwind, where it will find a great deal more to burn.

<!-- author-notes -->
GM answer / what it is: the CR 4 cross-biome artillery of Batch C — the cinder-wind / heat-flux remnant that "drifted out of the forges into the astral lanes or wastes." Live lever: it is a mindless travelling fire on a decaying clock, so the GM choice is wait-it-out vs drive-it-off (and driving it wrong sends it into populated lanes). Resolution beat ≈ the decay clock, but framed as a wandering hazard, not a kill-target. Biome tag = cross-biome per spec.

CANON: magic-fire = the Yolus fire leyline / fire source (verified). The Celestial Forges running on the fire current and the Vyko forging stars are consistent with plane-celestial-forges + magic-fire; the astral lanes / skystone waystations are consistent with plane-astral-plane + magic-sky-stone (intercontinental/astral travel) — named in prose only, no edge. It is a wild-elemental (loose elemental fire), not a haunt and not a soul — no strand/death claim made, so no "not undead" disclaimer needed here (rotated OFF per the rule — default skip). No daemon mechanic.

EDGE DECISION: cosmology/attunedTo → magic-fire (verified), NOT inhabits → plane-celestial-forges. This is the truest tie AND my batch's required off-plane variation: the creature has physically LEFT the forges (drifted into the lanes), so "inhabits the plane" would be false; its defining nature is the fire-current it carries. This gives Batch C edge spread (inhabits plane ×3, attunedTo magic-fire ×1, attunedTo magic-air ×1). The batch plan explicitly licenses magic-fire or magic-air for C3; I chose magic-fire because its effect is scorching heat, reserving magic-air for the genuine wind-rider (Loftsear, C5).

DEDUP: distinct from the gallery-bound haunts (Hearthember, Musterbellows, and the Eldcrucible, which is now part of Forgewraith) precisely by being mobile and mindless — the positive distinction is "the others hold their galleries; this one travels," woven into the opening, not a contrast section. Distinct from Loftsear (C5, a flyer beast that rides thermals deliberately) — named once, as a bird that lives on the same heat. No residue-on-death section (it thins to nothing — said in one clause, per the rule).

NAMING-HEAD: "-scorch", assigned C3, grep-0 as a name-ending. Prefix "Drift-" grep-0 as a creature name. Non-banned.

STATBLOCK: driftscorch-dnd5e-standard.yaml, CR 4, PB +2. Artillery: AC 14, 65 hp, fly 50 hover, Cinder-Lash multiattack (ranged 2d6+3 fire) + Scouring Gust line (Recharge 5–6, DC 13, 6d6). Air-elemental defensive set (fire/poison immune; nonmagical b/p/s + lightning/thunder resist; Cinder Form). statlint --strict: 0 warnings.
