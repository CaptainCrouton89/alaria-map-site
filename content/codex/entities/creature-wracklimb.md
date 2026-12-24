---
id: "creature-wracklimb"
name: "the Wracklimb"
entityType: creature
blurb: "A blind brute self-assembled from Wastes debris and chimeric bone that shambles toward any movement it can feel through the ground."
banner: https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/creature-wracklimb/banner.webp
tags: ["creature", "wastes", "construct"]
weight: footnote
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "region-the-wastes", note: "assembles spontaneously from the wrack of debris and chimeric-beast bone that collects in the Wastes' tornado-scoured hollows" }
role: brute
statblocks:
  - { id: creature-wracklimb-dnd5e, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
A Wracklimb is a rough, lopsided body made of the debris that litters the Wastes: splintered wreckage, scoured plating, and the long bones of dead chimeric beasts. Nobody builds one. The tornadoes that cross the Wastes nearly every day drop this wrack into the same scoured hollows again and again, and now and then a pile stands up and walks.

It has no eyes. It feels the tremor of anything moving across the flats and shambles toward it, slowly and patiently, and one blow from a bone-club limb is strong enough to break a person in half. A Wracklimb loses track of anyone who holds still. It will follow someone who keeps moving all day, because it does not tire and has nothing else to do.

The bones are scrap like the rest of the heap, and nothing of the dead beasts' souls, shadows, or spirits remains in them. A Wracklimb that is broken apart becomes ordinary debris again, scattered over the flats. Later storms sweep some of it back into the same hollow, where it may become part of another Wracklimb.

*The thing in the salvage field.* A scavenger crew working a tornado-scoured hollow keeps losing people to something that walks out of the wrack at the edge of sight. The survivors run whenever it appears, and they have not worked out that running is how it finds them. They want to hire someone to deal with it, and whoever takes the job will need to learn quickly to stand still.

*Walked toward the caravan.* A Wracklimb has fixed on the steady tremor of traffic on a wheel-road and is shambling along the road toward a waystation. It is slow, but it does not turn aside. The station's people want it stopped before it arrives, and they do not understand that the road's own traffic is drawing it on. Every wagon they send out or let in gives it something to follow.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CANON. The Wracklimb is a footnote-weight construct — a spontaneously self-assembled brute of Wastes debris and chimeric-beast bone, blind, tracking by ground-tremor, walking toward movement. Canon consumed verbatim (region-the-wastes.md): "horrible chimeric beasts" (the bone-stock when they die) and "awful tornadoes coming through nearly daily" (the force that piles the wrack and stands it up). NO maker — it assembles from the country itself, so NO createdBy edge (there is no creator; the brief allowed originatedIn region-the-wastes OR inhabits plane-malstaris — chose originatedIn region-the-wastes as the truer anchor, since it is a Wastes-surface assembly, not a Malstaris native).

WEIGHT / STRUCTURE. Footnote — deliberately HEADERLESS (no ### sections), two tight paragraphs plus two inline *italic* hooks, to give the read-five gate a clearly different silhouette from the four sectioned siblings. NO residue section (forbidden on footnote weight, and the brief explicitly bars it for the Wracklimb). Beat: NONE — its resolution is the "hold still and it loses you" behavior (a sensory-avoidance answer, not one of the four banned resolution beats). The debris-reassembles line is one clause, flavor, NOT made the resolution.

DEDUP / "WHAT IT IS NOT": stated in one clause — the bone is only the sturdiest inert scrap in the heap, holding no strand. Distinct from any animated-dead; it is a construct of inert wrack (contrast is construct-vs-animated, no undead/turning language).

ROLE = brute (low, blind, high-Strength melee that walks down its target; statblock = two bone-club Slams, Blind Senses via tremorsense/blindsight, construct immunities). CR 1.

FOOD-WEB LINK (batch cross-reference): shares the Wastes with the Scaldwhirl — a Scaldwhirl's churning grit is exactly the motion a Wracklimb walks toward, and the chimeric dead the Wastes leave are the bone the Wracklimb is built from. Named in the Scaldwhirl file's notes and here.

CANON SAFETY. No daemon, no lineage, no death-strand — inert construct. Hook quest-givers unnamed.

EDGE (one, one direction; reverse computes): culture/originatedIn → region-the-wastes. Target verified in compiled.json (entityType region). region file NOT edited.

NAME. "the Wracklimb" — wrack (debris, ruin, wreckage) + limb (the bone-club limbs it is mostly made of). A compound head -limb, grep-clean across content/codex/entities/, not a reserved head. VOICE: no boldface, straight quotes, definitional opener, burstiness, no rule-of-three, no scholar hedges.
