---
id: "creature-hushfluke"
name: "Hushfluke"
entityType: creature
blurb: "A finger-length fen parasite that clings to larger swamp animals in swarms. Its bite is painless, and it carries the grey wilt between hosts."
tags: ["creature", "swamp", "parasite", "swarm", "disease"]
weight: footnote
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "993", note: "endemic to the Plenjorn fens; rides the larger fauna and the herds that wade the Grand Tolkarsus" }
role: minion
statblocks:
  - { id: hushfluke-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
The hushfluke is a finger-length parasitic flatworm of the Plenjorn fens. It hangs in the reeds as a thin thread until an animal wades past, then latches on, drinks until it is fat with blood, and drops off. Hushflukes feed in swarms that cling together in red clots. Their bite numbs the skin, so a greywither carrying a hundred of them feels nothing. A trade-ox feels nothing either when a clot drops onto it in the byre, and a Glivornaxi drover may pull a fluke out of his boot a day after it bit him. Fish strain them from the shallows by the mouthful, and a gloamtoad will take a whole clot off a passing carcass. Nearly every animal above them in the fen eats them.

Hushflukes are dangerous mainly because they carry the grey wilt, a wasting disease that turns the skin and then the flesh grey and kills over a matter of weeks. They pick it up from a sick greywither in the deep fen and pass it on when they bite their next host, which may be in a healthy herd two valleys away. This is why the wilt breaks out in byres that no greywither has come within a mile of.

*The numbered herd.* A Glivornaxi herd is dying of the grey wilt with no greywither anywhere near the byre. The drovers cannot explain it until someone thinks to check the new trade-ox they bought downriver and finds its hide grey with sleeping flukes. The herd can still be saved if every animal carrying flukes is found and culled before the wilt kills the rest. The orcs who sold the ox have a herd of their own, and they have not checked it.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — the footnote bottom of the SWAMP/MARSH food-web (batch slot 1): a parasitic leech/fluke swarm, role minion, CR 1, weight footnote, endemic to Plenjorn (id 993). Per the wave brief: footnote-tight (a definitional opener + ecology + ONE live-lever hook), no headers, no death-residue section (forbidden on a footnote parasite — honored). Statblock is the swarm node (clot-of-hushflukes), built on the SRD swarm chassis (quipper-swarm analog) reflavored to parasitic flatworms.

FOOD-WEB LINKS NAMED (the §8.5 obligation): rides the greywither (slot 5 apex) and the herds/oxen that wade the Grand Tolkarsus to drink; eaten by fish and the gloamtoad-kind (slot 4) and anything that strains the shallows — bottom of the web, feeding the layer above. The load-bearing tie: the hushfluke is the VECTOR that carries the greywither's grey wilt out of the deep fen into sound herds and the people who keep them (the painless bite means the drain and the infection both go unnoticed) — this is the mechanical/ecological bridge between slot 1 and slot 5 the brief asked for.

DISEASE DISTINCTNESS (dedup) — grey wilt is a NEW wasting disease authored for this batch (a withering of skin and muscle to a grey pallor; carried by the greywither's weeping hide/breath and vectored host-to-host by the hushfluke). It is deliberately DISTINCT from creature-swamp-heart.md ("a condition spread by swamp mosquitos" — heart-swelling, blood in the lungs, painless throat-warmth) and from creature-eelapede.md (giant disease-carrying swamp centipedes that drag prey under). Different agent, different vector, different symptoms. The hushfluke is NOT the eelapede (a worm-swarm parasite, not a giant centipede predator) and NOT a mosquito (it rides and latches, it does not fly/bite-and-leave). Name "hushfluke" (the numbing "hush" + flatworm "fluke") grep-collision-checked clean across content/codex/entities/; no reserved compound head.

DISEASE DC NOTE — the Bites action's grey-wilt save is DC 11, authored as a fixed DISEASE DC in the 5e idiom (cf. Sewer Plague DC 11), NOT a spell/feature save derived from the swarm's abilities; flagged here so the deviation from 8+PB+mod is intentional, not an arithmetic slip. Statlint --strict: 0 warnings for hushfluke-dnd5e-standard.

EDGE (one only, one direction; reverse computes at build): culture/originatedIn → "993" (Plenjorn Swamp). Target verified to resolve (plenjorn-swamp.md, id "993"). Reverse NOT authored on the place. Prose names Glivornaxi / Grand Tolkarsus for readability/autolink; no second edge. No daemon involvement (daemon-gate flags untouched). No scholar attribution (Vraxuni owns Plenjorn ecology — left unattributed per the wave brief); the hook quest-givers are unnamed.

VOICE — definitional opening; deliberate burstiness (long winding sentence set against short ones); one near-triad in the "fish... a gloamtoad... they sit" run is broken to four clauses, not a tidy triad; no boldface; straight quotes; no AI-vocab; no "not undead" disclaimer (the hushfluke is an ordinary biological parasite, so the disclaimer would be noise — omitted deliberately).
