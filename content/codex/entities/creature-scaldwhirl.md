---
id: "creature-scaldwhirl"
name: "the Scaldwhirl"
entityType: creature
blurb: "A Wastes dust-devil of radiant grit spun off the burning rivers, flinging scouring debris at range until the wind that made it dies."
banner: https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/creature-scaldwhirl/banner.webp
tags: ["creature", "wastes", "elemental", "hazard"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "region-the-wastes", note: "spun up where the Wastes' daily tornadoes cross the burning rivers and lift their heated, radiation-fouled grit" }
role: artillery
statblocks:
  - { id: creature-scaldwhirl-dnd5e, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A Scaldwhirl is a dust-devil that the Wastes have made dangerous, a column of grit lifted off the burning rivers and spun fast enough to scour. The Wastes throw tornadoes nearly every day, and where one of those crosses a burning river it pulls up a load of grit already heated past the point of pain and fouled with the radiation that bleeds through that gray country. Most such whirls are only weather. A few hold together past the storm that made them, scull on alone across the flats on the heat rising off the rivers, and turn their load on whatever moves. It is not alive and it does not hunt the way a beast hunts. It drifts toward warmth and motion and flings what it carries, and what it carries flays.

A Scaldwhirl is not a galebound or a cinderbound, and the difference matters to anyone who has dealt with those. Those are haunts — the bound shadow of people the World Fire or the wind took, carrying a death inside them. A Scaldwhirl carries no one. There is no person in it and nothing to lay to rest; it is the Wastes' weather given just enough cohesion to last a day and throw grit, a wild thing with no more grief in it than a sandstorm has. Kill it and you have not freed anything. You have broken up a fast patch of bad air, which the Wastes will spin another of by tomorrow.

It fights at range, which is the whole of its danger. It holds off past a spear's reach and looses its grit in a hard scouring jet, fast enough to strip skin and cake a person's eyes shut, and the grit is hot enough and fouled enough that the cuts it opens burn long after. Pressed close it loses the advantage and most of its threat; a Scaldwhirl is a thing to close with, not to trade shots with, and a party caught in the open on the flats with one between them and cover is a party in trouble. The radiation it carries is the slow part of the harm. The scouring is the part that kills the same hour.

### Hooks

*The whirl on the river-road.* A salvage crew working the edge of the burning rivers is pinned in a dry wash by a Scaldwhirl that will not leave the warm air over the water, and they cannot cross the open ground to their cargo while it holds the line. They will pay to have it broken or drawn off — and the cargo is worth enough that someone is bound to ask why a wild whirl is sitting so patiently on exactly the route they need, when a Scaldwhirl is supposed to drift.

*The grit that glows.* A frontier alchemist is paying for sacks of the fouled grit a Scaldwhirl flings, because the radiation it carries off the rivers is concentrated in the heated dust and she has a use for it she will not name. Harvesting it means getting close enough to a living whirl to bottle its discharge, or running down where its grit settles after it dissipates, and either way the people doing the work start showing the same slow sickness the deep Wastes give. Whoever takes the contract is being spent, and the alchemist knows it.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CANON. The Scaldwhirl is a WILD elemental hazard of the Wastes — a self-organizing dust-devil of radiant, radiation-fouled grit, with no death-binding and no person inside. Canon consumed verbatim (region-the-wastes.md): "burning rivers, deadly radiation, horrible chimeric beasts, awful tornadoes coming through nearly daily." The Scaldwhirl is built from three of those four facts (tornadoes + burning rivers + radiation) — a whirl that crosses a burning river, lifts heated grit fouled with radiation, and outlasts the storm. The "burning" is kept strictly PHYSICAL heat-grit and radiant glow — NO emotional/fire-as-passion imagery, NO cinder/ember vocabulary — per the brief's register guard against colliding with the cinderbound element-being family.

DEDUP / "WHAT IT IS NOT" (explicit, §2): NOT creature-galebound.md / creature-cinderbound.md — those are bound-HAUNTS (the shadow of dead people the wind / World Fire took, carrying a death inside). The Scaldwhirl is a WILD elemental with no person, no strand, nothing to lay to rest — the Wastes' weather given a day's cohesion. Stated as the explicit axis (haunt vs weather). This also keeps it clear of the banned bound-family litany — it contrasts against the bound family ONCE, by negation, not by reciting their residues.

ROLE = artillery (holds at range, looses a scouring grit-jet; statblock primary is the ranged Scouring Grit, plus a Scald Burst area and a Whirling Grit aura). CR 2, minor weight, deliberately SHORT silhouette — definitional opener, one negation/dedup paragraph, one danger paragraph, a single "### Hooks" with only 2 hooks. The shortest of the batch above the footnote, to vary the read-five rhythm. Beat: NONE — it dissipates on its own / killing returns it to the Wastes' weather (an elemental "stops," like the void-walker's clean return). NO residue section (a minor-weight beast may not carry one per §5).

CANON SAFETY. No daemon, no lineage, no death-strand claim — it is wild elemental weather. The radiation is the canon Wastes radiation (region-the-wastes.md), used as the slow harm; the scouring grit is the fast harm. The "frontier alchemist" (hook 2) is an unnamed quest-giver, not a roster scholar.

FOOD-WEB LINK (batch cross-reference): the Scaldwhirl and the Wracklimb share the Wastes above Zylogmus. A Scaldwhirl's churn is exactly the kind of motion a blind Wracklimb walks toward; and the chimeric dead the Wastes leave (region canon) are the bone-stock a Wracklimb assembles from. Named in the Wracklimb file.

EDGE (one, one direction; reverse computes): culture/originatedIn → region-the-wastes. Target verified in compiled.json (entityType region). region file NOT edited.

NAME. "the Scaldwhirl" — scald (physical heat-burn, not fire-as-emotion) + whirl (the dust-devil form). A compound head -whirl, grep-clean across content/codex/entities/, not a reserved head. VOICE: no boldface, straight quotes, definitional opener, burstiness, no rule-of-three, no scholar hedges; hook quest-givers unnamed.
