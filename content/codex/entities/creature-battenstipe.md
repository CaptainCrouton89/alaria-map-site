---
id: "creature-battenstipe"
name: "Battenstipe"
entityType: creature
blurb: "A fungus that roots only in song-residue and melody-rot, firing infectious spores at range and fruiting wherever a soured gaeic working has passed."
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
A battenstipe is a fungus that eats the leavings of song. It grows nowhere a gaeic working has not first soured the ground — the slick of melody-rot a bellcanticle's curdled note loosens out of the bodies it drowns, the residue a soddendirge works into a reach it holds. On clean ground it cannot take. On that ground it thrives, throwing up a tall pale stalk capped with a swollen, taut spore-head that it points and fires like the swamp's own siege-engine.

### Where it fruits

The battenstipe is the last link in the song-death chain and the one that makes the whole reach contagious. Where the bellcanticle draws the living in to drown and the soddendirge holds the drowned, the melody-rot piles up — half-loosened tissue, soured ground, the residue of a song that keeps working — and the battenstipe roots straight into it. It is the decomposer the rest of the cluster feeds, the thing that finally turns a drowned reach back into open ground, except that it does the turning by firing the rot outward in a spore that plants the next bloom wherever it lands. A reach with one battenstipe in it soon has a stand of them, each fruiting on the residue the last one's victims left, walking the contagion out along the channels a stalk at a time.

### The spores

The spore-head is a pressurized sac, and a battenstipe fires it. At a thing that disturbs it — a wader, a fen-bird, a Glivornaxi patrol poling through — it lobs a burst of spores across open water with enough force to cake an eye shut, and the spores that land in a wound or a lung take root in living flesh the way the fungus takes root in soured ground. The infection is slow and miserable rather than quick, a wasting that fills the breath with the same melody-rot the fungus eats, and a creature that carries it long enough becomes ground the next bloom can fruit from before it has finished dying. Ripe, the whole stalk can split at once and vent its sac in a cloud, which is how a single startled battenstipe seeds a wide patch of bank in one burst and why the fen-folk pole wide around any stand of pale capped stalks leaning toward the channel.

### Hooks

*The walking bank.* A stand of battenstipe has been working its way down a Plenjorn channel toward a village's poling-route, fruiting a little farther along each wet season, and the village healers are seeing the wasting-cough in waders who swear they never touched the things. The stand is following a trail of melody-rot laid down by something upstream — a bellcanticle ring or a soddendirge's reach — and clearing the stalks does nothing while the thing that feeds them keeps laying the residue down. The village wants the cough stopped and has not worked out that the fungus is the symptom.

*The competing rot.* A fungal mind of the drowned wood — the Pale Congregation — has begun losing its preserved corpses to battenstipe, which fruits from the same drowned the Congregation wants for its communicants and rots them past use first. Where the two overlap the drowned wood is turning to soured spore-ground, and a naturalist who has noticed wants to know which decomposer wins a reach, because the answer decides whether that stretch of Plenjorn fills with walking communicants or with wasting spore-clouds.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — the decomposer-attendant of the Wave 15 cluster (Batch A): role artillery, CR 4, weight standard, fungal, swamp. A fungus that fruits ONLY on song-residue / melody-rot and fires infectious spores at range; the cluster's decomposer that closes the loop by turning the singer's and wraith's leavings into the next contagious bloom. Beat = none (only Bellcanticle carries beat (i)). NOTE the spore-burst is its primary ARTILLERY ATTACK and the Spore Bloom is a when-struck trait — NOT a death-residue resolution beat; there is deliberately no "what it leaves behind when it dies" section (a killed battenstipe is a burst stalk; the contagion lives in the residue it already fired, which is in-body as the live lever).

CANON — no planar/death/strand claim. Builds only on the cluster's own established fiction (Bellcanticle's curdled gaeic song loosens melody-rot from its drowned; Soddendirge works a reach) plus Plenjorn's canon flesh-preservation by the Grand Tolkarsus (plenjorn-swamp.md / creature-pale-congregation.md), which is exactly what creates the standing drowned both the Pale Congregation and the battenstipe compete over. Glivornaxi guard the deep swamp (canon). The "wasting infection" is mundane fungal pathology, not a curse or daemon work.

DEDUP — distinct from the Pale Congregation (a single distributed mycelial MIND that puppets whole drowned bodies as communicants; controller, CR 5). The battenstipe is NOT a hive-mind and animates nothing — it is a mindless ARTILLERY decomposer that fires spores and infects living flesh, and its relationship to the Congregation is competition for the same corpses (hook 2), which sharpens both rather than cloning either. Distinct from Bloatloam (a gaeic "living gun" that vents a choking cloud — a singer-mechanism). The battenstipe's distinguishing facts: it fruits ONLY on song-residue (a substrate no other corpus fungus is keyed to) and it is the cluster's loop-closer. No "what it is not" content in the body.

CLUSTER CROSS-LINKS (prose): names the Bellcanticle (the rot it loosens) and the Soddendirge (the reach it works) as the residue-sources it feeds on — the cluster's "consumes the residue the singer and wraith leave" node. Also explicitly food-webs to the existing Pale Congregation (competition for Plenjorn's preserved drowned) and to Cradlepip's food chain (the same drowned-feeding ground). This is the decomposer that ties the cluster to the wider Plenjorn fauna.

EDGE (one, one-direction, reverse computes; target verified on disk): culture/originatedIn → "993" (Plenjorn Swamp). The place is load-bearing — the battenstipe exists because Plenjorn's preservation + curdled-song reaches produce the soured residue it alone roots in. Pale Congregation referenced by name in prose (not edged) as the fungal peer/competitor; chose the place pin over the creature-peer edge because the LOCALE (the residue-producing reach) is the truer origin than any one rival fungus.

STATBLOCK — battenstipe-dnd5e-standard, CR 4, PB +2, validated 0 statlint warnings. SRD analog: a ranged plant/fungal artillery chassis. Residue-Fruiting (regrows only in song-residue — its breeding constraint AND the GM lever: cut the residue source and it can't reproduce) + Spore Bloom (poison puff when struck) are the traits; Spore-Burst (ranged +3, range 30/60, the artillery primary) and Bursting Sporestalk (Recharge 5–6, the 15-ft infectious cloud, DC 13 = 8+2+3 con) carry the role. CR-4 artillery.

VOICE — no boldface, straight quotes, definitional opening, burstiness, no rule-of-three, no "not X but Y," no scholar hedges (hook naturalist unnamed), hook quest-givers unnamed.
