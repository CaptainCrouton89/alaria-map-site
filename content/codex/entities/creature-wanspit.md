---
id: "creature-wanspit"
name: "Wanspit"
entityType: creature
blurb: "A Malstaris bloom-parasite that steals hushbloom shade and spits cold marks, calling gloamharrows to prey instead of killing it."
tags: ["creature", "malstaris", "parasite", "artillery"]
weight: standard
atmosphere: cursed
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-malstaris", note: "an obligate parasite of the hushbloom; cannot make secret-shade itself and dies away from a living bloom, so it is bound wherever the blooms fruit in the gray" }
role: artillery
statblocks:
  - { id: creature-wanspit-dnd5e, system: dnd5e, label: "Standard", cr: 3 }
review:
  aiWritten: false
  action: keep
---
A wanspit is a bloom-parasite that does its killing by proxy. It clamps to the fruiting body of a hushbloom, taps the cold secret-shade out of it, fills a bladder under its throat, and from a distance spits a clot of that shade onto whatever moves below — not to wound it but to mark it. The mark is a beacon. What the wanspit calls in answer to the mark does the killing. That is the wrongness of the thing: a hunter that has traded the kill for the betrayal, and feeds because something worse always answers.

### Tied to the bloom

The wanspit cannot make the shade it spits; it can only steal it. It is an obligate parasite of the hushbloom and nothing else, fixed to the bloom the way a tick is fixed to a flank, drawing off the concentrated secret-shade the bloom fruits and storing what it draws. Pull it from its bloom and it lives a day at most. Kill the bloom and a whole clutch of wanspits weakens at once, sluggish and short-ranged, scattering across the gray in search of another bloom most of them will not reach before the day runs out. This is the cheapest way to be rid of them: not to chase the parasites, which fly and hide and spit from cover, but to find the hushbloom they all depend on and burn it, and let the gray do the rest. A clutch shares its bloom with the mirkspeck swarms grazing the false shade at the root and pays them no mind — they are prey, not rivals — and the rare clutch that fastens onto a gravepall rides that walking night like a moving bloom that never guts out, fed wherever the apex carries it.

### The mark, and what answers it

The clot a wanspit spits sheds a cold that does not warm out on its own. A marked creature carries a chill that anything in the gray can follow, and the things that follow it are gloamharrow packs, drawn down the wanspit's mark to the prey and, past the prey, to the bloom the wanspit came from. So the parasite and the predator run together without ever cooperating: the wanspit marks to bring the pack, the pack arrives and takes the gathered prey, and the wanspit feeds undisturbed on its bloom while the harrows work. A traveler who finds a cold clot fresh on his sleeve has a little time to burn it off at a fire or step into true light before the pack reads it, and not much.

This is no drinker of feeling and no eater of names. The wanspit touches neither — it skims a substance, the spilled secret-shade, and spends it as a flare. A victim it marks keeps every feeling and the whole of his name; what he loses is the cold off his own back and the privacy of his position.

### Hooks

*The cold on the sleeve.* A scout came back from the Malstaris-thin underreach with a patch of cold on her coat that three days of fire will not lift, and the dogs have started to watch the dark behind the camp. The mark itself is the thread: a wanspit can only spit what a bloom feeds it, so the cold on her coat points straight back down to a hushbloom fruiting somewhere in the reach. Follow the line to the source, burn the bloom, and the whole clutch guts out before it can mark anyone else — the chill on her coat is the map, not just the wound.

*The baited road.* A caravan-master on a slab-edge route has worked out that his rivals' wagons keep getting marked at one particular bend, and that the marks bring the packs at night. Someone is keeping a hushbloom alive in the rocks above the bend and letting the wanspits do the rest. The master wants the bloom found and the parasites with it, and has not asked himself why his own wagons pass the bend untouched.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CANON. The wanspit is the FEEDER (batch-W10-1 slot 2): a Malstaris bloom-parasite (artillery, CR3) that taps the hushbloom (slot 1) and spits a marking-clot at range. It makes nothing itself — obligate dependence on the bloom is the whole ecological lever (kill the bloom, the parasites die). Slots into the scout's open lane (things that LIVE OFF the herded shade-substrate / the secret-shade shades leak), not generic shade behavior. Will-less parasite — no agenda, no identity, satisfies locked shade-canon.

DEDUP / "WHAT IT IS NOT" (explicit, para 3):
- NOT creature-effacer / creature-sallowdrift (feeling-drainers) — the wanspit skims a SUBSTANCE (secret-shade) and spends it as a marker; the victim keeps all feeling. Stated in body.
- NOT creature-lacuna (eats the spirit/true-name strand) — the victim keeps his whole name. Stated in body.
- NOT a shade (creature-shades, will-less husk that HOLDS): the wanspit holds borrowed shade only in a bladder, as ammunition, briefly. It is a parasite ON the ecology, not a shade.

CANON SAFETY. Malstaric shade = Nydus-substance, edge inhabits plane-malstaris — NOT magic-dark/Vulus. The mark is a tracking flare (cold that won't warm out; ended by fire / sunlight / Aurus-light), not a strand-operation and not a curse — it touches nothing in the three-strand death model. No daemon (Malstaris entities not daemon-eligible).

RESOLUTION BEAT — none. The lever is the dependency / source-hunt (the mark points back to the bloom; follow it to the source and burn the bloom -> the whole clutch gutters out). The rescue-clock (race the light to the marked before the pack closes) is deliberately NOT the wanspit's resolution — that beat is carried by the gloamharrow alone, so the wanspit's hook resolves through sabotage of the kept/fruiting bloom instead. No residue section (minor mechanical residue would converge the batch; the mark is a live timed effect, not a death-residue).

FOOD-WEB CROSS-REFS (all four siblings by name in-body): hushbloom (its host; dies without it), gloamharrow (the pack its mark calls; runs together without cooperating), mirkspeck (the swarms it shares its bloom with, prey not rivals), gravepall (the apex a rare clutch rides like a moving bloom). The "baited road" hook is the lore-complication (someone weaponizing the parasite-predator chain as a private toll, not owning the risk to himself).

EDGE: cosmology/inhabits -> plane-malstaris (verified). One direction; reverse computes.

ROLE/STAT. artillery (ranged Shade-Clot with a mark rider; Multiattack two clots), CR3 PB+2. SRD chassis: Darkmantle / Needle Blight scaled to a CR3 ranged spitter. Stat math in creature-wanspit-dnd5e.yaml: HP40=9d6+9 (flat9=conMod1x9); dex save +5=mod3+PB2; Shade-Clot +5=dex3+PB2; perception+3/stealth+5; passivePerception13=10+per3. statlint clean.

NAME. "Wanspit" — wan (pale, drained-of-color, the pallor of the cold it spits) + spit (its ranged attack and feeding posture). Head -spit fresh (0 corpus hits). Grep-clean. Distinct prefix from the other four (hush-/wan-/gloam-/mirk-/grave-).
