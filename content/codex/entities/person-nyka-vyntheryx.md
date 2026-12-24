---
id: "person-nyka-vyntheryx"
name: "Nyka Vyntheryx"
entityType: person
blurb: "A Gozi death-keeper and raptor-rider, sent by the Canyon Covenant to banish the demon buried in Kazül before anyone can free it or take control of it."
weight: minor
tags: ["npc"]
relations:
  - { rel: polity, kind: memberOf, target: "faction-the-canyon-covenant" }
review:
  aiWritten: false
  action: keep
---
Nyka Vyntheryx is a death-keeper of the Gozi, the gnomes of canyon-country Zintacas, and a member of the Canyon Covenant. Her charge is the sending, the spoken knowledge of how to return a bound demon to Malstaris, the plane where shadows belong. She learned it line by line, as her lineage always has, though a keeper almost never has to use it. Now a Kazüli dig is a few days from breaking through to an Ederhi binding-circle with a demon chained inside. Nyka has flown down from the high canyons to the Djobi frontier, on the border with Kazül, to stop the dig or perform the sending herself.

The strokes carved into a binding-circle do two jobs. Some form the anchor, which holds the demon in the living world, and the rest form the yoke, which forces it to work. Cutting the anchor sends the demon home. Cutting the yoke alone sets it loose on the sand. Nyka has memorized which strokes are which, and she knows better than anyone alive what happens if a careless digger cuts the wrong ones.

She arrives on her raptor, and the Gozi think of the two as one. They give their dead to the raptors and the open sky, and they believe the birds carry the dead out of the world. Nyka's raptor has carried away more of her people than she can name, and she treats it with the respect that work deserves. She has said the rites so many times that she now says everything at the same even, unhurried pace. She uses one level voice to give a warning or to say a name, and outsiders cannot always tell which they are hearing. When she is thinking, she recites the sending under her breath, stroke by stroke and clause by clause. It is the closest thing she has to a nervous habit.

Nyka knows that the thing in the circle is a shadow-native of Malstaris, which can be bound or killed and was never a god. That sets her against the Unbinding, the cult that has come to the dig to free what it believes is a chained god. She is just as opposed to Prince Izeran of Kazül, whose binder means to rewrite the yoke so that the demon obeys the prince.

The covenant gives a warning before it strikes, and its keepers come down from the canyons only when someone is close to disturbing the demon. Nyka's arrival means that little time is left. She warns anyone thinking of joining the dig. The diggers themselves get one ultimatum, at the shaft, where she says plainly what is buried there and why they must stop. If she is refused, she does not argue. She either calls for the covenant's riders to mass or goes to the circle alone, hoping to finish the sending before anyone else reaches the strokes.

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
- PROSE PASS, facts changed: the page said nobody else at the dig held both the truth about the demon and the means to banish it. Vessarin, Izeran's binder, also knows it is a demon, and a skilled reader of Deoric could find the anchor strokes (`faction-the-canyon-covenant.md`, `magic-demon-binding.md`), so the claim is cut. The Unbinding, Izeran and his binder, previously alluded to, are now named or identified.
