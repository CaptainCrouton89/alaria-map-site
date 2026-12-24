---
id: "creature-gravesimoom"
name: "Gravesimoom"
entityType: creature
blurb: "A sandstorm that crosses the Sandreach and back each storm season, uncovering some of the desert's buried cities, burying others again, and shedding lesser storms behind it."
tags: ["creature", "desert", "wild-elemental", "sandstorm", "legendary"]
weight: major
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-fire", note: "element-native: the banked heat of the whole Sandreach drawn up into one driving body, fed by the broad fire-element reach beneath the desert" }
  - { rel: culture, kind: originatedIn, target: "3662", note: "the Sandreach is its circuit and its origin; it walks the same vast seasonal track across the desert and back, year on year" }
role: leader
statblocks:
  - { id: gravesimoom-dnd5e, system: dnd5e, label: "Standard", cr: 16 }
review:
  aiWritten: false
  action: keep
---
Gravesimoom is a living sandstorm that crosses the Sandreach once a year. A simoom is the killing dry wind of the deep desert, and this one forms each storm season when the heat stored across the whole Sandreach draws together into a single body. It looks like a churning mountain of sand. It follows the same track across the desert and back every year, and the crossing takes weeks.

Many of the year's lesser storms break off from it and trail behind, including the dust-fronts that roll over the open reaches and the siroccos that flay travelers on the crossings. Others, such as the dunsqualls, are raised by the desert's own heat and wind. Gravesimoom also moves the dunes as it goes, so the ground it has crossed keeps a new shape until it comes through again the next year. Nomads who live along the track pack up and leave before it arrives.

### The buried cities

The Sandreach covers the god-courts and tomb-cities of a dynasty that died out so long ago that even the dune-cults know only its rough outline. Gravesimoom drags the dunes off some of these ruins and drops the sand somewhere else. A stretch of desert that has been blank for a generation may lie open once the storm has passed, with black doorways, a court of broken columns, and the dry, intact dead still in their niches. It stays open until the next year's storm covers it again and uncovers another place.

The dune-cults believe the desert is breathing its own history in and out. Grave-robbers use the storm as a schedule. A robber who has worked out its track correctly can be at a tomb-city the week it is uncovered, if he is willing to work in the sheltered ground close behind the storm.

### Living by the storm's calendar

Gravesimoom cannot be killed for good. Enough force can scatter it, and then the sand falls in a curtain and the air goes dead calm. The desert's heat gathers again, and the storm is back on its track the next storm season. It has been doing this since before the buried dynasty died out.

People in the Sandreach plan around it instead. A guide learns which weeks the storm will be on a given reach and keeps his caravan elsewhere. A robber learns which weeks a buried court will lie open after it has passed. Both need the same calendar, and the dune-cults have kept it for generations. They hold the storm's whole circuit as scripture, and they sell its timings to travelers.

### Hooks

*The opened court.* This season Gravesimoom will uncover a god-court that has been under the sand for a generation. Three parties already know: a dune-city's antiquaries, a crew of grave-robbers, and the dune-cult that holds the storm's calendar sacred and forbids anyone to disturb the dead it uncovers. All three will reach the court the week it opens, while the storm is still close by. The sheltered ground where people can work is narrow, and it disappears when the storm turns back along its track.

*The lost calendar.* A confederation of caravans that crosses the Sandreach has always bought its safe-passage timings from a single dune-cult. The cult has just cut it off over a blood-grievance, and a season's caravans now have no way to know when the storm will be on their reach. The confederation needs the calendar. It could make a treaty with the cult, steal the reading, or find one of the very few other people alive who can work out a simoom's track.

*The early walk.* Gravesimoom has set out weeks before its season, for the first time in living memory, and every timing the dune-cults have sold is wrong. Caravans are crossing reaches they believe are clear. The cult that keeps the calendar is quietly panicking, because nothing in its scripture explains the change. Someone has to warn the caravans already on the sand, and someone has to find out why the storm moved early.

<!-- author-notes -->
GM answers / canon-coherence:

WHAT IT IS / SLOT — Batch E #5: CR16 leader, wild-elemental niche (legendary), desert biome, major weight. The apex of the batch and of the desert wild-elemental niche: the sovereign sandstorm of the Sandreach. Live GM lever: its circuit is simultaneously the desert's greatest danger AND its greatest plunder-clock (it uncovers buried tomb-cities), and the calendar of it is a guarded, faction-held resource (all three hooks turn on who holds/reads the calendar).

ANTI-CLONE vs SUNSCOUR (the critical, explicitly-required dedup) — Sunscour (creature-sunscour.md): CR15 leader, a walking sandstorm of heat+dust that SITS on one Kunagi crossing (a road-squatter), KEEPS/tends what it buries as tithe, worships daemon-zarn-ik, a SINGLETON the waste holds only one of, defined by HOLDING and BURYING. Gravesimoom is a different sandstorm on every axis the spawn brief demanded:
  • Different desert/region: SANDREACH (3662), not the Dunes of Kunagi (Sunscour's).
  • Different behavior: it is MIGRATORY — never sits, walks an immense fixed seasonal circuit ("always either coming or gone"); the explicit opposite of a road-squatter.
  • Defined by UNCOVERING, not keeping: its signature is baring the Sandreach's sand-drowned tomb-cities and reburying them as the circuit moves on — burying-and-REVEALING, one of the brief's suggested distinct angles.
  • Sovereignty by ECOLOGY not devotion: it is the LEADER because many of the year's lesser storms, dust-fronts and siroccos among them, are shed from its passage. Dunsqualls are raised by the desert's own heat and wind, and kilnblazes rise from seams of elemental fire, so neither comes from it; it commands nothing by will/worship. It serves no daemon (Sunscour worships zarn-ik).
  • Resolution beat: TIME-THE-CIRCUIT (cannot be fought, only read and lived-by) — NOT Sunscour's "destroy-the-singleton-and-it-stays-cleared." Deliberately uncuttable/recurrent.
The Sunscour distinction is stated as AT MOST one positive clause and the name never appears in the body — the prose defines Gravesimoom positively ("it does not sit and it does not hold ground. It walks.") without a contrast section. Also avoids re-cloning Scaldwhirl (CR2 Wastes whirl), Sunscald (light-predator), Glasswake (heat-leech ooze), Pitchumbra (shadow-beast) — none are migratory tomb-revealing sovereign storms; checked each.

ROLE — leader (legendary): organizes the desert around itself (sheds many of the lesser storms, owns the year, shapes the dune-cults' calendar-scripture and the grave-robber economy). Statblock: legendary actions + lair actions + regional effects (canon-required at CR14+ for a regional menace), Legendary Resistance 3/day, a Searing Simoom recharge cone, blinding/whiteout control, and a Tomb-Walker regional effect (bares buried structures behind it, reburies ahead) that encodes the uncover/rebury circuit.

CANON — element-native (attunedTo magic-fire), fed by a broad fire-element reach under the Sandreach (consistent with Sunscour's Kunagi fire-seam and with leyline-native fauna). The Sandreach as a desert built over a vanished dynasty's tomb-cities draws on the canon necropolis register (the Wastes of Al G'hesh are the named necropolis peninsula; here the buried dead are generic Sandreach antiquity, NOT claimed to be Al G'hesh, to avoid contradicting that entity's specifics). No daemon, no death-strand binding (it is wild elemental weather, no person inside, nothing to lay to rest); the bared "dry intact dead" are ordinary desert-preserved corpses, not undead. No new cosmology beyond the fire-element reach.

EDGES (two, one direction each; reverses compute):
  • cosmology/attunedTo → "magic-fire" (verified: magic-fire.md) — element-native nature, the brief's named edge.
  • culture/originatedIn → "3662" (Sandreach, verified: sandreach.md; originatedIn is place-only ✓) — the Sandreach is both its circuit and its origin. Both edges authorized by the spawn brief ("inhabits/originatedIn 3662 … attunedTo magic-fire"). Reverses not authored.

RESOLUTION BEAT — time-the-circuit / cannot-be-killed-only-read. Distinct from all four siblings (E1 futility-reforming, E2 none, E3 self-dissipation, E4 clearing-buys-a-season). No death-residue closer.

VOICE — definitional opener ("Gravesimoom is what the whole Sandreach becomes…"), hard burstiness (short "It walks." against the long circuit sentences), straight quotes, no boldface, no rule-of-three, no negation construction (the "not the burying… it uncovers" is two concrete contrasting sentences, not a "not X but Y" clause), section headers sentence-case, quest-givers unnamed (antiquaries, grave-robber crew, caravan confederation, dune-cults). Lore-complication: the calendar-cult both serves and gates the trade, and an off-calendar "early walk" hook leaves a real mystery (GM answer: the slip is a tremor in the fire-element reach shifting where the heat draws up — a findable cause, deliberately withheld in-text).

NAMING — "Gravesimoom": grave (the tombs it bares and reburies; the gravity of the apex) + simoom (the deep-desert killing wind it is). Head -simoom fresh (0 prior, productive head used). Single use in batch. Slug creature-gravesimoom collision-checked clean.
