---
id: "creature-shardwarden"
name: "Shardwarden"
entityType: creature
blurb: "A man-high glass automaton that lies buried until wind clears its lenses, then patrols the perimeter of a structure lost under the sand."
tags: ["creature", "desert", "construct", "glass"]
weight: minor
atmosphere: ancient
relations:
  - { rel: origin, kind: createdBy, target: "daemon-asha", note: "a relic of whatever Asha's age set walking across the Desert of One Million Shards before the waste was glass; it keeps a perimeter the structure it guarded no longer marks" }
role: brute
statblocks:
  - { id: shardwarden-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A shardwarden is an automaton of green-black glass that patrols the Desert of One Million Shards, guarding a structure that is no longer there. It stands as tall as a man, with a body of welded panes, counterweighted glass limbs, and two clear lenses where eyes would be. Its makers lived in the age of Asha, the dead daemon of deserts and wastes, and they cast it from fused desert-glass. Nobody can date it more closely than that.

It can only move while its lenses are clear. When sand covers them it goes dormant, sometimes for years at a stretch, and a buried shardwarden looks like one more seam of glass among the desert's shards. Then a season of hard wind scours the dune away. Light reaches the lenses, and the shardwarden stands up and goes back to its patrol.

### The order it still keeps

The shardwarden was ordered to hold a perimeter, and it has never been given another order. It walks the bounds of the structure it guarded, usually a slow rectangle, sometimes an arc around empty ground. The desert swallowed that structure so long ago that not even a footing-stone shows on the surface. The shardwarden does not know the wall is gone.

It attacks anything that crosses the line. It turns toward the intruder, advances at a slow, heavy stride, and swings a glass fist with enough mass to stave in a man's chest. Once the intruder is dead or gone, it returns to its pacing. It never pursues past the perimeter, so anyone who steps back over the line is safe and can watch it walk away. The difficulty is finding the line, because nothing marks it except the shardwarden's own tracks.

### Fighting one

Blades skid off the fused panes, and spears glance aside. Concussion works much better. Old desert-glass is already under stress, and a hard swing from a war-hammer or a thunder spell can run a crack through a limb or a lens.

A party can also stop one without breaking it. If its lenses are fouled, it halts in mid-stride and stays there until they are clear again.

### Hooks

*The thing that guards nothing.* A surveyor mapping the Desert of One Million Shards for a salvage charter reports a glass figure pacing a clean rectangle in the open waste. It attacks anyone who steps inside and ignores anyone who steps out. The rectangle is the exact footprint of a vanished structure, and whatever the shardwarden was set to guard may still be under the sand inside it. The charter would have to dig while the shardwarden is on patrol, and it may find that nothing is left.

*Asha's mark.* The same welded-glass sigil appears on a shardwarden's chest-pane and on a buried door three days' ride away. A patron who has matched the two wants proof that they belong to the same vanished work, and that the shardwarden's perimeter once ringed whatever the door opens onto. To earn the fee, the party must cross the desert and search inside the line while the shardwarden attacks them for being there.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / SLOT. Batch W4-6 #3: CR2 construct, brute, desert, MINOR weight. The seed's "buried shard-glass automaton the wind uncovers, still executing a dead order." Tight and minor: two short sections + two hooks, no death-residue (the seed explicitly bars residue here). The live GM lever: a glass guardian still pacing the perimeter of a structure that is gone — its line may mark where something buried still lies.

ROLE = brute (slow, high-mass melee; glass fist; holds ground, no ranged/control). Statblock shardwarden-dnd5e-standard, CR2: heavy slam Multiattack, Buried Vigil (dormant when its lenses are fouled by sand; reactivates when uncovered), Perimeter Order (acts only against creatures inside its patrolled bound; will not pursue past it), Glass Body (vulnerability to bludgeoning and thunder, resistance to piercing and slashing). Brute HP/AC profile.

WHY HERE / EDGE. origin/createdBy → daemon-asha (verified daemon; createdBy → daemon is the documented edge for crafted/made beasts, method §7). Asha is the palette's DEAD-COHORT daemon of deserts and wastes, createdBy/historical-valid — so the construct is a relic of "whatever made the Desert of One Million Shards" given a canon maker without inventing one. NOTE: this is createdBy a daemon (a crafted relic), NOT the banned "daemon-spawned BEAST" niche — its niche is construct. The Desert of One Million Shards (486) is named in prose as the place; createdBy carries the cosmological "why here," varying the edge KIND from the batch's place-anchors (#2/#4 originatedIn, #1 attunedTo/worships). No claim downstream of the deferred daemon-lineage mechanic; Asha used only as a historical maker.

DEDUP. The "old construct still executing a dead order" hook overlaps creature-slagward.md (a forge-cast sentry still guarding an empty doorway) and creature-roadwright.md (a dwarven boring engine cutting a road no one needs). Distinguished by material + behavior, NOT belabored (minor weight): Shardwarden is fused DESERT-GLASS (not forge metal, not a boring engine), its post is GONE/buried (it paces a perimeter with no wall left, vs slagward which never left its still-standing door), and it is weather-gated — buried and reburied, dormant until the wind clears its lenses, which slagward/roadwright are not. Distinct material, distinct trigger, distinct lever. Not undead, not animate-dead; a constructed automaton.

CANON / VOICE. Asha confirmed (daemon-asha.md: domain deserts/wastes, dead Golden-Age cohort). No new cosmology; the "age that set it walking" is left unspecified rather than invented. Voice: definitional opening on the BURIED state (varying the silhouette — opens on what it is when dormant, not on appearance-in-motion), straight quotes, no boldface, no rule-of-three, burstiness. Hook quest-givers unnamed (surveyor, scholar) per the attribution gate.

NAMING. "Shardwarden" — shard (the glass-waste it is of) + warden (it keeps a perimeter). Head -warden at corpus-2 with creature-tithewarden.md (legal under the ≤2 gate; not a banned at-2 head). Grep-clean as a full name; distinct from Wave-5's reserved "Shardscout" (-scout, different head). Ledger-appended (W4-6).

GLASS AND DATING. Asha died about 75,000 years ago, and the Scorching of Clueanda fused the desert's sand into glass around 25,000 BSD, long after. The shardwarden's glass was therefore made by its builders and is older than the shards around it, which agrees with the createdBy note ("before the waste was glass"). The body used to say it was built from the same glass as the waste; that line was removed.
