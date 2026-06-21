---
id: "creature-loamheave"
name: "Loamheave"
entityType: creature
blurb: "A stout Elder Wilds grazer that drifts toward the old earth-song's pull, churning loam as it feeds, the low sign that something larger sings nearby."
tags: ["creature", "beast", "grazer", "forest", "elder-wilds", "gaeic-melodies"]
weight: footnote
atmosphere: nature
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "it feels the creation-echo through the ground and grazes toward wherever it runs strongest; the pull is dim instinct, not craft" }
  - { rel: culture, kind: originatedIn, target: "1806", note: "endemic to the Elder Wilds floor; it ranges only as far as the earth-song reaches across the old rainforest" }
role: brute
statblocks:
  - { id: loamheave-dnd5e, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
A Loamheave is a low, broad, tusked grazer of the Elder Wilds floor, built like a boar crossed with a plow, that feeds by driving its blunt tusks under the leaf-litter and heaving up the soil to get at the roots and grubs and rot beneath. It is dim and placid and nearly blind, and it finds its way not by sight but by the pull of the old earth-song through the ground, drifting always toward wherever the creation-echo runs strongest. On its own it is no great danger: it will gore a thing that corners it, hard enough to break a leg, but it would rather turn its considerable bulk and trundle off into the wet green.

What makes it worth knowing is what it points at. A Loamheave herd grazes toward the song, so a churned swath of turned-up loam running in one steady direction through the Elder Wilds is a compass needle aimed at something that sings, and the something is usually a Heartwode pulling the water table or, far worse, a thing of dressed stone the herds should not be near at all. The river-folk read the heave-trails the way a tracker reads game sign: a fresh swath bending toward unmapped country means a powerful earth-singer has woken or moved there, and the loamheaves have felt it before any person could.

The turned ground they leave behind feeds the rest of the wood. Large game comes to root in a freshly heaved swath, and where the game comes the Elder Wilds parasites that ride it come too, so a loamheave trail is also a latchspur's hunting line and a predator's larder. The herds themselves feed the bigger hunters of the deep wood, which is the other reason they crowd toward the great earth-singers: the pull that draws them is also a kind of shelter, since few predators will follow a herd all the way in under a Heartwode's boughs.

*The needle in the loam.* A river-folk hunter has found a loamheave swath bending hard toward a stretch of Elder Wilds no one has mapped, and the heave is fresh and the herd is moving fast, which means something large has begun to sing where nothing sang last season. He will guide a party to the edge of it for a price, and no further, because he has seen what the herds drift toward and has no wish to meet it.

*The herd in the camp.* A loamheave herd has wandered out of the wood and is heaving up the floor of a margin settlement's graveyard and gardens, drawn by something singing under or near the town, and the panicked digging is collapsing graves and undermining walls. Driving the herd off is easy. Working out what the half-blind beasts are aimed at, before it is close enough to do worse than churn the turnips, is the part worth paying for.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. A CR1 beast, role: brute, the gaeic-melodies cluster's footnote prey/sign-beast (the CR≤1 anchor of Batch A's 1/3/6/9/15 spread — satisfies the hard "≥1 at CR≤1" gate). A stout soil-heaving grazer that drifts toward the earth-song and whose churned trails are the low, visible sign that a larger earth-singer (a Heartwode, a Lithany) is near. Footnote weight: NO ### headers (per the read-five rule that footnote beasts carry no section headers), three tight prose paragraphs + two inline italic hooks, no residue section (forbidden on footnote weight regardless).

CANON / MECHANISM. attunedTo magic-gaeic-melodies — but at the DIM/instinct end: it FEELS the residue through the ground and grazes toward it (a beast's tropism), it does not WORK the song the way the Lithany/Sallowfen/Quarrelhorn do. This keeps it the honest low-tier expression of the pillar and sidesteps the cluster's "residue not directed by any will" canon-conflict entirely (a Loamheave directs nothing — it just drifts toward the pull). NO daemon, death-strand, or lineage.

WHY HERE. Elder Wilds (id 1806, verified region). A grazer of the rainforest floor that navigates by the creation-echo belongs in the oldest, most saturated ground. Edge culture/originatedIn → 1806.

FOOD-WEB CROSS-REFERENCING (required, and the whole point of this beast). The Loamheave is the connective tissue of the cluster and biome: (1) it drifts toward — and is the early sign of — the Heartwode (CR9, same biome/edge) and the Lithany (CR15 cluster keystone), named explicitly; (2) its heave-trails concentrate large game, which brings creature-latchspur (the existing Elder Wilds louse-parasite that rides large game, named) and predators — so a loamheave swath is simultaneously a compass to an earth-singer, a latchspur hunting line, and a predator's larder; (3) the herds shelter near the great singers because predators won't follow them in under a Heartwode's boughs. This makes the footnote beast the bottom of the food web that the cluster's apexes sit on, exactly as the brief wants.

DEDUP. Distinct from creature-underloam (a fungal forest MIND under M'Svyla — a leader intelligence, not a grazer; different biome, different niche entirely). The shared "loam" string is incidental; no naming-head collision (Loamheave head -heave; Underloam head -loam; both ≤1, different heads). No "what it is NOT" paragraph needed — a half-blind boar-grazer and a forest-sized fungal mind are not confusable.

RESIDUE / BEAT. NO residue section (footnote — forbidden). BEAT = none (it is a sign-beast and prey; resolution is reading what it points at, or driving the herd off — no rotation beat). Keeps the batch beat tally clean.

EDGES (two, one direction; reverses compute): cosmology/attunedTo → magic-gaeic-melodies (verified magic-type); culture/originatedIn → 1806 Elder Wilds (verified region-type). No reverse authored. Prose names Heartwode/Lithany/latchspur/Elder Wilds for autolink; NO reverse edge to heartwode or latchspur.

VOICE. No boldface, straight quotes, definitional opening ("A Loamheave is a low, broad, tusked grazer..."), burstiness, no rule-of-three, no scholar hedges (hunter unnamed). NO section headers (footnote silhouette — the deliberate structural break from the other four Batch-A entries, which all carry ### sections); inline italic hooks instead of a Hooks header.

ROLE/STATBLOCK. role brute (it gores hard when cornered; a bulk-and-tusks beast). loamheave-dnd5e CR1. Large beast. Gore +6 (STR4+PB2); HP 34 (4d10+12, flat 12 = CON3×4); passivePerception 10 (no perception skill, wisMod 0). statlint --strict 0 warnings confirmed.
