---
id: "creature-cogmite"
name: "Cogmite"
entityType: creature
blurb: "A clockwork mite from the frozen stack of Instruxofinum that eats only worked metal, filing a blade to a sliver and a lock to pins."
tags: ["creature", "construct", "clockwork", "planar", "minion"]
weight: footnote
atmosphere: ancient
role: minion
statblocks:
  - { id: cogmite-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.25 }
relations:
  - { rel: culture, kind: originatedIn, target: "plane-instruxofinum", note: "strayed out of the separate, nearly-frozen clockwork stack of Instruxofinum; in Alaria's flowing time it wakes, files made metal to nothing, then winds down indistinguishable from scrap" }
review:
  aiWritten: false
  action: keep
---
A cogmite is a clockwork thing the size of a louse that does not eat flesh, only worked metal, and it strays into Alaria from somewhere that should be very hard to reach. Its home is Instruxofinum, the separate stack of billions of planes jammed and nearly frozen against each other, all clockwork and no room to turn, and how a mite of it crosses into a living world's flowing time is a question for someone who studies breaches. What it does once across is plain enough. It files. A blade becomes a sliver, a hinge becomes powder, a strongbox lock becomes a rattle of loose pins, and it works at this without rest or hurry until there is no made metal left to work — and then, in Alaria's still air, it winds down and goes dormant, a knot of brass indistinguishable from a dropped buckle, until metal moves nearby and wakes it again. A single one is a slow theft you notice only when your gear fails. A nest of them in a vault or an armory is a quiet catastrophe that arrives one filed-away edge at a time, and the first sign is usually a sword that snaps clean on the first real blow.

*The armory that went soft.* A garrison's weapons are failing on the practice field — blades shearing, buckles parting, a portcullis chain worn to lace — and the quartermaster is being blamed for cheap iron he swears he never bought. The cause is a nest of cogmites bedded down in the cold of the deep armory, waking each night to file, sleeping by day as scrap among scrap, and someone has to think to look at the dropped buckles before the garrison's whole edge is gone.

<!-- author-notes -->
GM answers: A footnote small-construct (role: minion, CR 1/4) — the lowest rung of the Wave-2 barbell, filling the near-EMPTY small-construct niche from a different biome/plane than the batch's other construct (the Slagward is astral; this is extra-Alarian clockwork). Tight footnote treatment: one paragraph, no headers, one hook. NO residue section (footnote tier; killed, it's a flake of brass). Resolution beat = none.

THE LEVER: it degrades GEAR, not bodies — the Filing Bite puts a cumulative permanent penalty on nonmagical metal armor/weapons and destroys them outright at the cap. The threat is logistical and slow (your equipment quietly fails), and it hides in plain sight as scrap (Winds Down), so the "encounter" is really a detection puzzle. Deliberately different silhouette and cadence from the batch's other footnote (Wickmoths: an organic, blind, light-snuffing SWARM in a dead-magic cave; the cogmite: a single mechanical pest that strips equipment and plays dead). No shared closer or beat between the two.

CANON (verified against the brief + invariants): Instruxofinum is a SEPARATE planar stack (not Alaria's six-plane stack) — billions of frozen, clockwork planes (plane-instruxofinum / plane-the-cosmos). Anything from it is extra-Alarian, so a cogmite in Alaria is explicitly a stray across a breach, and I leave the breach mechanism unexplained on purpose ("a question for someone who studies breaches") rather than inventing planar-travel canon — the lore-authoring rule against asserting new cosmological structure. The "nearly-frozen" flavor is turned into the Winds Down trait (it slows and goes dormant in Alaria's air). No claim about HOW it crosses, no new structure asserted about Instruxofinum beyond the established "separate, frozen, clockwork stack."

DEDUP: not mechwurm (a gnome-built aether wurm of Alaria), not the Slagward (astral forge-sentry, my own batch — different plane, scale, role, and behavior), not any vermin (it is a construct, immune to poison/psychic, with Immutable Form). The metal-eating clockwork-louse-from-a-frozen-stack is the distinct hook. "Cogmite" grep-clean.

EDGE: culture/originatedIn → plane-instruxofinum (verified). One direction; reverse computes.

NAMING-HEAD: -mite, used once, no repeat in the batch; not -jack/-hound/-bound.

STATBLOCK: cogmite-dnd5e-standard.yaml, CR 1/4, Tiny construct, PB +2; Immutable Form + Winds Down + Eats Made Metal traits, Filing Bite with the cumulative gear-degradation rider. Statlint --strict: ok, 0 warnings.
