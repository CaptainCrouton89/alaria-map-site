---
id: "creature-mosscony"
name: "Mosscony"
entityType: creature
blurb: "A small whistling colonial alpine grazer of the Wurmspine scree that is the base of the highland food web."
tags: ["creature", "mountain", "grazer", "wurmspine", "minion"]
weight: footnote
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "2462", note: "colonial lichen-grazers of the Wurmspine scree; the prey-base the passes' parasites and predators all draw on" }
role: minion
statblocks:
  - { id: mosscony-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.5 }
review:
  aiWritten: false
  action: keep
---
Small and sure-footed, the mosscony crops lichen and moss off the bare Wurmspine rock in whistling colonies hundreds strong, scattering into the scree the instant one sentry's whistle goes up. It is the bottom of the highland food web, and nearly everything in the passes lives partly off it: gritburrs latch onto them in the gravel, the Wurmspine's predators run them down, and the Uline dwarves of the Vogenfeld passes snare them by the dozen for winter meat, small game where there is little else. It is no relation to the unicorn-horned imalayka, the great mountain grazer a hunter takes for hide and a season's food. The mosscony is tiny and lichen-eating, reckoned by the colony rather than the head. When a colony falls silent and quits a good slope for no cause a herder can find, it is worth a word to the Vogenfeld garrison: something the mossconies could sense has moved onto that ground, and the dwarves would far sooner learn it from an empty hillside than from the thing itself.

<!-- author-notes -->
GM answers:

WHAT IT IS / CANON. A small colonial alpine grazer (niche swarm-vermin / prey-base, CR 1/2, role minion) of the Wurmspine scree (id 2462). Pika/marmot-like: crops lichen and moss off bare rock, sure-footed on sheer stone (Sure-Footed = ignores rock/scree difficult terrain, climbs sheer rock, advantage vs prone), lives in whistling colonies that scatter the instant one alarms (Colony Alarm = the whistle-and-scatter). Behavior authored straight off the statblock; the Ram is its only push-back and is incidental — it is prey, not a fighter.

SHAPE (footnote). Tight single paragraph, four sentences, NO section headers, NO Hooks section, NO residue — per footnote weight and the batch residue cap. This is the structural floor of the batch (Quernmaw multi-section, down through to this headerless paragraph), so no shared silhouette with any sibling.

RESOLUTION BEAT = NONE. It is the prey-base, not an encounter with a resolution; nothing futile, disgorged, clock-bound, or corpse-seeding.

WHY HERE / FOOD-WEB (base of the Wurmspine cluster). Named links: creature-gritburr parasitizes it; the passes' predators take it; the Uline dwarves (race-dwarf-uline) of the Vogenfeld passes snare it for winter meat. It is the prey-base the whole cluster draws on, which is its entire reason to exist as an entry — and the one quiet live lever is the closer: a colony abandoning a good slope is a tripwire the Vogenfeld garrison reads, because mossconies feel a new predator move in before people do.

DEDUP / "WHAT IT IS NOT" (one clause, in-body). Distinguished from the larger mountain grazer creature-imalayka (unicorn-horned), which is taken singly for hide and meat; the mosscony is tiny, lichen-grazing, colonial, and reckoned by the colony, a different ecological tier entirely.

NAMING. "Mosscony" — moss (its forage) + cony (an old word for a small rabbit-like grazer). Slug + name grep-clean (mosscony: no cross-references). Head -cony is unused corpus-wide (the lone grep hit, demonwatch's "balcony," is a substring false positive); the batch heads -maw / -stoop / bare / -burr / -cony are all distinct, ≤1 of any head.

EDGE (one, outward, verified). culture/originatedIn 2462 (The Wurmspine; confirmed in compiled.json). Reverse not authored; prose names the Uline dwarves / Vogenfeld / imalayka / gritburr for auto-link. statlint --strict clean for mosscony-dnd5e-standard (unchanged this session).

VOICE. No boldface; straight quotes; definitional opener; no rule-of-three triads; no AI-vocab; no scholar attribution.

- The kimril are a people, so the page no longer lists them as animals that are hunted.
- The statblock is now a Tiny beast with 27 hit points at CR 1/2, to match the small animal on this page. It used to be Medium with 39 hit points at CR 1.
