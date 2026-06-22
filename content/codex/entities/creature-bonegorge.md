---
id: "creature-bonegorge"
name: "Bonegorge"
entityType: creature
blurb: "A carrion-pack of the Wastes that kills nothing and follows everything — where the bonegorges gather and quarrel, something large died within the day."
tags: ["creature", "the-wastes", "scavenger", "carrion"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "region-the-wastes", note: "trails the Wastes' predators and megafauna across the gray flats, holding station on their kills" }
role: soldier
statblocks:
  - { id: creature-bonegorge-dnd5e, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
Where the bonegorges gather and start to quarrel, something large has died within the day. They are a carrion-pack of the gray Wastes, lean and slope-shouldered and plated along the spine with a hide that has gone the same dust-color as the ground, and they kill almost nothing themselves. What they do is follow. A pack shadows the Saltharriers to their kills and the Barrowtusks to wherever a Barrowtusk will eventually fall, hangs back at a patient distance, and moves in the moment the ground is wet. Their jaws are built for the part the killers leave: thick, blunt, strong enough to crack a thigh-bone for the marrow and to grind the splinters down after. A bonegorge takes the carcass apart in an order — meat, then organ, then bone — and brooks no one cutting in line.

### Reading the muster

A muster of bonegorges is the most reliable death-sign in the Wastes, and the desert peoples read it the way a sailor reads gulls. The birds of most countries circle and give the kill away from a mile off; the Wastes have few birds, and a bonegorge pack works low and quiet on the flats, so you do not see the death — you see the gathering. One pack on a carcass means a fresh kill. Two packs facing off across one means the kill was big enough to be worth a fight, which in the Wastes means a Barrowtusk or one of the chimeric grazers, which means a great deal of meat and, very likely, the thing that brought it down still somewhere near. Caravan scouts who know the country steer toward a single muster to scavenge what the gorges will yield to a thrown stone, and steer hard away from two, because two packs quarreling is the Wastes telling you that you have walked into the middle of a kill that something larger than you considers its own.

### Holding the kill

A bonegorge is a poor hunter and a stubborn holder of ground, and that is the whole shape of it as a threat. It will not chase you across the flats. It will plant itself shoulder to shoulder with its pack-mates over a carcass and refuse to give it up, to a rival pack, to a Duskseethe tide come boiling over the same meat, or to a party of people who made the mistake of stopping to loot the kill the gorges had already claimed. They fight as a line, not as a swarm — each one covering the flank of the next, snapping at anything that tries to slip past to the carcass behind them, dragging a wounded pack-mate back into the wall rather than abandoning it. Singly they are no great matter. Held off from a kill and pressed by hunger, a full pack will work a lone traveler the way they work any other slow meat, in no hurry, certain the desert will eventually lie them down.

### Hooks

*The double muster.* A water-merchant's outrider reports two bonegorge packs squared off over something on the salt-flats two days along the only viable route, and the caravan-master needs to know what died there before he commits sixty people and their animals to passing it. The honest answer is that a kill big enough to set two packs quarreling was very likely a Barrowtusk, and a Barrowtusk does not die of nothing — so the question under the question is what is large enough and near enough to have killed one, and whether it is still hungry.

*Marrow-debt.* A bone-carver in an Al G'hesh ossuary town pays well for bonegorge-cracked Barrowtusk bone, because the pack's grinding leaves the marrow-cavity clean and sound in a way no human tool matches, and she works it into the tomb-fittings the necropolis never stops needing. Getting it means taking a worked carcass away from a holding pack — buying them off with easier meat, driving them, or killing the line — and every method has a price the carver is happy to let someone else pay.

*The pack that stopped following.* A bonegorge pack has settled near a waystation and stayed, not moving on the way packs do, which the station's people first welcomed as free pest-control and now fear, because a pack that has stopped following the kills is a pack that has found a steady supply of bodies close to home, and no one at the station wants to be the one to work out where those bodies have been coming from.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. Minor-weight scavenger/carrion soldier (role: soldier, CR2) — the corpus-deficit scavenger niche, and one of the three deficit roles (minion/soldier/skirmisher) the wave feeds. A ground carrion-pack of the gray Wastes that kills almost nothing, follows the predators and megafauna, cracks bone for marrow, and holds a kill as a shoulder-to-shoulder line against rivals. The live GM lever is the death-signal: a muster = a fresh large kill within the day; a double muster = a Barrowtusk-scale kill with the killer likely still near. Pure ecology, no cosmology.

REASON IT EXISTS HERE. originatedIn region-the-wastes (verified) — the endless gray landscape with "chimeric beasts" (canon prey) and few birds, so the carrion-signal niche that gulls/vultures fill elsewhere is open and falls to a ground pack. The bird-scarcity is what makes the muster, not a circling flock, the readable death-sign — a specific reason this scavenger reads the way it does HERE.

FOOD-WEB LINKS (required, §8.5): trails the Saltharrier (#3) to its kills and the Barrowtusk (#5) to its eventual death; fights the Duskseethe (#1) tide over the same meat (scavenger vs vermin-base, named); supplies bone-carvers via cracked Barrowtusk bone (ties to Al G'hesh necropolis economy). Soldier "holds the line" over the carcass — the role mapped from ecology (line-holder, not swarm, not lurker). Does NOT duplicate the Wracklimb (construct) or Scaldwhirl (dust-devil).

RESOLUTION / BEAT. Beat NONE. No death-residue (minor weight; honestly leaves an ordinary carcass and scattered bone). Resolution levers are behavioral: it won't chase (stay off its kill), it can be bought off with easier meat or driven, and a single muster is approachable where a double muster is not. Not any banned beat.

DEDUP. Not undead, not a haunt, not a construct — a living animal pack; I do not even raise turning/necromancy because nothing about it invites the confusion (rotated per §5: the "not undead" disclaimer is omitted where no neighbor prompts it). Head -gorge is fresh (0 prior corpus head use; "gorge" substrings in the corpus are ravine-geography, not creature names). Grep-clean.

EDGE. culture/originatedIn → region-the-wastes (verified). One direction; reverse computes. No second edge — a mundane scavenger needs no attune.

STATBLOCK. creature-bonegorge-dnd5e, CR2, PB+2. SRD pack-predator chassis (giant hyena / gnoll register) reflavored to carrion-soldier. Pack Tactics; Hold the Line (the soldier signature — a reaction punishing a creature that tries to slip past it to the carcass behind); Carrion Sense (knows where large creatures recently died — the muster lever as a trait); Multiattack bite + rake; bone-cracking Bite. All mods/saves/skills/HP/passive computed by hand; statlint --strict clean. Hook NPCs unnamed.
