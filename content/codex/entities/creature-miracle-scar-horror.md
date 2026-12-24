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
A miracle-scar horror grows from the residue of a failed miracle. A priest cuts a victim at the altar and begins a working in Deoric, asking Sainu to finish it. Sometimes the stone splits under the altar. The power left in the crack takes on a body.

The burning that spares the square is a separate matter. Even if the miracle fails, the guards can still save the square by getting the victim to the brazier and burning them alive. The horror waits along the way.

It can sense the next use of any sacrificial route that passes within 120 feet of it. From sixty feet away it can drag a guard twenty feet toward the crack, terrified and struggling to keep his footing. A guard dragged through fresh blood can die of it. If the horror sees him touch the blood, it can mark him, slowing his steps and making it harder for him to resist the next pull.

### What it does to a district
The horror feeds on the residue each failed miracle leaves behind. Within 120 feet of the crack it is hard to drive off, and it takes only half the usual harm from an ordinary club. Killing it ends the attacks for good. The crack continues to leak for months before it seals.

*Three deaths on the way.* In a week three victims have died between the same altar and the brazier. Each time the bearers felt themselves dragged back toward a crack in the stone. Their boots left long scuffs in the blood, all pointing back toward the altar.

*The miracle witness.* A witness insists that the last burning worked. The victim was alive when the fire took him. Three hundred paces away a ring of clotted blood has appeared around a second drain. Both drains lead to the crack under the first altar. Blocking them will keep the blood out while the guards hunt the horror.

*The bargain at the brink.* A noble household has offered another novice for the fire, on condition that a member of the family witness the cut. The guards know the horror hunts along the route from this altar. The nearest safe altar is outside the family's district, and the guards need someone to persuade its priests to let them use it.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. CR10 controller for the miracle-scar residue layer. The creature is born from a failed ritual scar (not from a live prayer) and then controls movement and timing around that scar by amplifying fear, fatigue, and wrong-step behavior in nearby creatures.

CANON BASIS. `region-zylogmus-eternus.md` supports the labyrinth-altar framework and the miracle-corridor economy. `daemon-sainu.md` provides the violence/pain pressure that can push residue into unstable scar behavior. `plane-phlethageros.md` explains the under-slab setting where this can occur. No daemon-lineage dependency beyond a maker edge.

DEDUP / "WHAT IT IS NOT". Distinct from `creature-the-clamor.md`, `creature-ashcenser.md`, and `creature-scarhalo.md` by feeding source and mode: Clamor is a prayer-storm on a winded thread, Scarhalo drains spent blessing glow from a nest a hundred feet or less above the site of a miracle, this horror eats the physical residue of a failed miracle scar at the altar edge. Distinct from every other Wave 11 batch entry: the horror is locus-bound and long-range controlling, where bloodglut is a swarm, ventbloat is a spitter, goreflense is a skimmer, and altargorge is a carrion-reader.

EDGE CHOICE. `origin/createdBy → daemon-sainu` as a canonical scar-maker relation for this slot. The creature is not itself a daemon. It is a residual made-being of a miracle event tied to Sainu's domain pressure. `cosmology/inhabits → plane-phlethageros` is true at terrain-level, but this entity's defining truth is scar genesis and residual making, so createdBy is the tighter fit.

REASON IT EXISTS HERE. It exists where a massive altar miracle hit a seam and failed at the same instant: too much pain in too short a route, too much intent in a place that cannot hold the result. The horror is the fixed remnant of that overload.

RESOLUTION BEAT = NONE. The horror is a one-time spawn of a specific miracle failure and can be killed for good wherever the party catches it. The scar itself persists after the creature dies and closes slowly over months, but the horror does not re-form — this is a direct combat kill with a terrain consequence, distinct from the goreflense's cadence-change, the ventbloat's bait-and-relocate, the altargorge's investigation lever, and the bloodglut's simple extermination. The party that kills it inherits a scar that leaks residue until it seals, which is an ongoing hazard but not a second creature.

NAME. `Miracle-scar Horror` is descriptive with no compound head. Head prohibition from Wave 11 is respected; this is the reserved non-compound slot.
