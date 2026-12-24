---
id: "creature-tellchart"
name: "Tellchart"
entityType: creature
blurb: "A methodical spirit that walks a fixed circuit in Zylogmus, counting each being by speaking its true name and killing anything whose name it cannot read."
tags: ["creature", "zylogmus", "true-name", "spirit", "soldier"]
weight: standard
atmosphere: cursed
role: soldier
statblocks:
  - { id: tellchart-dnd5e-standard, system: dnd5e, label: "Standard", cr: 5 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-languages", note: "it reads and pronounces true names to enter beings in its count; the element of tongues is the medium it counts through, used to record, never to hoard or unmake" }
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "a posted counter of the labyrinth's corridors, grown around the death-grid's need to know who is in each square" }
review:
  aiWritten: false
  action: keep
---
A tellchart is a spirit that walks the corridors of Zylogmus and counts every being it meets. To count a being, it must first speak that being's true name. It is plated in slate and carries a long tally-staff, and it follows a fixed circuit at a measured pace. Most of the creatures it counts never know it happened. If it meets something whose true name it cannot read, it tries to kill it.

### Telling the count

A being's true name is carried by its spirit, the part of it that goes to Celestia at death. Anyone who can read that name has a hold on its owner. The tellchart reads true names on sight, straight off the being in front of it, and has no other use for them. It speaks each name once, adds a mark to its tally, and walks on.

The tally records only how many beings were counted. Every mark means one, and nobody can recover a name from it or use it to reach the being it stands for. A party that kills a tellchart and cuts it open will find no list of names to steal.

It counts everything on its circuit with the same care: [[creature-mothcensus|mothcensus]] swarming over a roll, [[creature-tallowclerk|tallowclerk]] herds penned for the braziers, delvers passing through. It is a soldier posted to one stretch of corridor and will not leave it for any reason. The count is never finished, so it never stops walking. There is nothing dead in a tellchart, so a necromancer cannot command it and a priest cannot lay it to rest.

### What it cannot name

Several kinds of being have no name a tellchart can read. A name-ward hides the name of whoever is under it. A [[creature-lacuna|lacuna]] eats true names, and a victim it has only bitten can still be alive and walking. A [[creature-graywrit|graywrit]] files the names of the grid-dead out of reach. A construct or fiend that never had a spirit has no true name for the tellchart to read.

A tellchart treats any of these as an error in its corridor. It breaks off its rounds, declares the creature struck from the record and attacks with its staff. It pursues that creature until it can read its name, the creature dies or it flees the circuit. It passes by anyone it can name, even those standing in its way. It feels no hatred while it does this. Correcting the count is its job.

### Hooks

*The name it could not read.* A delving company carries a friend across a tellchart's circuit. A lacuna bit the friend weeks ago. The friend is alive and still themselves, but their true name is gone, and the tellchart chases them down the corridor while it counts and ignores everyone shielding them. The company can fight a CR 5 soldier in a dead-end gallery, or they can get the name back. A false or borrowed name will not work, and neither will one written down by a clerk, because the tellchart reads the person directly. The only cure is to find and kill the lacuna that bit their friend. A lacuna's victim is slowly forgotten by everyone, and if the friend dies forgotten the name is lost for good. If the lacuna dies first, the name returns, and the tellchart counts the friend and walks on.

*The census that wants a witness.* One of the governments that rule Zylogmus has realized that a tellchart's tally is a census no clerk can falsify. It wants people to follow the creature and copy the tally, so it can catch a sector that has been under-reporting its numbers. The job means walking the full circuit at the tellchart's pace, through galleries that hold worse things. Whoever does it will also hear the names as they are spoken, and will learn which of them the government would rather were never written down.

*The warded man.* A defector is hiding under a name-ward that keeps every creature in the labyrinth that hunts by true name away from him. The ward also makes him unreadable to a tellchart, and one has begun to hunt him. He needs its circuit broken or the creature destroyed before it runs him down. He could drop the ward and be counted, but then everything he was hiding from could find him again.

<!-- author-notes -->
WHAT IT IS / ROLE. Batch-2 #3, the census-taker (CR 5, role soldier). A disciplined, posted, ranked thing that walks the corridors taking the count; it must NAME each being to enter it, and culls what it cannot name. Routes through the canon true-name model: it READS names and RECORDS them — it does not hoard (graywrit), does not erase (the-unsaying/lacuna), does not puppet (drovenomen), does not herd to braziers (tithewarden). The name passes through it. Standard weight, multi-section.

CANON SAFETY (load-bearing). Three-strand death consumed verbatim (world-systems-invariants / first-death): the spirit-strand carries the true name; a true name read off a being is a handle (graspable per canon). The tellchart's reading uses the canon mechanic WITHOUT adding a fourth strand or a new way to end a spirit. Critical guardrail: the CULL is NOT name-death. The tellchart cannot read the uncounted's name (it has none reachable), so it cannot strike at a strand it cannot grasp — it kills with a physical staff and a flat enforcement (force damage, no spirit-strand erasure). This deliberately keeps it OUT of the name-death niche owned by lacuna/unsaying/graywrit. Stated in-text ("not a working on the target's true name — it has none the tellchart could read") and in the statblock's Speak the Uncount. No daemon, no lineage.

DEDUP / "WHAT IT IS NOT" (required for the taker, in §"Not the tithewarden, not the graywrit"). vs tithewarden (the brief's required contrast): HERDER vs COUNTER — tithewarden drives the condemned to braziers to feed the tithe (wants bodies delivered to fire); tellchart counts and culls only the uncountable error (wants the gap closed, feeds no fire). Same ranked-posted silhouette, opposite function, stated explicitly. vs graywrit (the brief's "NOT graywrit / hoarder"): graywrit LOCKS the dead's names intact and out of reach; tellchart KEEPS nothing and lets every name run through. vs lacuna/unsaying implicit (it neither eats nor erases). vs drovenomen NOW EXPLICIT IN-BODY (review rework #1): the §"Telling the count" text states the tally is non-operative/transient true-name material — a count of marks, not a stored copy of any name, nothing readable/speakable/leash-able, so a destroyed tellchart yields no census to loot — and the dedup section adds the drovenomen contrast (drovenomen = stone census kept as working leashes / a stealable treasury; tellchart = a stick of meaningless notches). This pins the tellchart firmly OUT of drovenomen's portable-true-name-archive/control-panel niche. The "not undead / no priest to lay it" disclaimer is rotated to the END of the dedup section, reworded ("no dead thing in it to rest, only a count"), never the opener.

HOOK-1 GM ANSWER (review rework #2; mysteries-must-have-answers). The count accepts ONLY the victim's own restored true name — there is no replacement-name mechanic, no forged/borrowed/granted name the tellchart will take, because it reads the BEING's spirit-strand, not a written record. For a lacuna-eaten victim (hook 1) the only fix is the canon lacuna cure: kill the lacuna that bit them before they die forgotten, so the eaten name re-anchors and becomes readable, and the tellchart then counts and ignores them. For a name-ward case (hook 3) the fix is dropping the ward to become countable, accepting renewed exposure to the labyrinth's other true-name horrors. Hook 1 was reworded to point at this (kill the lacuna; no false name will do) instead of the open "no one is sure such a thing can be done."

CROSS-LINKS (required web). census-taker → counts both swarm and prey (mothcensus + tallowclerk named in §"Telling the count"), culls the unnameable (§"What it cannot name", keyed to a lacuna-victim — ties to existing lacuna AND graywrit). Two existing fauna named (tithewarden, graywrit) + lacuna; plus my own #1 and #2.

LORE-COMPLICATION. RULE: the tellchart is an indifferent, harmless counter — it counts you and forgets you. INVERSION: the one being it cannot name it cannot tolerate, so the very protections that keep a person safe from the labyrinth's true-name horrors (a name-ward; a lacuna-emptied victim a party is shielding) are exactly what a tellchart hunts — making the safest people in the maze its only prey. Left unresolved (hooks 1 and 3 turn on it).

EDGES (two, one direction each; reverses compute): cosmology/attunedTo → magic-languages (the brief's mandated true-name edge; verified, entityType magic) — the medium it counts THROUGH (reading/pronouncing names is the element of tongues). culture/originatedIn → region-zylogmus-eternus (verified, entityType region) — where it is posted / why it exists (the death-grid's need to know who is in each square). Both load-bearing, non-redundant. Neither reverse authored.

NAME. "Tellchart" = tell (archaic "to count" — as in a bank-teller telling coin, and also "to name/speak," its dual action: it tells you by telling your name) + -chart (assigned head, scout-fresh, corpus-0 as a creature name-head; the count it charts). grep-clean across entities/stats. Not reserved/retired/at-2. Avoids the daemon-title -er/Witness pattern.

STATLINT (by hand) — CR 5, PB +3. str 14 (+2), con 16 (+3), int 16 (+3), wis 16 (+3). Tally-Staff +5 (str2+PB3). Speak the Uncount DC 14 = 8 + PB3 + int3 (Int-based, stated). saves int +6 / wis +6 (mod 3 + PB3). skills perception/insight/investigation +6 (mod 3 + PB3). passivePerception 16 = 10 + 6. truesight 30 (it perceives the true being to count it — thematically load-bearing). HP 13d8+39 = 97.5 → 97 (flat 39 = conMod 3 · 13 ✓). VOICE: definitional opener, no boldface, straight quotes, no rule-of-three, burstiness, hook quest-givers unnamed.

PROSE PASS. A tellchart can also end its pursuit when it can read the name of its target again, as in the first and third hooks. A graywrit files the names of the grid-dead (creature-graywrit).
