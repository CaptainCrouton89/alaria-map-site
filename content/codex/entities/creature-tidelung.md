---
id: "creature-tidelung"
name: "Tidelung"
entityType: creature
blurb: "A gut-symbiote whose belly grows twyl and breathes clean air; divers swallow it to cross the drowning marsh, and thieves cut it out alive."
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
A Tidelung is a swamp animal that breathes for two. It grows a knot of twyl in a gut-sac — the same crystal that gives off oxygen with no fire to feed it, the same crystal that quickens and slows with the phases of the moons — and it gives off that air the way it gives off everything else, through the gut, into the water and into whatever it is riding. On its own it is a slow, soft, palm-sized thing with no fight in it and no interest in any. What it is, in Phirexes and the choking channels of the deep marsh, is the difference between crossing a drowned passage and dying in one.

### What it is worth

The deep marsh kills two ways a body cannot fight: the water that fills a flooded run, and the heavy bad air that pools in the low places and puts a man down without a mark on him. A swallowed Tidelung answers both. While it sits in your gut, or latched to your chest under a diver's harness, you breathe — underwater, and in the drowned gas-pockets where tribute-bodies go and salvage hides. The catch is the moons. The crystal it grows runs with them, generous at the full and stingy at the dark, and a diver who took a Tidelung's air for granted on a bright night and went back down on a black one has been left short in the worst possible place. The marsh-folk know the moon-table the way sailors know tides, and the ones who do not learn it do not dive long.

Which is why they are stolen. A grown Tidelung is a season's wages to the right buyer, and it has to come out alive to be worth anything, and it does not come out easily — cut it wrong and it is ruined, cut it from a living host and the host tends not to survive the surgery, and so the trade in them runs on careful theft and worse. There is one more thing every thief learns once. The gut that makes the air runs rich with it, and a Tidelung that meets open flame does not burn. It bursts. More than one smuggler's hut has gone up because someone brought a lamp too close to the catch.

### Hooks

*The moon ran out.* A salvage crew is three days into a drowned run after something valuable, breathing on a shared clutch of Tidelungs, and the moon is going dark on a schedule they misjudged. Someone has to go in after them before the air thins, through a flooded passage that needs a Tidelung to cross — and the only spare ones in the village are spoken for, held by a man who will lend them at a price chosen to hurt.

*The breathing-trade.* A coastal house has worked out that a crate of live Tidelungs is a crate of free air, and means to corner the supply — buying up the marsh's clutches, pricing the local divers out of their own water, and shipping the things to mines and sky-docks that will pay anything to breathe. The marsh-folk who have always taken what they needed and left the rest are watching their livelihood get bought out from under them by people who do not dive and do not care, and the first Tidelung-rustler has already turned up drowned.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CANON. A CR2 parasite (role: minion) filling the THIN parasite niche with a twyl angle. A gut-symbiote that grows twyl and gives off breathable oxygen — consumed verbatim from magic-twyl.md: "a magical crystal that produces oxygen with no apparent energy input... tied to the phase and movements of the moons." The moon-tied yield is the live lever (a breathing-aid you cannot fully trust) and grounds the Combustive trait (a twyl-rich gut = an oxygen bomb near flame). Placed in Phirexes (id 3087) and the deep Tarn marshes, where flooded runs and pooled marsh-gas make breathable air a literal survival resource — so the symbiote has a real economy (prized, stolen, cornered) with a body count (botched extraction kills the host; the smuggling turns lethal).

EDGE (one, one direction; reverse computes): cosmology/attunedTo → magic-twyl (verified in compiled.json). The twyl it grows IS the creature's defining trait, so attunedTo is the truest edge. Considered originatedIn 3087 (Phirexes) — rejected; the twyl attunement is the cause, the place is where it's used. Reverse NOT authored. Prose names Phirexes / the marsh-folk / the moons for readability; no second edge.

DISTINCTNESS. No symbiote or air-producing creature exists in the corpus (checked). Not a disease (vs. Swamp Heart / Sickleburr); not a predator; a benign-to-host symbiote whose danger is economic + the fire-burst. No near-neighbor close enough to need an in-body "what it is NOT" (the twyl + symbiosis combination is novel); noted here per discipline.

BEAT = none. NO death-residue section — a footnote/minor parasite, and the residue would be "a ruined gut-sac" or the fire-burst, neither earning a "what it leaves behind" closer. The Combustive burst is a live mechanic in the statblock, not a residue framing.

CANON SAFETY. No planar/death/daemon claim; twyl is a material (magic entity) and the only canon touched. Moon-phase mechanic stays inside twyl's stated behavior; I did not invent new twyl properties beyond "a creature can grow it in a gut-sac," a modest ecological extension. No scholar attribution; hooks' quest-givers unnamed.

NAME. "Tidelung" — tide (the moons that drive twyl, and the marsh water) + lung (it breathes for you). Grep-clean; head "-lung" unused by any creature slug; not -jack/-hound or a reserved head.

ROLE/STATBLOCK: CR2 minion; Living Bellows (the utility + moon-table lever), Combustive (DC 12 = 8 + PB2 + CON2, fire-only trigger), Latch (+4 = DEX2+PB2), Venting Flare (DC 12 Str). passivePerception 10 (no Perception skill, wisMod 0). statlint clean at 0 warnings.
