---
id: "person-izeran"
name: "Prince Izeran"
entityType: person
blurb: "The heir to Kazül, who may lose the throne if the king's summoning ring will not answer him. He is secretly paying to dig up something stronger."
tags: ["npc"]
review:
  aiWritten: false
  action: keep
---
Prince Izeran is King Salomor's son and the named heir to Kazül. He will become king the morning Salomor dies, and by that afternoon he may find that nobody obeys him. The kings of Kazül rule because of a summoning ring that answers Salomor alone, and it may not answer the man who inherits his title. The court tells a story that Salomor's father wore it for thirty years without once getting a response, and that it woke the first time Salomor touched it. Salomor has never confirmed this, but Izeran believes it. No one can say whether the ring will wake for anyone again. If it stays silent for Izeran, he will have no way to defend his throne, and the court is already weighing how little he would be worth without the ring. He has spent the back half of his life looking for a way around that.

Two years ago he heard about a surveyor's find in the deep Jahazai: worked Ederhi stone, a sealed hall, and an inscription larger than anything standing at the Towers of Ederhi. The hall holds the Prime Engine, a demon the Ederhi bound inside a colossus of dark glass to do the heavy labor of their empire. Its binding can be rewritten, or re-keyed, so that the demon obeys a new master. Salomor is powerful because he has the only such servant in the kingdom and no one can make another. A second one would end that overnight. Izeran knew that the court in Urzahd would bury the hall again if it understood this, so he made sure the dig went ahead and that no ledger could trace the money to him. The expedition believes an antiquarian endowment is paying for it.

Izeran has also hired a binder named Vessarin and brought him out to the desert. Vessarin is one of the few people alive who can still compose new commands in Deoric, the titans' language. He carries smuggled titan-blood paste and rubbings copied from the Towers, and his job is to re-key the Prime Engine so that it answers Izeran. The servant Salomor's ring calls is a much smaller demon in a glass shell. With the empire's great engine under his command, Izeran expects that no court could refuse him and no rival could match him.

In person Izeran is unhurried and courteous in the manner of the southern court. He is good at making the people he buys feel that he chose them. The ring is never far from his mind, and he sizes up every room by how it would treat him without it. He prefers to work through factors and coin and to keep his name out of things, but he means to be standing in the buried hall when Vessarin's brush touches the stone. He is afraid that if someone else takes command of the engine on his behalf, that person will be the one who holds the throne.

He has not let himself think about what happens if the plan goes wrong. If Vessarin's hand slips, the same stroke that should re-key the demon will free it, and it will obey no one. If the work succeeds, Izeran will be master of a demon from Malstaris that wants nothing a prince can give it. The secret is dangerous to him as well. Once Urzahd learns that a second binding can be re-keyed, the Crown will stop worrying about who follows Salomor and start worrying about Izeran.

<!-- author-notes -->
NAME / REGISTER — "Izeran" coined for Kazül royalty. Registry-locked register: "Izeran = Romance-smooth (Salomor line)" — matched to Salomor / Porizzon (soft consonants, vowel-rich, -an terminal cf. Porizzon). Kazül has NO onomastics sheet (onomastics.md: heterogeneous pool, deliberately not codified) — so this is register-matched only and PROVISIONAL. `grep -rniE "\bIzeran\b" content/ docs/` = zero hits before creation.

CANON FENCES — Izeran is NOT the Ofrenian Edric, and person-alisandra-the-merciful (Ofrenia) is not reused. The heir-claim fragility reuses person-salomor.md verbatim-in-intent: the court says the ring never answered Salomor's father and woke for Salomor, which the king has never confirmed, and it may not pass to the heir. Izeran is Salomor's son: in the-engine-in-chains.md he calls the king his father and the king before him his grandfather. The buried thing is a Malstaris DEMON (monster), never a god — kept to that fence. The "second re-keyable object destroys the ring's scarcity" lever is design §1.2 Front B + §Force/Salomor.

RECONCILED (was: flag for consolidation): person-salomor.md and kazu-l.md previously named "Prince Edric" (a Kazül-local Edric, distinct from the Ofrenian one) as Salomor's heir in prose. Both were reconciled Edric→Izeran during the serialized codex gate, and the shared `inhabitedBy` boilerplate ("King Salomor, Prince Edric, Queen Alisandra") was scrubbed to Izeran in kazu-l.md, tornia.md, padena.md, and rathscar.md to match. Izeran is now the sole named Kazül heir in canon; the heir reconciliation is done. The Ofrenian person-edric — and padena.md / joswik.md's own "Prince Edric" of Joswik — is a different, untouched figure.

EDGES — NONE in frontmatter. Heir-relation to Salomor, command of Vessarin, and secret patronage of loc-the-jahazai-cut are all carried in PROSE: no clean edge-kind exists for "heir of" / "employs" / "secret patron" (entity-relations.md families), and a public graph edge for the patronage would betray the very secret the prince paid to keep. This mirrors person-salomor.md (zero relations; his rule surfaces as the reverse of kazu-l.md's ruledBy). Izeran is a deliberate graph-orphan — persons are non-spatial; orphan persons are non-gating warnings. Re-key mechanics deferred to person-vessarin + demon-binding-cosmology.md. Did not run the codex build.

PROSE PASS: the old blurb said Izeran was digging up "a second" ring. The buried thing is the Prime Engine (creature-the-prime-engine.md), so the blurb now says "something stronger." The body names the Engine and says what it is, from that page's public text. No other fact changed.

- The tale of Salomor's father and the ring is now the court's story, as on person-salomor.md. The page used to state it as fact, and it left Izeran's parentage open.
