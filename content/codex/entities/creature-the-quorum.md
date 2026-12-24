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

Once a month, one person chosen at random in each square of the labyrinth's grid dies in their sleep, unless someone has been burned alive in a brazier to spare the square. The governments of the grid keep rolls of who lives in each square and draw their sacrifices from pools of registered people. Anyone who flees a pool, or was never registered, or runs from the square that had them on its rolls, is called uncounted. The uncounted cannot be drafted to a brazier. They live in the margins of the maze without friends or protection. The grid can still choose them, because nobody burns a sacrifice to spare the squares they sleep in.

A Quorum never has to chase these people. When one comes within its range, a warm feeling rises in them that they were never really uncounted. They feel safe, sure that they belong somewhere, and head back to where the registered people gather.

### The false count

A few creatures can hear Faesong, the music of Melera. When the world is in balance, they feel it as a sense that everything is in its right place. The Quorum can imitate a fragment of that harmony much as a bard can reproduce a strain of a song he did not write. It makes its victims feel they belong without using words or reading their true names.

What the victim feels is relief, like a hunted person who has finally come home. They do not notice that it came from outside them. They will defend the feeling and make up reasons for it, and they walk toward the braziers and the registered squares believing every step is their own idea.

The Quorum keeps a flock of these people around it, all convinced they belong to a real and properly counted community. It pads the flock with clouds of [[creature-mothcensus|mothcensus]], the pale vermin that infest the labyrinth's rolls, so that a handful of people believe they are part of a full assembly. It feeds on the feeling itself, which is strongest when a whole crowd shares it.

A Quorum is a living creature. Turning it does nothing, and neither do death-rites.

### The cruelty of being wanted back

Slipping the census is the only real escape from the sacrifice pools, and it costs a person every tie they had. The Quorum makes the people who paid that price long to be numbered again, then returns them to the pools and squares they ran from.

Some of them wanted to belong more than they wanted to live. The margins are full of runaways, outcasts and people who were abandoned, and for some of these the loneliness was worse than death. The flock is the first home anyone has offered them. The Quorum gives them that comfort and then gets them killed.

Rescuers should not count on being thanked. More than one person freed from a flock has walked straight back into it, because the truth was that nobody had counted them at all.

### Breaking the count in time

A Quorum can be killed like any other living thing. When it dies, everyone it has bound comes to their senses at once, often in a corridor they do not remember choosing, and the warmth is gone. A bound person can also be freed while the Quorum lives, by showing them undeniable proof that they are uncounted.

Either way, the rescuers are racing the flock. The bound keep walking toward a brazier, or toward a registered square and its next monthly cull, and killing the Quorum does nothing for anyone who has already burned.

For a whole season a Quorum preyed on one sector before anyone understood why the runaways kept coming back to the sacrifice pools.

### Hooks

*The pilgrimage of the unrolled.* A grid-government notices its sacrifice pools filling with people who were never on its rolls. Outcasts and runaways are drifting in from the margins, calm and glad, asking to be numbered, and none of them can say why. The priests are happy to burn them until someone asks where a season's worth of volunteers came from. A Quorum holds a stretch of corridor between the margins and the pools. The party has a week at most to reach the people still walking before they are registered and burned.

*The one who went back.* A delver hires the party to recover a sibling who slipped the census years ago and lived safely hidden in the deep margins. This season the sibling walked back toward the registered squares and has not been seen since. They are alive and bound in a Quorum's flock, and they can be freed. The sibling has never felt so welcome anywhere else. Even knowing the flock is a lie, they may choose to go back. The party has to decide what to do if the sibling refuses to leave.

*The proof that breaks it.* A scholar of the margins has worked out that the Quorum's hold is a feeling and that proof of being uncounted will break it. The scholar has built a device to deliver that proof to a whole flock at once: a true reckoning, read aloud, that shows each bound person their own absence from every roll. It has never been tested, and it has to be read within the Quorum's range to reach the flock. The scholar cannot say how the people in the flock will take the news that nobody counts them. The truth may set them free, or they may find it unbearable.

<!-- author-notes -->
WHAT IT IS / ROLE. Batch-2 #5, the census-binder (CR 11, role controller, niche mind-psychic). A controller that binds the UNCOUNTED — those who slipped the census — into a shared false belief that they are still numbered/safe, herding them back toward the braziers. Major weight, multi-section (definitional opener → mechanism → lore-complication → dedup → rescue-clock → hooks). It works on BELIEF/PERCEPTION (feeling), explicitly NOT true names.

CANON SAFETY (the load-bearing guardrail). The binding is framed throughout as a counterfeit of FEELING/HARMONY, never as a true-name or thought operation. Grounded in magic-faesong: Faesong is the emotion-current of Ezz, whose native register is exactly "a sense of rightness when the world is in balance, a wrongness when it is not" (magic-faesong.md, verbatim concept). The Quorum forges a fragment of that rightness — counterfeit belonging — the way the canon says a BARD "reproduces fragments of [Faesong], often without knowing what they do" (magic-faesong.md). So a Faesong-attuned creature producing a false harmony-fragment is canon-licensed, not invented. It is NOT claimed to BE Faesong (it is not a fae — fae ARE the song; this is a thing that learned to counterfeit a fragment, like a bard). It does NOT pool a Faesong reservoir in the slab-underside (attunement ≠ a thick local pool; druids/bards attune anywhere). Three-strand death untouched; no fourth strand. No daemon, no lineage (the 28 defer flags untouched; the scholar/priests/government in hooks are unnamed would-be parties, not authored entities).

DEDUP / "WHAT IT IS NOT" (required for the binder, in §"Not the namequench, not the drovenomen"). vs namequench (the brief's required contrast — true-name identity-loops): namequench's hold is made of TRUE NAMES (false call-chains), broken by silence/private naming; the Quorum touches NO names, its hold is FEELING, broken by PROOF. vs drovenomen (the brief's required contrast — puppets the filed): drovenomen FILES the living in stone and DRIVES them (mind watching from behind the eyes); the Quorum drives no one — the bound walk by their own will believing the walk is theirs (stated as "worse than a puppet's strings"). Implicit vs graywrit/lacuna (no name handling at all). The "not undead / turning does nothing" disclaimer is rotated to the END of the dedup section, reworded, never the opener.

LORE-COMPLICATION (§"The cruelty of being wanted back"). RULE: being uncounted is the labyrinth's one genuine escape from the cull (freedom at the price of belonging to nothing). INVERSION: the Quorum makes the freest people ache to be numbered again and walks them back to the fire — AND, grounded/named, some of the uncounted it takes are outcasts/runaways/the abandoned for whom friendless freedom was worse than death; it gives them belonging and kills them with it, and some, freed, walk back in. Left unresolved (hook 2 turns on it). Depth via contradiction, not accumulation.

RESOLUTION BEAT = (iii) rescue-clock — the batch's ONE allowed banned beat, spent here per the brief ("MAY carry the one allowed banned beat (iii)"). Free the bound from the false count (by the Quorum's death OR by breaking the certainty with proof) before they walk into a brazier / the next monthly cull; let the walk finish first and the kill is too late for them. Distinct from the corpus's other (iii) uses: the clock here is the BINDING/walk, not a digestion timer (lacuna) or a hold-spill (sinktap) — and freedom is non-guaranteed (some walk back in), which is the lore-complication, not a clean rescue. NO residue section (a Quorum dies an ordinary mind's death; nothing findable left — correctly skipped per §5; zero residue sections across my whole batch).

HOOK-3 GM ANSWER (review rework #3; mysteries-must-have-answers). The mass-reckoning device WORKS as a cure: undeniable proof of being uncounted is exactly what ends the Bound condition (the False Quorum save-breaker in the statblock — "shown plain proof that it is uncounted"), so read aloud within range it lifts the binding off the whole flock at once. The question the hook leaves open is psychological, and it has a definite split along the §"cruelty of being wanted back" lore-complication: those who had a real life outside the flock snap free and are fine; those for whom the false belonging was the only home they were ever offered are freed of the binding but devastated by the proof that no one ever counted them — a few despair, and a handful drift back toward a flock (matching the "walked straight back in" line). So mechanically the device always frees; humanly it frees-or-breaks by who the person was. The maker has not tested it; the GM knows the answer.

CROSS-LINKS (required web). census-binder → reclaims the uncounted (the whole entry). Depends on the swarm (brief): pads its phantom count with mothcensus (#1) so an empty count reads full to the bound — the binder literally uses the swarm as false numbers. Named existing fauna (namequench, drovenomen) as the dedup neighbors + the braziers/sacrifice-pools/death-grid as the canon backdrop it preys on the edge of. Sits opposite the tithewarden in the web (tithewarden herds the registered/condemned to the fire; the Quorum herds the UNregistered there) — a clean non-overlap, noted implicitly.

EDGES (two, one direction each; reverses compute): cosmology/attunedTo → magic-faesong (the brief's suggested belief/harmony edge; verified, entityType magic; canon-licensed as above) + culture/originatedIn → region-zylogmus-eternus (verified, entityType region; the brief's safe anchor — guarantees a clean verified outward edge even if a reviewer questions the Faesong claim). Both load-bearing, non-redundant. Neither reverse authored. (Considered region-only per the brief's option; included Faesong because it grounds the mind-psychic mechanism cosmologically and earns the major-weight depth, with the canon proof above.)

NAME. "The Quorum" — a definite-article folk name (per brief: #5 takes "The X" or folk; precedent The Unsaying / The Effulgence). Quorum = the minimum count for an assembly to be legitimate — the binder gathers the uncounted into a FALSE quorum, a phantom assembly that believes it is a real, counted, legitimate one. Carries the "you still count / you belong" delusion exactly. grep-clean across entities/stats (the lone "quorum" hit is body-text in creature-tally, not a name). Distinct from sibling Batch definite-articles (The Foxing, The Indenture, The Distraint).

STATLINT (by hand) — CR 11, PB +4. cha 20 (+5), wis 18 (+4), con 18 (+4). All save-DCs = 17 = 8 + PB4 + CHA5 (cha-keyed; False Quorum, Numbering Word, Recount). Reaching Tally melee +6 = dex2 + PB4. saves int +7 (3+4) / wis +8 (4+4) / cha +9 (5+4). skills deception/persuasion +9 (cha5+4), insight/perception +8 (wis4+4) → passivePerception 18 = 10 + 8. HP 17d10+68 = 161.5 → 161 (flat 68 = conMod 4 · 17 ✓). conditionImmunities charmed/frightened (a mind that forges feeling is immune to forged feeling). NO legendary (a non-legendary CR 11 controller, like the corpus's mid-tier leaders) → no legendaryCount needed. VOICE: definitional opener, no boldface, straight quotes, no rule-of-three, hard burstiness, hook quest-givers unnamed.

PROSE PASS. The page used to call being uncounted freedom from "the cull". region-zylogmus-eternus says the monthly death takes a random person from within the square, with no mention of the rolls, so the page now says the uncounted escape the sacrifice pools and are still exposed to the monthly death. The summary of the monthly death and the braziers in the opening comes from that region page.

PROSE PASS. Faesong comes from Melera; a creature feels it as rightness when the world is in balance (magic-faesong, Nature). The proof in the last hook concerns the current rolls, since some of the uncounted fled squares that once listed them.

FACTS CHANGED. A sacrifice spares everyone in the square, listed or not, outside Vellum's stretch of the maze; the uncounted are exposed because nobody burns for the squares they sleep in.
In the statblock, plain proof now ends the Bound condition outright. It used to allow another save.
