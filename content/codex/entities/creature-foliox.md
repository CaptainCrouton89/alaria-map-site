---
id: "creature-foliox"
name: "Foliox"
entityType: creature
blurb: "A slow, near-blind herd-grazer the corridors breed as living mops to crop the stacks' mold — it closes into a horned phalanx when the predators come."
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
A foliox is a big, slow, near-blind grazer — pale as something raised in the dark, broad through the shoulder, with a rasping tongue it drags along the lower stacks to crop black mildew and dried ink-bloom off the bottom shelves. It is a placid animal and a herd animal, the cattle of Zylogmus Eternus, and it does the corridors a service no one else will do by eating the growth the vermin breed in. Where a foliox herd grazes, the blotcreel has less to feed on and the deep galleries stay a little further from blight. So the corridors keep them. They breed the hardiest beasts, feed them better than some clerks, and that is the whole of a foliox's peace until something comes to eat it.

### the herd

A lone foliox is meat on legs. It cannot see much past its own nose and will not start a fight. It crops mildew with its head down while the corridor watches for predators on its behalf. The herd is where the animal becomes dangerous. Threatened, the adults wheel together and close into a horned ring around the calves, horns out, and they hold — they do not scatter and they do not charge off after the thing that frightened them. A pryscribe will pick at the edges of that ring all night and pull nothing loose, which is why it takes the strays and the sick instead. The gallowstride does better, working from the underside where the horns cannot reach, dropping onto a beast from a direction the phalanx was never built to face. The ring exists because of these two. Strip the predators out of the stacks and the foliox would still close up out of instinct, horns to a threat that no longer comes.

### living mops

To a poor corridor a foliox herd is not livestock, it is wealth — sometimes the only wealth there is. The keepers who run them know exactly what the beasts are worth: crop the mold, and the swarm base thins. A corridor with thinner swarms can hold the blight further off, and people will pay to live there. The herd is the engine of that whole economy. Which is also how it gets tangled in the grimmer one. Zylogmus runs on the death-grid, and a herd is collateral against a square's monthly debt; in a lean month the beasts are eaten down to nothing, and in a worse one it is the herders themselves who go to the brazier to spare the square, leaving the foliox to wander a corridor with no one left to keep them. A herd grazing untended in the deep stacks is rarely good news. It usually means the people who owned it are already on the fire.

### Hooks

*The untended herd.* The party finds a foliox herd cropping mildew in a gallery with no keepers anywhere — well-fed, calm, and abandoned. Someone was paying that square's death-debt with these animals, or with themselves. Finding out which decides whether the herd is salvage or evidence.

*Buy the mops.* A failing corridor will sell its herd to clear a debt, and a rival corridor wants them. Driving a phalanx-forming, near-blind herd through galleries that hold pryscribe and gallowstride is the job — and the seller has not mentioned that the herd is the only thing keeping its own bloom in check.

<!-- mechanics -->

See `content/codex/stats/foliox-dnd5e.yaml`.

<!-- author-notes -->
GM answers / build log:

WHAT IT IS — Batch 4 creature #4, the prey/grazer of the five-creature Zylogmus ink food web. Standard weight: definitional opener → `### the herd` (grazing + phalanx) → `### living mops` (keepers' economy + brazier-tithe = GM lever) → `### Hooks` (2 hooks). Section order varied from the other four. House voice: definitional opening, burstiness, straight quotes, no boldface, no rule-of-three, sentence-case headers, hooks as `*italic titles.*`. atmosphere: nature (a herd animal, not a horror) — deliberate tonal variety across the five.

ROLE = soldier (the phalanx — holds, does not pursue, defends ground/young). Mechanically: Phalanx trait (+2 AC and advantage vs forced movement/prone/frightened while within 5 ft of another foliox; closes into a horned ring around the young), Placid Grazer (does not initiate combat), Charge (line-breaker if it must). Soldier expressed as a defensive herd-wall, distinct from the marginscroll's garrison soldiering.

GRIM ZYLOGMUS TIE (light, one para in `### living mops`) — a herd is the wealth of a poor corridor, so it gets tangled in the death-grid / brazier-tithe economy: collateral, eaten in lean months, or the herders fed to the fire to spare the square. GM lever. Light touch per the roadmap.

FOOD-WEB CROSS-LINKS (named in prose) — crops the ink/mildew/mold bloom the vermin (blotcreel) breed in, suppressing the swarm base (why keepers want them; the ecological keystone-for-the-keepers role); eaten by the pryscribe (strays/sick/calves) and by gallowstride (the ceiling-hunter — named, as the brief requires referencing gallowstride). The phalanx exists BECAUSE of these two predators (stated explicitly). The quirelouse's blight kills it along with everything else (in the quirelouse entry).

NO RESIDUE (honest — an ordinary carcass; the keepers butcher it; "the beasts are eaten down" states it in-clause). NO banned beat.

DEDUP — no near-neighbor conflict (it is the only mundane grazer/livestock in the Zylogmus bestiary). No name-mechanics, no spirit-strand, no undeath. Kept to this note at standard weight (no dedup header — there is no confusable neighbor to disambiguate, unlike the pryscribe/gallowstride pair).

EDGE — culture/originatedIn → region-zylogmus-eternus (verified id; mandated region edge for endemic archive fauna). Reverse not authored.

NAME — "Foliox": folio (the leaf/page of the stacks it grazes) + ox (the beast it is). Folk-name head (-ox), per the locked spread. Ledger-appended in both naming-head ledgers (Batch 4 block). Slug + name grep-clean.

STATBLOCK (foliox-dnd5e, CR 4, PB +2): Large beast, AC 14, HP 93 (11d10+33), Multiattack (Gore 2d8+4 + Stamping Hooves 1d12+4), Phalanx + Placid Grazer + Charge traits. Statlint target: clean.
