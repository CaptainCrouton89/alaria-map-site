---
id: "creature-the-foxing"
name: "The Foxing"
entityType: creature
blurb: "A swarm-blight that browns and devours archives from across a street; killed, it disgorges everything it swallowed — debts, deeds, and secrets — in a sodden flood."
tags: ["creature", "swarm", "vermin", "blight", "artillery", "ruins"]
weight: major
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "an archive-blight that bred in the labyrinth's record-warrens and was carried out in shipped crates; now it strips surface archives wholesale" }
role: artillery
statblocks:
  - { id: the-foxing-dnd5e, system: dnd5e, label: "Standard", cr: 10 }
review:
  aiWritten: false
  action: keep
---
Foxing is the binder's word for the rust-brown freckling that creeps across old paper as it ages, and folk gave the name to the swarm because the brown spots arrive first — a page blooms with them overnight, and a day later it goes to lace. The thing itself is a drifting colony of paper-mites too small to see one at a time, a low brown haze that smells of vinegar and wet leather. It exhales on the archive. Stand a records-house in its path and the shelves brown from the outside in.

### The blight at range

What makes the Foxing a civic disaster rather than a pest is that it works at distance. A colony settled in a courtyard will strip the parchment off a clerk's desk through an open window across the street, sloughing a corrosive ash-spore that carries on the air and settles on anything dry and written. It does not need to reach the stacks. It needs only to sit downwind of them for a few days, and the muster-rolls, the deeds, the tax registers all freckle and fail together while the swarm itself hangs in the open square, untouchable, a haze you cannot meaningfully stab.

When cornered it spits — a wet gob of the same spore, flung the length of a hall, enough to ruin a satchel of scrolls and the hand that holds them. A wizard's spellbook browns as fast as a grocer's accounts. The swarm does not care which.

### What the towns do

A town that understands what is happening does the only thing that works, which is to deny the Foxing its meal before the Foxing takes it on its own terms. They burn the archive themselves. A controlled fire in the records-house, the whole civic memory of a place fed to it on purpose, is cheaper than watching the swarm eat the town's proof of who owns what and who owes whom, one freckle at a time, over a season. So the Foxing's wake is a string of settlements that have voluntarily forgotten themselves — deeds gone, debts gone, the line between citizen and stranger gone with the registers that drew it.

That is where it touches the quieter pathology a Scriveon works. A Scriveon survives by hiding inside a town's own records, ruling through forged debts that the town's lawful enforcers collect; its whole life depends on those ledgers staying intact and trusted. A town that burns its archive to starve the Foxing burns the Scriveon's hiding place with it, but it also burns the honest records that would have shown which entries were forged. If the one page the parasite lives on survives the fire, it moves on to other books. The gross swarm and the subtle parasite are the same sickness at two scales — records that got loose from the labyrinth and turned on the people who kept them — and the loud one keeps driving the quiet one out of its hiding place.

### What spills out

A killed Foxing is not a clean corpse. The swarm packs everything it strips into its collective gut, and when it finally drops it bursts and disgorges the season's hoard in one sodden heave — a reeking mat of half-digested paper, pulped and layered, much of it still legible to anyone patient enough to peel it apart and dry it on a line. Whatever it ate is in there. The deed a family thought burned. A merchant's true accounts. The letter someone paid to have eaten.

And if the colony fed in a town a Scriveon had worked, the forgeries come up with the rest — the parasite's manufactured debts and struck names, lifted out of context and laid bare beside a merchant's private books, which the parasite never reached. A patient investigator standing over a fresh kill, sorting the flood, can compare the two and see exactly which entries lied. The swarm has no opinion about any of it. It simply could not finish digesting before someone finished it.

*The wet archive.* A party that drops a Foxing inherits its stomach. Everything within a few weeks' eating in that district is in the disgorged mat — and so is the question of who wants it back, and who would rather it had stayed eaten.

*The deliberate famine.* A town council is days from torching its own records to outlast an approaching colony. The party can let them, kill the swarm first, or discover that someone on the council wants the fire for reasons that have nothing to do with the blight.

<!-- author-notes -->
GM answers / authoring record:

WHAT IT IS / ROLE. B4 of Batch 6 (exported bureaucratic hazards), CR 10 artillery, swarm-vermin niche, major weight. It is the loud, settlement-scale, ranged face of the record-pathology: an actual blight-swarm, not a record-spirit. Artillery role is literal — Foxing trait (ruin-at-range by dwelling) + Blight-Spit (ranged attack) + Choking Bloom (recharge AoE); it wins by sitting out of reach and stripping archives from across a street, not by closing. Damage-resistant, condition-immune swarm so it cannot simply be grappled or feared off the square.

BANNED BEAT — THIS IS THE BATCH'S ONE USE. It carries beat (ii) holds-catch / disgorges-on-death, by design (Crop-Gorged trait + the "What spills out" section). The batch contract permits AT MOST ONE creature on each banned beat and this is B4's assignment; no other B6 creature disgorges. The beat is made a LIVE GM LEVER, not a flavor footnote: the disgorged mat is findable, mechanically distinct loot-and-secrets (the "wet archive" hook), and ties into the cross-link below.

RESIDUE — THIS IS THE BATCH'S ONE RESIDUE SECTION. "What spills out" is the only "what it leaves behind" section in Batch 6 (B1/B2/B3/B5 deliberately skip it per anti-convergence default). It earns the section because the residue is BOTH mechanically distinct (a legible half-digested hoard, not an ordinary corpse) AND a live lever (recoverable records, exposed Scriveon forgeries, the who-wants-it-back question). The Crop-Gorged statblock trait and the prose section are the same fact; not double-paid.

CROSS-LINK (B3 Scriveon). Required by the cross-link map. Two directions, both in "What the towns do" / "What spills out": (a) a town burning its archive to starve the Foxing destroys Scriveon's hiding place and forces it to move/improvise; (b) Scriveon-forged records swallowed by the Foxing spill out in the disgorge beside a merchant's private books that the Scriveon never reached, so an investigator can compare them and see which entries lied. The originals can't be in there, because a Scriveon rewrites the document itself. Framed as the same record-pathology at two scales (gross/ranged vs subtle/parasitic). Scriveon is a sibling-batch creature authored in parallel — referenced generically in prose ("a Scriveon"), NOT via edge, since cross-batch entity ids may not exist at my build time and a dangling edge target lints. Connective tissue rides the shared Zylogmus origin.

NO "NOT UNDEAD" DISCLAIMER. Correct and intentional — it is vermin, plainly an animal-swarm, so the not-undead disclaimer does not apply and is omitted (the contract rotates that disclaimer only for things a reader might mistake for undead; a paper-mite cloud is not one).

VOICE / ANTI-CONVERGENCE. Definitional folk-name opener: the etymology ("foxing" = the real archival term for rust-brown age-stains) is the first sentence, no warm-up. No boldface; straight quotes only; hooks as *italic titles* pointing to GM levers. Section order (blight-at-range → what-towns-do → what-spills-out → hooks) is distinct from siblings: B3 leads with dedup placed early, B5 leads with enrollment; B4 leads with the ranged mechanic and ends on the residue+hooks. Closer is the disgorge-section's flat "it simply could not finish digesting" + two hooks, not a triad. Burstiness varied deliberately (short "It does not need to reach the stacks." against long civic sentences). No rule-of-three, no AI-vocab.

EDGE. One outward edge (culture/originatedIn → region-zylogmus-eternus), verified present (entityType region; grep-confirmed id). Reverse computes at build; region file not edited. No daemon edge — honors no-new-daemon / daemon-lineage-defer; nothing in the concept needs a daemon.

CANON SAFETY. No claim on the three-strand death, the death-grid, braziers, true-names, or spirit-strands — it is a beast/blight and touches none of the metaphysical machinery (deliberately distinct from the record-HORRORS of the batch, which it leaves to Scriveon). The Zylogmus origin is the export-vector premise shared by all five B6 creatures: the labyrinth's records (and here, the vermin that bred in its record-warrens) got out in shipped crates.

DEDUP. No "what it is NOT" body paragraph required at this weight for this niche — there is no other archive-eating SWARM in the corpus (Dustkeep is a single Tiny scavenger that eats paper as food, not a Huge ranged swarm; the distinction is scale, range, and the artillery/AoE kit). The within-batch confusion risk is with Scriveon, and that is handled affirmatively by the cross-link (same pathology, explicitly contrasted: gross/ranged/animal vs subtle/parasitic/record-spirit) rather than a separate negation paragraph.

NAME. "The Foxing" — definite-article folk name (non-compound, no head; brief permits "The X" for B4). Locked in both naming-head ledgers under Wave 9 / Batch 6 (line present pre-write). grep across content/codex/entities + stats: the only "foxing" hits are sibling author-notes referencing THIS creature (bedlam, the-quorum, dustkeep) — no real collision; slug creature-the-foxing is corpus-0.

STATBLOCK. the-foxing-dnd5e, CR 10 (PB +4, XP 5900). SRD analog: swarm chassis (swarm traits + swarm condition-immunity set) scaled up to Huge/CR 10 with a ranged kit. Hand-verified vs README: PB +4 (CR 9–12); HP 136 = 16·5.5 + 48; flat 48 = conMod(+3)·16; perception 6 = wis(+2)+PB4; passivePerception 16 = 10+6; save DC 15 = 8+PB4+con(+3); attacks +7 = dex(+3)+PB4; 4d6=14, 2d6=7, 5d6=17, 6d6=21. Blight-Spit written as the single clean line per the roadmap NOTE. Statlint --strict target 0 for this block.
