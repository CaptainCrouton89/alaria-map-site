---
id: "creature-mothgild"
name: "Mothgild"
entityType: creature
blurb: "A thumb-sized moth of gilded light that grazes the prayer-current — the plankton of the Psywinds, and the first meal of nearly everything that hunts there."
tags: ["creature", "psywinds", "astral", "flyer", "prey"]
weight: minor
atmosphere: nature
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-psy-magic", note: "grazes the thought-current itself — it skims the thin shimmer a prayer sheds as it climbs, the way a moth skims pollen, and follows the worship where it runs thickest" }
  - { rel: cosmology, kind: inhabits, target: "plane-astral-plane", note: "drifts the astral sky-lanes a few thousand feet up where the prayer-current overlays the low astral routes" }
role: skirmisher
statblocks:
  - { id: mothgild-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.5 }
review:
  aiWritten: false
  action: keep
---
A mothgild is a moth the size of a thumb that grazes on prayer. It has no mouth that bites and no sting that matters; it planes through the weightless sky-lanes on four leaves of gilded wing and skims the faint shimmer a worship sheds as it climbs the Psywinds toward the daemons. Where a city prays hard, the mothgilds gather in drifts of thousands, lit from within like blown gold-leaf, and where they gather everything that hunts the prayer-current comes to feed. They are the bottom of the whole web. An ashcenser strains them by the cloud; a scarhalo takes them in stoops; the building pressure of a clamor pulls them in first of all, a glittering haze sucked toward the storm before any of the larger things notice the air has gone wrong.

A single mothgild is harmless and nearly weightless, and it would be no one's concern except that it cannot tell a thin prayer from a thick one, and a thick one is usually a person. The drifts collect on a praying pilgrim or a far-speaker working the current, settling in the eyes and the open mouth in a crawling gilt mask that reads, to anyone watching, like an omen. They do nothing but graze. The danger is that they mark you: a man wearing a coat of mothgilds is a man the hunters of the current can find from a long way off, because the drift has done their tracking for them.

### Hooks

*The gilded pilgrim.* A shrine on a busy sky-lane has started sending its most fervent pilgrims home wearing a crawling skin of gold that will not brush off and frightens their families half to death, and the priests insist it is a blessing. It is not. The drifts are thickening because something larger has moved onto the lane and is grazing the mothgilds down faster than they breed, driving them off the open current and onto the only other thick prayer in reach, which is the pilgrims themselves.

*Bait.* A far-speaker who must cross a current known to hold a scarhalo hires the party to get her through, and the practical problem is that her own work lights her up like a torch to the moths, which light her up to the thing that eats the moths. Someone has to decide whether to muffle the prayer and go blind on the lane, or let her keep speaking and walk the drift straight into the predator's reach.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CANON. Batch F slot F1 — skirmisher, CR 1/2, flyer, the prayer-mote drifter and prey-base of the prayer-current food web (the explicit "bottom of the web" the batch is built around). It grazes the shimmer a prayer sheds as it climbs the Psywinds. Built only on locked canon: the Psywinds are Ezz's thought-aspect and carry prayer/life-tithe from the living up toward the daemons (world-systems-invariants.md Magic + Daemons rows; daemon-economics). The mothgild asserts NOTHING new about the prayer-economy — it is a grazer on the residue/shimmer of worship-in-transit, the way a sunkite grazes astral stone (the conscious model for a harmless grazer that becomes a hazard by being unable to tell one substrate from another).

WHY HERE / ECOLOGY. Drifts the astral sky-lanes a few thousand feet up where the prayer-current overlays the low astral routes (the scout's prayer-current-overlays-astral-currents fact). Eats: the faint shimmer/pollen of climbing prayer. Eaten-by: ashcenser (strains drifts), scarhalo (stoops on them), and the Clamor pulls them in as it forms — the REQUIRED within-batch food-web cross-reference, naming all three siblings. Does-to-people: collects on a thick prayer (a pilgrim, far-speaker, caster) as a harmless gilt mask that MARKS the person to the current's hunters — the live GM lever (the prey is bait; the drift does the predators' tracking). People-do-back: muffle the prayer to go dark, or accept the mark.

DEDUP. vs creature-sunkite (astral-STONE grazer, sky-trade lift hazard) — mothgild grazes PRAYER-shimmer, not stone, and its hazard is marking-prey, not eating-lift; same "harmless grazer, accidental hazard" shape, different substrate and different danger, stated by the shared register not a collision. vs creature-skymote (tiny astral spark hazard) — mothgild is a living grazing animal in a food web, not an inert phenomenon. NOT a tithe-thief (it takes only shed shimmer, not the deposit — that is tithereave) and NOT undead. No "not undead" line spent here (rotated — the batch states it once, in the Clamor).

STRUCTURE / ANTI-CONVERGENCE. Deliberately the SHORT entry of the five (minor weight): definitional opener, one ecological paragraph on the marking-hazard, then hooks. No section headers in the body, NO residue section (it is prey — an ordinary death; forbidden to give it one), no banned resolution beat. This is the structural-variety anchor so the five do not march in lockstep.

EDGES (one direction; reverse computes): cosmology/attunedTo → magic-psy-magic (the prayer-current it grazes — verified id, the batch spine); cosmology/inhabits → plane-astral-plane (the sky-lanes it drifts — verified id, the overlay biome). Both kind→target valid. No worships/createdBy (a grazing animal, no daemon involvement; canon daemon-gate untouched). Prose names the Psywinds, the daemons, ashcenser/scarhalo/the Clamor for readability + auto-link.

NAME: "Mothgild" — moth (the form) + gild (the gold-leaf light of its wings, and the gilt mask it leaves on a marked pilgrim). Head -gild: grep-clean as a creature head (0 `^name:` hits; corpus "gild/gilded" are body text only); ledger-checked + appended under Wave 8 Batch F; not retired/at-cap. Sky-crew/pilgrim blunt-naming register (matches sunkite).

ROLE/STAT: skirmisher (fly 60 + Flyby + Drift-Mark harassment); CR 1/2. By hand: PB +2; Charge-Spark +5 = dex3+PB2; HP 21 = 6×2.5+6, flat 6 = con1×6; save dex +5 = dex3+PB2; skills perception +3 = wis1+2, stealth +5 = dex3+2; passive 13 = 10+3. Statlint --strict clean.
