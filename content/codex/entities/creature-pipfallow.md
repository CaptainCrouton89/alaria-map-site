---
id: "creature-pipfallow"
name: "Pipfallow"
entityType: creature
blurb: "A sparrow-small flitter that grazes the last scattered grace off burnt-out holy ground; where the pipfallow vanish, something larger has fed."
tags: ["creature", "psy-magic", "prey", "skirmisher"]
weight: minor
atmosphere: nature
role: skirmisher
statblocks:
  - { id: creature-pipfallow-dnd5e, system: dnd5e, label: "Standard", cr: 1 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-psy-magic", note: "it grazes the faint scatter of stranded devotion — spent prayer-motes that settled out of the prayer-current onto failed-ascent ground rather than reaching any daemon" }
review:
  aiWritten: false
  action: keep
---
A pipfallow is a sparrow-small grazer of grace too thin for anything larger to trouble with. It lives on the fallow — the burnt-out ground a failed ascent leaves behind, where the grace a dead pilgrim carried has scattered into a faint drift of motes too sparse for a bierash to bank or a searpenance to reave. The pipfallow works that thin scatter. It flits low over the cold fields below the high passes, snatching motes out of the air the way a swift snatches gnats, never landing for long, never anywhere a thing might be waiting in the heaps.

It is prey, and it lives like prey: fast, nervous, gone the instant a shadow falls wrong. Bierashes take the ones that drift too low over a quiet heap. Searpenances stoop on them in passing, a mouthful on the way to a larger errand. Almost everything in the failed-ascent country that can catch a pipfallow eats one, and the pipfallow's whole defense is to be somewhere else by the time the catching starts. They go in loose scatters, a field of them lifting and resettling, and an empty patch of sky where they were is the first warning a careful traveler gets.

That last is the use the way-wardens make of them. A road that fed pipfallow yesterday and feeds none today has lost its grace to something with a bigger appetite, and a wide-enough silence — a whole stretch of fallow gone bare of the little flitters all at once — is the sign that reads, to anyone who knows the country, as a hostlapse come down to settle. *A tracker hired to learn why a pilgrim-road has gone quiet follows the pipfallow instead of the pilgrims: up the pass to the exact line where the little grazers stop, then the bare cold air past it, and whatever is drinking the road dry just beyond.*

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / SLOT. Batch C (failed ascent) C5: CR 1 SKIRMISHER, the PREY at the base of the food web. Live GM lever: it is an indicator species. A field thick with pipfallow holds grace and no large predator; a stretch of road suddenly bare of them has lost its grace to something bigger, and a wide silence reads as a Hostlapse settling — so trackers read the pipfallow to find what is closing a road. Footnote-light by design (minor weight, no headers, no residue section — prey gets none per the SKILL).

CANON. It grazes the faint scatter of stranded devotion — spent prayer-motes that settled out of the prayer-current (magic-psy-magic, the Ezz thought-aspect that carries prayer) onto the failed-ascent ground rather than reaching a daemon. This keeps the batch's clean split: the DEAD do not ride the currents (souls rise independently, per the scout), but DEVOTION/prayer does, and what the pipfallow eats is spent prayer-residue, a magic — never a soul/shadow/spirit. No daemon, no lineage.

DEDUP / what it is NOT. Distinct from creature-skymote and other astral motes (those are astral-stone phenomena/sky-crew hazards); the pipfallow is a Material-side ground-grazer of failed-ascent fields, not an astral drifter. Distinct from creature-driftnit / glimmerfry small fauna by biome and by the indicator-species role. Within-batch it is prey to Bierash (C2) and Searpenance (C3) and a fled-from satellite of Hostlapse (C4), named so the web reads.

EDGE (one, outward, one direction; reverse computes): cosmology/attunedTo → magic-psy-magic (verified present, name "Psy Magic"). Truest single edge — it lives on stranded prayer-residue. Reverse NOT authored. Prose names Bierash, Searpenance, Hostlapse, way-wardens for readability/auto-link; only the one edge.

RESOLUTION BEAT: ecological-indicator / read-the-prey (NON-banned). Not one of the four rotated banned beats — kept non-banned to preserve batch variety (only C2/ii and C4/i use banned beats).

NAME / HEAD. "Pipfallow" — pip (a tiny seed; also a small bird's cheep) + fallow (untilled, barren, spent ground): a seed-small flitter of the burnt-out holy field, with the quiet sadness of a seed that cannot root in spent grace. Head -fallow: 0-count corpus-wide as a creature-name head (grep hits are "fallow" as body-substring only); coined name grep-0. Claimed in the Wave-8 ledger Batch C line. Not retired/at-2.

STATBLOCK (creature-pipfallow-dnd5e, CR 1, PB +2): a blink-dog/bird skirmisher chassis. Flyby (no opportunity attacks when it flies clear), Skittish (advantage vs frightened near its own kind, like the dawnlope's herd trait), Grace-Sense (senses concentrations of residual grace or active magic within 60 ft — the indicator flavor as a minor utility), one weak Nip, and a Dart bonus action (Disengage + Dash). HP 31 (7d6+7), Small, fly 50, passive 14; all mods/skills computed by hand, statlint-clean.
