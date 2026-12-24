---
id: "creature-sandshroud"
name: "Sandshroud"
entityType: creature
blurb: "A flat sand-swimming predator of the Sandreach that rises beneath a bunched crowd and folds over it, hunting the drum of massed feet."
tags: ["creature", "desert", "predator", "ambush"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "3662", note: "endemic to the Sandreach sand-sea of northern Upoceax" }
role: lurker
statblocks:
  - { id: sandshroud-dnd5e, system: dnd5e, label: "Standard", cr: 4 }
review:
  aiWritten: false
  action: keep
---
The sandshroud is a flat, sand-colored ambush predator of the Sandreach that lies just beneath the surface of a dune and rises to fold over a crowd from below. It does not chase. It waits in the loose top sand with nothing showing, reading the ground, and when enough weight gathers in one place it comes up under the gathering and closes like a dropped sheet. The name is what the caravans call the thing and the thing it does at once. A shroud is what goes over you when you are already finished.

### What it is

Picture a ray the color of dry sand, broad as a tent floor and no thicker at the edge than a hand. The body is cartilage and tough hide, ringed underneath with a grasping mouth that takes up most of its underside, and it has no eyes worth the name because nothing it hunts is found by sight. It swims the loose sand the way a skate swims the seabed, a slow undulation that leaves the surface almost undisturbed, so a dune it is hiding in looks like every other dune. Out of the sand it is helpless and slow, a flapping leather thing that floods drift away from as fast as they can. In the sand it is the ground itself, and the ground is patient.

### How it hunts

The sandshroud reads tremor, and here is the part that matters: it reads only weight moving together. A single set of footfalls is nothing to it, a fly walking a drumhead. What wakes it is cadence, many feet falling near one another in the same rhythm, a column marching in step or a herd moving as one body. That massed beat carries down through the sand as a single growing drum, and the sandshroud rises beneath the loudest of it. A lone traveler can walk straight over a buried sandshroud and never learn it was there. Twenty travelers walking shoulder to shoulder are ringing a bell.

This is the whole reason the Sandreach caravans cross the open sand strung out in single file, each pack-beast a long stride from the next, never bunching even when a storm or a raider would make bunching feel safer. The discipline looks like superstition to anyone who has not buried a friend in the dunes. It is arithmetic. Spread thin and you are a scatter of insects the sand ignores. Close up and you are a herd, and a herd is what the sandshroud was shaped to take. The trail-bosses out of the Luquihn city-states sell the spacing as a rule before they sell anything else, and a driver who lets the line draw together to gossip is fined or sent back.

It is worth saying what the sandshroud is not. The giant sand wurms of the Westrim dunes rise beneath any steady tread at all, which is why crossings there break their stride and scatter their rhythm. The sandshroud is the opposite problem. Breaking your stride does nothing, because it is not listening for rhythm, it is listening for mass. Against the sandshroud you do not change your step. You change your spacing.

### What it eats, and when

The open Sandreach feeds few large predators, so a grown sandshroud kills rarely and eats hugely. It banks a single large catch against months of nothing, lying dormant and deep through the worst heat with the surface smooth above it. It rises to hunt in the seasons when the migrating grazer-herds cross the sand-sea, the great water-hoarding beasts that move in their hundreds and drum the ground for a mile, and it takes the stragglers off the edge of the herd and sinks again before the herd has finished startling. A caravan crossing in herd-season is crossing through a hunting ground laid for something else, and the sandshroud does not much care whether the drum overhead is cattle or men so long as the drum is loud enough.

### What a dead one leaves

Kill a sandshroud, and unlike most desert predators it leaves something a caravan will stop for. Cut from the sand and bled, the broad cartilage sheet dries into a stiff, light, sand-shedding hide that the Luquihn tanners work into the underlay of sledges and the soles of dune-boots, because nothing else sheds loose sand so cleanly or carries weight so quietly across it. There is a sour joke in it the drivers all know. The thing that hunted you by the sound your feet made through the sand becomes, once dead, the quietest thing you can put between your feet and the sand. A driver shod in sandshroud hide drums the ground a little less. Whether that is worth the price of taking one is a question the trail-bosses argue and the tanners do not.

### Hooks

*The line that drew together.* A caravan came in three short. The survivors swear they kept the spacing the whole crossing, and the trail-boss who sold them the spacing swears it too, which means either someone is lying to cover a fatal lapse or a sandshroud has learned to take a line that is doing everything right. If it is the second thing, every rule the Luquihn city-states sell is now worth less than they are charging for it, and they would pay well and quietly to know which it is before the season's traffic finds out.

*The smooth dune.* A spring that has watered crossings for a generation now has a sandshroud buried in the flat approach to it, and the approach is the one stretch where a thirsty line cannot help bunching. The local water-sellers know. They have not said, because a guarded spring with a hidden killer in front of it is still a spring they alone can sell, and the toll has gone up. Someone has worked out why.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — a natural beast, not a haunt, not cosmological. A flat ray-bodied sand-swimming ambush predator endemic to the Sandreach (id 3662, the sand-sea across northern Upoceax). No planar/strand involvement; it dies an ordinary animal's death. Deliberately a bottom-of-foodchain-adjacent APEX-of-a-thin-desert predator, filling the THIN "developed desert predator with a gameable ecological constraint" niche.

THE DISTINCT HOOK + DEDUP — its tremorsense is keyed to MASSED, concerted weight, not to any single tread. This is the deliberate inversion of the EXISTING Kunagi giant sand wurm (dunes-of-kunagi.md / id 2651), which rises beneath ANY steady tread and against which caravans BREAK STRIDE and SCATTER RHYTHM. The sandshroud's survival rule is the opposite: don't change your step, change your SPACING — cross in spread single file, never bunch. The body's "It is worth saying what the sandshroud is not" paragraph states the contrast in ONE place so the two desert burrowers read as distinct species in different deserts (wurm = Westrim/Kunagi; sandshroud = Upoceax/Sandreach), not a dupe. They are NOT the same population (different continents); the "feeds on migrating grazer-herds" line is the thematic desert-web link to creature-cisternback without asserting a cross-continental migration.

RESIDUE-BY-CONTRAST MOVE — adapted for a natural beast: "what a dead one leaves" is literal and ironic (the silent sand-shedding hide), set against the expectation that a desert predator leaves nothing worth stopping for. The irony (the thing that hunted you by your footfalls becomes the quietest sole you can wear) is the by-contrast turn.

CR/ROLE — CR 4 lurker. Statblock sandshroud-dnd5e.yaml: blind (blindsight 30 + tremorsense 60), burrow 40, Large monstrosity, Massed Tremorsense trait encodes the bunching lever (can pinpoint a ground creature only if Large+ OR within 10 ft of another ground creature). A flying/non-grounded creature is invisible to it — tactical lever. Ambush rider (extra damage vs a creature that hasn't acted) and a Drag Under engulf for the swallow/grapple angle.

EDGE (one, one direction; reverse computes):
- culture/originatedIn → "3662" (Sandreach). Verified the target resolves: content/codex/entities/sandreach.md, id "3662". Geographic-origin claim, the only outward canon edge. No reverse authored on sandreach.md.

CANON — Sandreach geography consumed from sandreach.md / luquihn-desert.md: Luquihn city-states (Dustforge), caravan traffic, the sand-sea spanning N Upoceax. Ulkevolm lies on the western edge of the Mendari, outside the Luquihn. No cosmological claim made (none needed). No scholar hedges; assertions direct. Name "Sandshroud" grep-checked clean (no entity collision on sandshroud/shroud as a name).
