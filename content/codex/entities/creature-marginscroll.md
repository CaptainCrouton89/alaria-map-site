---
id: "creature-marginscroll"
name: "Marginscroll"
entityType: creature
blurb: "A chitinous mite that hives in one roll and defends it like ranked infantry, shearing the fingers that try to turn the page."
tags: ["creature", "zylogmus", "swarm-vermin", "soldier"]
weight: minor
atmosphere: dangerous
role: soldier
statblocks:
  - { id: marginscroll-dnd5e, system: dnd5e, label: "Standard", cr: 2 }
relations:
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "endemic to the stacks; garrisons single rolls in the wet-ledger galleries" }
review:
  aiWritten: false
  action: keep
---
A marginscroll is a colony of armored mites that lives inside a single great roll of parchment and defends it. The mites are found in the stacks of Zylogmus Eternus, in the wet-ledger galleries where spilled ink pools, and they share those galleries with the ink-drinking swarms called [[creature-blotcreel|blotcreel]]. A colony hollows the core of its roll into galleries and chambers but leaves the outer skin of parchment intact, so the roll still looks whole on its shelf. Blotcreel spread from page to page. A marginscroll stays with its one roll and cannot be lured away from it.

### The garrison

The colony's soldier mites march the margins of the roll in ranked columns. If someone lifts the document or starts to turn it, the columns close on the hand and shear through it. A clerk who reaches into a colonized roll comes back short a finger or two. The mites do not chase him. Once he lets go and backs away, they return to patrolling the margins.

Most corridors burn a marginscroll roll the moment they find one and write off whatever was written on it. Some archive-factions have learned that the mites are cheaper than a posted guard, and quieter. When they want a document left unread, they seed a colony into it. A party that finds a colonized roll nobody has burned should suspect that someone put the mites there, and that the roll is worth reading.

### Hooks

*The roll they will not burn.* A corridor that torches every other infested document keeps one colonized roll behind a grille and feeds the mites. Someone there wants it protected by a guard that cannot be bargained with or tired out.

*Short a finger.* A scribe the party needs is missing two fingers and will not say what took them. It was a marginscroll. The roll is still on its shelf, looking undamaged, with the colony still patrolling it, and it is the only copy of the text the party came to read.

<!-- author-notes -->
GM answers / build log:

WHAT IT IS — Batch 4 creature #2, the soldier of the five-creature Zylogmus ink food web. Minor weight: definitional opener para + ONE header (`### the garrison`) + `### Hooks` (2 hooks). Section order deliberately different from the other four (single body section, no dedup header — dedup handled in one author-note line below at minor weight). House voice: definitional opening, burstiness, straight quotes, no boldface, no rule-of-three, sentence-case `###` headers, hooks as `*italic titles.*`.

ROLE = soldier (holds ground, does not pursue). Mechanically expressed as Garrison Discipline: fights only to hold its roll and the ground within 20 ft, advantage on saves vs being moved/frightened while within 10 ft of the roll. Soldier, not skirmisher (gallowstride) or minion (blotcreel).

LORE-COMPLICATION (set a rule, invert it, leave unresolved) — RULE: corridors exterminate marginscroll colonies by fire. INVERSION: archive-factions cultivate a colony as a living lock on a roll they want unread (cheaper than a guard). Grounded GM lever; left unresolved (both true at once).

FOOD-WEB CROSS-LINKS (named in prose) — marginscroll + blotcreel = the vermin base, sharing the wet-ledger galleries. Preyed on by the pryscribe (the thing that pries the garrison open — named in the pryscribe entry; referenced here as the predator of the colony). The quirelouse's blight kills it along with everything else (stated in the quirelouse entry, not restated here at minor length).

DEDUP / "what it is NOT" — vs the true-name cluster (graywrit/wryledger/drovenomen): the marginscroll does NOT file, alter, or erase names. It physically holds a document and maims the hands that reach for it. No name-mechanics, no spirit-strand, no undeath. Kept to this note + implied in body at minor weight (a full dedup header would over-build a minor entry).

NO RESIDUE — correctly skipped (it is vermin; leaves an ordinary carcass). NO banned beat (the blotcreel carries Batch 4's single allowed banned beat).

EDGE — culture/originatedIn → region-zylogmus-eternus (verified id; the brief's mandated region edge for endemic archive fauna; minor weight needs only the one). Reverse not authored.

NAME — "Marginscroll": margin (the patrolled edge of the roll) + scroll (the document it garrisons). Head -scroll: ledger-appended in both naming-head ledgers (Batch 4 block). Slug + name grep-clean.

STATBLOCK (marginscroll-dnd5e, CR 2, PB +2): swarm of Tiny beasts, AC 14, HP 44 (8d8+8), Shearing Mandibles +4 to hit / 4d6 slashing (half at ≤half HP), Garrison Discipline trait, Sever the Hand reaction. Statlint target: clean.
