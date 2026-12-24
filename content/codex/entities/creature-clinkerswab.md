---
id: "creature-clinkerswab"
name: "Clinkerswab"
entityType: creature
blurb: "Vyko forge-sweeper still clearing a dead smithy, shoving intruders toward the drop as debris."
tags: ["creature", "construct", "astral", "celestial-forges", "brute"]
weight: minor
atmosphere: ancient
role: brute
statblocks:
  - { id: clinkerswab-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-celestial-forges", note: "a janitor-construct of the Vyko smithies, left sweeping a forge floor that has had no smiths since the stars stopped" }
review:
  aiWritten: false
  action: keep
---
A Clinkerswab is a knee-high construct the Vyko, the astral elves, built to keep a smithy floor clear. Clinker is the spent slag that cools into lumps and piles up under a working forge. The Clinkerswab pushes it across the smithy-shelf and over the edge, into the long drop below the underside of the astral islands. The smiths who needed the room are gone and the forge has been cold for an age, but the construct is still sweeping. It works from a simple set of orders: the floor should be clear, anything loose on the floor is debris, and debris goes over the edge.

It treats a person standing on the floor as debris too. It sets its broad scraping arm low and drives them toward the lip of the shelf, slowly and steadily, with enough strength to shift loads much heavier than a person. The arm can bruise, but the fall is the real danger, and crews who have met one learn to keep track of where the edge is.

Fighting a Clinkerswab does little to slow it down. If it loses a limb, it keeps sweeping with the ones it has left. Later it pries a strut off a dead forge and rebuilds the joint, because its upkeep is part of keeping the floor clear. It bears no malice and never hurries. Anyone it pens against the drop will be pushed off, and anyone who leaves its floor will be ignored.

### Hooks

*The floor you have to cross.* A salvage party needs to reach the smithy-shelf beyond a Clinkerswab's floor, and the only way there is across the ground it sweeps. It will keep working them toward the lip the whole time they are on it. It cannot be reasoned with, and it is miserable work to destroy. It does follow a fixed sweep-pattern, unchanged for an age, and a crew that watches long enough can learn the pattern and cross in the gaps. They could also dump enough debris at the far edge to keep it busy there while they slip through.

*The thing it swept.* A Clinkerswab has been pushing debris over the same lip for an age. Most of it fell, but some lodged on a ledge just below the shelf. A salvager has spotted a glint of worked Vyko stock among the clinker there, swept off the floor as rubbish long ago. Someone has to climb below the lip to get it, while the machine keeps pushing fresh debris down on their head. The ledge may not hold, either. It has been collecting slag since before there were ships to bring anyone here.

<!-- author-notes -->
GM answers:

WHAT IT IS / CANON. The CR2 construct brute (minor weight) of the slab-underside batch — a low-CR slot routed to BRUTE, not minion, per the Wave-4 steer. The spark — "a small self-repairing forge-leaving, a clockwork that still sweeps slag from a forge floor that has no smiths, and treats an intruder as debris; tight, minor, no residue" — is delivered straight. Consumes plane-celestial-forges.md (Vyko smithies in the astral underbelly). The brute expression is the SWEEP toward the drop (forced movement / push to the shelf-edge — the live lever), plus self-repair (scavenges struts from dead forges). It does not hold a line (slagward) and does not run a shop (Forgestoker) — it does one menial loop, which is the whole creature.

NO RESIDUE (minor weight forbids it; honest — it is just a wrecked machine when broken). No "what it leaves behind" section. Resolution beat = none; the levers are the readable sweep-pattern (cross in the gaps) and the edge it pushes toward, both non-cosmological and gameable. Tight register per weight (two compact paragraphs + two hooks, no over-sectioning).

DEDUP / WHAT IT IS NOT: distinct from slagward (CR8 soldier, holds a doorway, stands down for a countersign), Forgestoker (CR15 leader foreman that sorts crews as smiths/stock), and slagmote (CR1 grazer). The Clinkerswab is a JANITOR — menial, knee-high, treats people as floor-debris to sweep off the edge. The "treats you as debris, sweeps you toward the drop" angle is the new thing; stated in-prose by contrast ("It does not attack the way a guard attacks. It sweeps").

FOOD-WEB / CLUSTER CROSS-REF: it sweeps the Forgestoker's (#1) cold forge floor — the Forgestoker commands lesser forge-constructs like it (Foreman's Watch); and it sweeps up the drossfilm (#5, cooled forge-runoff) and the slag the slagmote (existing) grazes. Named in the Forgestoker file as a directed lesser construct.

EDGE (one; one-direction, reverse computes): cosmology/inhabits → plane-celestial-forges (palette-verified; the home-plane spine, matching slagward/slagmote/Forgestoker precedent). Reverse NOT authored. Prose names the Vyko for readability.

NAME: "Clinkerswab" — clinker (the cooled forge-waste it sweeps; fresh forge vocabulary, prefix only used incidentally in slagmote's body, no creature name) + swab (a deck-cleaner; the sweeper register). Compound head -swab, FRESH (0 corpus uses), ledger-appended; grep-clean (clinkerswab = 0). Not a reserved/at-2 head.

ROLE/STAT: role brute (forced-movement push toward the drop; high relative durability + self-repair; ignores being fought). CR2, PB+2, Small construct. SRD analog: animated-armor / a small construct chassis reflavored to a sweeping janitor with a Sweep shove. Statlint --strict computed by hand, target ok:true / 0 warnings.
