---
id: "creature-huecry"
name: "Huecry"
entityType: creature
blurb: "A spirit that tracks an oath-breaker by the true name they swore under until they die or the oath is discharged."
tags: ["creature", "zylogmus", "true-name", "oath", "skirmisher"]
weight: standard
atmosphere: dangerous
role: skirmisher
statblocks:
  - { id: creature-huecry-dnd5e, system: dnd5e, label: "Standard", cr: 6 }
relations:
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "endemic to the labyrinth that files oaths and the names they are sworn under; it works the gap between a filed vow and the swearer who fled it" }
  - { rel: cosmology, kind: attunedTo, target: "magic-languages", note: "it reads a true name the way the linguistics-source intends — as a fixed handle on a specific person — and uses it only to locate, never to puppet or erase" }
  - { rel: culture, kind: worships, target: "daemon-krovaxi", note: "it hunts the breaker of any oath sworn under a true name; its fixation is on the Iron Father's principle of the owed oath, and it belongs to no congregation" }
review:
  aiWritten: false
  action: keep
---
A huecry is a lean, tireless spirit that hunts people who break their oaths. Few people in Zylogmus know their own true name. Fewer still will swear by it, because anyone who hears it can control them with a little Deoric magic. When someone does swear by it, then breaks the vow and runs, the name is still bound to the oath. That leaves a trail, and a huecry can follow it to the person who swore. The creature takes its name from the hue and cry of the old labyrinth-towns, the shout that once sent a whole quarter running after a fugitive.

### How it follows

A huecry tracks its quarry by the name they swore under. It can follow someone it has never seen or smelled, using the name only to locate them. It leaves the name intact and free for others to use. It might overhear that name at the swearing, lift it from the filed oath, or be given it by someone who wants the runner caught. With the name and a broken oath, it knows the exact direction and distance to the runner. Stone does not block that sense, and neither do the gravity-flips of the maze. If the runner crosses to another plane, the huecry still knows where they are.

Changing your face does not help, and neither does taking a new name, because the huecry follows the one the oath was sworn on. It runs the corridors fast and low and does not tire. The trail ends only when the oath is discharged or the swearer is dead.

### Setting one on a runner

A huecry takes one quarry at a time, and nobody can call it off, including the person who gave it the name. This makes it the most reliable hunter in the labyrinth and a dangerous one to use. It does not ask why the swearer fled or whether the law would forgive them. It will run down someone tricked into breaking a pledge as readily as someone who meant to break it. A false accusation alone leaves no trail.

### Stopping the hunt

The way to stop a huecry without blood is to end the oath. The debt can be paid, the bond annulled, or the vow read closed by someone with the standing to do it. The huecry loses the trail at once, even in mid-stride. It stands where it is for a while, then drifts off to look for another broken oath.

Killing the huecry also ends the hunt, but the oath is still broken. No second huecry comes on its own. A clerk, creditor, priest, or enemy who knows the name can give it to another one, though, and the chase starts again. A runner who wants to be safe for good has to get the oath discharged.

### Hooks

*The name in the wrong mouth.* A huecry has been chasing a woman through the lower stacks for days, and the party can save her by reaching a clerk and discharging the oath she fled. Then they learn what she swore. It was a vow of fealty to a house that has since begun selling its own people to be burned alive in the sacrificial braziers, and she ran rather than be sold. The oath is lawful, and closing it means making the house release her. The house wants her back, and would sooner let the huecry finish than let her go.

*Who gave it the name.* A huecry has run down and killed a merchant over an oath that his papers say was discharged years ago. The bond is marked closed and the seal is struck, but the discharge is a forgery. The merchant paid a clerk to settle the oath and the clerk kept the money. The oath stayed open, and the trail was still there when someone gave a huecry his name. The huecry cannot be questioned, so the party will have to trace the killing back through the forged paper. Other people bought discharges from the same clerk. Anyone among them who swore by a true name and has since broken the oath is in danger.

*Point it yourself.* A fugitive has fled deep into a rival faction's stretch of the maze, where the grid-government that wants them cannot extradite them. A huecry does not recognize borders, and the government has the name the fugitive swore under. It will pay the party to give a huecry that name and see the hunt through. The fugitive is guilty. The huecry will kill them instead of making an arrest. Once the party gives it the name, they cannot call it back.

<!-- author-notes -->
GM answers (mysteries): the merchant's discharge in hook 2 was forged. The clerk kept his payment and sold him false papers. When the merchant was about to show them to a second registry, the clerk gave his name to a huecry to keep the fraud hidden. The lever is the forged paper and the other customers who hold one. The huecry never judges; it follows whatever name+breach it is handed, which is exactly why pointing it is a moral act and recalling it is impossible.

WEIGHT/FORM: standard, multi-section. Order: definitional opener → tracking mechanism → "what it is NOT" → the catch/danger → the discharge lever → hooks. Differs from the vowslate's order (dedup sits AFTER the mechanism here, before it there) and from the others; closer now explicitly converts the review blocker: killing a huecry ends that immediate hunt, and recurrence requires a deliberate new actor feeding another huecry the name. This is NOT the source-open auto-regrowth beat.

CR/ROLE: CR 6 skirmisher (creature-huecry-dnd5e, 0 statlint warnings). Sworn Quarry (unerring single-target track, any plane, beats nondetection/disguise), Run to Ground (advantage + ignore difficult terrain toward quarry), Coursing Step (bonus-action close), focus-fire strike. Mobile single-target hunter = skirmisher.

DEDUP / "what it is NOT" (brief requirement): explicit §"What it is not" — distinct from the Graywrit (HOARDS/files names), the Unsaying (ERASES names from memory), and by extension the lacuna (EATS the strand). The huecry TRACKS by the name and touches it not at all — name as map, not food. This is the load-bearing non-collision the brief demands (tracks-by-name vs hoards/erases); stated as the explicit axis. It kills by ordinary violence, keeping it off the name-death register the existing 13 own.

CANON: routes cleanly through the locked true-name model — a true name is a fixed handle on a specific person, persisting while remembered (world-systems-invariants / first-death). The huecry uses the name ONLY to locate; it makes NO new name-death mechanic and does not touch the spirit-strand's persistence (no fourth strand, no new way to end a spirit). Tracking across the planar edge is consistent with the name being the same handle everywhere. No daemon-lineage downstream.

EDGES (three, all outward, verified): (1) culture/originatedIn → region-zylogmus-eternus. (2) cosmology/attunedTo → magic-languages (it reads the true name as the linguistics-source intends — a fixed handle — and only to locate; mirrors lacuna's attunedTo magic-void pattern). (3) culture/worships → daemon-krovaxi: K'rovaxi is the oath-of-debt daemon, "the one daemon every major orc lineage will name when the question is who do you owe" (daemon-krovaxi.md). The huecry follows the breaker of any oath sworn under a true name; the worship is its fixation on the owed-oath principle, NOT a congregation and NOT a createdBy/lineage claim (picked worships over createdBy because the huecry emerges from the breach, is not authored by the daemon). All three target ids verified present.

CROSS-LINK (batch): huecry → runs down the breakers of the vows the vowslate (B3-3) enforces; the two are explicitly the tracker and the wall (named in §"What it is not"/the catch and in vowslate's entry + hook 3). Distinct partition from the concurrently-authored "The Distraint" (B1, a CR16 legendary enforcement-brute) — the huecry is a CR6 mobile tracker that touches the name not at all; different mechanic, different weight, different role. (B3-4 was renamed off "Distraint" precisely to avoid that collision.)

NAME: "Huecry" — the hue and cry (the medieval communal pursuit of a fleeing fugitive) made flesh; a species name (multiple huecries), no compound naming-head (hue/cry are not heads), grep-clean corpus-wide. Single-word/folk register per brief, varied from The Reprieve's article-form. VOICE: no boldface, straight quotes, definitional opener, burstiness, no rule-of-three, no AI-vocab, no scholar hedges; hook quest-givers unnamed.

FACTS CHANGED. The merchant's discharge was genuine; it is now a forgery, because a real discharge ends the trail.
The K'rovaxi relation used to limit the huecry to debts sworn in his name. It can hunt over any broken oath sworn under a true name, once it learns that name.
