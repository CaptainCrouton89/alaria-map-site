---
id: "creature-mosscony"
name: "Mosscony"
entityType: creature
blurb: "A small mountain grazer that lives in whistling colonies on the Wurmspine scree and feeds most of the predators there."
tags: ["creature", "mountain", "grazer", "wurmspine", "minion"]
weight: footnote
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "2462", note: "colonial lichen-grazers of the Wurmspine scree; the prey-base the passes' parasites and predators all draw on" }
role: minion
statblocks:
  - { id: mosscony-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
The mosscony is a small, sure-footed grazer that eats the lichen and moss growing on the bare rock of the Wurmspine. It lives in colonies hundreds strong. Sentries keep watch while the rest feed, and when one of them whistles, the whole colony scatters into the scree.

Nearly everything in the passes lives partly off mossconies. Gritburrs latch onto them in the gravel, and the Wurmspine's predators run them down. The Uline dwarves of the Vogenfeld passes snare them by the dozen for winter meat, because there is little else to eat up there. A mosscony is tiny beside the unicorn-horned imalayka, the great grazer of the mountains, and people count mossconies by the colony.

A colony sometimes falls silent and abandons a good slope for no cause a herder can find. It means something dangerous has moved onto the ground and the mossconies sensed it first. Herders who notice should send word to the Vogenfeld garrison, which would rather be warned by an empty hillside than by an attack.

<!-- author-notes -->
GM answers:

WHAT IT IS / CANON. A small colonial alpine grazer (niche swarm-vermin / prey-base, CR1, role minion) of the Wurmspine scree (id 2462). Pika/marmot-like: crops lichen and moss off bare rock, sure-footed on sheer stone (Sure-Footed = ignores rock/scree difficult terrain, climbs sheer rock, advantage vs prone), lives in whistling colonies that scatter the instant one alarms (Colony Alarm = the whistle-and-scatter). Behavior authored straight off the statblock; the Ram is its only push-back and is incidental — it is prey, not a fighter.

SHAPE (footnote). Tight single paragraph, four sentences, NO section headers, NO Hooks section, NO residue — per footnote weight and the batch residue cap. This is the structural floor of the batch (Quernmaw multi-section, down through to this headerless paragraph), so no shared silhouette with any sibling.

RESOLUTION BEAT = NONE. It is the prey-base, not an encounter with a resolution; nothing futile, disgorged, clock-bound, or corpse-seeding.

WHY HERE / FOOD-WEB (base of the Wurmspine cluster). Named links: creature-gritburr parasitizes it; the passes' predators take it; the Uline dwarves (race-dwarf-uline) of the Vogenfeld passes snare it for winter meat. It is the prey-base the whole cluster draws on, which is its entire reason to exist as an entry — and the one quiet live lever is the closer: a colony abandoning a good slope is a tripwire the Vogenfeld garrison reads, because mossconies feel a new predator move in before people do.

DEDUP / "WHAT IT IS NOT" (one clause, in-body). Distinguished from the larger mountain megafauna grazers — creature-imalayka (unicorn-horned) and creature-kimril (goat-legged) — which are taken singly for hide and meat; the mosscony is tiny, lichen-grazing, colonial, and reckoned by the colony, a different ecological tier entirely.

NAMING. "Mosscony" — moss (its forage) + cony (an old word for a small rabbit-like grazer). Slug + name grep-clean (mosscony: no cross-references). Head -cony is unused corpus-wide (the lone grep hit, demonwatch's "balcony," is a substring false positive); the batch heads -maw / -stoop / bare / -burr / -cony are all distinct, ≤1 of any head.

EDGE (one, outward, verified). culture/originatedIn 2462 (The Wurmspine; confirmed in compiled.json). Reverse not authored; prose names the Uline dwarves / Vogenfeld / imalayka / kimril / gritburr for auto-link. statlint --strict clean for mosscony-dnd5e-standard (unchanged this session).

VOICE. No boldface; straight quotes; definitional opener; no rule-of-three triads; no AI-vocab; no scholar attribution.

PROSE REWRITE. Recast in plain prose as three short paragraphs. One fact cut: the old text called the kimril a goat-legged mountain grazer "a hunter takes for hide and a season's food." creature-kimril describes a shy people who dance, play stone drums and teach earth attunement, so the comparison was dropped here; the DEDUP note above still carries the old reading. Open: the prose says small and tiny, while the statblock (mosscony-dnd5e-standard) says Medium with 39 HP; neither was changed.
