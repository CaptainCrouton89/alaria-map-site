---
id: "creature-galebound"
name: "Galebound"
entityType: creature
blurb: "At great heights the wind sometimes catches a dying climber or bird and keeps part of them moving through the air."
banner: https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/creature-galebound/banner.webp
tags: ["creature", "air", "haunting"]
weight: standard
atmosphere: cursed
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-air", note: "in something that dies at a great height, the element of air takes the place of the shadow and keeps hold of the soul" }
role: skirmisher
statblocks:
  - { id: galebound-dnd5e-standard, system: dnd5e, label: "Standard",  cr: 2 }
  - { id: galebound-dnd5e-storm,    system: dnd5e, label: "Storm-fed", cr: 5 }
review:
  aiWritten: false
  action: keep
---
The galebound were living things of the high places before the air got into them. Birds that ride the storm-tops, beasts of the bare peaks above the tree line, the rare climber or sky-trade hand who died where the air runs too thin to breathe. In each of them, at the moment the air should have meant their end, Sulus, the element of air, worked its way in and stayed. What remains drifts on the wind.

At an ordinary death the soul goes to the Astral, the shadow goes to Malstaris, and the spirit, which is the part that thinks and chooses, goes to Celestia. When a galebound is made, the shadow leaves as usual. Sulus takes its place and keeps hold of the soul. Sometimes it catches the spirit too, and the climber is still there in the wind. Otherwise the spirit goes to Celestia.

Galebound are not undead. The undead are moved by their own shadows, and a galebound is moved by wind, so a necromancer finds no shadow in it to command. They are not alive either. A galebound is never quite all in one place. It feels diffuse to stand near, like a person heard through a wall, and the longer it persists the thinner and harder to hold it becomes.

Galebound are rare because air almost never presses close enough to hold anyone. It does so only high in the open atmosphere, and seldom even there: at the top of a great storm, or at a height where nobody can breathe. A climber or a bird has to die in that place at that moment.

> Sky-hands tell you to be glad of how thin the high air is. Thick air kills you slow and lets you go. The few places it runs thick enough to keep you, you do not want to be kept.
> — a sky-trade saying, the high lanes

A galebound can be broken apart, but the air does not let go of what it was holding.

A cinderbound, which is a dead person held by fire in the same way, leaves a haunt you can find. The burning part of it settles on the threshold where the body fell, a patch of heat with no fire under it, and a village learns the spot and learns to walk around it. A galebound leaves a haunt you cannot find, because the wind takes it before it can settle anywhere. The part the wind was still holding scatters on the moving air and thins out across miles of it, present along the whole reach of a wind and nowhere a person could stand and point. You cannot cleanse the place it haunts, because it haunts no place. It is in the gust that worries a shutter and the draft that should not be in a sealed room and the cold breath felt on an exposed ridge with no weather to explain it. People who live high enough to know the galebound do not speak of laying them to rest. They speak of which winds to stay out of.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT MAKES THEM — Sulus taking the place of the shadow in a high-altitude being at the moment of death, and keeping hold of its soul and sometimes its spirit, the §8 element-bound degree. This requires Air to press unusually hard, which it almost never does (air leylines almost never reach the surface, and the only one known to is under Eidlsandres in the Bygone Hills; see magic-air). The only places it presses hard enough are high in the open atmosphere and only rarely even there: storm-tops, the unbreathable death-zone heights, a flyer caught where the field briefly ran thick. So galebound are genuinely rare and only ever made high up. The "whatever did the binding is itself uncommon" requirement (per the B-Air spec) is answered concretely: it is a high-altitude death coinciding with one of these rare thickenings of the air layer.

CAN THEY BE LAID TO REST — effectively no, and this is the Air-key cruelty distinct from the cinderbound. A cinderbound CAN be laid to rest by carrying it to the World Fire seam and draining the fused fire back to Yolus; there is a fixed place (the seam) and a fixed haunt-site. The galebound has neither. The only Air seam known to surface is under Eidlsandres, and the gnomes there keep it secret, so nobody has a place to drain the fused element back into, and the broken remnant does not stay anywhere to be addressed — it scatters on the wind. The honest GM-true answer: the only theorized rest would be to draw the fused Sulus back out before the body is broken, by an air-shaper or void-worker, while the being is still coherent and still in one place. Once it is broken and scattered there is nothing left to gather. This is deliberately bleaker than the cinderbound's already-rare rest.

WHY FEW RECORDS — they form only at killing heights where almost no one is, and the witnesses are the same sky-trade navigators who witness sulvyn (magic-air:24). A broken galebound leaves no corpse and no fixed haunt to study, only bad wind, so there is nothing to bring back and examine.

§8 PROOF (death-by-degree axis — element-BOUND, made explicit in the closing two paragraphs): compromised strand-set → partial/failed death-roads → an unquiet remnant, exactly the bound register shared with the Cinderbound and Frostwalkers. The Air-key INFLECTION is the load-bearing contrast: where the cinderbound's remnant HAUNTS A FIXED SITE (warm threshold, flame without fuel), the galebound's remnant SCATTERS on the wind and haunts no place at all. The contrast is named in-text against the Cinderbound directly so the framework reads. The deliberate spread: native dissolves (Sulvyn/Knight), overlay dies normally (Neferati), bound dies ambiguously and leaves remnants — cinderbound fixed, galebound scattered.

The shadow leaves for Malstaris as at any death, as it does in a frostwalker or a glarebound. Three-strand death framework consumed from world-systems-invariants.md (soul→Astral, shadow→Malstaris, spirit→Celestia while somebody living knows its true name), not rewritten.

EDGE (one on this file, one direction only; reverse computes):
- cosmology/attunedTo → magic-air (the ONLY navigable Air link; "air" is skip-listed for prose autolink). Prose names Sulus/Air for readability. The cross-reference to the Cinderbound and Frostwalkers is PROSE-ONLY by design (the contrast is the point, but no concrete edge-kind fits being↔being here, and the spec authorizes only the attunedTo edge).
Reverse NOT authored on magic-air. Slug/id LOCKED as creature-galebound (the "-bound" degree-signal family with Cinderbound/Hourbound). No surface Air seam invented.

NO scholar hedges; the one inset is an attributed sky-trade saying (attribution em-dash is exempt from the em-dash budget), in the high-lane navigator frame magic-air establishes.
