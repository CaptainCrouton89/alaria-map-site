---
id: "creature-hushseal"
name: "Hushseal"
entityType: creature
blurb: "An archive parasite that hunts paper-vermin and seals records shut with hardening wax, stranding everyone who needed to read them."
tags: ["creature", "zylogmus", "parasite", "controller"]
weight: standard
atmosphere: cursed
relations:
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "lives inside the record-hoards of the labyrinth as a parasite, farming the vermin the archives draw" }
  - { rel: cosmology, kind: attunedTo, target: "magic-languages", note: "it works the written form of an entry — sealing the word shut so nothing can read or change it; tongues is the medium it suffocates" }
role: controller
statblocks:
  - { id: hushseal-dnd5e, system: dnd5e, label: "Standard", cr: 6 }
review:
  aiWritten: false
  action: keep
---
A hushseal is a long, soft-shelled parasite that lives in the record-hoards of Zylogmus Eternus. It is drawn to the warmth of paper and to the vermin that paper attracts, and it treats an archive as its feeding-ground, driving off anything that would spoil the rolls. It protects a record by sealing it shut under hard wax. Vermin can't eat a sealed record, and the people who need it can't read it either.

### What it seals

The hushseal has a gland of wax that hardens in seconds. It lays the wax over anything it judges to be at risk, such as a line of text, a lock, or the gap under a door. Spat across an entry, the wax sets into a blank, glossy shell. The words are still there underneath, but nobody can read or revise them. Spat across a doorway or a passage, it closes the way like a stopper in a bottle.

Its bite leaves a film of wax in the victim's throat. Until the wax cracks loose, the victim can't shout for help or speak a spell. In a fight the hushseal bites the loudest intruders first and seals the exits behind the rest, cutting the room into closed-off pieces. It keeps going until the archive is quiet again.

### What it farms

The hushseal came to the archives for the [[creature-gnawroll|Gnawroll]], the swarms of paper-lice that breed in unsealed rolls. It hunts them through the stacks and devours swarms that have already lost half their strength. Where it can't catch them, it seals the rolls so they have nothing left to eat.

Many of these rolls belong to [[creature-vellum|Vellum]], the walking registry that keeps the labyrinth's accounts. The hushseal has no interest in the register except as a place to feed. It lives in the warm, crowded archive and eats the vermin that Vellum's loose paper draws, and more of the count becomes unreadable as it feeds. Only the [[creature-dregtally|Dregtally]] steals from it, trailing behind to pick over the vermin-husks and sealed scraps it leaves.

### The stranded

Every month one person chosen at random in each grid-square dies in their sleep. Burning someone alive in a brazier can spare the square. In Vellum's stretch of the maze the wardens arrange a burning only for a square with enough names on the register. A tellchart can still tell who is enrolled. The wax can cover the only copy the warden has of which square a family lives in, or the only record of an oath. The people who depend on that document usually find out too late that it is now a blank shell of wax.

Killing the hushseal does not open anything it has already sealed. The wax has set, and it stays set after the creature is dead. The surest remedy is to go to Vellum, the registrar, and have the entry issued again. Failing that, the wax can be chipped loose by force. A party that catches the hushseal still at work can also interrupt it before it covers the line they came for. All of this takes time, and the monthly deaths come on schedule regardless.

The hushseal works only on physical things: writing, doors and throats. It has no hold on anyone's spirit or true name. The [[creature-graywrit|Graywrit]] can take a person's true name at the moment the grid kills them and keep their spirit on file.

### Hooks

*The proof under the wax.* In Vellum's stretch of the maze, a brazier-warden cannot find the entry for a family of four. Without them their square has fewer than forty names, and the warden will not arrange a burning for it, so the grid will take someone there this month. The entry exists. It is in the archive under a hushseal's wax, and has been unreadable since the night the creature came through. The party has until the monthly culling to chip the original loose intact or get Vellum to re-issue the entry, and the hushseal is still nesting somewhere in the stacks between them and the rolls.

*Sealed in.* A delving crew shelters in a record-vault, and a hushseal seals the only door behind them. It seals the narrow gaps between the shelves to split up the crew, then bites anyone who calls for help. The crew has to decide whether to break the seal on the door while the hushseal attacks or kill it first. The longer the fight runs, the more of the archive is sealed shut around them.

*The censor's patron.* A magistrate has worked out that a hushseal can be steered toward particular shelves with the right bait. He has been quietly setting it on the records of his rivals, and every inconvenient deed and debt ends up sealed blank, untraceable, "lost to vermin." Proving it means catching the hushseal in the act over a specific entry. The magistrate would much rather the party's own paperwork got sealed first.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CANON. Batch-1 censor, CR6 controller, standard weight, Zylogmus Eternus. An archive-dwelling parasite (aberration) that hunts the record-eating swarms and "protects" records by sealing them shut with instant-hardening wax — safe from vermin AND unusable by the living. attunedTo magic-languages: it works the written FORM of an entry (sealing the word so nothing reads or changes it); the element of tongues is the medium it suffocates (magic-languages.md). originatedIn region-zylogmus-eternus: a parasite native to the labyrinth's record-hoards. The death-grid / brazier-credit economy is settled region canon — the hushseal does not touch the grid's cause; it only seals the PAPER that the brazier-credit accounting runs on (a grid-protection proof going dark is a paperwork failure, not a new grid mechanic).

REASON IT EXISTS HERE. It is the predator on the batch's swarm-vermin (Gnawroll) and a parasite on the hub (Vellum), turning "protection" into a hazard: the controller whose every defensive act strands a living person who needed the record. Controller role: it shapes the battlefield (seals exits, films throats / silences, restrains with wax) rather than out-damaging.

DEDUP / "WHAT IT IS NOT" (in-body, end of §"The stranded"; required): vs creature-graywrit — the Graywrit hoards the true names of the grid-DEAD, a spirit-strand claim (locks souls un-raiseable/un-mournable); the Hushseal claims NO spirit and NO name, working only the physical written form (text, doors, airways) of the LIVING's records. Different strand entirely (paper vs spirit). NO memory-sealing claimed (that is lacuna / the-unsaying turf, scout §2) — explicitly physical records/doors/throats only. No not-undead disclaimer here (Vellum carries the batch's one; per rule).

INTRA-BATCH CROSS-LINK (required map): hunts/eats Gnawroll (its prey — §"What it farms"); parasite on Vellum's archive (farms the vermin Vellum's loose paper draws, seals as side effect — §"What it farms"); robbed by Dregtally (scavenges its kills/sealed scraps — §"What it farms"). The institutional recourse (re-issue through Vellum) cross-links the resolution back to the hub.

RESOLUTION BEAT = NON-BANNED (institutional, NOT disgorge-on-death). §"The stranded": a seal PERSISTS after the hushseal dies (killing it does not auto-unseal — deliberately NOT beat ii). Recourse = chip the wax (main force), re-issue the entry through Vellum (the primary, institutional lever — cross-link to the hub), or interrupt the hushseal mid-seal before it sets over the entry you need. Deliberately NOT framed as a rescue-clock/kill-clock (not beat iii): the hooks give time pressure from the GRID (the monthly culling), not from the creature's metabolism. NO residue section (per batch rule: the seal IS the lever and lives in §"The stranded" as the cost, not a dedicated residue section; an ordinary corpse otherwise).

CANON SAFETY. No new death-strand; no name/spirit claim (explicitly disclaimed vs graywrit). No grid cause asserted. No daemon invented. No named NPC (family, crew, magistrate in hooks are unnamed). Type aberration (a parasite of the labyrinth's archives), not undead — distinct from graywrit's spirit framing and off the turning register.

EDGES (two, one direction each): culture/originatedIn → region-zylogmus-eternus (verified region) + cosmology/attunedTo → magic-languages (verified). Both confirmed on disk; neither reverse authored; neither target edited. Two-edge load justified: home (where it parasitizes) + the magic it works in (tongues/the written word it suffocates) are both load-bearing.

NAME. "Hushseal" — head -seal (locked in both naming-head ledgers under Wave 9; grep-clean across entities/stats; -seal not on retired/at-2 lists and not among the taken record-heads -writ/-nomen/-ledger/-cipher/-quench/-tap/-stride). "Hush" = the silencing/quieting it does; "seal" = the wax and the closing. VOICE: definitional opener ("protects them by killing what they are for" — the inversion), straight quotes, no boldface, no rule-of-three, burstiness, hooks as italic titles, quest-givers unnamed. Section order distinct (seals → farms → stranded+dedup → hooks; no residue).

ROLE/STATBLOCK: controller. hushseal-dnd5e CR6 (PB+3), computed by hand, statlint-clean target. Wax Gland (the persistent-seal mechanic, ties to §"The stranded") + Archive Parasite. Sealing Bite (silences — controller) + Spit Wax (restrain/seal exits — controller) + Cull the Roll bonus (devours a bloodied Gnawroll swarm, heals — ties to §"What it farms"). DCs 15 = 8+PB3+wis4.

PROSE PASS. The in-body contrast paragraph with creature-graywrit was cut to a short pointer at the end of §"The stranded"; the full dedup reasoning is the DEDUP note above.

PROSE PASS. The grid may kill one member of the family in the first hook, not the whole family (region-zylogmus-eternus). The Graywrit files a spirit when the grid kills someone; their family can still remember their name (creature-graywrit). Killing a hushseal leaves the door sealed, as in The stranded.

FACT CHANGED. A sacrifice counts whether or not it is on record, but Vellum's wardens burn only for squares with at least forty names on the register (creature-vellum).
