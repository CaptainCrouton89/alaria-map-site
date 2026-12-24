---
id: "creature-gnawroll"
name: "Gnawroll"
entityType: creature
blurb: "A swarm of paper-lice that gnaws tally-cord and licks written names to blots, ruining any record in the labyrinth that has not been sealed."
tags: ["creature", "zylogmus", "swarm", "vermin"]
weight: footnote
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "breeds in the unbought, unsealed rolls of the labyrinth's record-outposts, where loose paper and tally-cord go unguarded" }
role: minion
statblocks:
  - { id: gnawroll-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.25 }
review:
  aiWritten: false
  action: keep
---
A gnawroll is a finger-length paper-louse, pale, flat and faintly stained with ink, and it is always found in a swarm. Swarms nest in the record-outposts of Zylogmus Eternus, among the loose paper at the edges of the archives, where rolls lie unsealed and ledgers unbought. A swarm feeds for hours at a time. It gnaws the tally-cord until it frays and licks the written names into grey blots, and by the end the entry can't be read.

Any roll that has not been sealed is food to them, including the ones [[creature-vellum|Vellum]], the labyrinth's walking registry, leaves out. The [[creature-hushseal|Hushseal]], an archive parasite, hunts the swarms through these unsealed rolls. The [[creature-dregtally|Dregtally]], a scavenger that lives on discarded records, fights them for the paper they have spoiled.

<!-- author-notes -->
GM answers: footnote weight, CR 0.25 minion, the base of the batch's record-ecology food web. A silverfish/booklice-analog swarm; no banned beat (it is vermin — disperse it, seal the rolls). Tight 4-sentence body, NO headers, NO residue section (forbidden at footnote weight). One edge only (culture/originatedIn → region-zylogmus-eternus, verified) — appropriate to footnote weight. Cross-links (required map): eats Vellum's unsealed rolls; hunted by Hushseal (Hushseal's prey); competes with Dregtally for spoiled paper. No dedup paragraph needed — no existing creature occupies the "record-eating swarm-vermin" niche (scout §2); it is distinct from every name-mechanic creature by being mindless vermin that ruins the PHYSICAL record, claiming nothing about names, spirits, or the grid. atmosphere: nature (ordinary vermin, not a cursed organ). No daemon, no named NPC, no canon claim about the grid. Name: head -roll (locked in both naming-head ledgers under Wave 9; grep-clean), evoking both the paper roll it eats and the gnawing.
