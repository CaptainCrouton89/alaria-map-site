---
id: "creature-bidestone"
name: "Bidestone"
entityType: creature
blurb: "A guardian-spirit bound in its own grave-marker that stands so long as its name is read true, and takes a mispronouncing tongue for a defiler's."
tags: ["creature", "spirit", "true-name", "grave-marker", "soldier"]
weight: minor
atmosphere: sacred
relations:
  - { rel: culture, kind: originatedIn, target: "1150", note: "set in the Tarni cairn-fields above the Spirit Gates of Tarn, where a dead warrior's true name is carved into the marker so the spirit can be kept and called" }
role: soldier
statblocks:
  - { id: bidestone-dnd5e, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A bidestone is a guardian-spirit the Tarni keep on purpose, bound into the grave-marker that carries its name. Where the lacuna and the skeinwane prey on the names of the dying, the Tarni do the opposite with their honoured dead. Above the Spirit Gates they carve a fallen warrior's true name deep into a cairn-stone, and the spirit, held by the carved name, bides there as a watchman over the field of the dead. So long as the name stands cut into the rock and is spoken true, the bidestone stands with it.

Read the carved name aloud and correctly and you are known for kin; the bidestone will not strike, and it may answer one thing asked of it, the way a posted sentry passes word. Get the name wrong, or set a chisel to the stone, and it takes you for a defiler come to unmake one of its dead, and it strikes with a will. It is no risen corpse, and turning the undead does nothing to it — the body crossed long ago, and only the name was ever held back. The danger runs both ways, though. A name read wrong too many times, or worn off the face of the marker, begins to fail the spirit it was holding, and a bidestone whose stone goes blank weakens toward nothing as the un-naming wears at it.

This is the seam the other haunts of the Gates can work open. A name a skeinwane peels off a Tarni cairn leaves the bidestone there unable to be satisfied, set to keep a marker that no longer answers to anyone living. And a bidestone whose name is finally lost does not cleanly end. It sinks into a cantrote, the last unfinished syllable of itself looping in the dark.

### Hooks

*The chiselled name.* A road crosses a Tarni cairn-field that can only be passed safely at night by naming each marker true as you go. Someone has gone ahead and deliberately cut one stone's carved name wrong, so that anyone reading the markers in good faith will misname that one and rouse its guardian. Whoever set the trap wanted the field's watchmen woken, and wanted it to look like the travelers' own mistake.

*The last who knew it.* A Tarni line needs a forebear's true name spoken at his cairn, and the last person who carried it died before he could pass it on. The bidestone there is thinning as the name goes unsaid, and the family has turned up a stranger who, by some old record, may yet be able to recover and speak it. They have a season at most before the guardian fades past saving.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — a guardian-spirit DELIBERATELY KEPT by the Tarni in its own grave-marker, role soldier, CR 2, minor weight. The inverse of the batch's predators: the Tarni hold a dead warrior's true name in carved stone ON PURPOSE so the spirit bides as a watchman. Read the name true = known for kin, may answer one thing; misname or deface = taken for a defiler, struck; name effaced / read wrong enough = the un-naming weakens it toward nothing.

LENGTH — minor: definitional opener + two tight paragraphs + a short cross-link beat + Hooks (2). NO residue/death-leaving section (forbidden at this weight). NOT UNDEAD rotated to one short clause mid-paragraph ("no risen corpse, and turning the undead does nothing to it"), NOT the opener.

DEDUP / WHAT IT IS NOT:
- vs creature-namespeakers: namespeakers LEARN true names to CONTROL the living; a bidestone GUARDS one carved name and is bound to its marker. Different relation to the name (guard one vs wield many).
- vs the batch's predators (lacuna/skeinwane): stated in the opener — they prey on names of the dying; the Tarni keep theirs on purpose. The bidestone is the kept-name counterpart.

CANON. Tarn (id 1150) and the Spirit Gates of the Grand Tolkarsus consumed as the setting: the Tarni cairn-fields above the Gates, a dead warrior's true name carved into the marker so the spirit can be kept and called. I assert nothing new about Tarni rites beyond the carved-name custom. Spirit (aberration) per the batch, kept in the world by the held name, not undead.

CROSS-LINKS (food-web): part of the Spirit Gates trio (skeinwane wears / lacuna eats / bidestone guards). RECIPROCAL with skeinwane — a name a skeinwane peels off a Tarni cairn leaves that grave's bidestone unable to be satisfied (authored on both files to match). DEGRADATION link to cantrote (#5) — a bidestone whose carved name is finally lost sinks into a cantrote (the last syllable looping), authored on both files.

RESOLUTION BEAT = NONE. No residue, no rescue-clock, no self-renewal.

EDGE (one only, one direction; reverse computes): culture/originatedIn → 1150 (Tarn). Target verified. Reverse not authored; lacuna / skeinwane / cantrote / Spirit Gates named in prose only.

NAME. "Bidestone" — coined: bide (to abide, to wait, to keep post) + stone (the carved grave-marker it is bound in). The -stone head is distinct from the batch's other heads and not retired/saturated. grep -ri clean before commit.

STATBLOCK: CR 2, PB +2; soldier chassis (holds a post). Bound to the Marker (30-ft tether, +2 AC / advantage on saves at the post — trait simplified per the spec's correction, base AC 15 left as the away-from-post value), Read True/Read False (the name-true vs name-false behavior and the un-naming weakening), Hold the Post reaction, Name a Defiler. No scholar attribution; hook quest-givers unnamed.
