---
id: "creature-miracle-scar-horror"
name: "Miracle-scar Horror"
entityType: creature
blurb: "An aberration born from a miracle scar where a blood rite tore the seam, now feeding on the wreckage it leaves behind."
banner: https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/creature-miracle-scar-horror/banner.webp
tags: ["creature", "zylogmus", "slab", "aberration", "controller"]
weight: major
atmosphere: cursed
relations:
  - { rel: origin, kind: createdBy, target: "daemon-sainu", note: "its body formed where a boon went thin and the pain-residue of the rite pooled beyond the daemon's intended boundary" }
role: controller
statblocks:
  - { id: miracle-scar-horror-dnd5e-standard, system: dnd5e, label: "Standard", cr: 10 }
review:
  aiWritten: false
  action: keep
---
A miracle-scar horror is what happens when a rite is made with the wrong hunger under a weak seam: the scar itself, given a body and a feeding ring.

Where Sainu is fed and paid by violence, the miracle-ritual that should still the grid and spare a square can fail. In that second of failure, a rent opens in the underside, and the scar-horror grows out of it. It is made from the residue of the miss, a body-shaped pressure around a dead seam, and it keeps feeding on the same waste until the scar is drained of what it was already too late to save.

The miracle-scar horror reaches into a corridor with distance and command. It does not need to bite first. It makes people fail the next two turns of a sacrifice cycle, then draws them to the dead seam where it can feed on what is already too late to retrieve.

It lives in a ring around one broken miracle, three body lengths from the first altar marker and five from the first casualty marker. That ring is why survivors hear warnings before they see the thing: every creature in the ring grows heavy with certainty, then does the wrong thing once, then another time, and never again can name the first wrong thing clearly.

### What it does to a district
A miracle-scar horror can make an already dangerous altar season collapse. Every failed rite near its ring feeds it, and a guard unit that clears one rite and moves on too quickly keeps the ring hot. The cure is to find the scar and kill the horror at its anchor point. The scar remains after the creature dies and leaks residue for months before it closes, so the district stays dangerous in the short term, but the horror itself is a one-time aberration and does not re-form.

*The district that refuses an interrupted rite.* A district starts losing the same three offerings in a week, all from the same wall-side altar. The victims are alive on arrival and dead in transit, and the survivors carry no ritual wound except a quiet, repeating fear. The source is a miracle-scar horror around an old failed rite with no sign of current prayer theft, only the silent ring of the dead seam.

*The miracle witness.* A surviving witness says the altar did not fail; the fire burned right through the offering, and everyone left alive. Three hundred paces later, blood coagulates in the air on its own, and a second ring appears. The party that tracks that ring in the stone finds the horror anchored under the first breach, and the only cure is to burn the old ritual mark at both ends and reseat the altar drains before the next watch.

*The bargain at the brink.* A noble household brings a replacement novice and a fresh witness in one day and tells every guard this is the only way to save the district. Every fresh witness feeds the next cycle. To keep the horror out of the next altar cycle, the rite itself must be re-rooted to a clean seam and every spill sealed before the blood reaches the scar.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. CR10 controller for the miracle-scar residue layer. The creature is born from a failed ritual scar (not from a live prayer) and then controls movement and timing around that scar by amplifying fear, fatigue, and wrong-step behavior in nearby creatures.

CANON BASIS. `region-zylogmus-eternus.md` supports the labyrinth-altar framework and the miracle-corridor economy. `daemon-sainu.md` provides the violence/pain pressure that can push residue into unstable scar behavior. `plane-phlethageros.md` explains the under-slab setting where this can occur. No daemon-lineage dependency beyond a maker edge.

DEDUP / "WHAT IT IS NOT". Distinct from `creature-the-clamor.md`, `creature-ashcenser.md`, and `creature-scarhalo.md` by feeding source and mode: Clamor is a prayer-storm on a winded thread, Scarhalo drains spent blessing glow from a nest a hundred feet or less above the site of a miracle, this horror eats the physical residue of a failed miracle scar at the altar edge. Distinct from every other Wave 11 batch entry: the horror is locus-bound and long-range controlling, where bloodglut is a swarm, ventbloat is a spitter, goreflense is a skimmer, and altargorge is a carrion-reader.

EDGE CHOICE. `origin/createdBy → daemon-sainu` as a canonical scar-maker relation for this slot. The creature is not itself a daemon. It is a residual made-being of a miracle event tied to Sainu's domain pressure. `cosmology/inhabits → plane-phlethageros` is true at terrain-level, but this entity's defining truth is scar genesis and residual making, so createdBy is the tighter fit.

REASON IT EXISTS HERE. It exists where a massive altar miracle hit a seam and failed at the same instant: too much pain in too short a route, too much intent in a place that cannot hold the result. The horror is the fixed remnant of that overload.

RESOLUTION BEAT = NONE. The horror is a one-time spawn of a specific miracle failure and can be killed for good at its scar site. The scar itself persists after the creature dies and closes slowly over months, but the horror does not re-form — this is a direct combat kill with a terrain consequence, distinct from the goreflense's cadence-change, the ventbloat's bait-and-relocate, the altargorge's investigation lever, and the bloodglut's simple extermination. The party that kills it inherits a scar that leaks residue until it seals, which is an ongoing hazard but not a second creature.

NAME. `Miracle-scar Horror` is descriptive with no compound head. Head prohibition from Wave 11 is respected; this is the reserved non-compound slot.
