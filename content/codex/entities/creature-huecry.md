---
id: "creature-huecry"
name: "Huecry"
entityType: creature
blurb: "A spirit that hunts oath-breakers by the true name they swore under — it does not erase or hoard the name, it follows it."
tags: ["creature", "zylogmus", "true-name", "oath", "skirmisher"]
weight: standard
atmosphere: dangerous
role: skirmisher
statblocks:
  - { id: creature-huecry-dnd5e, system: dnd5e, label: "Standard", cr: 6 }
relations:
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "endemic to the labyrinth that files oaths and the names they are sworn under; it works the gap between a filed vow and the swearer who fled it" }
  - { rel: cosmology, kind: attunedTo, target: "magic-languages", note: "it reads a true name the way the linguistics-source intends — as a fixed handle on a specific person — and uses it only to locate, never to puppet or erase" }
  - { rel: culture, kind: worships, target: "daemon-krovaxi", note: "it answers only to oaths of debt sworn in K'rovaxi's name; the bond is a fixation on the Iron Father's principle of the owed oath, not a congregation" }
review:
  aiWritten: false
  action: keep
---
A huecry is the pursuit of a broken oath given a body. When someone swears a vow in Zylogmus under their true name and then breaks it and runs, the breach leaves a trail — the name, still attached to the fled swearer, still answering to the obligation it was pledged on — and a huecry is the thing that picks up that trail and does not put it down. It is the hue and cry of the old labyrinth-towns made flesh: the communal shout that once sent a whole quarter running after a fugitive, condensed into a single lean shape that runs after one.

### How it follows

A huecry does not need to see its quarry, smell them, or know their face. It needs the name they swore under. Once it has that — overheard at the swearing, lifted from the filed oath, given to it by someone who wants the runner caught — it knows the exact line to the fled swearer and the exact distance, and it holds that line through stone, through a changed face, through the gravity-flips of the maze, across the planar edge if the runner crosses one. Disguise is nothing to it. A new name laid over the old is nothing to it; the huecry follows the name underneath, the one the oath was actually pledged on. It runs the corridors fast and low and tireless, and the only thing that has ever thrown one off a trail is the trail ending — the oath discharged, or the swearer dead.

### What it is not

The huecry shares a world with the labyrinth's name-spirits and is none of them, and the distinction is worth stating plainly, because mistaking which one you face gets people killed. The Graywrit hoards names — it files the spirit-strands of the grid-dead and holds them out of reach, and a name in its archive is a name kept. The Unsaying erases names — it strikes a true name from living memory so the spirit it belonged to ends. The huecry does neither. It does not file the name and it does not unmake it; the name stays exactly where it is, on the living swearer, and the huecry only reads it as a direction and runs that way. It is a tracker, not an archivist and not a void. When it catches its quarry it kills them as a creature kills, with strike and weight, not by doing anything to the name at all. The name was never its food. The name was its map.

### The catch

A huecry takes one quarry at a time and cannot be called off it by anything short of the trail's end. This makes it the most reliable hunter in the labyrinth and the most dangerous to point at anyone, because once it has a name it has it until that person is dead or that oath is closed, and a huecry set on the wrong runner — a swearer who broke a vow for a reason the law would forgive, a name handed to it by a liar — will run an innocent into the ground with the same patience it spends on a guilty one. It does not weigh the oath. It does not ask why the swearer fled. It was given a name and a broken pledge and it goes.

The way to stop a huecry without blood is to end the oath. Discharge the vow the quarry swore — pay the debt, annul the bond, have it read closed by someone with standing — and the trail goes dead under the huecry's feet mid-stride. It stands, loses the line, and after a while drifts off looking for another broken word to follow. Killing it also ends the immediate hunt. No second huecry grows out of the open breach by itself; another chase begins only if some clerk, creditor, priest, or enemy deliberately gives a fresh huecry the same name and points it at the same oath. The runner's cleanest escape is still to stop being a breaker, because people with the name can choose to send the cry again.

### Hooks

*The name in the wrong mouth.* A huecry is running down a woman through the lower stacks, tireless, days into the chase, and the party can buy her life only by reaching a clerk and discharging the oath she fled. Then they learn what she swore: a fealty-vow to a house that has since turned to selling its own people to the braziers, broken when she ran rather than be sold. The oath is lawful. The house that holds it wants her back. Closing the vow means making the house release it, and the house would rather have the huecry finish.

*Who gave it the name.* A merchant has been run to ground and killed by a huecry over an oath he is documented to have discharged years ago — the bond was closed, the seal struck, and the thing came for him anyway. Someone fed the huecry the old name and suppressed the discharge-record to keep the trail open. Finding out who means tracing a killing back through the one creature that cannot be questioned, to the clerk who buried the paper that would have stopped it.

*Point it yourself.* A grid-government cannot extradite a fugitive who has fled deep into a rival faction's stretch of the maze — but a huecry does not recognize borders, and they have the name the fugitive swore under. They will pay the party to give the thing its quarry and see it done where their own writ cannot reach. The fugitive is guilty. The method is a hunting-spirit that will kill, not arrest, and cannot be recalled once it has the name.

<!-- author-notes -->
GM answers (mysteries): the huecry that killed a discharged debtor (hook 2) was fed a stale name with the discharge-record suppressed — the bond reads closed in the archive but a copy was buried so the trail stayed open; the lever is the buried paper and the clerk who buried it. The huecry never judges; it follows whatever name+breach it is handed, which is exactly why pointing it is a moral act and recalling it is impossible.

WEIGHT/FORM: standard, multi-section. Order: definitional opener → tracking mechanism → "what it is NOT" → the catch/danger → the discharge lever → hooks. Differs from the vowslate's order (dedup sits AFTER the mechanism here, before it there) and from the others; closer now explicitly converts the review blocker: killing a huecry ends that immediate hunt, and recurrence requires a deliberate new actor feeding another huecry the name. This is NOT the source-open auto-regrowth beat.

CR/ROLE: CR 6 skirmisher (creature-huecry-dnd5e, 0 statlint warnings). Sworn Quarry (unerring single-target track, any plane, beats nondetection/disguise), Run to Ground (advantage + ignore difficult terrain toward quarry), Coursing Step (bonus-action close), focus-fire strike. Mobile single-target hunter = skirmisher.

DEDUP / "what it is NOT" (brief requirement): explicit §"What it is not" — distinct from the Graywrit (HOARDS/files names), the Unsaying (ERASES names from memory), and by extension the lacuna (EATS the strand). The huecry TRACKS by the name and touches it not at all — name as map, not food. This is the load-bearing non-collision the brief demands (tracks-by-name vs hoards/erases); stated as the explicit axis. It kills by ordinary violence, keeping it off the name-death register the existing 13 own.

CANON: routes cleanly through the locked true-name model — a true name is a fixed handle on a specific person, persisting while remembered (world-systems-invariants / first-death). The huecry uses the name ONLY to locate; it makes NO new name-death mechanic and does not touch the spirit-strand's persistence (no fourth strand, no new way to end a spirit). Tracking across the planar edge is consistent with the name being the same handle everywhere. No daemon-lineage downstream.

EDGES (three, all outward, verified): (1) culture/originatedIn → region-zylogmus-eternus. (2) cosmology/attunedTo → magic-languages (it reads the true name as the linguistics-source intends — a fixed handle — and only to locate; mirrors lacuna's attunedTo magic-void pattern). (3) culture/worships → daemon-krovaxi: K'rovaxi is the oath-of-debt daemon, "the one daemon every major orc lineage will name when the question is who do you owe" (daemon-krovaxi.md). The huecry fixates only on oaths of debt sworn in his name; the worship is that fixation on the owed-oath principle, NOT a congregation and NOT a createdBy/lineage claim (picked worships over createdBy because the huecry emerges from the breach, is not authored by the daemon). All three target ids verified present.

CROSS-LINK (batch): huecry → runs down the breakers of the vows the vowslate (B3-3) enforces; the two are explicitly the tracker and the wall (named in §"What it is not"/the catch and in vowslate's entry + hook 3). Distinct partition from the concurrently-authored "The Distraint" (B1, a CR16 legendary enforcement-brute) — the huecry is a CR6 mobile tracker that touches the name not at all; different mechanic, different weight, different role. (B3-4 was renamed off "Distraint" precisely to avoid that collision.)

NAME: "Huecry" — the hue and cry (the medieval communal pursuit of a fleeing fugitive) made flesh; a species name (multiple huecries), no compound naming-head (hue/cry are not heads), grep-clean corpus-wide. Single-word/folk register per brief, varied from The Reprieve's article-form. VOICE: no boldface, straight quotes, definitional opener, burstiness, no rule-of-three, no AI-vocab, no scholar hedges; hook quest-givers unnamed.
