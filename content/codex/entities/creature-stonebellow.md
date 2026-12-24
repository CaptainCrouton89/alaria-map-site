---
id: "creature-stonebellow"
name: "Stonebellow"
entityType: creature
blurb: "A wild elemental made of stale, pressurized cave air. An open flame wakes it, and it holds enough pressure for two crushing blasts."
tags: ["creature", "wild-elemental", "cave", "earth", "artillery"]
weight: standard
atmosphere: dangerous
role: artillery
statblocks:
  - { id: stonebellow-dnd5e, system: dnd5e, label: "Standard", cr: 5 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-earth", note: "an earth-thing of pressurized dead air — the breath a deep cavity holds is shaped and bound by the stone that encloses it, and a stonebellow is that pressure given a slow will, kin to rock by enclosure and weight" }
review:
  aiWritten: false
  action: keep
---
A stonebellow is a pocket of stale, highly pressurized cave air that has woken up and gained a will. It forms miles underground, in large sealed cavities where no current reaches and the air has sat undisturbed for ages. Although it is made of air, it is an earth elemental. The surrounding rock gives the air its weight and holds it still, and the stonebellow is as slow and patient as that rock. Until something disturbs it, nobody can tell it from ordinary dead air. Then it releases its pressure in a blast hard enough to crush a party against the far wall.

### Where it forms

A stonebellow needs a cavity that stone has sealed for an age, so that pressure can build inside. It cannot form where the air is thin or moving. Most are found in the deepest dead-end galleries, in chambers that once flooded and later drained, and in pockets that dwarven holds have walled off and marked do-not-cut.

It does not breathe, eat, or hunt. All it wants is for its cavity to stay as it is, and it treats anyone who enters as a disturbance to be stopped. Stopping them uses up its pressure, and a full cavity holds enough for two great blasts. After the second, the stonebellow is slack and harmless until the pressure builds again, which takes generations.

### What wakes it

Fire is the most reliable way to wake a stonebellow. An open flame consumes the air it is made of, and it responds to that faster and more violently than to anything else. A lantern, a torch, or even a struck spark will do it. This makes it especially dangerous to explorers, because hardly anyone goes into a lightless cave without a light.

Dwarven deep-crews learned this by losing people, and they teach a plain rule: in a marked dead-air pocket, go by feel and do not strike a flame. Carrying a shuttered lantern through one is a risk. Carrying an open one is likely to kill the whole crew.

### How it attacks

A roused stonebellow drives a wall of dense air down the gallery, hard enough to break ribs and knock people off their feet. The air is too stale to breathe, so anyone caught in the blast is choking while the weight pins them down.

It can spend its pressure in a great blast or in shorter, narrower bursts. When cornered it alternates, using bursts to drive attackers back and then crushing whoever it has pinned. It is bound to its cavity and cannot pursue far. After its second great blast the pressure is spent, and it can only wait.

Crews that have to clear a pocket provoke the stonebellow from behind cover until it has blasted twice, because after the first blast it still has another. Then they go in and finish the slack elemental.

### Getting past one

A stonebellow has no solid body, and it does not come looking for people. Travelers meet one only by entering its cavity, so the safest course is to learn beforehand which galleries hold a pocket. Those who must cross one should move slowly in the dark and keep uphill of the path the blast will take. Above all, they should not strike a light. That is a hard rule for a party that wants the vein behind a sealed pocket, since the light they need to work by will wake the stonebellow.

A destroyed stonebellow disperses and leaves no carcass or residue, only settling grit and a pocket of dead air. In time, that pocket can become dangerous again.

### Hooks

*The sealed gallery.* A dwarven hold needs to reopen a deep gallery that its grandfathers walled off and marked do-not-cut. The vein behind the wall is the only thing that will keep the hold solvent for another generation. The gallery was sealed because it holds a stonebellow, and the hold's records say only that the last crew to open it went in with lanterns and did not come out. The hold wants outsiders to clear it so that it does not risk its own deep-crew. It will not mention the danger of open flame until the contract is signed.

*The light they cannot put out.* The party is already deep underground when they realize the gallery they are crossing is a marked dead-air pocket. The rule is to go dark, but one of them carries a sustained magical light that cannot simply be shuttered, and the stonebellow is already stirring. They have to decide quickly and quietly what to do with the light, without knowing whether a stonebellow reacts to a magical glow as it does to a flame.

*The pocket that moved.* A deep-crew cleared a dead-air pocket a decade ago and certified the gallery safe. They swear it has now killed again, though a spent stonebellow should take generations to rebuild its pressure. Either the stone above has shifted and sealed off a new cavity, or something is wrong with how pressure builds in that part of the deep. The hold sent down a geomancer, whose magic lets her feel strain and movement in the rock. She has not come back up.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. CR5 wild-elemental, role ARTILLERY — batch-W3-1 cave slot #3. Fills the wild-elemental niche (a CR≈3 niche the wave allows, here at CR5 to span the curve). The concept (per the seed spark): a pocket of cave-pressure / stale deep air given will, roused by a lantern-flame's oxygen, that FIRES the stale deep at intruders. Artillery expression: its primary is a ranged discharge (Crushing Exhalation, a line) plus a shorter ranged Pressure Lance; it is bound to its cavity and cannot pursue (artillery, not brute).

WHY HERE / EDGE. cosmology/attunedTo → "magic-earth" (verified). The load-bearing canon move, and the dedup from the air-bound family: this is deliberately framed as an EARTH-thing, not an air-thing. magic-earth.md establishes earth as the element of "stone, soil, packed clay" channeled through Golus, fed by "resolve, endurance, stubbornness... the grounded patience that outlasts," and that its power "comes back slow" after exertion (cost falls on the feeling, not the flesh). The stonebellow's pressure is SHAPED AND BOUND BY THE STONE that encloses the cavity — its weight/stillness are the rock's doing — so it is kin to the rock, and its slow rebuild after discharging mirrors earth's slow return. This is the canon-true attunement; it is NOT a galebound/air-bound (those are the air family — magic-earth keeps it firmly on the stone side). magic-earth.md also gives the geomancer hook (hook #3): a geomancer "feels the strain in a cut face" and the "creep" in deep rock — exactly who a hold sends to listen to a shifting deep. Reverse NOT authored. (Considered worships→daemon-drmnuul per the seed's alternative, REJECTED: worship is a life-tithe prayer practice — a mindless bound pressure-elemental cannot worship; attunedTo is the honest edge. Drmnuul's deep-silence/geological-patience register is honored in the prose tone, not asserted as a relation.)

DEDUP. Per the read-five convergence fix, the standalone "Not the chokedamp" contrast section was removed (only the-underfold keeps a standalone contrast in this batch), along with the "both kill with bad air" comparison frame. The closing section was rebuilt as "Going through dark" — flame/dead-air handling advice (no body to fight, survive by route + dark + no flame, choose between the light you need and the tenant it wakes), preserving the residue-none clause. The chokedamp is no longer named.

RESOLUTION BEAT = none. NO residue section — stated explicitly in one clause ("leaves nothing behind at all — no carcass, no residue, only settling grit") per the residue-is-optional rule; an elemental that disperses honestly leaves nothing findable/distinct. (The "pocket goes dangerous again in time" is the cavity slowly rebuilding pressure over GENERATIONS — not self-renewal beat (i), which is banned; it is a defeated elemental and the slow geological refill is a separate, far-future hazard, surfaced as hook #3.)

FOOD-WEB / BIOME: a deep-cavity hazard of the same cave systems as the rest of the batch; the dwarven deep-crews and their do-not-cut seals tie it to the engineered edge of the cave biome without echoing the saturated `subterranean` fauna. Named contrast to chokedamp (existing fauna).

CANON SAFETY. Pure elemental, no daemon/lineage/death-strand. Quest-givers (dwarven hold, party, deep-crew, geomancer) UNNAMED; no scholar attribution. Voice: no boldface, straight quotes, definitional opener, burstiness, no rule-of-three; section ORDER and names varied from the other four (nature → rouse-trigger → blast → contrast-last).

NAME. "Stonebellow" — stone (its earth nature / the rock that binds it) + bellow (the booming pressure-discharge, and a bellows that drives air). Folk/deep-crew register. Head -bellow; grep-clean (0 hits; no creature uses -bellow as a head — bellowing-mountains is a place). Deliberately avoided -damp (chokedamp) and -gale/-gust (galebound/air family). Slug creature-stonebellow and stat id stonebellow-dnd5e collision-checked free.

STATBLOCK (stonebellow-dnd5e, CR5, PB+3) — hand-computed: STR16(+3) DEX14(+2) CON16(+3) INT6(-2) WIS12(+1) CHA8(-1). HP 93 = 11d10+33 (11×5.5=60.5, +33=93.5→93, within rounding; flat=conMod3×11=33 ✓). Save con +6 (3+PB3). Stealth +5 (dex2+PB3). passivePerception 11 = 10+wisMod1, no perception skill ✓. Slam (melee) +6 (str3+PB3). Pressure Lance (ranged) +5 (dex2+PB3), range 60. Crushing Exhalation DC 14 = 8+PB3+con3 (Constitution-based crush/suffocate). Fed by Open Flame gives it advantage near a flame, and its reaction Roused by Flame uses a remaining blast when one is lit or carried close — the live GM lever (don't strike a light). Crushing Exhalation has two uses and does not recharge. Air/diffuse form + nonmagical-attack resistance + elemental condition-immunity set, reflavored from the SRD Air Elemental (CR5) chassis. CR5→PB+3, XP 1800. Lints clean to 0.

REWRITE NOTE. "The light they cannot put out": the statblock's Fed by Open Flame trait counts only nonmagical open flame, so by the rules a magical light that is not a flame does not rouse the stonebellow or trigger Roused by Flame.

CHANGED FACT. The cavity holds pressure for two great blasts, as in the statblock. The page used to give it one.
