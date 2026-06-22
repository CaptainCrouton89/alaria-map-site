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
A marginscroll is a colony of armored mites that takes a single great roll and holds it the way a garrison holds a fort. It hollows the document's core into galleries and chambers, leaves the outer skin of parchment intact so the roll still looks whole on its shelf, and from that fortress it does the one thing it knows how to do: keep ground. Where a blotcreel swarm boils and spreads, the marginscroll stays put. It is the other half of the vermin base of the stacks, sharing the wet-ledger galleries with the blotcreel, but it will not be drawn off its roll. It stays, and gives way to nothing.

### the garrison

The soldier-caste marches the margins of the roll in ranked columns, and that drill is not decoration. Lift the document or start to turn it, and the columns close on your hand and shear. A clerk who reaches into a colonized roll comes back short a finger or two. The colony does not pursue him; it settles back to the margins, because the line is defended. Fire is the usual answer. Most corridors burn a marginscroll roll the moment they find one, document and all, and write off whatever the roll said.

But some archive-factions have learned that a mite garrison is cheaper than a posted guard, and quieter. They will seed a colony into a roll they want no one to read and let the vermin become the lock. So a sealed truth in the deep stacks may be guarded by the very thing every other corridor exterminates on sight — and the surest sign that a roll is worth reading is that something has been left living in it to maim whoever tries.

### Hooks

*The roll they will not burn.* A corridor that torches every infested document on principle keeps one colonized roll behind a grille and feeds it. Whatever that roll says, someone wants it defended by something that cannot be bargained with or tired out.

*Short a finger.* A scribe the party needs is missing two fingers and will not say to what. The roll that took them is still on its shelf, still whole to look at, still patrolled — and still the only copy of the thing the party came to read.

<!-- mechanics -->

See `content/codex/stats/marginscroll-dnd5e.yaml`.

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
