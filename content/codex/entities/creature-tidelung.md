---
id: "creature-tidelung"
name: "Tidelung"
entityType: creature
blurb: "A marsh animal that grows twyl in its gut and breathes out clean air. Divers swallow it to breathe underwater; thieves cut it out alive."
tags: ["creature", "parasite", "swamp", "twyl"]
weight: minor
atmosphere: nature
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-twyl", note: "it grows a knot of twyl in a gut-sac and gives off the same oxygen twyl does, waxing and waning with the moons" }
role: minion
statblocks:
  - { id: tidelung-dnd5e, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A Tidelung is a slow, soft swamp animal about the size of a palm, and it makes air that people can breathe. It grows a knot of twyl in a sac in its gut. Twyl is a crystal that gives off oxygen without any fire or fuel, faster or slower according to the phases of the moons. The oxygen passes out through the Tidelung's gut into the water around it, or into whatever creature is carrying it. Left alone, a Tidelung does not go looking for a fight. In Phirexes and the choked channels of the deep marsh, people rely on them to get through flooded passages that would otherwise drown them.

### Diving with a Tidelung

The deep marsh has two dangers that strength and skill do nothing against. Flooded runs drown people, and heavy bad air collects in the low places and kills without leaving a mark. A Tidelung protects against both. A diver swallows it live, or lets it latch to the chest under a harness, and can then breathe underwater and in the drowned gas pockets, where tribute bodies end up and salvage lies hidden.

The supply of air depends on the moons. A Tidelung gives plenty when they are full and very little when they are dark. Divers who got used to the air on a bright night have gone back down on a dark one and run short in the middle of a flooded run. The marsh-folk learn the table of moon phases the way sailors learn the tides, and divers who skip it tend to die early.

### Theft and fire

A grown Tidelung sells for a season's wages to the right buyer, so people steal them. It is only worth money alive, and it is hard to remove from a host. A careless cut ruins the animal, and a host who is cut open for one usually dies. Some thieves take unswallowed Tidelungs from their owners. Others kill the diver for the one inside.

Fire is the other risk. The gut is so full of oxygen that a Tidelung touched by open flame explodes. Several smugglers' huts have been destroyed because someone carried a lamp too close to the catch.

### Hooks

*The moon ran out.* A salvage crew is three days into a drowned run, looking for something valuable and breathing from a shared clutch of Tidelungs. They misjudged the moon, which is now going dark. Someone has to reach them before their air gives out, and the way in is a flooded passage that cannot be crossed without a Tidelung. The only spare ones in the village belong to a man who will lend them, at a price he knows will hurt.

*The breathing-trade.* A coastal house has realized that a crate of live Tidelungs is a crate of free air, and it means to corner the supply. It is buying up the marsh's clutches and shipping them to mines and sky-docks that will pay almost anything for breathable air. Local divers can no longer afford the animals they need to work their own water. The marsh-folk have always taken what they needed and left the rest, and they are losing their livelihood to buyers who have never dived. The first Tidelung-rustler has already turned up drowned.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CANON. A CR2 parasite (role: minion) filling the THIN parasite niche with a twyl angle. A gut-symbiote that grows twyl and gives off breathable oxygen — consumed verbatim from magic-twyl.md: "a magical crystal that produces oxygen with no apparent energy input... tied to the phase and movements of the moons." The moon-tied yield is the live lever (a breathing-aid you cannot fully trust) and grounds the Combustive trait (a twyl-rich gut = an oxygen bomb near flame). Placed in Phirexes (id 3087) and the deep Tarn marshes, where flooded runs and pooled marsh-gas make breathable air a literal survival resource — so the symbiote has a real economy (prized, stolen, cornered) with a body count (botched extraction kills the host; the smuggling turns lethal).

EDGE (one, one direction; reverse computes): cosmology/attunedTo → magic-twyl (verified in compiled.json). The twyl it grows IS the creature's defining trait, so attunedTo is the truest edge. Considered originatedIn 3087 (Phirexes) — rejected; the twyl attunement is the cause, the place is where it's used. Reverse NOT authored. Prose names Phirexes / the marsh-folk / the moons for readability; no second edge.

DISTINCTNESS. No symbiote or air-producing creature exists in the corpus (checked). Not a disease (vs. Swamp Heart / Sickleburr); not a predator; a benign-to-host symbiote whose danger is economic + the fire-burst. No near-neighbor close enough to need an in-body "what it is NOT" (the twyl + symbiosis combination is novel); noted here per discipline.

BEAT = none. NO death-residue section — a footnote/minor parasite, and the residue would be "a ruined gut-sac" or the fire-burst, neither earning a "what it leaves behind" closer. The Combustive burst is a live mechanic in the statblock, not a residue framing.

CANON SAFETY. No planar/death/daemon claim; twyl is a material (magic entity) and the only canon touched. Moon-phase mechanic stays inside twyl's stated behavior; I did not invent new twyl properties beyond "a creature can grow it in a gut-sac," a modest ecological extension. No scholar attribution; hooks' quest-givers unnamed.

NAME. "Tidelung" — tide (the moons that drive twyl, and the marsh water) + lung (it breathes for you). Grep-clean; head "-lung" unused by any creature slug; not -jack/-hound or a reserved head.

ROLE/STATBLOCK: CR2 minion; Living Bellows (the utility + moon-table lever), Combustive (DC 12 = 8 + PB2 + CON2, fire-only trigger), Latch (+4 = DEX2+PB2), Venting Flare (DC 12 Str). passivePerception 10 (no Perception skill, wisMod 0). statlint clean at 0 warnings.
