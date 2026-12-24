---
id: "creature-pipfallow"
name: "Pipfallow"
entityType: creature
blurb: "A sparrow-sized flier that feeds on the grace dead pilgrims leave behind. When the pipfallow vanish from a road, something larger is feeding there."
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
A pipfallow is a sparrow-sized flier that feeds on grace, the residue of the prayers pilgrims were carrying when they died on the climb to a shrine. Such a death is called a failed ascent, and the burnt-out ground it leaves is the fallow. The grace there scatters into faint drifting motes, too sparse for larger creatures such as the bierash or the searpenance to bother with. The pipfallow can live on them. It flies low over the cold fields below the high passes and snatches motes out of the air the way a swift snatches gnats. It never lands for long, and it stays away from any heap of ash where something might be waiting.

Almost everything on the fallow that can catch a pipfallow eats it. Bierashes lie still among the pyre-ash, looking like part of it, and take the ones that drift too low. Searpenances, the winged husks of burned pilgrims, snatch them in passing while hunting living travelers for the light they carry. The pipfallow's only defense is speed, and it bolts at any sudden shadow. Pipfallow feed in loose flocks that lift and resettle across a field. When a whole flock lifts and does not come back down, a careful traveler takes it as the first warning of a predator.

The way-wardens, who gather and burn the dead along the pilgrim roads, watch the pipfallow for this reason. If pipfallow fed on a stretch of road yesterday and none are there today, something with a bigger appetite has taken the grace. If they vanish from a long stretch all at once, a hostlapse has probably settled there. A hostlapse is a mass of dead pilgrims' prayers that acts as one mind and draws travelers to their deaths.

A tracker hired to learn why a pilgrim road has gone quiet can therefore follow the pipfallow up the pass until they stop. Whatever is emptying the road is in the bare, cold stretch just beyond.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / SLOT. Batch C (failed ascent) C5: CR 1 SKIRMISHER, the PREY at the base of the food web. Live GM lever: it is an indicator species. A field thick with pipfallow holds grace and no large predator; a stretch of road suddenly bare of them has lost its grace to something bigger, and a wide silence reads as a Hostlapse settling — so trackers read the pipfallow to find what is closing a road. Footnote-light by design (minor weight, no headers, no residue section — prey gets none per the SKILL).

CANON. It grazes the faint scatter of stranded devotion — spent prayer-motes that settled out of the prayer-current (magic-psy-magic, the Ezz thought-aspect that carries prayer) onto the failed-ascent ground rather than reaching a daemon. This keeps the batch's clean split: the DEAD do not ride the currents (souls rise independently, per the scout), but DEVOTION/prayer does, and what the pipfallow eats is spent prayer-residue, a magic — never a soul/shadow/spirit. No daemon, no lineage.

DEDUP / what it is NOT. Distinct from creature-skymote and other astral motes (those are astral-stone phenomena/sky-crew hazards); the pipfallow is a Material-side ground-grazer of failed-ascent fields, not an astral drifter. Distinct from creature-driftnit / glimmerfry small fauna by biome and by the indicator-species role. Within-batch it is prey to Bierash (C2) and Searpenance (C3) and a fled-from satellite of Hostlapse (C4), named so the web reads.

EDGE (one, outward, one direction; reverse computes): cosmology/attunedTo → magic-psy-magic (verified present, name "Psy Magic"). Truest single edge — it lives on stranded prayer-residue. Reverse NOT authored. Prose names Bierash, Searpenance, Hostlapse, way-wardens for readability/auto-link; only the one edge.

RESOLUTION BEAT: ecological-indicator / read-the-prey (NON-banned). Not one of the four rotated banned beats — kept non-banned to preserve batch variety (only C2/ii and C4/i use banned beats).

NAME / HEAD. "Pipfallow" — pip (a tiny seed; also a small bird's cheep) + fallow (untilled, barren, spent ground): a seed-small flitter of the burnt-out holy field, with the quiet sadness of a seed that cannot root in spent grace. Head -fallow: 0-count corpus-wide as a creature-name head (grep hits are "fallow" as body-substring only); coined name grep-0. Claimed in the Wave-8 ledger Batch C line. Not retired/at-2.

STATBLOCK (creature-pipfallow-dnd5e, CR 1, PB +2): a blink-dog/bird skirmisher chassis. Flyby (no opportunity attacks when it flies clear), Skittish (advantage vs frightened near its own kind, like the dawnlope's herd trait), Grace-Sense (senses concentrations of residual grace or active magic within 60 ft — the indicator flavor as a minor utility), one weak Nip, and a Dart bonus action (Disengage + Dash). HP 31 (7d6+7), Small, fly 50, passive 14; all mods/skills computed by hand, statlint-clean.
