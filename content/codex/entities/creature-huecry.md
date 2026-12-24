---
id: "creature-huecry"
name: "Huecry"
entityType: creature
blurb: "A spirit that hunts people who break an oath of debt sworn in K'rovaxi's name. Give it the oath and the name it was sworn under, and it will follow the trail to whoever swore."
tags: ["creature", "zylogmus", "oath", "skirmisher"]
weight: standard
atmosphere: dangerous
role: skirmisher
statblocks:
  - { id: creature-huecry-dnd5e, system: dnd5e, label: "Standard", cr: 6 }
relations:
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "endemic to the labyrinth that files oaths and the names they are sworn under; it works the gap between a filed vow and the swearer who fled it" }
  - { rel: cosmology, kind: attunedTo, target: "magic-languages", note: "it follows a broken oath to the person who swore it, and uses the name in the oath only to tell whose trail it is" }
  - { rel: culture, kind: worships, target: "daemon-krovaxi", note: "it answers only to oaths of debt sworn in K'rovaxi's name; the bond is a fixation on the Iron Father's principle of the owed oath, not a congregation" }
review:
  aiWritten: false
  action: keep
---
A huecry is a lean, tireless spirit that hunts people who break an oath of debt. It answers only to oaths sworn in the name of [[daemon-krovaxi|K'rovaxi]], the orcs' daemon of oaths. When someone in Zylogmus Eternus swears to a debt in his name, then breaks the oath and runs, the broken oath leaves a trail, and a huecry can follow it to the person who swore. The creature takes its name from the hue and cry of the old labyrinth-towns, the shout that once sent a whole quarter running after a fugitive.

### How it follows

A huecry can follow someone it has never seen or smelled. It needs the oath they broke and the name they swore it under, which is the everyday name they gave at the time. The broken oath makes the trail, and the name tells the huecry whose trail it is. It might overhear both at the swearing, lift them from the filed oath, or be given them by someone who wants the runner caught. Once it has them, it knows the exact direction and distance to the runner. Stone does not block that sense, and neither do the gravity-flips of the maze. If the runner crosses to another plane, the huecry still knows where they are.

Changing your face does not help, and neither does taking a new name, because the huecry follows the one the oath was sworn on. It runs the corridors fast and low and does not tire. The trail ends only when the oath is discharged or the swearer is dead.

### Setting one on a runner

A huecry takes one quarry at a time, and nobody can call it off, including the person who set it on the trail. This makes it the most reliable hunter in the labyrinth and a dangerous one to use. It does not ask why the swearer fled or whether the law would forgive them. It will run down someone tricked into breaking a pledge, or a debtor whose payment somebody stole, as readily as someone who meant to break it. A false accusation alone leaves no trail.

### Stopping the hunt

The way to stop a huecry without blood is to end the oath. The debt can be paid, the bond annulled, or the vow read closed by someone with the standing to do it. The huecry loses the trail at once, even in mid-stride. It stands where it is for a while, then drifts off to look for another broken oath.

Killing the huecry also ends the hunt, but the oath is still broken. No second huecry comes on its own. A clerk, creditor, priest, or enemy who knows the oath and the name can give them to another one, though, and the chase starts again. A runner who wants to be safe for good has to get the oath discharged.

### Hooks

*Seven years of service.* A huecry has been chasing a woman through the lower stacks for days, and the party can save her by reaching a clerk and discharging the oath she fled. Then they learn what she swore. It was seven years of service, owed for a debt and sworn in K'rovaxi's name, to a house that has since begun selling its own people to be burned alive in the sacrificial braziers. She ran rather than be sold. The oath is lawful, and closing it means making the house release her. The house wants her back, and would sooner let the huecry finish than let her go.

*The genuine receipt.* A huecry has run down and killed a merchant over a debt he thought he had paid off years ago. His widow has the receipt, and the seal on it is genuine. But a huecry can't follow an oath that has been kept, so the money never reached the man it was owed to. The clerk who stamped the receipt put it in his own pocket. The creditor waited for years and then sent the huecry in good faith. The widow wants the clerk found. He has stamped a great many receipts since, and the people holding them think they are safe.

*Point it yourself.* A fugitive has fled deep into a rival faction's stretch of the maze, where the grid-government that wants them cannot extradite them. A huecry does not recognize borders, and the government has the oath the fugitive broke and the name on it. It will pay the party to give both to a huecry and see the hunt through. The fugitive is guilty. The huecry will kill them instead of making an arrest. Once it has the trail, the party cannot call it back.

<!-- author-notes -->
GM answers (mysteries): the huecry that killed a debtor with a genuine receipt (hook 2) was sent by a creditor who had never been paid. The clerk took the merchant's money, kept it, and gave him a genuine receipt, so the oath was never discharged and the trail stayed open. The lever is the clerk and everyone else who holds one of his receipts. The huecry never judges; it follows whatever name+breach it is handed, which is exactly why pointing it is a moral act and recalling it is impossible.

WEIGHT/FORM: standard, multi-section. Order: definitional opener → tracking mechanism → setting one on a runner → the discharge lever → hooks. The section on stopping the hunt explicitly converts the review blocker: killing a huecry ends that immediate hunt, and recurrence requires a deliberate new actor feeding another huecry the name. This is NOT the source-open auto-regrowth beat.

CR/ROLE: CR 6 skirmisher (creature-huecry-dnd5e, 0 statlint warnings). Sworn Quarry (unerring single-target track, any plane, beats nondetection/disguise), Run to Ground (advantage + ignore difficult terrain toward quarry), Coursing Step (bonus-action close), focus-fire strike. Mobile single-target hunter = skirmisher.

DEDUP: distinct from the Graywrit (holds the spirits of dead people), the Unsaying (takes true names out of living memory), and by extension the lacuna (eats the spirit). The huecry follows a broken oath to whoever swore it, and uses the name only to tell whose trail it is. It kills by ordinary violence, keeping it off the name-death register the existing 13 own.

CANON: the name is the ordinary one the swearer gave and the clerks filed. It gives nobody power over the swearer. No daemon-lineage downstream.

EDGES (three, all outward, verified): (1) culture/originatedIn → region-zylogmus-eternus. (2) cosmology/attunedTo → magic-languages (it follows a broken oath, and uses the name only to locate; mirrors lacuna's attunedTo magic-void pattern). (3) culture/worships → daemon-krovaxi: K'rovaxi is the oath-of-debt daemon, "the one daemon every major orc lineage will name when the question is who do you owe" (daemon-krovaxi.md). The huecry fixates only on oaths of debt sworn in his name; the worship is that fixation on the owed-oath principle, NOT a congregation and NOT a createdBy/lineage claim (picked worships over createdBy because the huecry emerges from the breach, is not authored by the daemon). All three target ids verified present.

CROSS-LINK (batch): huecry → runs down the breakers of the vows the vowslate (B3-3) enforces; the two are explicitly the tracker and the wall (named in vowslate's entry + hook 3). Distinct partition from the concurrently-authored "The Distraint" (B1, a CR16 legendary enforcement-brute) — the huecry is a CR6 mobile tracker that does nothing to the name; different mechanic, different weight, different role. (B3-4 was renamed off "Distraint" precisely to avoid that collision.)

NAME: "Huecry" — the hue and cry (the medieval communal pursuit of a fleeing fugitive) made flesh; a species name (multiple huecries), no compound naming-head (hue/cry are not heads), grep-clean corpus-wide. Single-word/folk register per brief, varied from The Reprieve's article-form. VOICE: no boldface, straight quotes, definitional opener, burstiness, no rule-of-three, no AI-vocab, no scholar hedges; hook quest-givers unnamed.
