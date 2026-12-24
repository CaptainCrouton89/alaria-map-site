---
id: "creature-wanshrift"
name: "Wanshrift"
entityType: creature
blurb: "A grace-thirsty parasite that fastens to a failing pilgrim's oath-cord and drinks the light out of it — so the cold finishes what it started."
tags: ["creature", "light", "parasite", "minion"]
weight: minor
atmosphere: cursed
role: minion
statblocks:
  - { id: creature-wanshrift-dnd5e, system: dnd5e, label: "Standard", cr: 0.5 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-light", note: "it drinks the oath-bound light of the way-shrines — the Kunus radiance a pilgrim binds into a cord and carries; because light only ever adds and does not dissipate to nothing, an undischarged oath is a standing store the wanshrift can siphon" }
review:
  aiWritten: false
  action: keep
---
A wanshrift is a parasite the size of a fist that drinks the blessing off a pilgrim who is failing to reach it. On the cold roads that climb to the Palace of Light, the faithful carry their devotion as a thing they can hold: oath-light taken at the way-shrines, a vow bound into a cord or a stoppered lantern and meant to be discharged at the seam, where a death witnessed in the light is held to be a death remembered. The wanshrift wants that carried light, and it cannot take it from anyone strong. It waits for the foundering — the pilgrim gone snow-blind, the one who sat down to rest in the wrong cold — and fastens to the oath-cord at the wrist or throat, and drinks.

What it drinks is the warmth the vow was holding. A pilgrim with a wanshrift on the cord goes colder than the weather alone explains, the blessing guttering out of the cord while the body it was meant to carry slows and stops. This is the cruelty of the thing and the whole reason it is worth a page: a wanshrift kills by tipping. The pilgrim who might have made the next shrine on the strength of the light they carried makes it without the light, or does not make it at all, and the caravan that finds them stiff in the pass blames the season. The season is not always the whole of it. Where wanshrifts have settled into a road, the failing fail faster than the cold accounts for, and the way-wardens who know the sign keep a grim economy: strip the dead of their cords before the parasite swells, because a wanshrift that finishes a cord drops off sated and looks, for a day, for the next pilgrim already losing ground. The bierashes that lurk at the foot of the road eat the gorged ones; that is the only thing that reliably does.

It is feeble, barely a threat to anyone hale, and that is exactly why it goes uncounted. A wanshrift will not hold to a pilgrim who still has the strength to pull it off, and a discharged oath — a vow spent at a shrine instead of hoarded for the seam — is nothing it can drink. *A pilgrim-house that has lost too many to the high passes hires the road cleared, and learns, partway up, that the cold has had help: the dead they pass are uncorded, their blessings drunk, and something fist-sized lifts off the last of them and drifts ahead, toward the slowest of the living party.*

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / SLOT. Batch C (failed ascent) C1: CR 1/2 MINION, the base PARASITE on residual grace. The live GM lever is a hidden body-count: a road's pilgrims die of "the cold" faster than the cold explains, and the cause is a parasite drinking their carried oath-light, tipping the foundering over the edge. Footnote-light by design (minor weight, no headers, no residue section) — the SKILL forbids a death-residue on a minion, and the honest residue here is a drained cord and a stiff body, said in a clause.

CANON. The whole ecology feeds on "residual grace": the oath-bound light (magic-light) a pilgrim binds at a way-shrine and the undelivered prayer-essence they carry, which strands when they die short of a Celestia-touching holy site. magic-light.md consumed verbatim: "Light only ever adds. It lays brightness over what was dim" — so an undischarged oath does not dissipate; it is a standing store, drinkable. The Palace of Light (id 262) is canonically a fortress over a surfacing Kunus light-leyline (a real holy light-site); pilgrims dying on its high cold passes is a direct extension of palace-of-light.md, not a contradiction. The folk-theology motivating the pilgrimage — "a death witnessed in the light is remembered" — bridges the Order of the Aureate Eye's actual doctrine ("light is the universe's memory; every photon has witnessed something," palace-of-light.md) to true-name persistence (a spirit lasts in Celestia while somebody living knows its true name; light witnessing the death does not count, so this is only what the pilgrims believe) WITHOUT the wanshrift touching the spirit-strand: it drinks the carried LIGHT (a magic), never a soul/shadow/spirit. No daemon, no lineage — the daemon gates are untouched.

DEDUP / what it is NOT. Distinct from creature-tithereave (W7): tithereave skims life-tithe IN TRANSIT on the prayer-current; the wanshrift drinks STRANDED, never-delivered oath-light off a dying body at the point of failure — different resource-state, different niche, stated by the "stranded grace" frame the whole batch keeps. Distinct from a blood parasite (stirge): it drains carried light/warmth, not blood, and prefers the already-failing. Not undead, not a haunt — a living monstrosity. Within-batch it is the prey of Bierash (C2) and a satellite of Hostlapse (C4), named so the food web reads.

EDGE (one, outward, one direction; reverse computes): cosmology/attunedTo → magic-light (verified present, name "Light"). Truest single edge — its hunger IS the oath-bound-light residue and depends on the "light only adds" invariant. Reverse NOT authored. Prose names the Palace of Light, way-wardens, and Bierash for readability/auto-link; only the one edge.

RESOLUTION BEAT: deny-the-resource / hidden-body-count (NON-banned). It is not one of the four rotated banned beats (no futile-kill, no disgorge, no rescue-clock, no corpse-seeds-next) — across the five, C1 deliberately resolves on a non-banned beat to keep variety. The real answers are gameable: it cannot hold to the hale; a vow spent at a shrine is nothing to drink; way-wardens strip the dead before it swells.

NAME / HEAD. "Wanshrift" — wan (pale, drained of warmth and color) + shrift (the absolution granted a dying person; "short shrift"). A parasite that drinks the dying pilgrim's last grace. Head -shrift: 0-count corpus-wide (grep-clean among creature `^name:` lines; coined name grep-0), claimed in the Wave-8 ledger Batch C line. Not retired/at-2; "wan" prefix used by no other of my five.

STATBLOCK (creature-wanshrift-dnd5e, CR 0.5, PB +2): stirge-chassis reflavored from blood to carried-light drain. Siphon attaches; the drain is necrotic with a hit-point-maximum reduction (the lost warmth/grace) until a long rest. Drawn to the Failing = advantage vs creatures below half HP or exhausted (the body-count flavor). HP 13 (5d4), AC 14, passive 13; all mods/skills computed by hand, statlint-clean.
