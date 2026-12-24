---
id: "creature-seepcurd"
name: "Seepcurd"
entityType: creature
blurb: "A cold curdled ooze that lies in an upland spring or a cattle-trough looking like scum, and engulfs and drowns whatever bends down to drink."
tags: ["creature", "ooze", "highland", "durnigan", "ambush"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "1990", note: "endemic to the cold springs and seeps of the Durnigan plateau; lurks curdled in standing water and stock-troughs" }
role: lurker
statblocks:
  - { id: seepcurd-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A seepcurd is an ooze that looks like the scum on cold standing water, and it drowns animals that come to drink. It lives in the high springs and rock-seeps of the Durnigan plateau, where the spring water runs cold even at the height of the dry season. Most of the time it lies still as a pale curdled film on the surface of a pool. Silt-scum gathers on every upland spring, and nobody can tell the two apart by looking. A seepcurd can wait like this for days.

### The springs herders avoid

The Durnigan herders drive their cattle up onto the plateau every dry season, when the lowland grass gives out. Water decides where the stock can graze up there, so a reliable spring is worth more than good grass. Families have worked these heights together for generations and know every seep and pool, including the ones that must not be used. The old hands will not let cattle near a certain pool, or they drive the herd wide around the trough at an abandoned fold. A stranger who asks why gets no convincing answer.

They are avoiding seepcurds. When an animal bends to drink from an occupied spring, the curd surges up, folds over its muzzle and head, and pulls it down into the pool. A full-grown highland cow can drown this way in a spring it could have stepped across. The seepcurd then digests the carcass slowly. The cold water delays the rot, so one kill feeds it for days.

A cooperative that loses a beast to a fouled spring marks that water and tells the other families. Over the generations this has given them a shared map of safe and unsafe springs, which they carry in their heads and do not share with outsiders. It decides where the herds go on the plateau. A herder who knows the map can work a lifetime without losing an animal to a seepcurd. A drover crossing for the first time, who waters his stock at whatever pool looks clean, can lose an animal a day and never see what is taking them.

### Pulling one back

An animal can still be saved after the curd closes over it, because the seepcurd drowns its prey before it digests it. Someone has to get a rope on the animal and haul it out before it goes still, which takes about half a minute. The seepcurd's grip is strong and slick, and its acid burns the hands of anyone who fights it. Most animals are lost because nobody was close enough to reach them with a rope in time.

The cold sometimes helps. The water is so chill that an animal hauled out limp may only be stunned and stiff with cold, and it comes around on the bank, coughing up spring water.

### Hooks

*The fouled spring.* A drover new to the Durnigan plateau is losing cattle, one a night, at a clean-looking pool. He has decided that a rival is rustling them, and he is arming to settle it. The local cooperatives drive their own herds wide around that pool and know exactly what is in it. They have not told him, because the families keep their knowledge of unsafe water among themselves. Someone has to work out that an ooze is taking the cattle before the drover gets a neighbor killed.

*The trough at the old fold.* A cooperative wants to reopen an abandoned high fold with a good stone trough, the best water on that stretch of the plateau. The fold was abandoned because there is a seepcurd in the trough, and it has been there for longer than anyone living remembers. The cooperative will pay to have it cleared. Whoever takes the job has to kill an ooze that looks exactly like the water until it grabs an arm, and the trough leaves them nowhere to back away to.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. CR 2, role LURKER, ooze — the FIRST ooze in the entire corpus (grep confirms ZERO existing ooze/slime/jelly creatures; §3 names ooze as a top-priority EMPTY niche). The batch's low-mid entry. An ambush ooze of cold upland springs: lies curdled as spring-scum (Curdled Stillness, the lurker false-appearance), and Engulfs/drowns what drinks (the kill lever), digesting slowly because the cold spring retards rot. Built to the statblock: Curdled Stillness, Amorphous, Drinker's Cold (drinking = disadvantage on the engulf save), Pseudopod, Engulf (grapple + restrain + can't-breathe/drown + acid, with a pull-free escape — the rescue mechanic).

WHY HERE / CANON. Durnigan Highlands (1990): canonically a dry-season cattle-grazing plateau where "the open plateau makes it easy to lose animals to predators" and herders run COOPERATIVE cross-family arrangements over generations. I made the seepcurd the reason a particular kind of loss happens AND the reason the cooperative water-knowledge has its shape: the families carry a shared map of safe/unsafe springs; a knowing herder loses nothing, a stranger loses a beast a day. This turns the canon "easy to lose animals" + "cooperative herding" into a specific endemic horror and a social lever (the insiders' unsafe-water map vs the outsider drover) — the live GM lever (a water source with a body count; why certain springs are shunned). No cosmology needed (an ecological-logic footnote-to-minor beast, per §3 — ooze ecology carries it). No daemon, no death-strand claim.

RESOLUTION BEAT = (iii) RESCUE-CLOCK — "Pulling one back": a beast engulfed is drowning, not yet digesting; rope it and haul (hard, acid grip) within the short window before it goes still and it can be saved (the cold even helps — stunned not dead). THE ONE rescue-clock in the batch (per the locked tally: Tumulkeen=(i), Seepcurd=(iii), the other three NONE). Deliberately NOT a residue section (a dead seepcurd is just spilled cold curd — one implied clause, no section; minor weight forbids a residue section anyway). Confirmed batch residue-section count = 1 (Scarpfall only).

DEDUP. No existing ooze to collide with (it opens the niche), so no "what it is NOT" paragraph is required — but it is distinct from any AMBUSH PREDATOR (it is amorphous scum, not a stalking beast) and from a drowning-LURE fae (it does not lure; it waits where the water already draws the thirsty). Slug + name grep-clean (seepcurd: 0).

FOOD-WEB (highland cluster). Bottom-feeder hazard, not a predator with prey of its own: it eats grazing stock at the water; the Shardscout (this batch) senses it shift in a spring and warns a herd off (named cross-link, reciprocal in Shardscout's file); a waking Scarpfall (this batch) can bury a known seepcurd spring and quietly move the hazard. Ties to the Durnigan cooperatives' water-map.

EDGE (one, outward, verified): culture/originatedIn → 1990 (Durnigan Highlands; confirmed wilderness in compiled.json; originatedIn → place type-correct). Reverse not authored; prose names the Durnigan plateau / cooperative herders for auto-link.

NAME: "Seepcurd" — seep (the rock-seep/spring it lives in) + curd (the cold curdled scum it looks like and is). Head -curd, distinct in the batch and unreserved. grep -rli clean.

STAT MATH (CR2, PB+2): str16(+3) con16(+3); HP 45 = 6d8+18, flat 18 = 3·6 ✓, avg 27+18=45 ✓; stealth 0 = DEX(-2)+PB2 ✓; pp 9 = 10 + wisMod(-1), no perception skill ✓ (lint fallback to wisMod); Engulf/Pseudopod DC 13 / +5 = 8+PB2+STR3 / PB2+STR3 ✓; immune acid+cold (cold-spring ooze), standard ooze condition-immunity set. statlint --strict clean.

VOICE: no boldface, straight quotes, definitional opener, burstiness, no rule-of-three triads, no AI-vocab; ### sentence-case; hooks *italic titles*; quest-givers unnamed. Minor-weight silhouette: shorter, three short sections + two folded hooks under a ### Hooks header — distinct shape from Scarpfall (major, residue+resolution) and Shardscout (footnote, no headers).

CORRECTION. The springs are spring water and no longer meltwater: the Durnigan plateau is watered by seasonal rains and has no snow or ice.
