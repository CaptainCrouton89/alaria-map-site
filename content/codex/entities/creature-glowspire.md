---
id: "creature-glowspire"
name: "Glowspire"
entityType: creature
blurb: "A mite-swarm that colonizes a drifting husk, raising it into a lure bright enough to draw crews and the things that eat them."
tags: ["creature", "astral", "soul-drift", "swarm"]
weight: minor
atmosphere: nature
role: minion
statblocks:
  - { id: glowspire-dnd5e, system: dnd5e, label: "Standard", cr: 0.5 }
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-astral-plane", note: "the light-mites mass on drifting husks in the soul-banks and kindle them into spires" }
review:
  aiWritten: false
  action: keep
---
A glowspire is a husk that has been colonized. The soul-sea is full of tiny light-feeding mites, and where a drift of them settles on a single drifting dead they bore in, breed, and hollow it, raising the husk into a bristling spire that burns far brighter than anything around it. The mites are the creature; the spire is only the husk they have lit. One husk so colonized outshines a whole bank of its drab neighbors — a lamp hung in the dark of the deep.

That brightness cuts two ways. It draws the feeders: a glowspire is the first thing a skimming wendlane cuts toward, the bank a mournstrand company crowds in around, the richest latch a wanlumen will race the drift to reach, and on a bad day the lit mark that brings the deep's apex up out of the dark. And it draws the living, which is worse. To a tired crew a long way out, a glowspire reads exactly like a beacon — a lit bank that looks for all the world like a safe-mark to steer by — when the one certain thing about a lit bank is that everything hungry in the sea is already on its way to it. Wreckers have learned to net one and hang it off a false beacon, so a boat that slows to take a trusted bearing finds the water around it kindling with feeders. The crews who survive the deep read a glowspire the other way round. They do not steer toward the light. They mark it and bear off, because a spire burning on the route ahead is the surest early warning the sea gives that the water beneath it is about to be busy.

A glowspire is read first and dispersed second, if at all. Scattering the mites is simple — fire, or a hard wash of light, and they lift off the spent husk and drift away to the next bright drift, leaving the husk dark behind them. That is worth doing when the light is the problem: a darkened husk is a blinded false beacon, and a lit bank put out before it brightens is one the apex does not come up to investigate. A glowspire is less a thing to kill than a light to put out, and only when it is pointed at you.

*The lit lane.* A glowspire has bloomed dead-center on a convoy's only charted seam, and the master has to call it before the light is close enough to matter — safe-mark to steer by, or the sign that everything that eats has gathered on the one water he cannot go around.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / SLOT. Batch D, D5 — minion, CR 1/2, swarm-vermin. A swarm of tiny soul-light-feeding mites that mass on a drifting ghost-husk, bore and breed, and hollow it into a bristling luminous SPIRE that burns far brighter than its neighbors. The bright glow LURES living crews (mistaken for a beacon/safe-mark) AND draws the bigger feeders. CR 1/2 (PB +2). The food-web's connective beacon — it literally lights the table.

CANON (consumed, not invented): plane-astral-plane.md / creature-ghosts.md — the drifting dead are will-less husks of Aurus-light; husks bank at the shear-eddies. The glowspire is a swarm-vermin feeding on that same light, colonizing a husk and making it bright. No new cosmology asserted. Aurus-light = the titan-god's diffused essence (NOT magic-light, the Kethic/Kunus leyline source) — so NO edge to magic-light.

BANNED BEATS: AVOIDS all four (the structural mandate for D5). In particular it does NOT do corpse-seeds-next (Pale Congregation owns that, elsewhere): the destroyed spire does NOT dramatically re-seed — the LIVING swarm simply drifts off the spent husk to the next bright drift, stated plainly in one clause (this plain relocation is explicitly the permitted form, not a residue/re-seed beat). No rescue-clock (D3), no disgorge (D4), and no futile-kill/season-clear framing — dispersing a glowspire is written as a tactical USE (scatter the mites to blind a wrecker's false beacon, or darken a lit bank so the apex does not come up onto a convoy), with plain relocation of the live swarm to the next bright drift only. NO residue section (forbidden on a minor/footnote creature).

DISTINCTNESS (dedup): the glowspire is a husk-COLONIZING swarm-vermin — it bores and breeds in a will-less husk and kindles it into a beacon. NOT a corpse-seeder: creature-pale-congregation owns the fruit-from-corpses / seed-the-next mechanic, and the glowspire does neither (it does not animate the husk and does not re-seed from a kill — the husk is inert spent light, and the live swarm only relocates). NOT a parasite-of-the-living: creature-wanlumen (D3) drains a LIVING soul's light toward husk-hood, whereas the glowspire feeds on the already-spent light of the dead husk and endangers the living only indirectly, by drawing predators with its glow. No corpus collision on the swarm-beacon niche (head -spire and slug both grep-clean).

INVERSION / LEVER (folded into prose, not a section): the swarm-vermin is also USEFUL — deep crews who survive read a glowspire as an early-warning BEACON (a lit bank = scavengers and worse converging beneath it), so it is hazard and warning-sign at once. Set-the-rule/invert-it: a glowspire reads as a safe-mark (the trap), and the experienced crews invert that reading into a warning (the survival). Wreckers weaponize the safe-mark reading (ties to the wendlane hook 2 glowspire-bait scheme, in-prose, not duplicated as a hook here). The single inline italic lever ("The lit lane") is the navigational dilemma — NOT a "### Hooks" section.

RESIDUE: NONE (minor weight; forbidden). 

FOOD WEB (batch cross-refs, in-prose — D5 is the connective beacon that wires all five): colonizes ghost-husks and makes them bright; the bright pick draws the Wendlane (D2) first, the Mournstrand (D1) companies next, the Wanlumen (D3) parasites racing in, and ultimately The Sounding (D4); and a Sounding's death-bloom kindles fresh glowspires on the suddenly rich drift (named in D4). Wiring: glowspire(D5) → wendlane/mournstrand(D1/D2) → wanlumen(D3) → the-sounding(D4).

EDGE (one, one direction; reverse computes): cosmology/inhabits → plane-astral-plane. Verified present in compiled.json ("Astral Plane"). NOT plane-astral-currents (creatures do not inhabit it; atmospheric only). Reverse not authored.

NAME: "Glowspire" — glow (the lured light) + spire (the bristling colonized husk it raises). Head -spire: 0 prior creature uses (corpus -spire creature count 0; person-caedran's "central spire" is a common noun, not a creature-name head). Single use in batch. Slug creature-glowspire grep-clean. Already referenced by name in the shipped D1 (mournstrand) and D2 (wendlane) bodies and stat hooks as the beacon both the feeders and the crews read — this entry is the payoff of those references.

VOICE/STRUCTURE (anti-convergence): SHORTEST entry in the batch, the structural outlier. Terse — three short paragraphs, NO section headers at all (length-by-importance: a minor swarm-creature earns no multi-section depth), the lever folded into prose, and a SINGLE inline italic lever line instead of a "### Hooks" list. This breaks the batch's lockstep hardest: D1/D2 open-para-then-headers, D3 flat-clinical headers, D4 grand legendary headers, D5 headerless. No boldface, straight quotes, definitional opener, burstiness, no rule-of-three, no scholar hedges; hook quest-giver (the convoy master) unnamed.

STATBLOCK (computed by hand, CR 1/2 → PB +2): Medium swarm of Tiny monstrosities, AC 12, HP 36 = 8d8 (avg 8·4.5 = 36; con mod 0 → no flat, so flat 0 = conMod 0 · 8). str 3 (−4) / dex 15 (+2) / con 11 (0) / int 2 (−4) / wis 12 (+1) / cha 6 (−2). No save proficiencies, no skill proficiencies → passivePerception 11 (10 + wisMod 1, the lint's fallback). speed fly 30, hover (weightless motes). damageResistances "bludgeoning, piercing, slashing, radiant" (swarm physical + it eats light) as ONE comma-combined element. Standard swarm conditionImmunities set (charmed, frightened, grappled, paralyzed, petrified, prone, restrained, stunned). senses blindsight 10. Traits: Swarm (occupies space, can't regain hp), Astral Buoyancy (drifts), Lure-Light (sheds bright light, draws feeders/crews — flavor + the beacon mechanic). Action: Bites (swarm bite, reach 0 ft, 2d6 → 1d6 at half hp), matching the cavefly-swarm CR-1/2 template. NO legendary, NO legendaryCount.
