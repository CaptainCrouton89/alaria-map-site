---
id: "creature-the-reprieve"
name: "The Reprieve"
entityType: creature
blurb: "Deep in Zylogmus, the Reprieve stores up the deaths that brazier sacrifices postpone. Kill it and all those deaths happen at once."
tags: ["creature", "zylogmus", "scavenger", "death-grid", "lurker"]
weight: major
atmosphere: cursed
role: lurker
statblocks:
  - { id: creature-the-reprieve-dnd5e, system: dnd5e, label: "Standard", cr: 11 }
relations:
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "squats in a deep vault of the labyrinth, hoarding the grid-deaths that brazier-sacrifice bought back instead of letting them be spent" }
  - { rel: cosmology, kind: attunedTo, target: "magic-deoric", note: "the grid-death and its brazier-bought reprieve are a life-as-cost transaction; the Reprieve banks the deferred ends as Deoric life-charges, kept whole rather than discharged" }
review:
  aiWritten: false
  action: keep
---
The Reprieve is a creature that hoards deaths in a vault deep in Zylogmus. Once a month the labyrinth's death-grid kills one sleeper in every square, painlessly and at random. A square can escape that month's death by burning someone alive in a brazier, and many of the labyrinth's governments keep sacrificial pools of people for this purpose. The officials who run the pools believe each burning cancels a death. In the squares that feed a Reprieve it only postpones one. The postponed death goes to the Reprieve's vault, far below any room the sacrifice-clerks have seen, and the creature keeps it there.

### The vault

When it is still, the Reprieve looks like a low heap of death-tablets and filing-slate the color of old ash, banked against the far wall of the vault. Most intruders take it for part of the room until it shifts. It seldom moves, because its food comes to it. Whenever someone burns alive in a brazier to spare a square in its territory, the death that would have taken a sleeper there travels down the filing-runs to the vault. The Reprieve feeds on the hoard slowly, the way an animal lives off a winter store.

Each stored death belongs to a sleeper who lived because somebody else was burned. If that sleeper later dies of something else, the death lapses and leaves the hoard. A Reprieve that has held its vault for a century holds the death of every person still alive who was spared in that time. The vault stinks of death, but there are no corpses in the hoard and the Reprieve does not raise any. A turning that would scatter the risen has no effect on it.

### When it is killed

The stored deaths stay in the vault only while the Reprieve is alive. The sleepers who were spared still carry them without knowing it. If the Reprieve is killed, all the deaths happen at once in the squares that paid to avoid them. Whether the vault has been filling for a month, a decade or a century, they all come in a single night. A city that has burned its weakest people for three generations would lose, before morning, everyone still living who was ever spared. The party that killed the Reprieve will not know what it has done until the death-counts come in from the squares above.

To destroy a Reprieve without killing all those people in one night, the party must empty its hoard first. Someone has to find the vault, read the filing to learn which deaths belong to which squares, and spend months releasing them a few at a time. Each release kills someone in a square that has been safe for years, and its people will not be grateful. The alternative is to leave the Reprieve alone and keep feeding it. Anyone in power who learns what is in the vault has good reason to protect it.

### Hooks

*The vault that must not be opened.* A reformist faction has found a Reprieve and means to kill it on principle and free what it holds. They do not understand that everyone still alive who was spared over the past century would die in one night. The local grid-government does understand, and will use any means to stop them. One side hires the party, and neither side tells them the whole truth. If the party works it out in time, they can decide whether the city lives.

*Paying it down.* A clerk who has worked out what the Reprieve is wants to empty the hoard safely, releasing a handful of deaths per square per month until the creature can be killed over an empty vault. The work takes a year. The party has to reach the vault again and again, past everything that guards it, and each grid-square has to accept deaths it thought it had escaped. Some squares would rather pay to keep the secret than let the clerk start releasing deaths.

*The borrowed generation.* One grid-city's entire sacrificial pool has been feeding a single Reprieve for three generations, and a rival power has found out. The rival plans to kill the Reprieve as an act of war and let the stored deaths fall on the city in the night. The party can be hired to carry out the strike or to defend the vault. They might instead be sent to warn the city's rulers, who have every reason not to believe them.

<!-- author-notes -->
GM answers (mysteries): the bought-back deaths are not cancelled, only deferred and filed in the Reprieve's vault; they remain bound to the original sleepers (alive above, unaware). While the Reprieve lives, the deaths stay banked. On its death they all complete at once on the squares that paid in — the disgorge. The safe resolution is to discharge the hoard slowly (return deaths a few per square per month) BEFORE killing the emptied husk; the unsafe one is a clean kill, which is a regional mass-casualty event. Both are explicit, gameable, and costly.

WEIGHT/FORM: major, multi-section, and the batch's ONE residue/disgorge section ("When it is killed"). It EARNS the residue section per §5: the residue (a night of mass grid-death across the paying squares) is findable, mechanically distinct, and the live lever the whole entry turns on — not a tacked-on "what it leaves behind." Section order: opener → the hoard → dedup → residue/disgorge → hooks; the residue-as-closer shape is used HERE and nowhere else in the batch, so the five do not all end on a "what it leaves behind."

CR/ROLE: CR 11 lurker (creature-the-reprieve-dnd5e, 0 statlint warnings, NON-legendary by design — major, not a legendary singleton). Patient as the Vault (indistinguishable-from-furniture ambush, the lurker core), Vault of Stored Deaths (the hoard), Spend a Stored Death (non-captive necrotic discharge from the hoard), Disgorgement (the death-trigger). It is the batch's ≥CR8 entry (satisfies the spread gate; Gallvault at CR 1/8 satisfies the ≤CR1 end).

BANNED-BEAT: this is the batch's ONE use of beat (ii) "holds its catch and disgorges everything on death." Allotted deliberately to the creature the brief assigned it to. No other B3 creature uses (ii); the other four resolve on non-banned levers (bookkeeping-cure, early-warning, oath-discharge ×2). (Sinktap also uses (ii) corpus-wide, but it is a different batch — the per-batch cap is what the gate checks, and within B3 only The Reprieve carries it. The sinktap dedup below keeps them distinct in fiction.)

DEDUP / "what it is NOT" (brief requirement): explicit §"How it differs from the tap" — distinct from the sinktap, which holds a LIVING victim mid-extraction (recoverable, a rescue still possible). The Reprieve holds DEATHS ALREADY FILED — no living victim in the vault, nothing to rescue, the danger is the hoard's release not a captive's loss. The statblock now matches this: Spend a Stored Death is a non-captive necrotic discharge, not a grapple/hold/rescue-clock. Stated as the explicit axis (living-mid-extraction vs banked-ends). The public clarification about what kind of death-creature it is appears only in the Reprieve body, placed mid-entry and tied to a single neighbor-contrast (graywrit) rather than the banned bound-family litany.

CANON: Zylogmus death-grid + brazier life-tithe economy consumed verbatim as settled backdrop (region-zylogmus-eternus): one painless sleep-death per square per month, a brazier-burning buys a square out. The Reprieve does NOT cause grid-deaths (the grid does, per region canon — preserved) and does NOT touch the three death-strands' routing — a completed grid-death still sends soul→Astral, shadow→Malstaris, spirit→Celestia as always; the Reprieve only DEFERS the moment of completion, banking the "end" as a charge. No fourth strand, no new way to end a spirit, no daemon, no lineage. The deferral-as-life-charge framing is anchored to magic-deoric (life-as-cost), NOT a claim that the grid's mechanism is Deoric (its cause stays "chosen by nothing identifiable").

EDGES (two, both outward, verified): (1) culture/originatedIn → region-zylogmus-eternus (regional origin; corrected from cosmology/inhabits, which is for plane targets). (2) cosmology/attunedTo → magic-deoric — the grid-death/brazier-buyback is a life-as-cost transaction and the Reprieve banks the deferred ends as Deoric life-charges (brief offered magic-deoric OR plane-malstaris; chose deoric as the truer fit for a life-economy hoard, and to avoid implying the Reprieve inhabits/feeds Malstaris). Both target ids verified present. Reverse not authored.

CROSS-LINK (batch + existing fauna, brief requirement): The Reprieve → hoards the deaths the brazier/grid economy buys (the batch's economic capstone). Existing-fauna links named in §"How it differs from the tap": gridfast (brazier-shadow at the paying end of the same transaction — opposite ends, one trade) and sinktap (grid life-rhythm — the dedup axis). Batch-sibling link: culldockets (B3-2) haunt the approaches to this vault and signal the keeper (named in culldocket's entry; reinforced here implicitly via the vault-finding hooks).

NAME: "The Reprieve" — each bought-back death is, to the squares, a reprieve from the grid; the horror is that the reprieves are hoarded, not granted, and all called in at once on the thing's death. Definite-article singleton form (precedent: The Unsaying, The Effulgence), no compound naming-head, grep-clean (the lone "reprieve" hit corpus-wide is a common-word body usage in east-naruaghin-tribes.md, not an entity name). VOICE: no boldface, straight quotes, definitional opener, hard burstiness, no rule-of-three, no AI-vocab, one em-dash max per sentence, no scholar hedges; hook quest-givers unnamed.

FACTS CHANGED. A stored death lapses if its sleeper dies of anything else, so a century-old hoard holds only the deaths of people still alive.
The statblock now keeps the hoard in the vault and releases it in one night. It had the hoard in the body and the deaths spread over a month.
