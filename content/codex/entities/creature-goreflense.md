---
id: "creature-goreflense"
name: "Goreflense"
entityType: creature
blurb: "A six-legged parasite that bleeds a sacrifice to death at the first cut, so a corpse goes to the fire and nobody is spared."
tags: ["creature", "zylogmus", "parasite", "skirmisher"]
weight: standard
atmosphere: cursed
relations:
  - { rel: culture, kind: worships, target: "daemon-sainu", note: "it clusters at altars where violence is frequent, keeping the residue path to Sainu's domain short and steady" }
role: skirmisher
statblocks:
  - { id: goreflense-dnd5e-standard, system: dnd5e, label: "Standard", cr: 4 }
review:
  aiWritten: false
  action: keep
---
A goreflense is a six-legged parasite that lives in the altars of Zylogmus Eternus and drinks the blood of sacrifices. It has silvered hooks on its forelegs and a rasping belly, and it hides in the seam of an altar until the blade comes down. The priests make the cut on the underside of the arm, over a drain. From inside the drain the goreflense hooks the wound open and drinks. By the time the guards lift the victim it has slipped back into the stone.

The labyrinth's people make these sacrifices to stay alive. Zylogmus is divided by an invisible grid, and every month one person in each square dies in their sleep unless somebody has been burned alive there in a brazier. At many altars the victim is cut first, as a blood offering to a daemon such as [[daemon-sainu|Sainu]], and then carried to the fire. The cut is meant to be shallow. When a goreflense has fed, the victim is dead before they reach the brazier. The people at the altar think the victim has fainted, and they burn the body. Burning a corpse spares nobody, so someone in the square still dies that month, and nobody at the altar can say what went wrong.

### How an infestation grows

Goreflenses gather where the same altar cuts victims on the same schedule week after week. The regular feeding lets them breed. A settlement that answers a failed burning by sending more victims to the same altar makes the problem worse, because each one feeds the goreflenses again. Where there was one there will soon be three, and then five. Eventually almost nobody who is cut at that altar reaches the fire alive, and the squares it burns for lose a sleeper every month as well as the victims.

Bloodgluts, the swarms that feed on spilled altar blood, also thicken faster in corridors where goreflenses are established. The other scavengers that live on what a sacrifice leaves behind multiply after them. An altar district that was coping before the goreflenses arrived can fail once they settle in.

### Finding the cause

A goreflense strikes in the moment between the cut and the burning, and it is gone before the smoke rises. It acts on instinct and answers to no one, unlike the Tithewardens, the demons that herd living victims to the braziers. It takes from one victim at a time. Prayers spoken at the altar are beyond its reach, so if those are going astray as well, the party should look for a second culprit, such as a Falsethurible, which redirects prayers to the wrong god.

### Hooks

*The ledger that should balance.* A temple steward insists that every victim is tallied and every seal is unbroken. The guards carried three victims from the same altar to braziers in what the wardens reckon are three separate squares. A sleeper died near each brazier that month. The guards who carried the victims say that all three went cold and limp on the way to the brazier. A goreflense is hiding in the altar seam, where it cannot be seen from above, and it feeds at the first cut of every rite.

*The wrong cut.* A guard unit uses a living runner to test the first cut of the rite. The runner steps up and lifts the knife, and a goreflense strikes the instant the steel draws blood. The party can kill it, but as long as the cut comes at a predictable moment, another goreflense can learn to wait for it. Burning victims without cutting them would end the problem. The altar's priests will not give up the blood.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. CR4 skirmisher, the offering-skimmer of the blood-residue chain. Its hook is the one breath between blade and fire: it bleeds the victim to death at the cut, so the brazier burns a corpse and the burning does not count. The GM lever is a failing altar whose books look clean.

CANON. Uses `region-zylogmus-eternus.md` for the labyrinth's altar/brazier/grid-death framework and `daemon-sainu.md` (violence/pain/suffering, current cohort) for the domain pressure that keeps the skimmer fed. No prayer-stream claim; this is a biological parasite of the blood itself, not of the Psywinds.

EDGE CHOICE. `culture/worships → daemon-sainu`. The goreflense clusters at altars where Sainu's domain is most active — repeated violence, punishment, sacrifice — and its persistence tracks his pressure. "Worships" is the truest single edge: it is a creature sustained by the domain, the way the brinegrub is sustained by the altar-sump. Reverse NOT authored.

DEDUP / "WHAT IT IS NOT". vs creature-tithewarden (demon, herds the condemned, demon-host authority — the goreflense is a dumb biological skimmer with no rank or command). vs creature-falsethurible (reroutes live prayer on a current — the goreflense cannot touch prayer). vs creature-the-clamor (prayer-storm on the Psywinds) and creature-scarhalo (miracle-scar glow) — different substrate entirely. Stated in body.

FOOD-WEB. Eats the physical gore-spray and pain-heat of the cut; enables ventbloat spread by leaving thin residue zones. Feeds the altargorge indirectly through weakened and discarded offering cloth. The bloodglut follows the goreflense because the skimmer breaks the first edge and makes the same spill easy to colonize.

RESOLUTION BEAT. NONE. The live lever is logistical: change the offering cadence, seal the seam, deny the timing the skimmer relies on. No banned beat.

NAME. "Goreflense" = gore (the blood-spray of the cut) + flense (to strip blubber/skin — here, to strip the physical offering-spray from the air). Head -flense, fresh (corpus grep: 0 creature name-heads). Single-use in batch. Not retired or at-2.

TITHEREAVE CONTRAST (explicit). The tithereave skims the metaphysical life-tithe off a prayer in transit on the Psywinds — a current-parasite whose victim is the daemon's reserve. The goreflense drinks the physical blood-spray and pain-heat of the altar cut — a biological skimmer whose victim is the rite's material potency. Different substrate (gore vs prayer-current), different victim (the rite vs the daemon), different plane of operation (corridor floor vs Psywinds).

PROSE PASS. The public body and blurb were rewritten in plain prose with no change to facts. The "What it is not" section is gone; the Tithewarden and Falsethurible comparisons are now in "Finding the cause", and the Clamor and Scarhalo comparisons survive only in the dedup note above. The one-line explanation of the grid and the monthly death was brought over from `region-zylogmus-eternus.md`.

Only a person burned alive spares a square (`region-zylogmus-eternus`). The cut is a separate blood offering to a daemon and is not needed for the burning.
