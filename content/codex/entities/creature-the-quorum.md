---
id: "creature-the-quorum"
name: "The Quorum"
entityType: creature
blurb: "A predator in Zylogmus that finds people who escaped the census, makes them feel safely counted again, and leads them back to the braziers."
tags: ["creature", "zylogmus", "mind-psychic", "controller", "threat"]
weight: major
atmosphere: cursed
role: controller
statblocks:
  - { id: the-quorum-dnd5e-standard, system: dnd5e, label: "Standard", cr: 11 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-faesong", note: "it forges a fragment of false harmony — the emotion-current's sense of rightness counterfeited into a feeling of safe belonging, the way a bard reproduces a fragment of the song without making it" }
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "grew up in the margins of the labyrinth's census, preying on those who escaped the rolls" }
review:
  aiWritten: false
  action: keep
---
The Quorum preys on people in Zylogmus who have escaped the census. It makes them feel safe and counted again, and they walk back to the braziers on their own.

Once a month the grid kills one sleeper at random in each square of the labyrinth unless someone has been burned alive in a brazier there. A burning spares everyone in the square. Many governments keep rolls of the people they can draft for the fire. Those missing from the current rolls are called uncounted. Some were never registered. Others had their names struck out. Running away alone will not do it. In Vellum's territory the registry can still find a runaway, and the Distraint can collect anyone who fled a summons to burn. Most of the uncounted hide in corridors where nobody pays for a burning. There the grid can take them as easily as anyone else.

A Quorum never has to chase these people. When one comes within its range, a warm feeling rises in them that they were never really uncounted. They feel safe, sure that they belong somewhere, and head back to where the registered people gather.

### The false count

A few creatures can hear Faesong, the music of Melera. When the world is in balance, they feel it as a sense that everything is in its right place. The Quorum can imitate a fragment of that harmony much as a bard can reproduce a strain of a song he did not write. It makes its victims feel they belong without using words or reading their true names.

What the victim feels is relief, like a hunted person who has finally come home. They do not notice that it came from outside them. They will defend the feeling and make up reasons for it, and they walk toward the braziers and the registered squares believing every step is their own idea.

The Quorum keeps a flock of these people around it, all convinced they belong to a real and properly counted community. The walkers carry lit lamps. Clouds of [[creature-mothcensus|mothcensus]], the pale vermin that infest the rolls, gather around the flames. In the flutter of wings a handful of walkers feel as if they are part of a great crowd. It feeds on the feeling itself, which is strongest when a whole crowd shares it.

A Quorum is a living creature. Turning it does nothing, and neither do death-rites.

### The cruelty of being wanted back

To stay off the local rolls, people leave their homes and often their families. Around Vellum, even a visit home can get them killed if a tellchart finds them without a visitor's token. The Quorum leads them back to the very clerks they have spent years avoiding.

Some of them wanted to belong more than they wanted to live. The margins are full of runaways, outcasts and people who were abandoned, and for some of these the loneliness was worse than death. The flock is the first home anyone has offered them. The Quorum gives them that comfort and then gets them killed.

Rescuers should not count on being thanked. More than one person freed from a flock has walked straight back into it, because the truth was that nobody had counted them at all.

### Breaking the count in time

A Quorum can be killed like any other living thing. When it dies, everyone it has bound comes to their senses at once, often in a corridor they do not remember choosing, and the warmth is gone. A bound person can also be freed while the Quorum lives, by showing them undeniable proof that they are uncounted.

Either way, the rescuers are racing the flock. The bound keep walking toward the nearest lit brazier, where officials can put them back on the rolls, and killing the Quorum does nothing for anyone who has already burned.

For a whole season a Quorum preyed on one sector before anyone understood why the runaways kept coming back to the sacrifice pools.

### Hooks

*The pilgrimage of the unrolled.* A grid-government notices its sacrifice pools filling with people who were never on its rolls. Outcasts and runaways are drifting in from the margins, calm and glad, asking to be numbered, and none of them can say why. The priests are happy to burn them until someone asks where a season's worth of volunteers came from. A Quorum holds a stretch of corridor between the margins and the pools. The party has a week at most to reach the people still walking before they are registered and burned.

*The one who went back.* A delver hires the party to recover a sibling who slipped the census years ago and lived safely hidden in the deep margins. This season the sibling walked back toward the registered squares and has not been seen since. They are alive and bound in a Quorum's flock, and they can be freed. The sibling has never felt so welcome anywhere else. Even knowing the flock is a lie, they may choose to go back. The party has to decide what to do if the sibling refuses to leave.

*The proof that breaks it.* A scholar of the margins has worked out that the Quorum's hold is a feeling and that proof of being uncounted will break it. The flock is on its way to a settlement that keeps one roll for all its squares. The scholar has borrowed the clerk's sealed copy. It takes a few minutes to read aloud. If the flock listens to the end, each person will know their name is missing. To reach them all the reader will have to stand within the Quorum's reach. The scholar cannot say how the people in the flock will take the news that nobody counts them. The truth may set them free, or they may find it unbearable.

<!-- author-notes -->
WHAT IT IS / ROLE. Batch-2 #5, the census-binder (CR 11, role controller, niche mind-psychic). A controller that binds the UNCOUNTED — those who slipped the census — into a shared false belief that they are still numbered/safe, herding them back toward the braziers. Major weight, multi-section (definitional opener → mechanism → lore-complication → dedup → rescue-clock → hooks). It works on BELIEF/PERCEPTION (feeling), explicitly NOT true names.

CANON SAFETY (the load-bearing guardrail). The binding is framed throughout as a counterfeit of FEELING/HARMONY, never as a true-name or thought operation. Grounded in magic-faesong: Faesong is the emotion-current of Ezz, whose native register is exactly "a sense of rightness when the world is in balance, a wrongness when it is not" (magic-faesong.md, verbatim concept). The Quorum forges a fragment of that rightness — counterfeit belonging — the way the canon says a BARD "reproduces fragments of [Faesong], often without knowing what they do" (magic-faesong.md). So a Faesong-attuned creature producing a false harmony-fragment is canon-licensed, not invented. It is NOT claimed to BE Faesong (it is not a fae — fae ARE the song; this is a thing that learned to counterfeit a fragment, like a bard). It does NOT pool a Faesong reservoir in the slab-underside (attunement ≠ a thick local pool; druids/bards attune anywhere). Three-strand death untouched; no fourth strand. No daemon, no lineage (the 28 defer flags untouched; the scholar/priests/government in hooks are unnamed would-be parties, not authored entities).

DEDUP / "WHAT IT IS NOT" (required for the binder, in §"Not the namequench, not the drovenomen"). vs namequench (the brief's required contrast — true-name identity-loops): namequench's hold is made of TRUE NAMES (false call-chains), broken by silence/private naming; the Quorum touches NO names, its hold is FEELING, broken by PROOF. vs drovenomen (the brief's required contrast — puppets the filed): drovenomen FILES the living in stone and DRIVES them (mind watching from behind the eyes); the Quorum drives no one — the bound walk by their own will believing the walk is theirs (stated as "worse than a puppet's strings"). Implicit vs graywrit/lacuna (no name handling at all). The "not undead / turning does nothing" disclaimer is rotated to the END of the dedup section, reworded, never the opener.

LORE-COMPLICATION (§"The cruelty of being wanted back"). RULE: The uncounted cannot be drafted from the local roll. They can still be enrolled, seized by a patrol or taken by the grid. INVERSION: the Quorum makes the freest people ache to be numbered again and walks them back to the fire — AND, grounded/named, some of the uncounted it takes are outcasts/runaways/the abandoned for whom friendless freedom was worse than death; it gives them belonging and kills them with it, and some, freed, walk back in. Left unresolved (hook 2 turns on it). Depth via contradiction, not accumulation.

RESOLUTION BEAT = (iii) rescue-clock — the batch's ONE allowed banned beat, spent here per the brief ("MAY carry the one allowed banned beat (iii)"). Free the bound from the false count (by the Quorum's death OR by breaking the certainty with proof) before they walk into a brazier / the next monthly cull; let the walk finish first and the kill is too late for them. Distinct from the corpus's other (iii) uses: the clock here is the BINDING/walk, not a digestion timer (lacuna) or a hold-spill (sinktap) — and freedom is non-guaranteed (some walk back in), which is the lore-complication, not a clean rescue. NO residue section (a Quorum dies an ordinary mind's death; nothing findable left — correctly skipped per §5; zero residue sections across my whole batch).

HOOK-3 GM ANSWER (review rework #3; mysteries-must-have-answers). Hearing the entire current roll read from the sealed copy frees the flock: undeniable proof of being uncounted is exactly what ends the Bound condition (the False Quorum save-breaker in the statblock — "shown plain proof that it is uncounted"), so read aloud within range it lifts the binding off the whole flock at once. The question the hook leaves open is psychological, and it has a definite split along the §"cruelty of being wanted back" lore-complication: those who had a real life outside the flock snap free and are fine; those for whom the false belonging was the only home they were ever offered are freed of the binding but devastated by the proof that no one ever counted them — a few despair, and a handful drift back toward a flock (matching the "walked straight back in" line). So mechanically the reading always frees; humanly it frees-or-breaks by who the person was. The maker has not tested it; the GM knows the answer.

CROSS-LINKS (required web). census-binder → reclaims the uncounted (the whole entry). Depends on the swarm (brief): pads its phantom count with mothcensus (#1) so an empty count reads full to the bound — the binder literally uses the swarm as false numbers. Named existing fauna (namequench, drovenomen) as the dedup neighbors + the braziers/sacrifice-pools/death-grid as the canon backdrop it preys on the edge of. Sits opposite the tithewarden in the web (a tithewarden takes the condemned first and will seize the weakest person if no one is condemned; the Quorum gathers the uncounted by making them feel welcome) — the same person can be at risk from both.

EDGES (two, one direction each; reverses compute): cosmology/attunedTo → magic-faesong (the brief's suggested belief/harmony edge; verified, entityType magic; canon-licensed as above) + culture/originatedIn → region-zylogmus-eternus (verified, entityType region; the brief's safe anchor — guarantees a clean verified outward edge even if a reviewer questions the Faesong claim). Both load-bearing, non-redundant. Neither reverse authored. (Considered region-only per the brief's option; included Faesong because it grounds the mind-psychic mechanism cosmologically and earns the major-weight depth, with the canon proof above.)

NAME. "The Quorum" — a definite-article folk name (per brief: #5 takes "The X" or folk; precedent The Unsaying / The Effulgence). Quorum = the minimum count for an assembly to be legitimate — the binder gathers the uncounted into a FALSE quorum, a phantom assembly that believes it is a real, counted, legitimate one. Carries the "you still count / you belong" delusion exactly. grep-clean across entities/stats (the lone "quorum" hit is body-text in creature-tally, not a name). Distinct from sibling Batch definite-articles (The Foxing, The Indenture, The Distraint).

STATLINT (by hand) — CR 11, PB +4. cha 20 (+5), wis 18 (+4), con 18 (+4). All save-DCs = 17 = 8 + PB4 + CHA5 (cha-keyed; False Quorum, Numbering Word, Recount). Reaching Tally melee +6 = dex2 + PB4. saves int +7 (3+4) / wis +8 (4+4) / cha +9 (5+4). skills deception/persuasion +9 (cha5+4), insight/perception +8 (wis4+4) → passivePerception 18 = 10 + 8. HP 17d10+68 = 161.5 → 161 (flat 68 = conMod 4 · 17 ✓). conditionImmunities charmed/frightened (a mind that forges feeling is immune to forged feeling). NO legendary (a non-legendary CR 11 controller, like the corpus's mid-tier leaders) → no legendaryCount needed. VOICE: definitional opener, no boldface, straight quotes, no rule-of-three, hard burstiness, hook quest-givers unnamed.

PROSE PASS. The page used to call being uncounted freedom from "the cull". region-zylogmus-eternus says the monthly death takes a random person from within the square, with no mention of the rolls, so the page now says the uncounted escape the sacrifice pools and are still exposed to the monthly death. The summary of the monthly death and the braziers in the opening comes from that region page.

PROSE PASS. Faesong comes from Melera; a creature feels it as rightness when the world is in balance (magic-faesong, Nature). The proof in the last hook concerns the current rolls, since some of the uncounted fled squares that once listed them.

FACTS CHANGED. A sacrifice spares everyone in the square, listed or not; the uncounted are exposed because nobody burns for the squares they sleep in.
In the statblock, plain proof now ends the Bound condition outright. It used to allow another save.
