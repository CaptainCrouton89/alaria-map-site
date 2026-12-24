---
id: "person-nyka-vyntheryx"
name: "Nyka Vyntheryx"
entityType: person
blurb: "The covenant-keeper — a Gozi raptor-rider who holds the sending and knows the buried Engine is a demon to send home, not a god to raise."
weight: minor
tags: ["npc"]
relations:
  - { rel: polity, kind: memberOf, target: "faction-the-canyon-covenant" }
review:
  aiWritten: false
  action: keep
---
Nyka Vyntheryx keeps the sending. Among the Gozi death-keepers that is a charge, not an honor: she is the one who has memorized which strokes in an Ederhi binding-circle are the anchor that holds a shadow-native in the living world, and which are only the yoke of its labor — and she knows, better than anyone alive, that cutting the wrong one looses the very thing the covenant exists to send home. She learned the sending the way her lineage has always learned it, line by spoken line, against a day that almost never comes. Now a Kazüli dig is days from the circle, and she has flown down from the high canyons to the Dzobi frontier to do the one thing she was made for, or to stop the dig before a less careful hand does it wrong.

She comes down with her raptor, and the two are read as one arrival. A keeper gives the tribe's dead to that bird and the open sky, and so a death-keeper's partner is a psychopomp before it is anything else; Nyka's has carried more of her people out of the world than she can name, and she treats it accordingly. She speaks in the even, unhurried cadence of someone who has said the rites over the dead too many times to hurry them — the same level voice for a warning and for a name, so that outsiders cannot always tell which they are receiving. Under her breath, when she is thinking, she runs the sending: which stroke, which clause, which cut. It is the nearest thing she has to a nervous habit.

What she carries that no one else at the dig holds is the truth and the means together. She knows the buried thing is a demon — a shadow-native owed back to Malstaris, killable and bindable and never once a god — which puts her in clean opposition to the cult that has come to free a chained deity it has badly misread. And she knows the cut that ends it cleanly, the banishment that sends the shadow home rather than loosing it on the sand. She will say so to anyone thinking of joining the dig, and she will give the diggers themselves one ultimatum at the shaft, because the covenant warns before it strikes; the keepers come down only when the sacrilege is near, and her arrival is itself the measure of how near. Refused, she does not argue. She decides whether the riders mass, or whether she goes to the circle alone to perform the sending before anyone can free or re-key the thing first.

<!-- author-notes -->
- New NPC for "The Engine in Chains" (Front C on-stage face; the covenant-keeper, appears S1/S4/S6). Member of `faction-the-canyon-covenant` — one-directional `polity/memberOf` edge on this file (reverse computes; precedent `person-haldir-sennig` → `faction-the-moon-road`). She is non-pinned (off-map cast), no coordinates.
- Built to the locked brief: anchor in psychopomp / death-rite imagery + the sacred raptor; holds the *sending* (which strokes are the anchor) and the *truth* (it's a demon, not a god); on-stage Front-C envoy who warns before the strike. Contrasts the cult's beautiful misreading — she is the faction that is RIGHT about what's buried. Cosmology per `lore/demon-binding-cosmology.md` §5 (anchor/yoke) and §6 (the covenant's place). The mannerism (the level rite-cadence; running the sending under her breath) is her distinct "image," set against Sahja's "speaks softly, downward, to a well."
- HARD FENCE respected: reveres the death-order / the boundary, abhors the demon as its breach — never worships it.
- NAME (PROVISIONAL, pending sign-off) — gnome onomastics (`docs/worldbuilding/onomastics/onomastics-gnome.md`), pattern = short-exotic given + high-syllable formal family, mirroring the worked Goshwen examples `person-qepi-sandelyx` (Qepi + Sandelyx) and `person-oxwen-amberyskos` (Oxwen + Amberyskos):
  - Given "Nyka": short-exotic branch (informal/personal register). Nyk- opener (cf. Nykotheryx in the frozen source pool) + short -a terminal (cf. the 2-syllable Neka). 2 syllables.
  - Family "Vyntheryx": high-syllable formal branch — the sheet states high-syllable names "signal ancient lineage… or formal context" and the extended terminal's "length signals importance/age of name," fitting a death-keeper lineage. Vyn- opener (high-frequency y + exotic Vy-/-yn cluster) + the extended -theryx terminal lifted from Nykotheryx in the source pool. The -theryx echo is deliberate (per the id-registry's locked derivation note), and the opener (Vyn-) is distinct from Nykot- so the two names do not collide.
  - Collision check: `grep -rliE "vyntheryx|\bnyka\b"` across `content/codex/entities/` and `docs/` returned zero. Clean.
- Did NOT run `alaria-codex build`.
- Her warning at Yalami is for the people being hired. The covenant's one ultimatum goes to Davret and his crew at the shaft (the-engine-in-chains).
