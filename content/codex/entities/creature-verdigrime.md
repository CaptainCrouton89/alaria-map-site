---
id: "creature-verdigrime"
name: "Verdigrime"
entityType: creature
blurb: "A creeping rot in the Breian ruins that infests dead and dying automatons, takes over their joints, and walks them toward more metal."
tags: ["creature", "parasite", "ruins", "ooze", "controller"]
weight: standard
atmosphere: ancient
role: controller
statblocks:
  - { id: verdigrime-dnd5e-standard, system: dnd5e, label: "Standard", cr: 5 }
relations:
  - { rel: cosmology, kind: inhabits, target: "3799", note: "spread through the ruin-fields of Breia wherever forge-ash, leyline-warmth, and abandoned metalwork meet; follows the bleeding fire-and-air leyline from one corroding ruin to the next" }
review:
  aiWritten: false
  action: keep
---
The Verdigrime is a living corrosion that takes control of the machines it rusts. At rest it is a film of green and orange crust on a fallen plate, and it looks exactly like the ordinary rot on the rest of a ruin's ironwork. A scavenger who has seen a hundred rusted frames will walk past it without a second look.

It creeps slowly along the metalwork of the Breian ruins, drawn by heat. The leyline that bleeds through those ruins keeps old automatons warm inside, and the Verdigrime goes to them whether they have fallen or are still standing. It climbs in through the rust already on the machine and settles in the joints.

Once inside, it seizes some joints and works others loose so that it can move them itself. The machine stops following its old orders and goes where the Verdigrime takes it. A Crustgear, for example, is a small automaton built by the mage-wrights of Shtaneres to guard one stretch of corridor. An infested one leaves its post and walks a slow route that none of them ever set, because the rot in its joints is steering it toward more metal.

A Verdigrime does not think in any way a person would recognize. It spreads, and it moves its hosts to places where it can spread further. The first sign of one in a ruin is often a dead machine that has started, very slowly, to walk.

### How it herds

A Verdigrime cannot move fast and does not try to. It infests by touch, passing its rot into a construct or into a creature carrying corroded metal. When the rot has set, the Verdigrime can make the host shamble toward fresh ironwork or toward another machine it can cross into. It also steers its hosts away from anything that would scrape the rot off.

A handful of infested frames lurching toward the same spot means a Verdigrime is at work, gathering the ruin's metal into one place. One slow frame is a small threat to a salvage crew. The greater danger is walking into the middle of the gathering, where the crew is surrounded by hosts that the same Verdigrime controls.

It will infest a living body too, though the rot takes hold less well in flesh than in metal. Someone who carries a corroded blade through ground where a Verdigrime is spreading may feel the rust creeping up the steel toward their hand. They have a little time to drop the blade before the rot reaches skin. After that, scraping alone will not get rid of it, and the rot has to be burned out as well.

### Reading the Gnawrusts

Gnawrusts are the ash-pickers of these ruins, pack scavengers that strip fallen automatons and eat the warm metal. The rot spoils that metal, so they keep well away from a Verdigrime's hosts. A salvage crew can use this to track the corrosion. If the Gnawrusts refuse a frame they would normally strip, the Verdigrime has already been in it.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. A CR 5 ruins PARASITE, role controller — fills the parasite niche (1 of corpus) and the ooze line (tagged ooze; a corrosion-rot mass). Signature: it INFESTS and HERDS hosts (constructs primarily), turning a dead machine into a slow puppet that gathers more metal — controller expressed as host-commandeering plus corrosion difficult terrain. Resolution beat = none; the live lever is the herd itself (a crew walking into a convergence of infested frames is surrounded) and the Gnawrust-avoidance tell (you can map the rot by where the ash-pickers won't feed).

CANON. Breia (id 3799, verified): "mountain state in the Drystone Mountains; fire leyline passes through; contains Shtaneres." The Verdigrime spreads through Breia's ruin-fields following the established bleeding fire/air leyline warmth — no new cosmology, just a corrosion-organism exploiting banked heat + abandoned metal. No strand/soul/magic-source claim; it is a parasitic rot, mindless-directional like an ooze. Daemon-lineage gate untouched.

NOT-UNDEAD DISCLAIMER: omitted — it plainly infests like a parasite/ooze, raises no undead question. Batch's once-per disclaimer lives on the Forgecairn.

RESIDUE: none. When killed it is inert crust; the hosts it controlled go still (they were dead machines). Stated implicitly, no section. Footnote on residue per the rule.

DEDUP: vs rust monster (SRD) — the Verdigrime corrodes metal too, but its defining act is CONTROL (herding infested hosts), not eating armor; the corrosion is the infestation vector, not the meal. vs slag-parasite cousins in the sibling batches — distinguished by the herd-the-hosts controller mechanic and the named Breia-wide spread. vs the Forgecairn (D3, a haunt) — entirely different substrate (a physical rot, not an Ezz-residue). Logged here, not contrasted in body.

RESOLUTION BEAT = none (Cauldrune holds the batch's killing-futile beat; the Verdigrime is killed normally — destroying the rot-mass frees the hosts).

EDGE: cosmology/inhabits → 3799 (Breia, verified) — a region-level inhabits (varies the target type from the batch's specific-ruin ids). One direction. Distinct id within batch. Prose names Crustgear + Gnawrust (food-web cross-link) and Shtaneres.

NAMING-HEAD: "Verdigrime" — head -grime (assigned D4), prefix verdi- (verdigris, the green corrosion of metal). Grep-0; -grime unused in corpus. Note: "verdigris" is also a listed spare HEAD, used here only as a descriptive prefix, not as a head — no conflict.

STATBLOCK: verdigrime-dnd5e-standard.yaml, CR 5, PB +3. Corrosive Infestation (DC 14 Con save; infested target controlled — the herd), Herd the Infested (bonus action: move a host + force one attack), Rust Touch (acid + permanent metal corrosion), Corroded Ground (difficult terrain). hp 98 = 13d8+39 avg 97.5; flat 39 = conMod(+3)×13. Saves con +6 / wis +4; skills perception +4; passivePerception 14. Save DC 14 = 8+PB3+conMod3; attack +5 = PB3+strMod2. Statlint --strict clean.

PROSE REWRITE: "scraping no longer solves" the rot once it reaches skin now reads that scraping alone fails and the rot must also be burned out, to match the statblock (Corrosive Infestation: a creature can "scrape and burn the rot free").
