---
id: "person-izeran"
name: "Prince Izeran"
entityType: person
blurb: "A prince of Kazül whose claim dies the day the ring goes silent for him — so he is digging up a second one."
tags: ["npc"]
review:
  aiWritten: false
  action: keep
---
Prince Izeran will be king of Kazül the morning Salomor dies, and may command nothing at all by that afternoon. The throne of Kazül is not a bloodline; it is an object — the summoning ring that answers the old king alone — and nothing guarantees the ring will wake for the man who inherits the title. It has gone cold on men of his blood before. The king's own father wore it thirty years and it never once spoke; it woke the first time Salomor touched it, and no one can say why, or whether it will ever do so again. A named heir to a crown whose one real argument is a ring he cannot make answer inherits a chair he cannot defend and a court already counting how little he is worth. Izeran has spent the back half of his life refusing to inherit it on those terms.

Two years ago word reached him of a surveyor's find in the deep Jahazai: worked Ederhi stone, a sealed hall, an inscription larger than anything standing at the Towers. Izeran understood at once what the court in Urzahd would do if it understood the same. Bury it. Salomor's whole power is the scarcity of the thing on his hand, the plain fact that the kingdom cannot make another, and a second Ederhi lock — down there intact, and with the right hand re-keyable — ends that scarcity overnight. So the prince made sure the dig went forward, and made sure no ledger could trace its funding back to him. The expedition believes it answers an antiquarian endowment. It answers Izeran.

He has paid for more than shovels. Izeran brought a binder out to the sand — Vessarin, a man who can still work generative Deoric, carrying smuggled titan-blood paste and rubbings cribbed off the Towers — to do the one thing that would make the find worth its danger: re-key the bound engine so that it answers him. Not a ring that calls a single glass servant to heel. The prime mover of the lost empire, spoken over to a new master, an argument no court could refuse and no rival could match.

Izeran is courteous in the southern-court manner and unhurried, good at making the people he buys feel chosen rather than bought. He measures every room against the ring he may never wear. He prefers to move through factors and coin and to stay a name that will not quite attach to anything — but he means to be standing in the drowned hall when the brush touches the stone, because a throne handed over by proxy is a throne someone else is holding.

What he has not let himself price is the cost of being wrong. The cut that re-keys the engine frees it instead if the binder's hand slips, and a freed thing answers no one. Even a clean success leaves Izeran holding a Malstaris demon that wants nothing a prince has to give. And the day Urzahd learns a second key exists is the day the Crown stops worrying about who follows Salomor and starts worrying about him.

<!-- author-notes -->
NAME / REGISTER — "Izeran" coined for Kazül royalty. Registry-locked register: "Izeran = Romance-smooth (Salomor line)" — matched to Salomor / Porizzon (soft consonants, vowel-rich, -an terminal cf. Porizzon). Kazül has NO onomastics sheet (onomastics.md: heterogeneous pool, deliberately not codified) — so this is register-matched only and PROVISIONAL. `grep -rniE "\bIzeran\b" content/ docs/` = zero hits before creation.

CANON FENCES — Izeran is NOT the Ofrenian Edric, and person-alisandra-the-merciful (Ofrenia) is not reused. The heir-claim fragility reuses person-salomor.md verbatim-in-intent: the ring answered Salomor's father never, woke for Salomor, and may not pass to the heir; "the king's own father wore it thirty years" is the salomor.md fact, while "men of his blood" leaves Izeran's exact pedigree unspecified to avoid over-claiming. The buried thing is a Malstaris DEMON (monster), never a god — kept to that fence. The "second re-keyable object destroys the ring's scarcity" lever is design §1.2 Front B + §Force/Salomor.

RECONCILED (was: flag for consolidation): person-salomor.md and kazu-l.md previously named "Prince Edric" (a Kazül-local Edric, distinct from the Ofrenian one) as Salomor's heir in prose. Both were reconciled Edric→Izeran during the serialized codex gate, and the shared `inhabitedBy` boilerplate ("King Salomor, Prince Edric, Queen Alisandra") was scrubbed to Izeran in kazu-l.md, tornia.md, padena.md, and rathscar.md to match. Izeran is now the sole named Kazül heir in canon; the heir reconciliation is done. The Ofrenian person-edric — and padena.md / joswik.md's own "Prince Edric" of Joswik — is a different, untouched figure.

EDGES — NONE in frontmatter. Heir-relation to Salomor, command of Vessarin, and secret patronage of loc-the-jahazai-cut are all carried in PROSE: no clean edge-kind exists for "heir of" / "employs" / "secret patron" (entity-relations.md families), and a public graph edge for the patronage would betray the very secret the prince paid to keep. This mirrors person-salomor.md (zero relations; his rule surfaces as the reverse of kazu-l.md's ruledBy). Izeran is a deliberate graph-orphan — persons are non-spatial; orphan persons are non-gating warnings. Re-key mechanics deferred to person-vessarin + demon-binding-cosmology.md. Did not run the codex build.
