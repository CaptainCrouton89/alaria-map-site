---
id: "creature-screeveil"
name: "Screeveil"
entityType: creature
blurb: "A cold-blooded cornice glider that hangs unseen on the updraft and drops on whatever crosses the scree below — easy to outlast if you know to wait it out."
tags: ["creature", "mountain", "flyer", "lurker"]
weight: minor
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "2218", note: "endemic to the Bellowing Mountains, riding the standing updrafts the range is named for" }
role: lurker
statblocks:
  - { id: screeveil-dnd5e-standard, system: dnd5e, label: "Standard", cr: 3 }
review:
  aiWritten: false
  action: keep
---
A screeveil does not hunt so much as fall on what passes beneath it. It is a broad grey glider, thin as a held breath and wide as a cart, that hangs on the standing updraft below a snow-cornice with its wings set and never a flap, the same dirty white as the slope behind it, waiting for something soft to cross the open scree. Then it tips off the air and drops. The first a traveler knows of a screeveil is the shadow and the cold and the weight.

### The cold patience

A screeveil runs cold, and that is the whole shape of how you survive one. It cannot warm itself; it borrows what heat it gets from the sun on its wings and the updraft under them, and a screeveil that has missed a kill or lost its sun goes slow and stupid, sinking onto a ledge to wait out the chill with its blood gone to half-speed. It will not chase. It has one drop in it and then a long cold wait before it can climb to height for another. The high-country guides know this the way they know the weather: if a screeveil misses you, do not run across the open under it, where the second pass can find you — get to cover and wait, and the cold will take the fight out of it long before it takes the patience out of you. People die to screeveils by panicking into the open. They live by sitting still in the lee of a rock until the thing gives up and the slope is quiet.

### What it is not

A screeveil is not a roc and not a snagwing, and the difference is the difference between being hunted and being dropped on. A roc quarters the sky for miles and runs its prey down; a snagwing comes in a pack, on the wing, working a kill together. A screeveil does neither. It cannot afford to. It is an ambush that happens to fly, a cold thing spending one stored drop at a time, and against an active hunter the rules are reversed — you cannot outwait a roc, and you can almost always outwait a screeveil. Confuse the two and you will either run from a thing you could have sat out, or sit still for a thing that will simply circle back and take you at its leisure.

### Hooks

*The pass that lost its screeveils.* A high Bellowing saddle that always had a screeveil or two hanging over its scree has gone empty of them, and the herders are uneasy, because the only thing that clears screeveils off a cornice is a scourgale waking — the gliders flee a pass before the storm seals it, and their absence is the high-country's oldest warning that the road is about to shut. Someone with business on the far side has a narrow window and a choice about whether to believe a sign read off the behaviour of birds.

*The shadow on the trade-track.* A merchant has lost three porters on one stretch of open scree below a cornice and thinks the track is cursed; it is only a screeveil that has learned the carters keep to a schedule. The fix is not a blade but a change of habit — cross that span in the cold of dawn before the sun gives the thing its lift, in cover, in no hurry — and convincing a profit-driven house to slow its caravans for the sake of a cold-blooded bird is most of the work.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / SLOT. Batch W4-4-mountain creature #3: CR3 flyer, role lurker, biome mountain, weight minor. A cold-blooded ambush glider that hangs on cornice updrafts and spends one stored dive at a time; the live lever is the COUNTER-intuitive ecology — it is outwaitable because it runs cold, and people die by panicking into the open rather than sitting still. This is the wave's low-CR lurker (not a minion), reframed away from "predator/raptor" per the niche ban: it is a flyer defined by thin-air gliding + cold torpor, not a cat or hawk.

WHY HERE / CANON. originatedIn 2218 (Bellowing Mountains — "harsh range of peaks," and the seed flags the name as wind-bearing). It rides the standing updrafts the range's name evokes. No cosmological claim needed — pure ecological logic carries a minor-weight beast (method §3: "NOT every one needs cosmology; ecological logic alone can carry a footnote-weight beast"). Cold-blooded gliding on cornice updrafts is internally consistent mountain ecology.

DEDUP ("What it is not" beat in-body):
- creature-northern-roc.md (roc that quarters the sky and runs prey down): the screeveil cannot chase — one stored drop, then a cold wait. Outwaitable; a roc is not. Stated.
- creature-snagwing.md ("red, winged, bat-cats," pack flyers): the screeveil is solitary and ambush-only, not a pack hunter. Stated.
- creature-skirlwing (steppe wind-insect front) and creature-griffin: checked; screeveil is a high-mountain solitary cold glider, distinct medium and behaviour; not confusable, not contrasted in-body to keep the minor entry tight.

RESOLUTION-BEAT: none. The resolution is the knowable behaviour (get to cover and outwait its cold torpor; cross in the cold of dawn before it has lift). NO death-residue section (minor weight forbids it; and a dead screeveil is an ordinary carcass — said implicitly, given no residue claim). "Not undead" not invoked (irrelevant — it is a living beast).

CROSS-LINKS (mountain cluster, prose only):
- Hook #1 ties to creature-scourgale (sibling): screeveils flee a pass before a scourgale seals it; their absence is a warning sign. Food-web/behaviour tie.
- Statblock/lore note: a screeveil will stoop on a drifting skymote (sibling) and spit out the inedible sky-stone grit — see creature-skymote. (Authored on the skymote side to avoid over-stuffing this minor entry; mentioned here in notes.)

EDGE (one, outward, verified, reverse computes): culture/originatedIn → 2218 (Bellowing Mountains). No second edge (minor weight; one clean tie suffices). Shared target with creature-scourgale's range-anchor is fine (cluster co-location); scourgale anchors 905 (Kharvorn), screeveil anchors 2218 (Bellowing) — deliberately different ranges so the two place-edges diversify.

NAMING. "Screeveil" — head -veil (0 corpus slug-heads; not reserved by any in-flight wave). scree (the slope it drops onto) + veil (the way it hangs unseen against the snow). grep-clean as a slug; ledger-appended.

STATBLOCK. screeveil-dnd5e-standard.yaml, CR3, lurker. Bespoke on a giant-glider chassis: Cold Torpor (the outwait lever — speed halved and disadvantage when it has not fed / lacks sun), Updraft Hang (advantage on Stealth while motionless against the cliff), Dive (the one stored drop). PB +2. All numbers by hand; statlint-clean target.
