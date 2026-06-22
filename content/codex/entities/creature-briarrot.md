---
id: "creature-briarrot"
name: "Briarrot"
entityType: creature
blurb: "A stout decomposer that tunnels through spent Choirhusk fruiting mats, turning old fungal flesh into rich humus for the next growth cycle."
tags: ["creature", "fungal", "forest", "elder-wilds", "gaeic-melodies", "decomposer"]
atmosphere: nature
weight: minor
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "Its feeding rhythm follows the Choirhusk pulse, then returns that residue as rot for the next ring." }
  - { rel: culture, kind: originatedIn, target: "1806", note: "The Elders call this ring-decomposer forager endemic to Elder Wilds wet woodfall. " }
role: minion
statblocks:
  - { id: creature-briarrot-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
The Briarrot is a low, broad-bodied cleaner whose body wall is built for one job: breaking the Choirhusk down when it has already done one spread.

### Feeding the next circle
The creature waits where the Choirhusk has dropped a fruiting ring and then works the same ring down to fibers. It opens the dead flesh and drags it into the dark pockets beside roots, where moisture and insects finish the work. The result is richer humus, and the next season brings a louder ring.

The Choirhusk gives this place the raw material. Spore Finch brings what falls away first, and Briarrot handles what is left when movement has shifted. The Choirwretch follows these trails because a fresh Briarrot tunnel gives it a blind corridor under the understory. The Choirblight uses dense Briarrot lines to spread faster after the first ring breaks.

### Hooks
*The sweet ring.* A logging crew marked every active choir-ring and found one that fed the same line for three nights straight. Nothing there was left for a normal cleaner. Every pass brought briar-black soil and then one silence that carried a song no one had made.

*The burial line.* A settlement buried a dead animal in briar-shadow and called it enough. A Briarrot arrived by dawn and fed the burial to the same channel twice in one day. The second day changed the soil color by noon, and the game line the village used started to skip two miles into old forest.

*Counting the ridges.* A caravan guide notes Briarrot always appears after the first flock movement and before the first kill scene. She can mark one path by leaving a ring of split bark around a log. She needs the camp to leave while the briar line is full; once the briar line dries out, the ring is gone.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. A CR1 minion, decomposer-attendant slot A3, and the ecological sink of the batch. It processes dead Choirhusk tissue and failed prey remains, then supports the cycle that lets the source-singer return. That makes this a practical encounter in a food-web chain.

REASON IT EXISTS HERE. Elder Wilds floor and moist rotten woodline (id 1806). A decomposer tied to a living fungal guild is impossible without that old rainforest matrix, and the creature is therefore anchored with `culture/originatedIn -> 1806`.

CANON / EDGE SAFETY. `cosmology/attunedTo -> magic-gaeic-melodies` is the governing mechanism edge and keeps the claim inside the same cluster. No daemon or strand mechanism.

DEDUP CHECK. Possible near-neighbor confusion is with carrion cleaners and broad soil-feeders, but none are tied to one specific fungal ring pulse and all four required batch links are explicit in text.

CROSS-LINKS WITHIN BATCH. The text names and ties The Choirhusk, Spore Finch, The Choirwretch, and The Choirblight directly, so each link is visible: source, disperser, predator, and corrupt consequence.

SPEECH / STYLE. The opening is definitional and concrete. No boldface or scholar-attribution sentences. Notation is straight and unambiguous.

BEAT. No one of the four banned beats used in this CR1 entry. It is a decomposer that can be interrupted or harvested without cycle-reset tension.