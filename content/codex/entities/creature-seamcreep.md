---
id: "creature-seamcreep"
name: "Seamcreep"
entityType: creature
blurb: "A void-fed cave mat that thickens silence into a snare, steering delvers toward the mouths where deeper fauna wait."
tags: ["creature", "cave", "void", "aberration", "controller"]
weight: standard
atmosphere: cursed
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-void", note: "feeds along cave seams where Nilus cancellation seeps into the Material rock and deadens sound, light, and healing" }
  - { rel: culture, kind: originatedIn, target: "manual-mplrjh9o-1lpps", note: "endemic mats line the minor throats of Vaelthyr Hollows, the assigned multi-chamber void-breach" }
role: controller
statblocks:
  - { id: seamcreep-dnd5e-standard, system: dnd5e, label: "Standard", cr: 6 }
review:
  aiWritten: false
  action: keep
---
A Seamcreep is a living mat of void-fed tissue that turns a cave seam into a choice the cave makes for you. It grows flat against stone in blue-black sheets, thin as wet leather at the edges and thick as a bedroll where it has fed for years. The body is almost all mouth. It drinks the small failures around Nilus seepage: sound that stops short, torchlight that dulls, the last warmth left in a scrape of blood before it clots black.

### The quiet it thickens

A healthy mat does more than muffle a passage. It arranges the passage. One tunnel goes dead and close, another carries a drip too clearly, and a frightened party follows the only sound that still feels real. That path bends toward whatever the mat has learned will feed it: a Hushchitin ledge, a Gravescuttle barrow, the sloped throat where a Barrowgrind's sleep shifts the floor underfoot. Seamcreep does not command those creatures. It farms their mistakes.

The worst patches grow in the Vaelthyr Hollows, where minor throats open off the main void-breach and give the mats enough Nilus to stay awake. Delvers mark them with chalk lines on the good stone and refuse to trust echoes near the marks. A true echo has a returning edge. A Seamcreep echo comes back soft, as if the cave had thought about answering and changed its mind.

### How it catches

The mat is slow until touched. Then the sheet rises in strips, wraps boots and wrists, and draws the caught body flat against the wall. The victim can breathe. That is the cruelty of it. Breath keeps the meat warm and fear keeps the body moving, and every failed shout fattens the mat. Fire scorches it. Salt burns the edges. Void-shaping cuts it cleanly, if anyone in the party can work Nilus without giving the mat more of what it wants.

### What it leaves behind

A killed Seamcreep dries into black crust along the seam it occupied. The crust is useful and dangerous in the same handful. A strip pressed under a door makes a silence narrow enough for thieves; a pinch ground into a wound can keep healing magic from taking hold for an hour; too much of it in a pack quiets the carrier's own voice until even friends stop turning when they call. The trade exists because delvers keep cutting mats and selling the scrap. It spreads because buyers hear only the first use.

### Hooks

*The wrong echo.* A rescue crew in Vaelthyr Hollows is following voices from a trapped survey party, and every voice is pointing them deeper. The survey party is dead. The Seamcreep learned the shape of their calls while they died and is now using the echoes to pull fresh bodies toward the same ledge.

*The quiet knives.* A thieves' crew has begun using black crust to silence house doors, and the victims wake later with wounds that refuse the temple's first healing. The crust came from a live Vaelthyr mat cut too shallow. The uncut root is still growing, and every sale pays for another trip to harvest it badly.

*The chalk line moved.* A cave guide swears the safe marks in a known mouth have shifted since last season. The guide is right: a Barrowgrind stirred below, cracking the floor, and the Seamcreep grew across the old route overnight to feed on what the new crack brings up.

<!-- author-notes -->
GM answers:
- Wrong-echo mystery: the survey party died on the Hushchitin ledge; Seamcreep preserved the acoustic shape of their last calls as a lure, with no souls or spirits involved. The moved chalk line is caused by Barrowgrind floor movement below the marked route.
- Canon proof: magic-void is Nilus, the Kethic element of absence and cancellation. Seamcreep is attuned to that element and feeds at Material cave seams; this creates no void plane. Vaelthyr Hollows id manual-mplrjh9o-1lpps is the assigned major multi-chamber void-breach in the partition doc. No Malstaris, daemon lineage, true-name, or Celestia mechanic appears.
- Dedup / what it is NOT: creature-void-walker is native void absence with agency and contact-unmaking. Seamcreep is living aberrant tissue that uses minor cancellation to control routes. creature-nullgrike throws an anti-magic dead field at casters; Seamcreep controls sound, footing, and healing through a place-bound mat. creature-seamslake is acid ooze in stone seams; Seamcreep is void-attuned controller tissue with a harvestable silence crust.
- Food web: Seamcreep steers prey toward Hushchitin, Gravescuttle, and Barrowgrind; Saltcrawl trails warn delvers that Seamcreep may be nearby; Barrowgrind floor movement opens new feeding seams. Existing-fauna references by id: distinct from creature-void-walker, creature-nullgrike, creature-seamslake.
- Edges: cosmology/attunedTo -> magic-void and culture/originatedIn -> manual-mplrjh9o-1lpps (Vaelthyr Hollows), both verified in wave13-canon-ids.md. One direction only.
- Name/head: Seamcreep uses locked head -creep. Grep correction: creature-bore-creep.md ("Bore-Creep") already used the -creep head, so Seamcreep brings the corpus to 2 uses, legal under the Batch E cap; slug and stat id collision checks were clean.
- Beat/weight: CR6 controller, standard. This is the batch's single death-residue section: black crust is findable, mechanically distinct, and a live GM lever. It does not use the rescue-clock, disgorge, corpse-seed, or killing-is-futile beats.
