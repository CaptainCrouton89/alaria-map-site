---
id: "creature-oathseal"
name: "Oathseal"
entityType: creature
blurb: "A captive spirit remade as an overseer in En'tashri's court of the dead. It writes the court's sentence into a condemned spirit's true name and chains that spirit into the slaver-god's column."
tags: ["creature", "celestia", "spirit", "true-name", "controller"]
weight: major
atmosphere: cursed
relations:
  - { rel: origin, kind: createdBy, target: "daemon-entashri", note: "the manifest binding-word of En'tashri's spirit-side column; the daemon made the first seal-bearer from a captive it had already taken, to keep its columns unbroken among the dead" }
role: controller
statblocks:
  - { id: oathseal-dnd5e-standard, system: dnd5e, label: "Standard", cr: 9 }
review:
  aiWritten: false
  action: keep
---
An Oathseal is a dead captive whom En'tashri's court in Celestia has made into an overseer. It carries the slaver-god's binding-word, and its one task is to seal condemned spirits into his column and make certain no link breaks. A Quillsummons serves the spirit with a writ, a swarm of Chaffdockets marks the charge, and the court crier, a hollowdecree, reads the verdict. Then the Oathseal presses the finished sentence into the spirit's true name, and the spirit joins the chain of captives. The court's bailiffs, the stillgavels, drive the column across Celestia without end.

### A slave made an overseer

Every Oathseal began as a living captive. The Enti orcs took it in a raid, walked it home in a column, and dedicated it by name to En'tashri so the daemon would count the chain unbroken. An unclaimed spirit passes freely into Celestia when its body dies. The Enti still held this captive's name, so the court claimed the spirit for the column as soon as it reached Celestia.

The spirits who endure that column longest eventually stop straining against the chain and start helping to keep it. The court lifts them out of the line, gives them the binding-word, and makes them press it on the next spirit. An Oathseal remembers being a link, which is why it is good at the work. It knows every way a spirit tries to slip the seal because it tried all of them itself, and failed.

### What the seal does

The Oathseal works on the true name because that is the one part of a Celestia spirit that other powers can take hold of. It brands the sentence into the name, which stays intact and belongs to the captive. The Oathseal stores no names itself. From then on the condemned cannot be spoken of, prayed to, or remembered as themselves, only as the thing the court found them to be. A sealed spirit stays where the Oathseal sets it and goes where the column is driven. Neither the captive nor anyone speaking for it can talk it free. The authority that issued the sentence no longer attends the court.

The rites that settle the dead have no effect on an Oathseal. It died once, as a captive, and has not risen since. What remains of that captive is now a body for the binding-word, so laying it to rest does nothing and neither does turning it. A priest who takes it for undead and relies on the usual cures ends up sealed beside the spirit they came to free.

### What happens when one is destroyed

Destroying an Oathseal releases the captive who became the overseer from the binding-word. That spirit can at last be forgotten and end. This is the only rest anyone in the column gets.

The rest of the column stays chained. The sentences are written into the names of the condemned and logged in a court that no fire reaches, so they outlast the Oathseal that set them. The court raises another keeper from the line, and it presses the same seals again. A party that kills an Oathseal to liberate the column will find the chain intact the next morning with a new overseer at its head. Just an hour earlier, that overseer was one of the slaves they came to save.

A sentence is lifted only when the case behind it is quashed. Someone has to find a flaw in a proceeding that is centuries old and have the court's bench honor it. The bench is empty, with no judge left to hear the argument, so anyone who finds a flaw must also find a way to make the bench convene.

### Hooks

*The overseer who remembers.* A spirit-speaker working the thin country has made contact with an Oathseal that still answers to the name it carried as a captive. That name belongs to a living family who have spent four generations trying to recover their stolen ancestor. The Oathseal has no power to release the column, and ordering it to is useless. It does know the exact procedural defect in its own original sentence, a flaw that could overturn every sentence in the column if anyone could get the court to hear the case. In exchange for that proof, it wants someone to destroy it. It cannot ask for this outright.

*The unbroken inheritance.* An Enti war-band has begun dedicating its living columns to En'tashri by the true names of captives long dead. The band's reckoners keep those names in a knotted record older than the band itself. If the record is cut, the spirit-column loses its claim on every name in it, and a generation of the chained could come unbound at once. The record is the most sacred thing the Enti own, and they will answer its theft by coming to take the thieves in a column of their own.

*The bench that will not sit.* Somewhere in Celestia is the seat the Oathseal's authority flows from, empty since the daemon stopped attending its own court. A coalition of the column's victims believes a sentence can be lawfully overturned if the bench can be forced to convene for even an instant. With them is one heretic Enti who calls the taking a cruelty and has been hunted by his own kin for saying so. They need someone to carry the appeal in and to be standing there when a court built never to acquit is asked, for the first time in an age, to rule.

<!-- author-notes -->
The captive enters Celestia under the Enti claim, as in the account of the living column dedicated to En'tashri. The bailiff takes custody after sealing (creature-stillgavel). The absent authority leaves the means of convening the court unresolved; the original did not settle who could reverse a verdict.

GM answers (mysteries-must-have-answers):

WHAT IT IS — the verdict-BINDER of Wave 8 Batch B (judicial Celestia / "machinery of permanent verdict"), role controller, CR 9, the true-name-spirit slot (the wave plan budgets true-name-spirit sparingly; this is the one in Batch B). The unifying batch conceit: an apparatus with the full FORM of a court (summons, docket, decree, seal, gavel) whose SUBSTANCE is En'tashri's "unbroken column" — it convicts everything it tries and sentences the spirit to be chained into an eternal driven column. Procedurally perfect, substantively slavery. The Oathseal is the piece that presses the sentence into the condemned's true name and makes the link.

CANON ANCHOR (En'tashri / daemon-entashri.md, verified id) — En'tashri is a current-cohort Enti-orc slaver-patron; domains slave-chain / conquest-as-virtue / the unbroken column; his prayer is a captive-column "that arrives unbroken — no captive lost." I extended ONE canon fact coherently: the Enti dedicate captives to him by name, and the names they still hold do not release the captive's spirit freely to Celestia at death — En'tashri's apparatus claims those named spirits into a spirit-side column (slavery that does not end at death). This is BOUNDED: it claims only spirits whose names the Enti cult still holds/dedicates, NOT all Celestia spirits (which persist freely while remembered, per world-systems-invariants Death row). createdBy = MAKER (the daemon made the first seal-bearer), NOT the deferred daemon-lineage mechanic (no parent-daemon teaching child-daemon). The lore-complication (set-a-rule-then-invert): the column builds its keepers from its own kept; the heretic Enti who calls the taking cruelty mirrors En'tashri's canon ("anyone who calls it cruelty is a person who has never had to feed a tribe through a thin year").

CANON SAFETY — Deoric: the apparatus EXECUTES En'tashri's fixed binding-word (template-level Deoric, below the grammar gate); it does not compose novel commands, so it does not violate the knowledge-gate invariant (mortals/sub-daemon things cannot hold generative Deoric grammar; daemons alone do in Celestia). The Oathseal is NOT a daemon (no substrate/knowledge/worship ascension claim) — it is the daemon's made instrument. True-name death-strand consumed verbatim: a spirit persists only while its true name is held in a living mind; the Enti's living reckoners ARE that living mind, which is how the column keeps its links from ending. No claim about soul/shadow strands. No new daemon, no new geography (Celestia named via the plane; the "bench/seat" is prose-only).

DEDUP / WHAT IT IS NOT (the load-bearing checks — there is a name-strand cluster this must not collide with):
- creature-the-unsaying (W7, Celestia, CR14): ENDS spirits by erasing the name from living memory (void appetite). The Oathseal is its functional OPPOSITE — it never ends or erases; it KEEPS the name bound and legible forever. The comparison is kept here (the eater grants an ending; the seal denies it).
- creature-graywrit (Zylogmus/W9): files + HOLDS the names of the grid-dead in an inert archive ("a jailer, not a devourer"; custody/limbo). The Oathseal is ACTIVE — it does not shelve names; it writes a sentence onto the name and DRIVES the spirit in a column (compelled march, not inert custody). Kept Graywrit out of the body to avoid pulling the W9 registry register in; the distinction is here in notes. NOT in the Zylogmus archive register; this is judicial/sentence register.
- creature-wryledger (mis-files one name into wrongness) / creature-drovenomen (census-puppets the filed): the Oathseal neither corrupts a name's spelling nor puppets a census; it binds a SENTENCE for a specific condemnation.
- Distinct from element-bound haunts (galebound/cinderbound): not a strand-displacement remnant; a made instrument of a living daemon.

BANNED-BEAT (Batch B tally — this entry must NOT land on a banned beat): resolution is "quash-the-case / destroying-it-does-not-free-the-bound" — explicitly NOT futile-kill-clears-a-season (that beat is B2 Chaffdocket only), NOT disgorge-on-death (killing it releases ONLY the worn-out keeper, by design, not the held column — deliberately avoids the disgorge beat), NOT a rescue-clock (that is B5 Quillsummons), NOT corpse-seeds-next. The one residue-like passage ("What ending one does") is framed as what destruction does/does-not UNDO, not a generic carcass — it earns its place because it is findable, mechanically distinct, and a live lever (the procedural-defect trade in hook 1). The "not undead" disclaimer appears ONCE, mid-body, varied wording ("answers to none of the rites that settle the dead"), never the opener.

EDGE (one only, one direction; reverse computes): origin/createdBy → daemon-entashri. Verified present in compiled.json (name "En'tashri"). Reverse NOT authored on the daemon. Prose names En'tashri, the Enti, Celestia, the column, the prayer-current for readability/auto-link; no second edge.

CROSS-LINKS (Batch B process-web, named in prose): "the summons finds you" (Quillsummons), "the swarm tallies you" (Chaffdocket), "the crier reads the verdict" (Hollowdecree), the column is driven/kept by the bailiff (Stillgavel). The Oathseal seals; the others serve/mark/pronounce/enforce around it.

NAMING — "Oathseal" (modifier Oath + head -seal): a seal binds and closes a document; the binder seals the sentence onto the name; "oath" ties to En'tashri's binding-word domain. Head -seal: 0 prior creature `^name:` uses (the 75 grep hits were substring noise). Coined name grep-0. Claimed in naming-head-ledger under Wave 8 → Batch B. STATBLOCK: CR 9 controller, PB +4; bespoke (binder/compeller chassis); spell save DC 17 = 8+4+CHA5, spell attack +9 = 4+5; HP 142 ≈ 15d10+60 (CON 18, F=4·15=60); all saves/skills/passive computed by hand; validated to 0 statlint warnings.
