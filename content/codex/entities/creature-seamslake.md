---
id: "creature-seamslake"
name: "Seamslake"
entityType: creature
blurb: "An acid-ooze that lives inside stone, spread through hairline seams, waiting for the cave to wedge prey into reach — a wall that bites."
tags: ["creature", "ooze", "cave", "lurker"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "916", note: "works the same dead-dark passages of the Caves of Nykthos, taking what the wickbloom's light draws down" }
role: lurker
statblocks:
  - { id: seamslake-dnd5e, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A seamslake is an acid-ooze that lives inside the stone rather than on it. It spends its life as a film no thicker than water, spread through the hairline seams and bedding-planes of deep rock, and it feeds on whatever the cave has already trapped for it: a beast wedged dead in a crevice, a climber pinned in a chimney, the slow rain of guano and bone into a crack. When something warm and stuck comes within reach of a seam it occupies, the film gathers, pours out of the rock as a grey pseudopod, and folds the catch back into the stone to dissolve at the pace of a thing that is never in a hurry.

### What it takes

The seamslake does not hunt. It collects. In the Caves of Nykthos it works the same passages a wickbloom lights, and for the same reason a wickbloom lights them — the glow draws fungivores into the dark, the fungivores draw what eats them, and a fair share of what eats them ends the night wedged in a crack with a seamslake already spread through it. It is the cave's quiet undertaker. Whatever the lure brings down and the deeper hunters leave half-finished drains, in the end, into a seam, and the seam is rarely empty.

### What it is not

It is not a glasswake, though southerners reach for the comparison. The glasswake hunts by being seen — a thing out in the open glare that everything thirsty wants to look at — and the seamslake hunts by being unseeable, folded into the wall where there is nothing to look at. When it has finished a meal it leaves only a seam licked glassy-smooth and a few bones stripped and wedged where the rock will keep them dry for a hundred years. Nor is it the gas-ooze of the southern marshes, that lifts off its sludge as a drifting toxic cloud and kills at arm's length on the open air. A seamslake cannot leave its seams and would not want to. It is a creature of close stone and patient contact, and a cave without cracks is a cave it cannot live in.

### The danger and the handle

For a delving party the seamslake is a hazard of where you put your hand. It shrugs off the torch and the cold a cave-crew carries, and it cannot be starved out on any useful schedule, so the honest defense is reading the wall. A damp seam weeping in otherwise dry rock, a mineral vein gone too glossy for the stone around it, is a seamslake more often than it is water, and the deep-clans of the Aqueandrekons test a doubtful seam with a thrown stone before they ever set a palm to it. Brushed by mistake, it grabs and drags a limb into the crack and begins to drink through the skin; a weapon set against it pits and fails within a turn. Out on open floor, away from its seams, it is slow and very nearly helpless. Everything dangerous about it depends on the rock.

### Hooks

*The narrow way.* The fastest route through a stretch of the deep caves runs a body-width crawl that two parties have now turned back from bleeding, the survivors swearing the wall took hold of them. A seamslake has settled the crawl, and the only quick way through the mountain is now a passage that grips. The clan that holds the upper galleries will pay to have it cleared or the route honestly re-mapped before they lose another scout to it.

*The wedged dead.* A delver who went missing in the lower passages has turned up as a hand of clean bones jammed in a seam, and what they were carrying when they died — a sealed clan-record, by the shape of the case — is in the crack with the seamslake still wrapped around it. Recovering the case means reaching into a wall that will reach back, in the dark, while the thing decides whether the hand is food.

<!-- author-notes -->
WHAT IT IS — the EMPTY-niche cave ooze: an acid-slime that lives INSIDE stone seams and digests what the cave traps. Role lurker, CR 2, minor weight. Fills the ooze niche with a feeding mode distinct from every neighbor (see dedup). Natural creature, no cosmology/strand involvement.

THE DISTINCT HOOK — it does not move to prey; it is the wall, and the cave delivers prey to it. The lurker kit is a false-appearance wet seam (Seam-Lurker, Investigation DC 15), a grab-and-drag-into-the-crack pseudopod with ongoing acid (Pseudopod), and Slow Corrosion (weapons/armor pit and fail). The live GM lever: a chokepoint passage that "bites," and the wedged dead that hold recoverable goods inside a living acid wall.

REQUIRED "WHAT IT IS NOT" (brief-mandated dedup, both axes = FEEDING + RESIDUE), stated in-prose in its own section:
- vs GLASSWAKE (creature-glasswake.md, desert ooze): Wave-1 rework COMPRESSED this to the single unique axis SEEN-in-the-open vs UNSEEN-in-the-wall (the false-pool pitch and the residue-vs-residue contrast are dropped here and now carried in full ONLY by creature-hoargall, to break the near-verbatim glasswake repetition across the two oozes). Seamslake hunts by being unseen (folded in the wall) and leaves a licked-smooth seam + wedged bones.
- vs the SWAMP GAS-OOZE (a planned sibling niche; NO entity exists yet — referenced generically, no edge, so no dangling target): the gas-ooze kills at a DISTANCE via a drifting toxic cloud on open air; the seamslake is close-stone contact only and cannot leave its seams. Confirmed via grep that no gas-ooze/fenreek/mirefume creature entity exists; left as a generic concept reference for a future writer to satisfy.

NO RESIDUE SECTION (per brief + method §5) — the "what it leaves" is handled in ONE clause inside the dedup paragraph ("a seam licked glassy-smooth and a few bones stripped and wedged"); it does not earn a standalone residue section. No banned resolution beat (it can simply be killed/avoided; not self-renewing, not disgorge, not rescue-clock, not corpse-becomes-next).

CANON COHERENCE — caves-of-nykthos.md (id 916): a void-cancelled dead leyline field where shaped magic comes apart; the Aqueandrekons clans (caves are within 914 = aqueandrekons.md) keep watch on it. I claim nothing magical for the seamslake (it is ordinary biology, fitting a dead-field cave) and nothing about the Unmade/Unmarked Stone/lowest chamber. The clans testing seams is consistent with a watched, delved ruin.

FOOD-WEB CROSS-REF (required within the cave cluster): wickbloom (slot 1, light-lure base) → draws fungivores + slerp (creature-slerp.md) → those overtaken end wedged in seams and taken by the seamslake. Stated in-prose ("works the same passages a wickbloom lights ... what eats them ends the night wedged in a crack").

EDGE (one, one direction; reverse computes): culture/originatedIn → "916" (Caves of Nykthos). Verified target resolves. No reverse authored.

NAME — "Seamslake": seam (the stone cracks it lives in) + slake (to quench/dissolve; also the slaking of lime, an apt acid image). Grep-clean. Not a reserved naming-head. No bold, straight quotes, definitional opening, hard burstiness, no rule-of-three, no scholar hedge.
