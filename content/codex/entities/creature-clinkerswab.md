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
A Clinkerswab is a knee-high forge-servant the Vyko built to keep a smithy floor clear, and it is still sweeping, long after there is anything worth sweeping for. It clears clinker — the cooled lumps of spent slag that pile under a working forge — pushing the leavings toward the edge of the smithy-shelf and over, down into the long drop below the underside, the way it was built to keep the floor clean for smiths who would need the room. The smiths are gone. The forge is cold. The floor it tends has not seen a working in an age. None of that is in the simple loop that runs the thing, which knows only that the floor should be clear, that loose matter on the floor is debris, and that debris goes over the edge.

A person standing on the floor is, to a Clinkerswab, loose matter on the floor. It does not attack the way a guard attacks. It sweeps — sets its broad scraping arm low and drives, working a thing toward the lip of the shelf with the patient leverage of a machine that has pushed heavier than you for longer than you can imagine, and a swabbed crew learns fast to watch the lip of the shelf, because the broad arm matters only as the thing driving them over it. It is hard to stop because it barely notices being fought; chip a limb off and it keeps sweeping with what is left, and the next time you look it has scavenged a strut off a dead forge and reseated the joint, because keeping itself working is part of keeping the floor clear. The one mercy is that it has no malice and no urgency. It will sweep you off the shelf if you let it pen you against the drop, and it will entirely ignore you if you simply get off its floor.

### Hooks

*The floor you have to cross.* A salvage party needs the smithy-shelf beyond a Clinkerswab's floor and cannot reach it without crossing the swept ground, where a tireless machine will methodically work them toward the lip while they try to work. The swab cannot be reasoned with and is wretched to destroy, but it follows a fixed sweep-pattern an age old, and a crew that watches long enough can read the pattern and cross in the gaps — or foul the pattern with enough debris to keep it busy at the far edge while they slip through.

*The thing it swept.* A Clinkerswab has been pushing matter over the same lip for an age, and most of it fell, but some lodged on a ledge just below the shelf — and among the clinker a salvager has spotted the glint of worked Vyko stock the swab cleared off the floor as so much rubbish a long time ago. Reaching it means working below the lip while the machine keeps sweeping fresh debris down onto your head, and trusting a ledge that a forge-construct has been burying in slag since before there were ships to climb down here.

<!-- author-notes -->
GM answers:

WHAT IT IS / CANON. The CR2 construct brute (minor weight) of the slab-underside batch — a low-CR slot routed to BRUTE, not minion, per the Wave-4 steer. The spark — "a small self-repairing forge-leaving, a clockwork that still sweeps slag from a forge floor that has no smiths, and treats an intruder as debris; tight, minor, no residue" — is delivered straight. Consumes plane-celestial-forges.md (Vyko smithies in the astral underbelly). The brute expression is the SWEEP toward the drop (forced movement / push to the shelf-edge — the live lever), plus self-repair (scavenges struts from dead forges). It does not hold a line (slagward) and does not run a shop (Forgestoker) — it does one menial loop, which is the whole creature.

NO RESIDUE (minor weight forbids it; honest — it is just a wrecked machine when broken). No "what it leaves behind" section. Resolution beat = none; the levers are the readable sweep-pattern (cross in the gaps) and the edge it pushes toward, both non-cosmological and gameable. Tight register per weight (two compact paragraphs + two hooks, no over-sectioning).

DEDUP / WHAT IT IS NOT: distinct from slagward (CR8 soldier, holds a doorway, stands down for a countersign), Forgestoker (CR15 leader foreman that sorts crews as smiths/stock), and slagmote (CR1 grazer). The Clinkerswab is a JANITOR — menial, knee-high, treats people as floor-debris to sweep off the edge. The "treats you as debris, sweeps you toward the drop" angle is the new thing; stated in-prose by contrast ("It does not attack the way a guard attacks. It sweeps").

FOOD-WEB / CLUSTER CROSS-REF: it sweeps the Forgestoker's (#1) cold forge floor — the Forgestoker commands lesser forge-constructs like it (Foreman's Watch); and it sweeps up the drossfilm (#5, cooled forge-runoff) and the slag the slagmote (existing) grazes. Named in the Forgestoker file as a directed lesser construct.

EDGE (one; one-direction, reverse computes): cosmology/inhabits → plane-celestial-forges (palette-verified; the home-plane spine, matching slagward/slagmote/Forgestoker precedent). Reverse NOT authored. Prose names the Vyko for readability.

NAME: "Clinkerswab" — clinker (the cooled forge-waste it sweeps; fresh forge vocabulary, prefix only used incidentally in slagmote's body, no creature name) + swab (a deck-cleaner; the sweeper register). Compound head -swab, FRESH (0 corpus uses), ledger-appended; grep-clean (clinkerswab = 0). Not a reserved/at-2 head.

ROLE/STAT: role brute (forced-movement push toward the drop; high relative durability + self-repair; ignores being fought). CR2, PB+2, Small construct. SRD analog: animated-armor / a small construct chassis reflavored to a sweeping janitor with a Sweep shove. Statlint --strict computed by hand, target ok:true / 0 warnings.
