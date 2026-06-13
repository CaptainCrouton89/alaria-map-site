---
id: "creature-hushfluke"
name: "Hushfluke"
entityType: creature
blurb: "A finger-length fen parasite that rides larger swamp fauna in clotting swarms, drinks without ever being felt, and carries the grey wilt between hosts."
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
The hushfluke is a finger-length flatworm of the Plenjorn fens that rides larger swamp fauna in clotting red swarms and drinks without ever being felt. Its bite carries a numbing, so a greywither hung with a hundred of them feels nothing, and so does the trade-ox a clot drops onto in the byre, and so does the Glivornaxi drover who pulls one out of his boot a day too late. They hang in the reeds as threads, then latch on as a wading thing passes and let go fat. Fish strain them from the shallows by the mouthful; a gloamtoad will take a whole clot off a passing carcass; they sit at the very bottom of the fen's web and feed nearly everything above them. The danger in them is not the blood they take. It is what they carry from one warm body to the next — the grey wilt, drunk out of a sick greywither in the deep fen and spat into a sound herd two valleys over, which is why the wasting turns up in byres no apex has come within a mile of.

*The numbered herd.* A Glivornaxi cattle-line is dying of the grey wilt with no greywither anywhere near the byre, and the drovers cannot understand it until someone thinks to check the new trade-ox bought downriver and finds it grey with sleeping flukes. The line can still be saved, but only by finding every carrier-beast in the herd and culling it before the wilt finishes the rest — and the orcs who sold the ox have a herd of their own they have not checked.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — the footnote bottom of the SWAMP/MARSH food-web (batch slot 1): a parasitic leech/fluke swarm, role minion, CR 1, weight footnote, endemic to Plenjorn (id 993). Per the wave brief: footnote-tight (a definitional opener + ecology + ONE live-lever hook), no headers, no death-residue section (forbidden on a footnote parasite — honored). Statblock is the swarm node (clot-of-hushflukes), built on the SRD swarm chassis (quipper-swarm analog) reflavored to parasitic flatworms.

FOOD-WEB LINKS NAMED (the §8.5 obligation): rides the greywither (slot 5 apex) and the herds/oxen that wade the Grand Tolkarsus to drink; eaten by fish and the gloamtoad-kind (slot 4) and anything that strains the shallows — bottom of the web, feeding the layer above. The load-bearing tie: the hushfluke is the VECTOR that carries the greywither's grey wilt out of the deep fen into sound herds and the people who keep them (the painless bite means the drain and the infection both go unnoticed) — this is the mechanical/ecological bridge between slot 1 and slot 5 the brief asked for.

DISEASE DISTINCTNESS (dedup) — grey wilt is a NEW wasting disease authored for this batch (a withering of skin and muscle to a grey pallor; carried by the greywither's weeping hide/breath and vectored host-to-host by the hushfluke). It is deliberately DISTINCT from creature-swamp-heart.md ("a condition spread by swamp mosquitos" — heart-swelling, blood in the lungs, painless throat-warmth) and from creature-eelapede.md (giant disease-carrying swamp centipedes that drag prey under). Different agent, different vector, different symptoms. The hushfluke is NOT the eelapede (a worm-swarm parasite, not a giant centipede predator) and NOT a mosquito (it rides and latches, it does not fly/bite-and-leave). Name "hushfluke" (the numbing "hush" + flatworm "fluke") grep-collision-checked clean across content/codex/entities/; no reserved compound head.

DISEASE DC NOTE — the Bites action's grey-wilt save is DC 11, authored as a fixed DISEASE DC in the 5e idiom (cf. Sewer Plague DC 11), NOT a spell/feature save derived from the swarm's abilities; flagged here so the deviation from 8+PB+mod is intentional, not an arithmetic slip. Statlint --strict: 0 warnings for hushfluke-dnd5e-standard.

EDGE (one only, one direction; reverse computes at build): culture/originatedIn → "993" (Plenjorn Swamp). Target verified to resolve (plenjorn-swamp.md, id "993"). Reverse NOT authored on the place. Prose names Glivornaxi / Grand Tolkarsus for readability/autolink; no second edge. No daemon involvement (daemon-gate flags untouched). No scholar attribution (Vraxuni owns Plenjorn ecology — left unattributed per the wave brief); the hook quest-givers are unnamed.

VOICE — definitional opening; deliberate burstiness (long winding sentence set against short ones); one near-triad in the "fish... a gloamtoad... they sit" run is broken to four clauses, not a tidy triad; no boldface; straight quotes; no AI-vocab; no "not undead" disclaimer (the hushfluke is an ordinary biological parasite, so the disclaimer would be noise — omitted deliberately).
