---
id: "creature-stagtick"
name: "Stagtick"
entityType: creature
blurb: "A Wildwood seed-tick that leaps onto forest grazers, drinks them down, and sprouts a sapling from whatever it kills."
tags: ["creature", "parasite", "forest"]
weight: footnote
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "1195", note: "endemic to the Wildwood; the clutches come off the saplings that sprout from its kills, so it spreads only as far as the wood's grazers wander" }
role: skirmisher
statblocks:
  - { id: stagtick-dnd5e, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
A Stagtick is the seed of a Wildwood tree, and it lives as a tick until it can sprout. It waits in the undergrowth on barbed legs and leaps up to twenty feet onto a passing deer, boar or traveler. Then it sets its mouthparts and drinks slowly, riding the host for days. When it is full it drops off to digest, and later it leaps onto another animal.

One Stagtick is a nuisance that leaves its host with a fever. The greater danger comes if the host dies with the tick still latched on. Over the following days a pale sapling sprouts from the wound, and the next clutch of ticks comes off that sapling. Stagticks spread as far as the Wildwood's grazers wander, because new saplings grow only where an infested animal has died. Pulling the tick off before the host dies prevents the sapling, and so does burning the body afterward.

### Hooks

*The herd that won't fatten.* A Westwilds drover is losing beasts on the margins of the Wildwood. The animals waste away and drop, and a pale sapling grows out of each carcass. He wants the cause found before he loses the rest of the herd. It is a bad year for Stagticks along the edge of the wood, and the way to stop them is to find the parent saplings that the clutches are coming off and burn them. Those saplings are a little way inside the Wildwood, and the drover will not go in himself.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CANON. A CR1 parasite (role: skirmisher), filling the THIN parasite niche and the THIN pure-prey/vermin base of the food web. A leaping blood-drinking seed-tick endemic to the Wildwood (id 1195, "the vast forested region that dominates the eastern Westwilds"). Ecological logic: it parasitizes the wood's grazers (deer/boar/megafauna — the base that feeds the Wildwood's predators), and its life-cycle (sapling from the kill, next clutch off the sapling) ties its spread to the grazers' range — a self-limiting endemic, which is why it stays in the Wildwood. Role skirmisher is honest to the fiction: Leap (20-ft jump, no opportunity attacks) + Spring Free (detach-and-relocate bonus action) is hit-and-run host-to-host mobility, not a sit-and-drain lurker.

EDGE (one, one direction; reverse computes): culture/originatedIn → "1195" (Wildwood; verified in compiled.json as a numeric place id). The endemic's geographic origin claim is the truest edge for a footnote prey-parasite with no cosmological hook. Reverse NOT authored.

DISTINCTNESS. Distinct from creature-eelapede (giant disease-carrying swamp centipede — different biome, not a seed-disperser, not a leaper) and from the corpse-cloud swarm (insects on the dead — the Stagtick takes the LIVING and plants the next from the kill). The "sprouts a sapling from its kill" is the Quickening Seed life-cycle, NOT a residue section — it is the spread mechanism, kept to one clause in-body per the footnote rule (no "what it leaves behind" closer). No near-neighbor close enough to need an in-body "what it is NOT."

BEAT = none (the sapling-from-the-kill is a spread mechanism, not the four-banned (iv) corpse-becomes-the-next-OF-ITS-KIND resolution — the kill grows a plant that carries the next clutch, and the in-text resolution is the mundane "pull it before death or burn the body," a gardener's answer, not a creature self-renewing from its victims). NO death-residue section (footnote).

CANON SAFETY. No planar/death/daemon claim. Wildwood referenced only as its canon self (eastern Westwilds forest). No scholar attribution; hook quest-giver unnamed.

NAME. "Stagtick" — stag (the forest grazers it rides) + tick (what it is). Grep-clean; head "-tick" unused by any creature slug; not -jack/-hound or a reserved head.

ROLE/STATBLOCK: CR1 skirmisher; Tiny plant, d4 hit dice (5d4+5 = 17, flat 5 = CON1*5); Latch (+5 = DEX3+PB2) with attach-and-drain + hit-point-max reduction; Leap + Spring Free for skirmisher mobility. passivePerception 13 (10 + Perception 3). statlint clean at 0 warnings.
