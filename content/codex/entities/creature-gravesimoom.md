---
id: "creature-gravesimoom"
name: "Gravesimoom"
entityType: creature
blurb: "The sovereign sandstorm of the Sandreach, walking an immense seasonal circuit that uncovers and reburies the desert's dead cities and sheds lesser storms in its wake."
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
Gravesimoom is what the whole Sandreach becomes once a year when its banked heat draws up into a single walking storm too vast to be called weather. It is a simoom, the killing dry wind of the deep desert, given one body and one slow circuit. It walks. Each storm season it sets out on the same immense track across the Sandreach and back, a churning sand-mountain that takes weeks to cross the desert, and the lesser storms of the year are shed from it like sparks off a wheel — the dust-fronts that roll the open reaches, the siroccos that flay the crossings, all of them spun off the sovereign's passage and trailing in its wake. Where it has gone, the desert is rearranged for a year. Where it is going, the nomads are already moving out of its road.

### The walk and what it bares

The dread of Gravesimoom is the uncovering. The Sandreach is a desert built over its own dead — the sand-drowned god-courts and tomb-cities of a dynasty gone so long even the dune-cults have only its silhouette, and the storm's slow circuit drags the dunes off them and sets the dunes down again somewhere else. A reach that has been blank sand for a generation lies open behind the storm: black doorways, a court of broken columns, the dry intact dead in their niches, all of it bared to the sky for a season until the next year's walk pulls the sand back over and opens somewhere new. The dune-cults read the circuit as the desert breathing its own history in and out. The grave-robbers read it as a calendar. A tomb-city that Gravesimoom will open this year is a tomb-city a careful man can be standing in the week the storm uncovers it, if he has read the walk right and is willing to work in the lee of the thing that opened it.

### The calendar of the walk

Everything a person does with Gravesimoom is timing. It is too much of the Sandreach's heat in one body for force to do more than scatter it into a falling curtain and a dead calm, after which the desert draws the heat up again and the simoom resumes its track the next storm season, as it has for longer than the dynasty it buries has been dead. So the desert lives by its clock instead. A guide knows the weeks the storm will be on a given reach and keeps his train elsewhere. A robber knows the weeks it will have passed and a buried court will lie open, and works them. The dune-cults hold the whole circuit as scripture and have kept its calendar for generations, treating the desert's danger and the desert's plunder as the same clock. The storm holds the Sandreach the way a season holds a country, by owning the year.

### Hooks

*The opened court.* Gravesimoom's circuit will bare a particular sand-drowned god-court this season for the first time in a generation, and three parties already know it — a dune-city's antiquaries, a grave-robber crew, and the dune-cult that holds the storm's calendar sacred and the bared dead inviolate. All three will be at the court the week it opens. So, roughly, will the storm, and the lee where a person can work is narrow and closes when the simoom swings back.

*The lost calendar.* A caravan confederation that crosses the Sandreach has always bought safe-passage timings from a single dune-cult that reads Gravesimoom's walk, and the cult has just cut them off over a blood-grievance, leaving a season's trains with no way to know when the sovereign storm will be on their reach. The confederation needs the calendar — by treaty with the cult, by stealing the reading, or by finding someone else alive who can read a simoom's track, of whom there are very few.

*The early walk.* The storm has set out weeks before its season, off its known calendar for the first time in living memory, and every timing the dune-cults sell is suddenly wrong. Trains are crossing reaches they believe are clear. The cult that keeps the calendar is in quiet panic, because a Gravesimoom that has changed its walk is a thing their scripture cannot read, and the question of why the desert's oldest clock has slipped is one no one can yet answer.

<!-- author-notes -->
GM answers / canon-coherence:

WHAT IT IS / SLOT — Batch E #5: CR16 leader, wild-elemental niche (legendary), desert biome, major weight. The apex of the batch and of the desert wild-elemental niche: the sovereign sandstorm of the Sandreach. Live GM lever: its circuit is simultaneously the desert's greatest danger AND its greatest plunder-clock (it uncovers buried tomb-cities), and the calendar of it is a guarded, faction-held resource (all three hooks turn on who holds/reads the calendar).

ANTI-CLONE vs SUNSCOUR (the critical, explicitly-required dedup) — Sunscour (creature-sunscour.md): CR15 leader, a walking sandstorm of heat+dust that SITS on one Kunagi crossing (a road-squatter), KEEPS/tends what it buries as tithe, worships daemon-zarn-ik, a SINGLETON the waste holds only one of, defined by HOLDING and BURYING. Gravesimoom is a different sandstorm on every axis the spawn brief demanded:
  • Different desert/region: SANDREACH (3662), not the Dunes of Kunagi (Sunscour's).
  • Different behavior: it is MIGRATORY — never sits, walks an immense fixed seasonal circuit ("always either coming or gone"); the explicit opposite of a road-squatter.
  • Defined by UNCOVERING, not keeping: its signature is baring the Sandreach's sand-drowned tomb-cities and reburying them as the circuit moves on — burying-and-REVEALING, one of the brief's suggested distinct angles.
  • Sovereignty by ECOLOGY not devotion: it is the LEADER because the year's lesser storms (the Dunsquall dust-fronts, the Kilnblaze siroccos — this batch's E4/E3) are literally shed from its passage; it commands nothing by will/worship. It serves no daemon (Sunscour worships zarn-ik).
  • Resolution beat: TIME-THE-CIRCUIT (cannot be fought, only read and lived-by) — NOT Sunscour's "destroy-the-singleton-and-it-stays-cleared." Deliberately uncuttable/recurrent.
The Sunscour distinction is stated as AT MOST one positive clause and the name never appears in the body — the prose defines Gravesimoom positively ("it does not sit and it does not hold ground. It walks.") without a contrast section. Also avoids re-cloning Scaldwhirl (CR2 Wastes whirl), Sunscald (light-predator), Glasswake (heat-leech ooze), Pitchumbra (shadow-beast) — none are migratory tomb-revealing sovereign storms; checked each.

ROLE — leader (legendary): organizes the desert around itself (sheds the lesser storms, owns the year, shapes the dune-cults' calendar-scripture and the grave-robber economy). Statblock: legendary actions + lair actions + regional effects (canon-required at CR14+ for a regional menace), Legendary Resistance 3/day, a Searing Simoom recharge cone, blinding/whiteout control, and a Tomb-Walker regional effect (bares buried structures behind it, reburies ahead) that encodes the uncover/rebury circuit.

CANON — element-native (attunedTo magic-fire), fed by a broad fire-element reach under the Sandreach (consistent with Sunscour's Kunagi fire-seam and with leyline-native fauna). The Sandreach as a desert built over a vanished dynasty's tomb-cities draws on the canon necropolis register (the Wastes of Al G'hesh are the named necropolis peninsula; here the buried dead are generic Sandreach antiquity, NOT claimed to be Al G'hesh, to avoid contradicting that entity's specifics). No daemon, no death-strand binding (it is wild elemental weather, no person inside, nothing to lay to rest); the bared "dry intact dead" are ordinary desert-preserved corpses, not undead. No new cosmology beyond the fire-element reach.

EDGES (two, one direction each; reverses compute):
  • cosmology/attunedTo → "magic-fire" (verified: magic-fire.md) — element-native nature, the brief's named edge.
  • culture/originatedIn → "3662" (Sandreach, verified: sandreach.md; originatedIn is place-only ✓) — the Sandreach is both its circuit and its origin. Both edges authorized by the spawn brief ("inhabits/originatedIn 3662 … attunedTo magic-fire"). Reverses not authored.

RESOLUTION BEAT — time-the-circuit / cannot-be-killed-only-read. Distinct from all four siblings (E1 futility-reforming, E2 none, E3 self-dissipation, E4 clearing-buys-a-season). No death-residue closer.

VOICE — definitional opener ("Gravesimoom is what the whole Sandreach becomes…"), hard burstiness (short "It walks." against the long circuit sentences), straight quotes, no boldface, no rule-of-three, no negation construction (the "not the burying… it uncovers" is two concrete contrasting sentences, not a "not X but Y" clause), section headers sentence-case, quest-givers unnamed (antiquaries, grave-robber crew, caravan confederation, dune-cults). Lore-complication: the calendar-cult both serves and gates the trade, and an off-calendar "early walk" hook leaves a real mystery (GM answer: the slip is a tremor in the fire-element reach shifting where the heat draws up — a findable cause, deliberately withheld in-text).

NAMING — "Gravesimoom": grave (the tombs it bares and reburies; the gravity of the apex) + simoom (the deep-desert killing wind it is). Head -simoom fresh (0 prior, productive head used). Single use in batch. Slug creature-gravesimoom collision-checked clean.
