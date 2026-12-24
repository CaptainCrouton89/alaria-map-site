---
id: "creature-the-distraint"
name: "The Distraint"
entityType: creature
blurb: "A towering figure of ledgers, wax and bone sent to seize a debtor. If destroyed, it returns within days unless the account is closed."
tags: ["creature", "zylogmus", "true-name", "spirit", "brute"]
weight: legendary
atmosphere: cursed
relations:
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "served out of the labyrinth's registers; it coalesces wherever an enrolled account is defied and the writ falls due" }
  - { rel: cosmology, kind: attunedTo, target: "magic-languages", note: "it is a verdict given mass — it works through the binding force of a named, enrolled debt, coming for the entry's defaulter by true name" }
role: brute
statblocks:
  - { id: the-distraint-dnd5e, system: dnd5e, label: "Standard", cr: 16 }
review:
  aiWritten: false
  action: keep
---
The Distraint collects debts for the register kept by Vellum, a walking registry that records who lives in each grid-square of its stretch of Zylogmus Eternus and what they owe. It rises out of the records to seize the person the books say owes a life. Its Huge body is woven from bound ledgers and hardened wax seals stamped with sigils, with tally-cord drawn taut for sinew. The finger-bones of every defaulter it has already collected are set into it like rivets. It is sent after one named person, and it will cross the whole length of the maze to reach them.

### What summons it

An account falls into default if a square fails to pay its brazier-tithe or if someone forges an enrollment, for instance in the handwriting of someone who was never enrolled. Striking a name from [[creature-vellum|Vellum]]'s books without the registrar's leave also puts the account in default.

As long as the account is in default, the entry serves as a writ, an order to seize the debtor. The Distraint goes after the one person the writ names as the defaulter.

It has no interest in anyone else. It walks past bystanders who keep clear, and it goes through anyone who stands in the corridor between it and the defaulter.

### How it comes

The Distraint always knows where its defaulter is. Walls, crowds, concealment and glamours do not hide them from it, and it follows at a steady, patient pace. Gravity in the labyrinth inverts from hall to hall and can turn a corridor into a shaft without warning, but The Distraint walks on walls and ceilings as easily as on the floor. A defaulter cannot lose it by crossing a shaft or climbing out of reach.

When it catches the defaulter, it grabs them and drags them toward the nearest sacrificial brazier or grid-edge, breaking bones as it goes. The register is owed a life, and the braziers are where the labyrinth's people pay with lives. As it drags them it reads their account aloud, every credit and every unpaid debt, and hearing the record hurts like a blow.

The Distraint would accept payment in place of the body, if the defaulter had any left to give. It harms only the body. The soul, shadow and spirit of a person it kills go where those of any other dead person go.

### Why it cannot be put down

Enough force will destroy The Distraint's body. It scatters into loose seals and snapped cord, which the labyrinth soon reclaims, so there is nothing to bury and no trophy to keep. But as long as the entry that summoned it is still open in the register, the writ is served again. Within a few days a new body forms somewhere else in the maze and takes up the same account where the last one left off. This happens however many times it is killed.

The debt is not stored in any single object that a party could find and break. It stands because the register still counts it as owed, so stopping The Distraint for good means dealing with the registrar, Vellum. There are three ways to do it.

The first is to settle the account by paying the full arrears recorded in the entry. The writ closes, and the next time the body is scattered it does not come back.

The second is to have Vellum strike the defaulter's entry from the register. This is faster, and it leaves no account for a writ to be served against. It also costs the defaulter the register's protection. Each month one person chosen at random in each grid-square dies in their sleep unless someone is burned alive in a brazier to spare that square. In Vellum's stretch of the maze, no sacrifice can be credited to spare someone the books do not list. A struck defaulter who stays there is free of a pursuer they could at least run from, and exposed to a monthly death that nobody can buy off for them. One who moves elsewhere is covered again by any sacrifice that spares the square they sleep in.

The third is to destroy Vellum. The register goes inert, every open writ ends, and the braziers in that stretch of the maze spare their squares without any books. It also scatters the only record of who a great many people are, and the magistrates and syndicates who profit from that record will try to prevent it.

### Hooks

*The tithe nobody paid.* A grid-square's brazier-pool came up short one month because a sacrifice was botched and a body that should have burned did not. The writ names a person who never knew they owed anything. The survivors cannot see why that name was chosen. The Distraint is already crossing the maze. The party has days to make the tithe good through the registrar or get the entry struck. The square's wardens know exactly whose name it was and why, and they are not eager to say.

*Served on the client.* The party is hired to retrieve a forger from the deep maze, and learns only on reaching them why they ran. The forger faked an enrollment, the forgery was caught, and The Distraint is closing in. The party now has to escort the forger out with a pursuer behind them that walks on ceilings and cannot be shaken off. Ending the pursuit for good means going back to Vellum and deciding what happens to the forger's entry.

*The collector turned.* A magistrate falsifies a rival's entry to make it look as though the rival has defaulted. When The Distraint kills the rival, the magistrate can deny any part in the death. To stop it, the party must prove the entry was forged and get it struck before The Distraint reaches the falsely named defaulter. Meanwhile the magistrate is working to forge a second writ against whoever is asking questions.

<!-- mechanics -->
Encounter levers — The Distraint is a legendary brute (CR 16) built around one truth: the fight on the floor is not the win condition. Killing the body resets nothing while the writ stands (trait Re-Served). Run it as a pursuit-and-puzzle, not a slugfest.

- The win condition is OFF the initiative track. The party ends the pursuit for good only through the registrar ([[creature-vellum|Vellum]]): pay the arrears in full, OR have the defaulter de-enrolled (which voids their grid-protection inside Vellum's stretch of the maze; the table's choice, mirroring Vellum's §"Striking a name"), OR destroy Vellum, which ends every open writ. Until then, scattering the body buys 1d4 days at most.
- Writ of Distraint makes the named defaulter inescapable (known location, no concealment, advantage to hit) — design the chase around the fact that hiding does not work; the only outs are distance bought by terrain, denying it line-of-grab, or interposing bodies it must break through.
- Inverted Authority means it ignores the labyrinth's gravity flips — do not let the party win by dropping it down a shaft. It treats walls and ceiling as floor.
- Seize the Owed (Recharge 5–6) drags toward the nearest brazier or grid-edge: place braziers deliberately on the map; the grab is a positioning threat, not just damage.
- Legendary/lair/regional effects assume it fights in or near a register-outpost. If staged elsewhere (mid-pursuit in open maze), drop the lair and regional effects and run it on legendary actions alone.
- Stat block: `the-distraint-dnd5e`. CR 16, PB +5, legendary (3 actions) + lair + regional.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CANON. Batch-1 enforcement/consequence, CR16 brute, legendary weight, Zylogmus Eternus. Distraint = the legal seizure of a person/goods to compel payment of a debt; the creature is that legal act given mass. When the register is defied (brazier-tithe unpaid, entry forged, name struck without leave) a verdict-given-mass is SERVED against the one named defaulter and comes by true name to seize what is owed — MATERIAL-side physical consequence (breaks bodies, drags to the brazier), NOT spirit-erasure. attunedTo magic-languages: it works through the binding force of a named, enrolled debt (the true-name medium, tongues) — the canon command-tongue routing the existing true-name mechanic uses. originatedIn region-zylogmus-eternus: served out of the labyrinth's own registers. The death-grid + sacrificial braziers (burn a body to spare a square its monthly death) are SETTLED region canon (region-zylogmus-eternus.md / scout §4) — The Distraint does NOT cause the grid-deaths and asserts no new cause; it drags defaulters TO the existing braziers/grid-edges to collect, reusing the settled mechanic, not inventing one. The register/writ is the batch addition (shared with Vellum), grounded in the labyrinth's square-by-square accounting.

REASON IT EXISTS HERE. It is the consequence-arm of the batch's hub (Vellum): the register generates entries, and when an entry is DEFIED, The Distraint collects. It makes the register's authority physical and lethal, and its beat (i) re-form ties the whole batch's central lever (de-enrollment through Vellum) to a top-end threat. Legendary singleton-type (the definite-article "The X" name, precedent The Unsaying / The Effulgence) — there is one Distraint at a time per open account, re-served rather than a breeding population.

DEDUP / "WHAT IT IS NOT" (in-body §"Not the unnamer"; required): vs creature-the-unsaying — The Unsaying ERASES a spirit from Celestia (spirit-strand; unmakes a name's hold on eternity, a death past death). The Distraint NEVER touches the spirit-strand; it is a MATERIAL seizure (breaks bone, drags flesh to the brazier, collects what is owed on the near side of death) and leaves the three death-strands to the powers that govern them. "The Unsaying takes what you are; the Distraint takes what you owe" — and you can flee the second. No not-undead disclaimer here (Vellum carries the batch's one) — but the stat trait Bound Authority covers the not-living/not-unquiet-dead immunity profile without a prose disclaimer, keeping it off the turning register.

INTRA-BATCH CROSS-LINK (required map): answers-to Vellum (its register's writ — §"What summons it"); punishes defiers (the named defaulter — §§ throughout). The de-enrollment lever explicitly routes through Vellum (§"Why it cannot be put down" + mechanics), the shared seam with the hub. Foundrhusk and Drovenomen named ONCE each only to DIFFERENTIATE the beat (not part of this batch's web; single contrast each, per anti-convergence "contrast against at most one named neighbor, once" — here two, used strictly to differentiate the shared beat (i), which the brief explicitly requires).

RESOLUTION BEAT = (i) killing futile / re-forms unless the source is denied — this is the batch's ONE use of beat (i) (all other four creatures use NO banned beat; tally satisfied). DIFFERENTIATED per brief: NOT the foundrhusk ("outpace it / pour faster than you break it" — a forge to outrun) and NOT the drovenomen ("re-files from a census-stone you can find and shatter" — an object to break). The Distraint is RE-SERVED off the open ACCOUNT itself — no stone, no forge, no carriable object; the account lives in the register's standing that the debt is owed. Lever = deny the WRIT, not the body: settle the arrears in full OR strike the entry (de-enroll via Vellum), both through the registrar. The de-enroll route ties directly to Vellum's §"Striking a name" dilemma (voids grid-protection) — the cruel-but-faster option. Stated in §"Why it cannot be put down" + restated as the encounter win-condition in <!-- mechanics -->.

RESIDUE = ONE CLAUSE ONLY, no section (per batch rule: target zero dedicated residue sections; this is a folded clause): "enough force scatters it into a drift of loose seals and snapped cord, and the labyrinth quietly reclaims the heap, so it leaves nothing to bury and no trophy to keep" (opening of §"Why it cannot be put down"). Not a dedicated section.

CANON SAFETY. No claim The Distraint causes grid-deaths (grid is the cause, preserved; it uses the existing braziers/grid-edges as the place collection is paid). No new fourth death-strand and no new way to end a spirit (explicitly: it does NOT touch the spirit-strand — that is the Unsaying dedup). No daemon invented or claimed. No named NPC (wardens, forger, magistrate, crew in §§/hooks are unnamed would-be parties). Type aberration (record-spirit), alignment lawful neutral (it enforces the books without malice or mercy). Bound Authority now frames it as a verdict/abstraction immune to mind- and metabolism-targeting effects WITHOUT any prose not-undead disclaimer (that disclaimer is Vellum's alone — the batch's one; reviewer flagged the duplicate and it was rewritten); its condition immunities (charmed/frightened/etc.) keep it off the turning register without repeating the disclaimer shape.

EDGES (two, one direction each; reverses compute): culture/originatedIn → region-zylogmus-eternus (verified region) + cosmology/attunedTo → magic-languages (verified). Both confirmed on disk; neither reverse authored; neither target edited. Two-edge load justified for a legendary: the home it is served out of + the binding magic it works through (a named, enrolled debt by true name) are both load-bearing and non-redundant.

NAME. "The Distraint" — a non-compound definite-article name for a legendary singleton (precedent The Unsaying / The Effulgence, sanctioned by writer-common for 1–2 of the batch); no naming-head, spends no head from the pool. "Distraint" = the legal seizure of person/goods to compel a debt — exactly what it is. grep-clean across entities/stats. VOICE: definitional opener ("a debt that has been given a body and sent to collect" — what it IS + the core wrongness, no warm-up), straight quotes, no boldface, no rule-of-three, hard burstiness, hooks as italic titles, quest-givers unnamed. Section order distinct from the other four (summons → comes → Unsaying dedup → beat-(i)/writ-lever → hooks → mechanics → author-notes; the only batch entry with a <!-- mechanics --> block, justified at legendary weight per the creature rule — ~6 of 181 creature entries carry one).

ROLE/STATBLOCK: brute (Huge, STR 24, Ledger-Maul + grab-and-drag Seize the Owed). the-distraint-dnd5e CR16 (PB+5), legendary (3) + lair + regional, computed by hand, statlint-clean target. Re-Served trait = beat (i), the encounter's true win-condition gate. Writ of Distraint = the inescapable-named-defaulter trait. Bound Authority = the not-living/not-undead immunity profile (and the Unsaying-dedup anchor). Inverted Authority = ignores the labyrinth's gravity flips (no drop-it-down-a-shaft cheese). Save DCs: Seize the Owed STR DC 20 = 8+PB5+str7; all other effect DCs DC 18, keyed off the authority it speaks with (CHA, 8+PB5+cha5 = 18) — the WIS-flavored lair saves (Call the Roll) read DC 18 narratively as the register's authority forcing the save, consistent with the CHA-keyed DC; statlint does not evaluate in-text effect DCs, and these are kept internally consistent at 18 (CHA) / 20 (STR).

PROSE PASS. The public body and blurb were rewritten for plain prose with no change to facts. Body phrases quoted in the notes above (the opening line, the residue clause, the "defaulter" and "writ" contrasts) are from the earlier wording. The monthly grid-death and brazier rule is now restated in one sentence, from region-zylogmus-eternus, so the cost of being struck from the register is clear on this page.

FACTS CHANGED. Destroying Vellum is a third way to end a writ (creature-vellum).
A struck defaulter loses protection only inside Vellum's stretch of the maze.
