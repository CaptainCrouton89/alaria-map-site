---
id: "creature-foliox"
name: "Foliox"
entityType: creature
blurb: "A slow, near-blind herd-grazer that the corridors of Zylogmus breed to crop mold off the stacks. A threatened herd closes into a ring of horns."
tags: ["creature", "zylogmus", "prey", "soldier", "livestock"]
weight: standard
atmosphere: nature
role: soldier
statblocks:
  - { id: foliox-dnd5e, system: dnd5e, label: "Standard", cr: 4 }
relations:
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "endemic mold-grazer; bred by the corridors as living mops to suppress the stacks' bloom" }
review:
  aiWritten: false
  action: keep
---
A foliox is a big, slow, near-blind grazer that lives among the archive stacks of Zylogmus Eternus. It is broad through the shoulder and pale as something raised in the dark, and it drags a rasping tongue along the bottom shelves to crop off the black mildew and dried ink-bloom. Foliox are placid herd animals, and the people of the labyrinth's corridors keep them the way people elsewhere keep cattle.

They keep them because of what the animals eat. The ink-drinking vermin called blotcreel breed in that growth, so where a herd grazes the swarms have less to feed on, and the deep galleries stay a little safer from blight. No one else will do the job. The corridors breed from the hardiest beasts and feed them better than they feed some clerks.

### The herd

A foliox on its own is easy meat. It cannot see much past its own nose and will not start a fight. It crops mildew with its head down and relies on the people of the corridor to watch for predators.

A herd is dangerous. When something threatens it, the adults wheel together and close into a ring around the calves with their horns facing out. They hold their ground, and they do not scatter or chase what frightened them. The behavior is instinct, and a herd will do it even in a gallery where nothing hunts foliox anymore.

Two predators made the ring necessary. The pryscribe, a silverfish the size of a hunting dog, can pick at the edges of it all night without pulling a beast loose, so it mostly takes strays and the sick. The gallowstride does better. It hunts from the ceiling, reaches down where the horns cannot protect a beast, and hooks it. Then it pulls the beast off its feet and throws it down an open shaft. A herd is in the most danger where its gallery opens onto a drop.

### Living mops

In a poor corridor, a foliox herd may be the only wealth anyone has. The keepers know what the beasts are worth. A herd that crops the mold thins the vermin swarms, and a corridor with fewer swarms can keep the blight further off. People will pay to live in a corridor like that, and the whole local economy depends on the herd.

The herd is also tied up in the labyrinth's sacrifices. An invisible grid divides Zylogmus, and every month one random person in each square dies in their sleep unless someone has been burned alive in a brazier to spare that square. Some corridors buy people to burn in another's place. A herder can borrow the price of a victim by pledging the herd. In a lean month the people eat the beasts down to nothing. In a worse one the herders go to the brazier themselves to spare the square, and the foliox are left to wander the corridor with no one to keep them. When a herd turns up grazing untended in the deep stacks, its owners have usually been burned.

### Hooks

*The untended herd.* The party finds a foliox herd cropping mildew in a gallery with no keepers anywhere. The animals are calm and well fed. Either the keepers were trading animals for people to burn, and fled when that failed, or they went to the brazier themselves. The party has to find out which before they know whether the herd is salvage they can claim or evidence of what happened to its keepers.

*Buy the mops.* A failing corridor will sell its herd to clear a debt, and a rival corridor wants to buy. The party is hired to drive the animals there, through galleries that hold pryscribe and gallowstride. The herd is nearly blind, and it will stop and form its ring whenever something threatens it. The seller has not mentioned that these animals are the only thing keeping the mold in its own corridor under control.

<!-- author-notes -->
GM answers / build log:

WHAT IT IS — Batch 4 creature #4, the prey/grazer of the five-creature Zylogmus ink food web. Standard weight: definitional opener → `### the herd` (grazing + phalanx) → `### living mops` (keepers' economy + brazier-tithe = GM lever) → `### Hooks` (2 hooks). Section order varied from the other four. House voice: definitional opening, burstiness, straight quotes, no boldface, no rule-of-three, sentence-case headers, hooks as `*italic titles.*`. atmosphere: nature (a herd animal, not a horror) — deliberate tonal variety across the five.

ROLE = soldier (the phalanx — holds, does not pursue, defends ground/young). Mechanically: Phalanx trait (+2 AC and advantage vs forced movement/prone/frightened while within 5 ft of another foliox; closes into a horned ring around the young), Placid Grazer (does not initiate combat), Charge (line-breaker if it must). Soldier expressed as a defensive herd-wall, distinct from the marginscroll's garrison soldiering.

GRIM ZYLOGMUS TIE (light, one para in `### living mops`) — a herd is the wealth of a poor corridor, so it gets tangled in the death-grid / brazier-tithe economy: collateral, eaten in lean months, or the herders fed to the fire to spare the square. GM lever. Light touch per the roadmap.

FOOD-WEB CROSS-LINKS (named in prose) — crops the ink/mildew/mold bloom the vermin (blotcreel) breed in, suppressing the swarm base (why keepers want them; the ecological keystone-for-the-keepers role); eaten by the pryscribe (strays/sick/calves) and by gallowstride (the ceiling-hunter — named, as the brief requires referencing gallowstride). The phalanx exists BECAUSE of these two predators (stated explicitly). The quirelouse's blight kills it along with everything else (in the quirelouse entry).

NO RESIDUE (honest — an ordinary carcass; the keepers butcher it; "the beasts are eaten down" states it in-clause). NO banned beat.

DEDUP — the tallowclerk (creature-tallowclerk) is the other grazing herd animal kept in Zylogmus. Foliox are kept to eat mold, and tallowclerks are bred for fat to feed the braziers. No name-mechanics, no spirit-strand, no undeath. Kept to this note at standard weight (no dedup header).

EDGE — culture/originatedIn → region-zylogmus-eternus (verified id; mandated region edge for endemic archive fauna). Reverse not authored.

NAME — "Foliox": folio (the leaf/page of the stacks it grazes) + ox (the beast it is). Folk-name head (-ox), per the locked spread. Ledger-appended in both naming-head ledgers (Batch 4 block). Slug + name grep-clean.

STATBLOCK (foliox-dnd5e, CR 4, PB +2): Large beast, AC 14, HP 93 (11d10+33), Multiattack (Gore 2d8+4 + Stamping Hooves 1d12+4), Phalanx + Placid Grazer + Charge traits. Statlint target: clean.

Only a person burned alive spares a square, so the herd can't pay the debt itself. The gallowstride hooks its prey from the ceiling and throws it down a shaft, as its own page says. It does not drop onto it.
