---
id: "creature-flintdrouth"
name: "Flintdrouth"
entityType: creature
blurb: "A lean desert courser that hunts open sand by attrition — it cuts one beast from the herd and runs it until the heat drops it."
tags: ["creature", "desert", "predator", "reptile"]
weight: minor
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "3689", note: "evolved on the long open flats of the Luquihn desert, where there is room to run prey to collapse" }
role: skirmisher
statblocks:
  - { id: flintdrouth-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
The flintdrouth is a reptile built to run, the open-sand hunter of the Luquihn that takes its meals by outlasting them. It stands waist-high to a tall human, low and dry-scaled, with long hind legs and a counterweight tail it holds stiff and level at a sprint. It hunts in the open and on its feet. In the worst heat of the day, when every sensible thing is bedded in shade, it walks out among a scattered herd, settles on one beast, and starts it running.

### The run
What follows is patient. A flintdrouth is faster over a short burst and slower over a mile, so it spends the first sprint herding rather than catching, cutting the angle each time the prey tries to fold back into the herd, keeping it moving and away from shade and water. The desert does the killing. A grazer run through the midday flats throws off heat faster than it can shed it, staggers, and goes down with the flintdrouth trotting up unhurried to finish a thing that can no longer stand. Crews who have watched it call the hunt a slow execution. The same patience is the one place it breaks: a flintdrouth needs room to course, so broken rock, a narrow defile, or any close ground where a sprinter cannot run takes its whole strategy away.

### What it costs the living
A kill on the open flats is bigger than the courser can finish before the heat spoils it, so the carrion-followers gather within the day and the flintdrouth suffers them to pick the rest. To a herder it is a slow bleed: a resident flintdrouth learns a herd's grazing circuit and harvests it one cut-out animal every few days, and the losses can ruin a family before anyone thinks to name the cause. To a traveler it is stranger. A flintdrouth will fix on a mount, or on a person, and run them the way it runs prey — never closing, only pacing, turning them off the shaded line and back into the open until the heat does the work. The counter is the herder's counter and the hunter's both: get off the open ground and onto close terrain before the sun finishes what the lizard started.

<!-- author-notes -->
GM answer / mystery: the "something pacing us" hook resolves in its own text — a flintdrouth running travelers the way it runs prey; the GM is told the counter (deny open ground).

CANON: pure ecology, no cosmological/planar/strand claim, so nothing engages world-systems-invariants.md. Anchored to the Luquihn desert (id 3689, verified: luquihn-desert.md) — long open flats are exactly the terrain a persistence-courser needs, the reason it exists HERE.

DEDUP vs existing desert/wastes predators: the explicit anti-clone target. Distinct from creature-saltharrier (pack HERDER that drives prey onto brittle salt-crust — flintdrouth is a SOLO persistence-courser that uses heat rather than footing; this neighbor contrast is kept entirely in author-notes and does NOT appear in the public body); from creature-sandshroud (flat sand-SWIMMER that erupts under bunched crowds — an ambusher, the opposite of the flintdrouth's open-ground chase); from creature-wellwidow / creature-glasswake (buried/oasis ambushers and lures). The flintdrouth's whole identity is that it does NOT ambush — that is the fresh angle the batch brief demanded.

FOOD WEB (prose): preys on the desert grazers; its kills are scavenged by the carrion-followers (creature-bonegorge, the existing wastes carrion-pack — left as an unnamed scavenger link in the body per the reviewer's neighbor-name rule, logged here). Cross-batch link: its cut-out stragglers overlap with hidegrit's (B1) maddened loners. The saltharrier displacement contrast is author-notes-only.

EDGE (one, outward): culture/originatedIn → 3689 (Luquihn Desert). Verified exists; originatedIn targets a PLACE only (satisfied). One direction; reverse not authored. Chose originatedIn over inhabits because the species has a clear geographic origin claim (it evolved on those flats).

NAME: "Flintdrouth" — flint (hard, dry, fast, struck-spark) + drouth (the head; drought-thirst and the heat-collapse it drives prey into). Head -drouth replaces retired-collision -sear, is absent from the W14/W15/W16 head lists, and has 0 prior creature name-suffix uses (grep: 0 names end in "drouth"; full name grep-clean).

VOICE (reworked after review): identity stated POSITIVELY (open-sand attrition-coursing) — removed "never ambushes" / "does not lie in wait" negation cadence; removed the Saltharrier differentiation paragraph from the body. No boldface, straight quotes, burstiness, no rule-of-three, no AI-vocab, no "not X but Y". Minor weight → no death-residue section. STRUCTURE (read-five variation): no formal `### Hooks` block — the two levers (the herder's slow bleed; the traveler a flintdrouth runs like prey) are integrated into the `### What it costs the living` prose, with two body subheads (`### The run`, `### What it costs the living`).
