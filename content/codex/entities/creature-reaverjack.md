---
id: "creature-reaverjack"
name: "Reaverjack"
entityType: creature
blurb: "A cackling wild dog of the Shiverplains whose packs stampede herds over broken ground and steal kills from bigger hunters."
tags: ["creature", "grassland", "scavenger", "pack", "predator"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "759", note: "thick across the Shiverplains; ranges the broken, burned ground of the goblin grass" }
role: skirmisher
statblocks:
  - { id: reaverjack-dnd5e-standard, system: dnd5e, label: "Standard", cr: 4 }
review:
  aiWritten: false
  action: keep
---
A reaverjack is a wild dog of the Shiverplains that lives mostly on animals it did not kill itself. It is lean and long-legged, and stands a hand shorter at the shoulder than the sicklehounds, the great coursing hounds of the southern grass. Sicklehounds run their prey down over miles. A reaverjack pack stampedes herds, steals carcasses from bigger hunters and eats whatever other predators leave behind. The goblin country of the Shiverplains suits it well, because the grass there is broken up by old burns, gullies and Scalawag diggings where a running animal is likely to fall.

### How they eat

When a pack finds a herd, it works along the edge with a rising, yammering cackle until the animals bolt. Some of them break a leg or go down in the gullies, and the reaverjacks come along behind to finish off the lamed and the fallen.

When a bigger hunter has made a kill, the pack arrives in numbers and harries it off the carcass. The dogs dart in, snap and pull back before it can catch one. Most hunters give up the meal once a dozen reaverjacks are screaming around it. Kills that have already been abandoned are easier. Reaverjacks can smell a carcass from miles downwind, and they usually reach it within the hour and strip it to the bone. Because they depend so heavily on other predators, a working pack is a good sign that something larger is hunting nearby.

The cackle has other uses besides frightening herds. A scattered pack uses it to gather at a carcass, and it tells neighboring packs that a kill is being fought over. No one animal leads. Each reaverjack goes where it sees a chance to eat, so killing the biggest or the loudest does not break up the pack.

The Scalawag broods admire a good theft more than a good kill, and they half-claim the reaverjacks as kin. Goblins sometimes follow a working pack to see what it has found. The reaverjacks have learned to put up with them and will share a carcass with a goblin band that has trailed them to it.

### Hooks

*The robbed kill.* A hunting party has finally brought down the big plains raptor it was paid to clear. Before the hunters can bleed the carcass, forty reaverjacks are on it, tearing off strips and dragging them away into the gullies. The hunters are losing their trophy and the proof they need to collect the bounty. The dogs scatter whenever someone charges them and come back as soon as the charge stops, so the party has to find a way to hold the carcass or move it.

*The driven herd.* A border camp's cattle have stampeded three nights running, and each time the herders have lost animals to lamed legs and broken necks. They blame a curse or a rival. The real cause is a reaverjack pack that spooks the herd onto the worst ground every night and eats the animals that fall. It will keep coming until the herd is gone or it can no longer use that ground, and the pack knows the gullies far better than the herders do.

*The pack that points the way.* A ranger is tracking something far worse than reaverjacks across the Shiverplains, and has been using the packs as a guide. Following them from carcass to carcass has led the ranger to one large predator after another without having to cut a trail. Now three packs are converging on the same stretch of grass from different directions. Something there is killing enough to feed all of them, and the ranger wants to know what it is before walking up on it.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — a scavenger-skirmisher pack-hunter (role: skirmisher, CR 4, standard weight), filling BOTH the thin "scavenger / carrion" niche (method §3 — "barely 2 exist") AND a grassland pack-skirmisher. A jackal/hyena-analog kleptoparasite: drives herds into stampedes over broken ground (Stampede Cackle: frighten beasts/mounts), robs bigger predators off kills (Pack Tactics + Kill-Thief + hit-and-run Skulk), and cleans carrion. The statblock is one pack-member (the threat is the mob; mobility + Pack Tactics + the control cackle make it a skirmisher).

CANON CONFLICT LOGGED (the deliberate divergence the orchestrator asked me to surface) — the batch brief (batch-W1-3, slot 4) seeded a "relay-running pack that culls the grazer-herd." A relay-running coursing pack ALREADY EXISTS as creature-sicklehound.md (Silwyn 2817: "runs prey to ruin in relays," matriarch-led, role leader, CR 3). Writing a second relay-courser would be a near-duplicate. So I PIVOTED slot 4 to a NON-coursing pack on the assigned place (Shiverplains 759) that keeps the brief's intent (a grassland pack-skirmisher that culls the herd and SCAVENGES the apex's kills — the brief's own "scavenges slot-5's kills" made the kleptoparasite hunting mode the natural distinct identity) but a wholly different mode: drive/rob/clean, no relay, no leader. This is intentional and dedup-driven, not an oversight. The pivot also turns the brief's required "scavenges the apex's kills" food-web link into the creature's CORE identity rather than a footnote.

DEDUP / "WHAT IT IS NOT" (method §8 — required, near-neighbor):
- creature-sicklehound.md (relay-courser, matriarch/leader): explicitly contrasted in a dedicated in-text section ("Not the coursing hounds") — sicklehounds course/kill/command under a matriarch; reaverjacks drive/rob/clean as a leaderless mob and CANNOT be broken by killing a leader. Sharpest possible axis (killer vs thief; disciplined vs opportunist; leader-role vs skirmisher-role).
- creature-skelhound.md (Zylogmus Eternus corridor pack, drilled silent ranks): a slab-underside labyrinth hunter — different biome and a disciplined drilled pack (opposite of the reaverjack mob). grep-checked, no collision.

CANON — leans on shiverplains.md (Scalawag goblin grass, "dozens of broods... raiding," semi-permanent camps, broken country) and on the Scalawag thief-culture (race-goblin-scalawag values "cleverness, audacity" / theft) for the goblins-admire-the-jacks beat. Invents nothing about the Scalawags beyond their canon love of a good theft. The brief calls Shiverplains "cold steppe"; the region's own lore frames it as wind-rippled grass (named for grass "shivering" in the wind), so I kept to broken/burned/gullied goblin grass and did not over-claim cold. No planar/strand/death/daemon claim — ordinary wildlife.

FOOD WEB — robs the highstrider (this batch, Rakite apex — "the big plains raptor," hook 1 and 3) and cleans sicklehound (existing) founder-kills and highstrider kills; takes dawnlope (this batch) calves/fallen via stampede. Hook 3 ("the pack that points the way") makes the kleptoparasite link a gameable tracking tool. Named in-text; no predator↔prey edges (prose-only). The species ranges the broken grass belt; where its range meets the apex's, it follows — handled at the species level, not as a claim that the distant Rakite individual and the Shiverplains pack are the same animals.

RESOLUTION BEAT — none of the four banned beats (§9). No death-residue section. Section order varied (ecology-of-eating first, dedup contrast as its own beat, straight to hooks — no appearance section, no "what it leaves behind").

EDGE (one only, one direction; reverse computes): culture/originatedIn → 759 (Shiverplains). Verified resolves to shiverplains.md. Reverse NOT authored. No creature currently originatedIn 759 — fills an empty anchor.

NAME — "reaverjack": reaver (raider/robber — the kleptoparasite identity) + jack (a small cunning canid, jackal/jackdaw register). grep-collision-checked clean; not a reserved pattern; -jack is not a reserved compound head and is the only batch name using it. NO scholar hedges, no boldface, straight quotes, no rule-of-three. Statblock validated at 0 statlint warnings (reaverjack-dnd5e-standard).
