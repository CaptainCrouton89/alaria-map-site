---
id: "creature-screeveil"
name: "Screeveil"
entityType: creature
blurb: "A cold-blooded mountain glider that drops onto travelers crossing open scree. Anyone who reaches cover and waits can outlast it."
tags: ["creature", "mountain", "flyer", "lurker"]
weight: standard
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
A screeveil is a broad, thin glider, as wide as a cart, that hunts by dropping on whatever passes beneath it. It lives in the Bellowing Mountains, where wind rising up the slopes holds it in place below the cornices, the overhanging ledges of snow along the ridges. It hangs there with its wings set and never flaps. It is a dirty grey-white, like the slope behind it, and hard to see from below. When a person or animal crosses the open scree, it tips out of the updraft and falls on them. Most travelers notice nothing until its shadow covers them, and then they feel the cold and the weight of it.

### Surviving an attack

A screeveil is cold-blooded. It takes its heat from the sun on its wings and depends on the updraft to stay aloft. If it misses a kill or loses the sun, it turns stupid and moves at half its usual speed, then sinks onto a ledge to wait out the chill. It has the strength for one drop, and then it needs a long rest in the cold before it can climb high enough for another. It will not chase.

The high-country guides teach travelers what to do when a screeveil misses. Get to cover, such as the sheltered side of a rock, and sit still until it gives up. The cold will tire the animal long before the wait becomes dangerous. Most people killed by screeveils panicked and ran across the open scree, where they were still in reach when it dropped a second time.

### Hooks

*The pass that lost its screeveils.* One high saddle in the Bellowing Mountains always had a screeveil or two hanging over its scree. Now they are gone, and the herders are uneasy. Only a waking scourgale, a blizzard wind with a will of its own, clears screeveils off a cornice. They flee before its storm seals the pass, and their absence is the oldest warning in the high country that a road is about to shut. Someone with business on the far side has little time to cross, and must decide whether to trust the herders' reading of the sign.

*The shadow on the trade-track.* A merchant has lost three porters on one stretch of open scree below a cornice and thinks the track is cursed. The killer is a screeveil that has learned the carters' schedule. The carters would be safe if they crossed that stretch in the cold of dawn, before the sun gives the animal its lift, and went slowly from one piece of cover to the next. That means slowing the caravans, and the merchant's house cares about profit. Persuading it to change its schedule for an animal is most of the work.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / SLOT. Batch W4-4-mountain creature #3: CR3 flyer, role lurker, biome mountain, standard/minor slot; authored at standard weight because the entry uses sectioned contrast and hooks. A cold-blooded ambush glider that hangs on cornice updrafts and spends one stored dive at a time; the live lever is the COUNTER-intuitive ecology — it is outwaitable because it runs cold, and people die by panicking into the open rather than sitting still. This is the wave's low-CR lurker (not a minion), reframed away from "predator/raptor" per the niche ban: it is a flyer defined by thin-air gliding + cold torpor, not a cat or hawk.

WHY HERE / CANON. originatedIn 2218 (Bellowing Mountains — "harsh range of peaks," and the seed flags the name as wind-bearing). It rides the standing updrafts the range's name evokes. No cosmological claim needed — pure ecological logic carries the beast (method §3: "NOT every one needs cosmology"). Cold-blooded gliding on cornice updrafts is internally consistent mountain ecology.

DEDUP ("What it is not" beat in-body):
- creature-northern-roc.md (roc that quarters the sky and runs prey down): the screeveil cannot chase — one stored drop, then a cold wait. Outwaitable; a roc is not. Stated.
- creature-snagwing.md ("red, winged, bat-cats," pack flyers): the screeveil is solitary and ambush-only, not a pack hunter. Stated.
- creature-skirlwing (steppe wind-insect front) and creature-griffin: checked; screeveil is a high-mountain solitary cold glider, distinct medium and behaviour; not confusable, not contrasted in-body to keep the minor entry tight.

RESOLUTION-BEAT: none. The resolution is the knowable behaviour (get to cover and outwait its cold torpor; cross in the cold of dawn before it has lift). NO death-residue section (a dead screeveil is an ordinary carcass — said implicitly, given no residue claim). "Not undead" not invoked (irrelevant — it is a living beast).

CROSS-LINKS (mountain cluster, prose only):
- Hook #1 ties to creature-scourgale (sibling): screeveils flee a pass before a scourgale seals it; their absence is a warning sign. Food-web/behaviour tie.
- Statblock/lore note: a screeveil will stoop on a drifting skymote (sibling) and spit out the inedible sky-stone grit — see creature-skymote. (Authored on the skymote side to avoid over-stuffing this minor entry; mentioned here in notes.)

EDGE (one, outward, verified, reverse computes): culture/originatedIn → 2218 (Bellowing Mountains). No second edge; one clean tie suffices. Shared target with creature-scourgale's range-anchor is fine (cluster co-location); scourgale anchors 905 (Kharvorn), screeveil anchors 2218 (Bellowing) — deliberately different ranges so the two place-edges diversify.

NAMING. "Screeveil" — head -veil (0 corpus slug-heads; not reserved by any in-flight wave). scree (the slope it drops onto) + veil (the way it hangs unseen against the snow). grep-clean as a slug; ledger-appended.

STATBLOCK. screeveil-dnd5e-standard.yaml, CR3, lurker. Bespoke on a giant-glider chassis: Cold Torpor (the outwait lever — speed halved and disadvantage when it has not fed / lacks sun), Updraft Hang (advantage on Stealth while motionless against the cliff), Dive (the one stored drop). PB +2. All numbers by hand; statlint-clean target.
