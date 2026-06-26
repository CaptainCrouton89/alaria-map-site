---
id: "creature-verdigrime"
name: "Verdigrime"
entityType: creature
blurb: "A creeping corrosion-rot of the Breian ruins that infests dead and dying automatons, then walks the captured frames at its own slow purpose."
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
Verdigrime is corrosion that learned to steer what it corrodes. At rest it looks like the green-and-orange rot already eating a ruin's ironwork, a film of crust spreading across a fallen plate, and a scavenger that has seen a hundred rusted frames walks past it without a second look. The difference is that this rust moves with intent. It creeps along the metalwork of the Breian ruins on a slow tide, drawn to the warmth the bleeding leyline banks in old automatons, and where it finds a machine — fallen or still standing — it climbs inside through the corrosion already there and settles in the joints.

What it does to a host is the whole of the creature. The rot fouls the metal from within, seizing some joints and freeing others to its own pull, until the frame no longer answers whatever order it once held and answers the Verdigrime instead. A seized Crustgear that should be holding one stretch of corridor gets walked, slowly and pointlessly, on a route no Shtaneres mage-wright ever set, because the rot in its joints is herding it toward more metal to spread into. The Verdigrime does not think in any way a person would recognize. It spreads, and it moves its hosts to spread further, and a ruin with one in it is a ruin where the dead machines have started, very slowly, to go somewhere.

### How it herds

A Verdigrime cannot move fast and does not try. Its hold is patience. It infests by contact, sending the rot into a construct or a creature carrying corroded metal, and once the rot has set it can compel the host to shamble where the Verdigrime wants — toward fresh ironwork, toward another machine to bridge into, away from anything that would scrape the rot off. A handful of infested frames lurching in loose convergence is the signature of one working a ruin, and the danger to a salvage crew is less the frames themselves than what the herding means: the Verdigrime is gathering the ruin's metal into one place, and a crew that walks into the middle of that gathering is surrounded by hosts that all answer the same slow will.

It will infest a living body too, though a living body is poor metal and the rot takes worse hold there. A person who has carried a corroded blade through Verdigrime ground and feels the rust spreading up the steel toward the hand has a little time to drop the blade before the rot reaches skin, and a person who has felt it reach skin has a problem that scraping no longer solves.

The Gnawrust packs that work these ruins give a Verdigrime's hosts a wide berth — the rot ruins the warm metal they came to eat — and a crew can read where the corrosion is spreading by watching the ash-pickers refuse a frame they would otherwise strip. Where the Gnawrusts will not feed, the Verdigrime has already been.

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
