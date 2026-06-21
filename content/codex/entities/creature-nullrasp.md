---
id: "creature-nullrasp"
name: "Nullrasp"
entityType: creature
blurb: "A void filament that unthreads light and sound together, opening a silent corridor and steering prey into the deeper mouths of the seam."
tags: ["creature", "void", "slab-underside", "wild-elemental", "minor"]
weight: minor
atmosphere: cursed
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-void", note: "a nil-thread that keeps seam-light and seam-sound in unmaking alignment" }
role: controller
statblocks:
  - { id: nullrasp-dnd5e-standard, system: dnd5e, label: "Standard", cr: 5 }
review:
  aiWritten: false
  action: keep
---
A Nullrasp is a living seam-thread made of void pressure, thin as a line on the tongue and long in the way it can pull a whole party across a fault in the same hour. It drinks light as if light had weight, then drinks silence as if silence had memory. That is why it is so useful to bigger things: one pull of its thread can make the path ahead look safe long enough for prey to step into it.

### What it changes
The Nullrasp does not break flesh first. It edits the room. In a cone ten feet wide, it thins illumination and strips little noises from everything crossing it. Torches dim, chain-links lose their ring, and breath arrives a breath late to the ear. A hunter who enters what the creature leaves behind may still move and attack. They are already halfway in the right corridor, which is the whole of the trick.

### Why it is here
The seam of the Wastes underside is not uniform. In some faults, the Void pressure drops in short pulses, and those pulses leave short blind corridors where sound cannot hold. Nullrasp is endemic to those stretches and always near a larger seam. That is why a Nullrasp can show up around one Hushknap and one Mutewelt while staying itself small enough to miss in a standard sweep.

### Why it is not this
It is not `creature-dimsink`, because Dimsink is a dark-fed ooze that works on traces, not on seam-light and seam-sound at once. It is also not a `creature-void-walker`, because the Walker is a native void body that un-makes by contact and does not carve hunting corridors for others. A Nullrasp is an aversion mechanic, not a wandering null.

### What it pushes you toward
A Nullrasp is a controller by behavior. It pushes a herd of survivors and a pair of scouts into the same line. It drags the loud, the bright, and the careful the same distance and then lets the seam mouth do the harder work. In this cluster that usually means Mutewelt receives the meat. In the old word of the underside crews, the Nullrasp is the silence before the absence.

### Hooks

*The seam-lens.* A survey of three abandoned marker poles on a descent route shows all three poles vanished before the team reached them. The first was heard, then not heard, then gone. The route that followed shows a narrow lightless line through an old seam where nothing should have moved, and a Nullrasp has been seen there long enough to make those three poles fall in one corridor at once.

*The quiet tax route.* A salvage guild found an ore path through the lower shelves that should have been safe if everyone wore blindfolded earplugs, because they run light signal only. Every season, one convoy loses three people before they cross the first seam mouth and no one can explain the order. It is the Nullrasp itself that orders the order of movement.

*The wrongly brave captain.* A captain insists silence means no sentry can fail and no creature can hide, so the party steps in a line to prove themselves. They trust their lanterns and their chain. The Nullrasp does not care about courage, only that enough light and noise stay in one place. The captain gets the line marker, and the line gets marked for the Mutewelt that waits one bend deeper.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / concept:
- CR5 seeded controller (B2). Nullrasp is a small void-element manifestation that removes local light and sound, then uses that sensory drop to herd prey toward open seam mouths.
- Not a corpse-craft and not a void-native remnant; it is a conduit behavior, built around seam-predation.

CANON COHERENCE:
- `magic-void` defines Nilus as ordered absence and the negating layer. Nullrasp translates that absence to the seam-scale: it does not feed on bodies directly, it strips perceptual channels.
- Wave-6 seed and Part A say seam ruptures and upside-down gravity define underside behavior. Nullrasp lives in those pressure channels and does not need any daemon or forged edge to exist there.
- Outward edge is single: `cosmology/attunedTo` -> `magic-void`.

DEDUP / WHAT IT IS NOT:
- Not `creature-dimsink` (different element, different appetite: Dimsink eats trace and light as cave-ooze; Nullrasp edits active corridor sound/light to herd).
- Not `creature-void-walker` (walker is native void mobile field and contact-unmaker).
- Not `creature-lacuna` (name-strand predator), because Nullrasp never touches names and never resolves the spirit/true-name axis.

FOOD-WEB CROSS-REFERENCE:
- Nullrasp steers prey toward `creature-mutewelt` lairs.
- A `creature-hushknap` often marks an active seam knot first.
- It may ignore a `creature-the-unmade` cluster because that remnant is fixed and does not offer fresh traffic.

RESOLUTION-BEAT STANCE:
- No banned-beat closure. No corpse-seed, no rescue-clock, no corpse-disgorge, no futile-fighting beat.
