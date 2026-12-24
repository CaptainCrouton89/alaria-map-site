---
id: "creature-litanarch"
name: "Litanarch"
entityType: creature
blurb: "A spirit that keeps itself from fading by reciting the true names of the dead. The haunts it rules depend on it to remember them."
tags: ["creature", "spirit", "death-strand", "true-name", "leader"]
weight: legendary
atmosphere: cursed
relations:
  - { rel: culture, kind: worships, target: "daemon-borraath", note: "keeps Borráath's lineage-register rite — the spoken name at the meal, the name handed on at a death — turned monstrous: it hoards the names of the dead to keep them, and itself, from being forgotten" }
role: leader
statblocks:
  - { id: litanarch-dnd5e, system: dnd5e, label: "Standard", cr: 14 }
review:
  aiWritten: false
  action: keep
---
A litanarch is a spirit that steals the names of the dead so that it will never be forgotten itself. The spirit is the third strand of a person, the one that carries the true name. At death it passes to Celestia and lasts only while someone remembers that name. Once nobody does, the spirit ends for good, and thousands of the unnamed dead have ended that way. The litanarch found a way around the rule. It holds the true names of dozens of the dead and recites them without pause, and as long as it keeps reciting, it cannot fade.

### The hoard

The litanarch can take a name only while a person is dying or newly dead, when the spirit has come loose but has not yet crossed to Celestia. It lifts the true name out and adds it to the litany. Even a written record of the name no longer helps. In almost every case the family forgets the dead person entirely and the litanarch alone remembers.

The spirits it holds are its captives. Each one goes on existing because the litanarch says its name, and if the litanarch leaves a name out, that spirit ends the same day. They depend entirely on the thing that took them, and nothing they do for it will ever earn their release.

### The court

The litanarch reigns in Shtaneres, a city of Breia that died in a single instant. The junction of the fire and air leylines tore loose, and the detonation went through the streets and killed thousands of people at once. It also tore the boundary between the living and the dead, so some of those spirits were caught partway through their crossing and stranded in the ruin. The litanarch outlasted everyone in the city.

The stranded spirits are its subjects now. They are lesser haunts who still wander the ruin, and they keep their shape only because the litanarch holds their names. It moves through the broken streets with this court behind it. If it were silenced, the whole court would end at once. The haunts know this, and it is the only reason they obey.

### The rite it keeps

The litany is a corrupted form of an old household rite. Before he became a daemon, Borráath taught families to speak their names at the shared meal and to hand a name down when someone died. In this way each house kept a register of its line. The litanarch is still devoted to that practice, but the register it keeps is filled with names stolen from other families.

### What killing it costs

The litanarch can be killed, and a clean killing blow ends it. Every name that it alone still held is forgotten in the same moment, and those spirits end permanently with it. Killing it does not free them, because nobody else is left to remember who they were.

A few of the court can be saved first, though it is slow work. Their living kin downriver never forgot them completely: a grandmother whose grandchildren still use her name now and then, a brother whose sister still grieves for him. If the party finds the family, gives them back the full name, and sees the dead person properly grieved, that spirit leaves the court and crosses on its own. The litanarch cannot reach it again. Once everyone whose kin still remember something of them has been reclaimed, killing the litanarch ends only the spirits who had no other hope of being remembered.

### Hooks

*The recitation on the death-day.* Every year on the same evening, a family in a downriver town hears a strange voice speak their dead grandmother's whole name and a long account of her deeds, more complete than any of them could give. The voice is the litanarch's, and it is bait. It wants the family to follow the recitation upriver to the dead city.

*The names won't keep.* A frontier town cannot remember its recent dead. Within a week of a burial, even the dead person's children have lost the name. The litanarch has begun reaching out past Shtaneres and drawing name-thieves to it, so that they will bring it fresh names, and the town sits at the edge of that reach. Whoever follows the thefts upriver finds that the court has begun to grow.

*The noble who would be kept.* A dying noble is less afraid of death than of being forgotten afterward, and he has worked out what the litanarch offers. He would rather be held forever as its subject than risk his spirit ending, so he means to bargain his way into the hoard. Two people have signed a contract hiring a crew to deal with him. One wants him stopped before he reaches the ruin and the other wants him delivered there, and the contract does not say which.

*The reclamation contract.* A Breia salvage company will pay well to clear whatever reigns in Shtaneres so the site can finally be worked. The company does not know that the killing blow will also end dozens of the old dead. Some of them are ancestors of its own crew, held in a court that none of the living can see.

<!-- author-notes -->
The family exception applies to partial memories of a few captives, not every surviving descendant. The junction has two leylines (shtaneres and breia), whatever caused the catastrophe.

GM answers (mysteries-must-have-answers):

CANON. Third strand consumed verbatim from world-systems-invariants.md / systems/first-death.md: soul→Astral, shadow→Malstaris, spirit (self + true name)→Celestia, the spirit lasting ONLY while the name is remembered somewhere, forgotten = permanently ended with no road left. The litanarch lives on the far side of that one rule. SPIRIT STRANDED MID-TRANSIT extends the specter "soul/shadow held mid-transit" precedent to the THIRD strand (same move the lacuna cluster runs); flagged as an extension, not a new mechanic. VIOLENT MASS DEATH WEARS THE BOUNDARY THIN reuses the lacuna's battlefield framing (thin places at deathbeds/battlefields/worn boundaries) — flagged as extension. Shtaneres (id 3677) is an EXISTING ruins entity: "an ancient city in Breia, built at the intersection of fire and air leylines... destroyed long ago... by magical catastrophe." I assert NOTHING new about the leyline mechanic beyond "the detonation killed the city in an instant" — consistent with the existing entity's fire/air-leyline catastrophe; I do not touch Hermelia's Spires / the fire-spine, which is a later structure risen from the ruins. Breia named for autolink, lore not restated.

DEDUP / WHAT IT IS NOT (stated in body, "Not the name-eater"):
- vs creature-lacuna: OPPOSITE operation on the SAME strand. Lacuna SUBTRACTS (eats a name so the dead END and the living go unrememberable); litanarch ACCUMULATES (hoards names so the dead PERSIST as owned subjects). Explicit cross-link: the two are mortal enemies — a lacuna near the hoard would eat the names the litanarch lives by. This makes the food-web tie load-bearing, not decorative.
- vs creature-the-unmade: the Unmade is a FIXED void-bound remnant lessening in place under Nilus negation; the litanarch is MOBILE, accumulates, and RULES. One clause of contrast.
- vs revenant: not addressed here (handled by grudgefast); the litanarch is a name-hoarder, not a wronged person kept by will.
NOT UNDEAD: aberration (spirit); rotated disclaimer is "Kept From Crossing" in the statblock and "no road runs beneath it" register, never the opener.

RESOLUTION BEAT = NONE (decisive-kill-with-a-cost), per batch tally (4×none + 1×disgorge). NO residue section, NO rescue-clock. The killing blow IS decisive; the cost is the moral lever (it erases the dozens it alone remembered). INVERSION (grounded, per lore-complication): a few of the court are still half-held by living kin downriver and CAN be reclaimed — named and grieved by that family — at which point they leave the court and cross on their own. Save those first; the blow then only releases the rest into a forgetting already theirs. This keeps the strand-loss honestly permanent while handing the GM a live moral choice.

EDGE (one only, one direction; reverse computes): culture/worships → daemon-borraath. Justification: Borráath = fatherhood/lineage/INHERITANCE OF NAME (the lineage register, the spoken name at the meal), a dead Golden Age daemon (~75kya). The litanarch keeps that devotion turned monstrous — the worship of the inherited name bent into a hoard of stolen ones. Authored worshipper-side; reverse computes; deliberately NOT createdBy (avoids the deferred daemon-spawning/lineage mechanic — the daemon is principle-in-prose and object of worship, never the litanarch's maker). NO second edge: Shtaneres/Breia stay prose-only autolinks. Target daemon-borraath verified to resolve.

NAME. "Litanarch" — coined: litany (the unceasing recitation of held names) + -arch (ruler of the court). The -arch head is distinct from the batch's other heads (-fast/-wane/-stone/-mote) and not a retired/saturated pattern. grep -ri "litanarch" across content/codex/ = clean before commit.

ROLE/STATBLOCK: role leader (Recite the Roll / Recite a Name buff its remembered court; The Court Heeds It; Sovereign's Rebuke); CR 14, PB +5; SRD chassis ~lich/archmage-tier solo with legendary + lair + regional effects. Toll a Name is the signature (Entered → name taken into the hoard on death). Hoard of Names trait carries the on-death "every name it alone held is forgotten" cost. No scholar attribution (approval-gated); hook quest-givers unnamed.

PROSE PASS. The reclamation hook said the killing blow erases "a dozen" of the dead; now "dozens," matching the opening paragraph and the statblock's Hoard of Names trait. The names-won't-keep hook now says outright that the "something" reaching past Shtaneres is the litanarch.
