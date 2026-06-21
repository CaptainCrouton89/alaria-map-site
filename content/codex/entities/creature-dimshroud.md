---
id: "creature-dimshroud"

name: "Dimshroud"
entityType: creature
blurb: "A failed void-resting remnant that hangs in the Wastes and steals the first breath of any crew near a fresh seam."
tags: ["creature", "void", "slab-underside", "bound-haunt", "threat"]
atmosphere: cursed
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-void", note: "the cure never fully closed, leaving a seam-bent ghost that drifts toward places where it still has unfinished work" }
weight: footnote
role: lurker
statblocks:
  - { id: creature-dimshroud-dnd5e, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
A dimshroud is a failed void-resting remnant that never quite crossed the seam it was tied to, so it drifts toward the nearest fault and hangs there like a torn blindfold.
It is not living, not undead, and not hunting by chase; it eats only calm and focus. One hand at a lantern line, one sudden panic in a camp, one voice that falters, and the seam in its own body catches up to that moment.
The danger is not a blow that lands once; it is repetition. If a crew keeps crossing the same old seam-mark, the dimshroud can cross from one person to the next and keep that calm as it moves.

*The seam-marked vault.* A salvage party entered a Wastes vault with old cure-chalk still on the threshold and two torches went out at once. The dimshroud waited on the wall where the chalk bent, and the second torch came back alive only after the team crossed the chamber without saying a name or command for one full minute.

*The silent watch-boat.* A courier skiff dropped survivors into a side cavern to recover a load of ritual-stone. The lamps in the hold dimmed, then every helm order came out half a second late, and the rescue team found four missing from their own deck count with no wounds at all.

*The second pass.* A house captain now sends two teams through every old room instead of one, because his first team never came back at once. He keeps the first pass as quiet as a shut mouth, so the dimshroud keeps looking inward instead of away.

<!-- author-notes -->
GM answers:
- WHAT IT IS TO FIGHT: It is a bound-haunt miniature threat that lowers composure instead of delivering raw damage. The table action is to suppress panic, keep breathing discipline strict, and strip it of fresh seam focus.
- WHAT IT EATS: It feeds on warm attention and living presence near old void-cure marks, not on life force or names.
- WHAT IT IS NOT: not the Unmade, which is fixed to the Caves of Nykthos and tied to one place, and not Hushknap, which steals sound from moving things and works by acoustic suppression.
- CANON CHECKS:
  - `magic-void` only; no forge economy claim and no invented daemon-maker logic.
  - The inverted gravity behavior is explicit: it hangs and drifts toward the rock.
- EDGE CHOICE: one outward edge only, cosmology/attunedTo -> magic-void.
- DEDUP CHECKS:
  - Name and slug are new and grep-clean.
  - Mechanically distinct from Hushknap and The Unmade by its movement-based seam behavior.
- RESOLUTION BEAT: none; this is a footnote prey beast, so no death residue section.
