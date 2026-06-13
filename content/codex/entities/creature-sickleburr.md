---
id: "creature-sickleburr"
name: "Sickleburr"
entityType: creature
blurb: "A hooked burr of Nashua that rides out on a passerby and leaves a wasting fever — best burned off, never picked."
tags: ["creature", "parasite", "swamp", "disease"]
weight: footnote
atmosphere: cursed
relations:
  - { rel: origin, kind: createdBy, target: "daemon-ozravak", note: "a relic of Ozravak's plague-domain still seeding itself through Nashua's marshes long after the dead daemon's cults went silent" }
role: minion
statblocks:
  - { id: sickleburr-dnd5e, system: dnd5e, label: "Standard", cr: 0.5 }
review:
  aiWritten: false
  action: keep
---
A Sickleburr is a barbed seed-case the size of a knuckle that waits in the Nashua reeds for something warm to brush past, hooks into cloth or hide, and rides out of the marsh carrying a wasting fever in its hull. The fever is the point; the plant is only its courier. It is a leftover of Ozravak, the dead Golden-Age daemon of plague, and it still does the one thing his domain ever did — moves sickness from where it is to where it is not, patiently, with no malice and no cult left to pay it off. A burr scraped off and dropped infects the next hand; a burr crushed exposes the crusher; the only safe end is fire, which the toxic-marsh villages of Nashua know, and which the carter who finds one on his load a week downriver does not. Where the fever turns up far from the marsh, someone has carried a burr out — and the old apotropaic habit comes back with it, the lintel-offerings and the gate-silences that once bought a town out of the plague-god's attention, dusted off by people who do not remember whose attention they are hiding from.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CANON. A CR1/2 parasite (role: minion), the leanest footnote in the batch — a contagion-vector burr of Nashua (id 2921, "two hundred miles of toxic marshland... patient death"). The disease is the threat; the plant is the courier (a burr that hooks a passerby and rides out of the marsh, spreading a wasting fever). Ecological logic: it exploits anything warm that crosses the reeds to disperse both its seed and its contagion; the safe disposal is fire, the unsafe is picking/crushing — a clean live lever (a plague that travels on a thing people instinctively pick off and throw down).

EDGE (one, one direction; reverse computes): origin/createdBy → daemon-ozravak (verified in compiled.json). Ozravak is the dead Golden-Age daemon of "plague, sickness, contagion (propitiation)," who was "paid not to look," whose cult died first in the Long Winter and whom "no living culture maintains" (daemon-ozravak.md). The Sickleburr is framed as a surviving RELIC of his plague-domain — created in the deep past, still propagating after his death — which is the sanctioned "daemon as MAKER via createdBy" pattern (NOT a daemon-spawned niche; the niche is parasite). The closing image (the old apotropaic offerings reviving where the fever spreads) ties straight to his canon apotropaic worship (lintel-offerings, gate-silences, propitiation rather than petition) without reviving his cult or asserting any new theology. Nothing depends on the deferred daemon-lineage mechanic.

DISTINCTNESS. Distinct from creature-swamp-heart (a mosquito-borne condition, not a creature/vector you can burn) and creature-eelapede (a giant disease-carrying centipede, not a burr) — the Sickleburr is a hooking PLANT courier, gameable precisely because it is a physical object that can be carried, picked off, crushed, or burned. The combination (plant burr + Ozravak relic + contagion) is novel; no in-body "what it is NOT" needed at footnote weight.

BEAT = none. NO death-residue section (footnote, forbidden) — the "burn it, don't pick it" disposal is a one-clause live mechanic in the body, not a "what it leaves behind" closer. Structurally the leanest entry: a single tight paragraph, no section headers (deliberately distinct from the other four's skeletons for the read-five-in-a-row gate).

CANON SAFETY. No planar/death-strand claim; Ozravak referenced only as his canon self (dead, apotropaic, no living cult). No scholar attribution; no named NPC.

NAME. "Sickleburr" — sickle (the hooked, curved barbs; and the sick it carries) + burr (the seed-case). Grep-clean; head "-burr" unused by any creature slug; not -jack/-hound or a reserved head.

ROLE/STATBLOCK: CR0.5 minion; Tiny plant, immobile (walk 0 — it cannot move on its own, only ride); Cling (reaction Hook when a creature comes within 5 ft), Plague-Bearer (DC 11 = 8 + PB2 + CON1 Constitution save, with onward spread). passivePerception 8 (10 + wisMod -2, no Perception skill). statlint clean at 0 warnings.
