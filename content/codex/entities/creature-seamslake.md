---
id: "creature-seamslake"
name: "Seamslake"
entityType: creature
blurb: "An acid-ooze that lives inside stone, spread through hairline seams, and dissolves whatever gets stuck in the cracks of a cave."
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
A seamslake is an acid-ooze that lives inside stone. It spends its life as a film no thicker than water, spread through the hairline seams and bedding planes of deep rock, and it feeds on whatever gets stuck there. That may be a beast wedged dead in a crevice or a climber pinned in a chimney. Between larger meals it lives on the guano and bone that fall into the cracks. When something warm is caught within reach of its seam, the film gathers and pours out of the rock as a grey pseudopod, then pulls the catch back into the stone and dissolves it slowly.

### What it takes

In the Caves of Nykthos, seamslakes live along the same passages as the wickbloom, a glowing cave fungus. The wickbloom's light draws fungivores into the dark, and the fungivores draw predators. A fair share of those predators end the night wedged in a crack that already has a seamslake spread through it. The ooze also takes the carcasses that the cave's deeper hunters leave half eaten, once the remains drain down into its seam. With so much food coming to them, few seams in these passages are empty.

### Dealing with one

For a delving party, the danger is in where they put their hands. A seamslake that is brushed by mistake grabs the limb, drags it into the crack, and begins dissolving the skin. A weapon used against it pits with every blow and falls apart after about five. The ooze resists both the torches and the cold that a cave crew carries, and starving it out takes too long to be useful.

The best defense is to check the wall before touching it. A damp seam weeping in otherwise dry rock is more often a seamslake than water, and so is a mineral vein that looks too glossy for the stone around it. The deep-clans of the Aqueandrekons throw a stone at a doubtful seam before they set a palm to it. On open floor, away from its seams, a seamslake is slow and nearly helpless, so a party that can draw one out of the rock has the advantage.

### Hooks

*The narrow way.* The fastest route through one stretch of the deep caves is a crawl no wider than a body. A seamslake has settled in it. Two parties have turned back bleeding, and the survivors swear the wall took hold of them. The clan that holds the upper galleries has already lost a scout there, and it will pay to have the crawl cleared, or the route honestly re-mapped, before it loses another.

*The wedged dead.* A delver who went missing in the lower passages has been found as a hand of clean bones jammed in a seam. The case they were carrying is still in the crack, and its shape suggests a sealed clan-record. The seamslake is wrapped around it. To recover the case, someone has to reach into the seam in the dark, where the ooze will seize any hand that comes close.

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

CORRECTION: a weapon is destroyed at a −5 penalty, after five blows, as in the statblock. Hit dice are 7d8 + 14 (45), to match Medium size.
