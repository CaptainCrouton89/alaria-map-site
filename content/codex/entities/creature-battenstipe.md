---
id: "creature-battenstipe"
name: "Battenstipe"
entityType: creature
blurb: "A swamp fungus that grows only where a spoiled gaeic song has poisoned the ground. It fires bursts of spores that take root in living flesh."
tags: ["creature", "fungal", "swamp", "artillery"]
weight: standard
atmosphere: cursed
relations:
  - { rel: culture, kind: originatedIn, target: "993", note: "endemic to the soured reaches of Plenjorn, fruiting in the melody-rot slick left where a curdled gaeic song or a bog-haunt has drowned and worked the ground" }
role: artillery
statblocks:
  - { id: battenstipe-dnd5e-standard, system: dnd5e, label: "Standard", cr: 4 }
review:
  aiWritten: false
  action: keep
---
A battenstipe is a swamp fungus that grows only where a song has poisoned the ground. In Plenjorn that usually means a bellcanticle, a ring of reeds whose spoiled gaeic song draws people in to drown and loosens the flesh from their bodies. The slick this leaves behind is called melody-rot. A battenstipe feeds on it and cannot take root in clean ground.

The fungus grows as a tall pale stalk with a swollen spore-head on top, its skin stretched tight. It can point the head at whatever disturbs it and fire a burst of spores across the water.

### Where it fruits

Melody-rot builds up wherever a bellcanticle has drowned its victims. It also builds up along any stretch of fen held by a soddendirge, the singing column of water that can form over such a place and command the echoes of the drowned there. The song's magic keeps working in the soured ground and half-loosened tissue, and battenstipes root straight into them.

As they feed, they break down the remains, and in time they turn the drowned stretch back into open ground. They also carry the rot outward. Each burst of spores can start new stalks where it lands, provided there is residue there to feed them, and the bodies of the creatures it kills supply more. One battenstipe soon becomes a stand, and the stand extends along the channels a stalk at a time.

### The spores

The spore-head is a sac under pressure. A battenstipe fires at anything that disturbs it, whether that is a wader, a fen-bird or a patrol of Glivornaxi, the orcs who guard the swamp, poling their boat past. The burst hits hard enough to cake an eye shut.

Spores that land in a wound or a lung take root in the living flesh. The infection is slow and miserable. The victim wastes away with a cough, and their breath fills with the same melody-rot the fungus eats. If they carry it long enough, new stalks can sprout from their body before they have finished dying.

A ripe stalk can also split from top to bottom and empty its whole sac in one cloud, so a single startled battenstipe can seed a wide patch of bank. The fen-folk steer well clear of any stand of pale capped stalks leaning toward the channel.

### Hooks

*The walking bank.* A stand of battenstipe has been spreading down a Plenjorn channel toward the route a village uses for its boats, and each wet season it fruits a little farther along. The village healers are seeing the wasting cough in waders who swear they never touched the stalks. The stand is following a trail of melody-rot from upstream, where a bellcanticle ring or a soddendirge is still producing it. Clearing the stalks will not help while that source remains. The villagers want the cough stopped and have not worked out that they need to look upstream.

*The competing rot.* The Pale Congregation is a single fungal mind that lives under Plenjorn's drowned wood and turns preserved corpses into its walking servants, called communicants. It has begun losing those corpses to battenstipe, which fruits from the same bodies and rots them until the Congregation cannot use them. Where the two overlap, the drowned wood is turning into soured ground full of spores. A naturalist who has noticed wants to know which fungus will win. If the Congregation does, that part of Plenjorn fills with walking communicants. If the battenstipe does, it fills with spore-clouds that spread the wasting infection.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — the decomposer-attendant of the Wave 15 cluster (Batch A): role artillery, CR 4, weight standard, fungal, swamp. A fungus that fruits ONLY on song-residue / melody-rot and fires infectious spores at range; the cluster's decomposer that closes the loop by turning the singer's and wraith's leavings into the next contagious bloom. Beat = none (only Bellcanticle carries beat (i)). NOTE the spore-burst is its primary ARTILLERY ATTACK and the Spore Bloom is a when-struck trait — NOT a death-residue resolution beat; there is deliberately no "what it leaves behind when it dies" section (a killed battenstipe is a burst stalk; the contagion lives in the residue it already fired, which is in-body as the live lever).

CANON — no planar/death/strand claim. Builds only on the cluster's own established fiction (Bellcanticle's curdled gaeic song loosens melody-rot from its drowned; Soddendirge works a reach) plus Plenjorn's canon flesh-preservation by the Grand Tolkarsus (plenjorn-swamp.md / creature-pale-congregation.md), which is exactly what creates the standing drowned both the Pale Congregation and the battenstipe compete over. Glivornaxi guard the deep swamp (canon). The "wasting infection" is mundane fungal pathology, not a curse or daemon work.

DEDUP — distinct from the Pale Congregation (a single distributed mycelial MIND that puppets whole drowned bodies as communicants; controller, CR 5). The battenstipe is NOT a hive-mind and animates nothing — it is a mindless ARTILLERY decomposer that fires spores and infects living flesh, and its relationship to the Congregation is competition for the same corpses (hook 2), which sharpens both rather than cloning either. Distinct from Bloatloam (a gaeic "living gun" that vents a choking cloud — a singer-mechanism). The battenstipe's distinguishing facts: it fruits ONLY on song-residue (a substrate no other corpus fungus is keyed to) and it is the cluster's loop-closer. No "what it is not" content in the body.

CLUSTER CROSS-LINKS (prose): names the Bellcanticle (the rot it loosens) and the Soddendirge (the reach it works) as the residue-sources it feeds on — the cluster's "consumes the residue the singer and wraith leave" node. Also explicitly food-webs to the existing Pale Congregation (competition for Plenjorn's preserved drowned) and to Cradlepip's food chain (the same drowned-feeding ground). This is the decomposer that ties the cluster to the wider Plenjorn fauna.

EDGE (one, one-direction, reverse computes; target verified on disk): culture/originatedIn → "993" (Plenjorn Swamp). The place is load-bearing — the battenstipe exists because Plenjorn's preservation + curdled-song reaches produce the soured residue it alone roots in. Pale Congregation referenced by name in prose (not edged) as the fungal peer/competitor; chose the place pin over the creature-peer edge because the LOCALE (the residue-producing reach) is the truer origin than any one rival fungus.

STATBLOCK — battenstipe-dnd5e-standard, CR 4, PB +2, validated 0 statlint warnings. SRD analog: a ranged plant/fungal artillery chassis. Residue-Fruiting (regrows only in song-residue — its breeding constraint AND the GM lever: cut the residue source and it can't reproduce) + Spore Bloom (poison puff when struck) + Wasting Spores (the lasting infection, DC 13 Constitution after each long rest) are the traits; Spore-Burst (ranged +3, range 30/60, the artillery primary) and Bursting Sporestalk (Recharge 5–6, the 15-ft infectious cloud, DC 13 = 8+2+3 con) carry the role. CR-4 artillery.

VOICE — no boldface, straight quotes, definitional opening, burstiness, no rule-of-three, no "not X but Y," no scholar hedges (hook naturalist unnamed), hook quest-givers unnamed.

Prose pass: the short explanations of the bellcanticle, the soddendirge and the Pale Congregation come from the public text of their own pages.
