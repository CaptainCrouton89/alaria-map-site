# Alaria Biome / Environment Coverage Survey

**Purpose:** steer where ~500 NEW creatures get aimed. Maps Alaria's real, corpus-derived
environments; rates how thin/dense the existing bestiary is in each; ranks the thinnest biomes with
specific named places (with ids) that beg for signature creatures and have none.

**Method:** enumerated empirically from the corpus — 285 `region` + 698 `wilderness` + 601 `water` +
24 `plane` + 184 `creature` entities. Climate driver per the locked Seasons invariant
(`docs/worldbuilding/systems/seasons.md`): **Bryn is a steerable spotlight-sun**; the warmth-band is
political/fast (sung north or south by Faesong congregations), riding on the slow astronomical baseline
(Aurus near = Faesummer warm; Nydus near = Shadowrift cold). **Poles are cold because the band never
reaches them.** No axial tilt.

**Key reality the numbers expose:** of ~184 `creature` entities, a large share are dragons (apex
predators, ~40 entries), generic D&D-ish fauna, mistyped *places* (e.g. `creature-anuitiklik`,
`creature-aphenlein`, `creature-steppe-of-aziirn`, `creature-deadwalk`, `creature-suki-jungle`,
`creature-dwexes`, `creature-astalani`), or abstractions (`creature-true-name`, `creature-spirit-damage`,
`creature-monsters`, `creature-traveling-encounters`). The true distinct-fauna pool is ~120–130. The
bestiary is **dragon-heavy and biome-poor**: signature non-dragon fauna is concentrated in the frozen
north, jungles, and the undead category, and is desperately thin everywhere water, sand, grass, the
underside planes, and the open sea dominate.

---

## A. The biome/environment list (defining features + exemplar named places & ids)

### Continental frame (the five great masses + island belts)
- **Clueanda** (`388`) — frozen NW crown: twin polar ranges, temperate Middle Sea core, one taxed strait.
- **Rimihuica** (`2453`) — middle continent: northern desert badlands → vast jungle basin → southern Shacklands.
- **Upoceax** (`3341`) — SW: northern desert → elven kingdoms → mountain-ringed giant heartland → polar ice (Venalthier) at its tip.
- **Aboyinzu** (`1388`) — SW rim: temperate NW coast, savanna body, eastern rainforest (Elder Wilds), cold southern wall (Dragon's Spine).
- **Ve** (`1`) — isolated far east: dry savanna/desert north, primordial beast-haunted jungle south.
- **Island belts:** Western Isles (`4165`), Greenwater Isles (`4363`), Northern Isles (`1346`), Free Isles (`3725`), Pindolin (`2306`), plus scores of archipelagos.

### LAND BIOMES

**1. Frozen / polar / glacial / tundra** *(climate driver: beyond Bryn's reachable band — structurally cold; Shadowrift deepens it)*
Defining: permanent ice, glaciers honeycombed with tunnels, frozen steppe, relict warm-era ruins under ice.
Exemplars: Sun-Forsaken North (`region-sun-forsaken-north`), Sun-Forsaken South (`region-sun-forsaken-south`),
Northlands (`1311`), Anu'Itiklik (`1321`), Celedrim Plains (`1248`, frozen steppe), Nysanna Range (`1328`),
Witvein (`1334`, tunnel-glaciers), Venalthier (`4085`, polar SW), Frostmarch Peninsula (`1214`),
Pherezi Imnuttut (`manual-pherezi-imnuttut`, ~1000 mi of lawless ice), Pale Peaks (`2298`), the Knives,
Nirvanis Mtns, Ocean of Azuros / Frozen Sea (`4116`).

**2. Hot desert / dune sea / badlands** *(driver: warm-band-held but arid; rain-shadow)*
Defining: sand seas, ergs, necropolis dunes, salt flats, scorching badlands.
Exemplars: Sandreach (`3662`, spans all N Upoceax to the coast), Dunes of Kunagi (`2651`, in Westrim `2620`),
Dunes of Evioli (`108`), Luquihn Desert (`3689`), Piktiniti Desert (`1114`),
Wastes of Al G'hesh (`manual-mpkmfw20-zmzyd`, desert necropolis), Kazül (`652`), Sequestria (`3674`, savannah
wasteland), Deadwalk (desert of skeletons), northern Ve / Edari fringe.

**3. Steppe / plains / savanna / grassland** *(driver: warm-band core, semi-arid)*
Defining: open grass sea, herd country, nomad/pastoral range, centaur/buffalo plains.
Exemplars: Azawahasi (`440`, Sharabha savanna), Silwyn (`2817`, "the grass sea"), Shiverplains (`759`),
Steppe of Aziirn (`1141` wilderness / Shazuihn `1137`), Rakite (`3604`, buffalo grass-sea), Ta Minn (`801`,
horse-steppe), Edari (`129`, golden savanna), Kadroka (`1606`), The Basin (`430`), Sequestria (`3674`),
centaur plains (separated by Lyagnadarr `3835`).

**4. Tropical jungle / rainforest** *(driver: warm-band-held, wet)*
Defining: dense canopy, river-laced rainforest, beast-haunted primordial jungle, titan-grave wilds.
Exemplars: Innerrim (`2857`, Rimihuica's dark-green interior sea), Elder Wilds (`1806`, ancient rainforest over
dead titans), The Apelands (`1821`), Krell Lands (`211`, Ve), southern Ve jungle (dinosaurs), Suki Jungle
(Chimea `71`), Jungles of Godahi (Qet Yemani `3108`, Eoga `3046`, Da Trang `3037`), Ishnit Jungles
(`2825`/`2798`/`2662`), Gorath (`3178`), Lethos (`3250`), Lyoki Ingi Ingi (`3260`), Dream Jungle (Movasi `4393`),
Greenwater jungles, Howlwood (`193`, Ve), Eyendra (`3961`), The Glog (`2345`).

**5. Temperate forest** *(driver: warm-band edge / Faesummer baseline)*
Defining: mixed/deciduous forest, fae-haunted woods, monster-haunted groves.
Exemplars: M'Svyla (`1623`), Iylovia (`607`, "forests of lies"), Cherry Blossom River Valley (`2869`, Foxborne),
Ryunimir Forest (Uhionai `1179`), Milras Forest, Stipen (`768`), Wildwood (`1195`, orc forest belt),
Chinayaqax Munaga (haunted forest).

**6. Mountain / alpine (non-frozen)** *(driver: altitude over warm band)*
Defining: high peaks, dwarven/giant highlands, tunnel-pierced ranges, leyline-rich crags.
Exemplars: Kharvorn Mtns (`905`), Wurmspine (`2462`), Kelder Mtns (Deo Esari `3498` — titan-blood source),
Sandreach Mtns (`3793`), Gül Mtns / Breidlheiss Basin (`479`, Güli giants), Dragon's Spine (`2201`),
Crystal Mtns, Bellowing Mtns (`2218`), Drystone Mtns (Breia `3799`), Blueshale Peaks (Korrun),
Lyagnadarr Mtns (`3835`), Whistle-Stone Mtns (Glorin).

**7. Swamp / marsh / bog / fen** *(driver: warm-wet lowland, often cursed/toxic)*
Defining: standing water, mangrove, toxic marsh, saltwater swamp, disease-ridden fen.
Exemplars: Plenjorn Swamp (`993`; orc states Glivornax `1022`, Hedroscobb `1036`, Tarn `1150`),
Phirexes (`3087`, fog swamp), Nashua (`2921`, toxic marshland), Shykasas (`3300`, saltwater swamp kingdom),
Ogzwad Swamp (`3104`), Lethos (`3250`, waterlogged jungle peninsula). *(A niche scholar, Vraxuni, exists
specifically for Plenjorn Swamp creature ecology — the ecology is signposted but barely populated.)*

**8. Volcanic / fire / ash** *(driver: geothermal, independent of Bryn)*
Defining: active lavaflow, volcanic isles, ash-fields, World-Fire scars.
Exemplars: Ember Isles (`4210`), Smokestack Island (`4445`), Pelaria (`4418`, volcanic kingdom),
Strymün Isles (`3314`, volcanic), Aknimchuk (`1361`, volcanic south), Crags of Geth (Griselia `591`).

**9. Subterranean / Underrealms** *(the 200-mi tunnel crust beneath the Surfacelands, part of Belagria)*
Defining: caves, deep seams, underground rivers, glacial tunnels, sunless megacaverns.
Exemplars: Caves of Nykthos (`916`), Dwexes (200-mi underground river), Astalani (glacial tunnel system),
Mez (`nation-mez`, Lyzine spider-folk), Argysis (`918`), Gymlstik (`947`, tunnel sub-range),
Emphathum (weightless deep, per `plane-belagria`).

### AQUATIC BIOMES

**10. Open ocean / sea / coastal / abyssal / reef** *(driver: most of the world; warm band & cold seas both)*
Defining: 601 water entities — open ocean, straits, reef shallows, abyssal trenches, poison seas, frozen seas.
Exemplars: Alrock Ocean (`6`), Shattered Sea (`4166`), Gindrik Sea (`3177`), Agreben Sea (`4369`),
Frozen Sea (`4116`), Norswell Sea, Sea of Daggers, Riptear Sea, Dismar Deep, Sea of Reflection (`756`),
Whispering Sea (`1386`), Gray Sea (`587`), **Sea of Fools** (`manual-mph53941-93a8z`, beautiful + slow-poison),
Slumber Deep (`3126`, abyssal Force/Water trench), Tarkhon Strait (`2460`), Dragon's Teeth (`4208`),
Bejeweled Sea (`4375`), Ocean of Elorina.

### VERTICAL / PLANAR ENVIRONMENTS (each is its own "biome" for creature placement)

**11. The Skies (aerial layer)** (`plane-the-skies`) — cloud-lanes for sky ships up to the thin airless
high band beneath the stars (Syngers' country, skystone drifts). Distinct from the Astral.

**12. Astral Plane** (`plane-astral-plane`, `plane-astral-currents`, `plane-celestial-forges`) — the
buoyant-stone sea the slab floats in, lit by Aurus (White Sun); sky trade rides its low currents.

**13. Malstaris** (`plane-malstaris`) — gray emotionless plane of the shadow-dead below the Wastes,
lit by Nydus; ruled by Demegolas/Parliament of Shadows; Breakneck Canyons, the Black Citadel.

**14. Phlethageros / The Wastes / Zylogmus Eternus** (`plane-phlethageros`, `region-the-wastes`,
`region-zylogmus-eternus`) — the slab's cruel underside where gravity reverses: lava-skied Wastes,
radiation, daily tornadoes, chimeric beasts, and a thousand-mile megadungeon labyrinth + the
Stalactites of Geth (`creature-stalactites-of-geth`).

**15. Celestia** (`plane-celestia`) — the Material's mirror flip-side, shaped by mortal belief.

**16. Ethereal / Nethereal overlays** (`plane-ethereal-and-nethereal-planes`) — thread-layers; no living
thing walks them whole. Home of stranded specters only — *narrow authoring surface, not a fauna gap.*

**17. Elemental Planes** (`plane-elemental-planes`) — separate 9-layer stack reached via leylines; source
of Kethic power. Elementals, elemental-knights, void-walkers, stone-titans bleed from here.

**18. Foreign stacks** (Glyssen `plane-glyssen`, Klokas, Lanthornia, Instruxofinum, Epyphiozath, Narglon)
— genuinely alien; incursions only (issoroth from a Glyssen sky-worm; plathk from "other planes").
*Mostly OUT of scope for native creature authoring — use sparingly as incursion-origin flavor.*

---

## B. Density rating per biome (with the existing creatures occupying it)

Legend: **DENSE** = well-stocked · **MEDIUM** = some signature fauna, gaps remain · **THIN** = near-empty
relative to its footprint.

| # | Biome | Rating | Existing creatures occupying it |
|---|-------|--------|---------------------------------|
| 1 | Frozen / polar (esp. NORTH) | **DENSE** (north) | frostwalkers, the-cold-that-hungers, ice-wyrms, jotuns (frost giants), wydlings/icelings, polar-unicorn, northern-roc, imalayka (yak-unicorns), kyth (Nirvanis spectres), feriptus (lich), + white/ice dragons: nabuhe, iorsi-the-terrible, nyinsylys, shananae, niquous, xislmere, zosuun |
| 4 | Tropical jungle / rainforest | **MEDIUM–DENSE** (apex-heavy) | blood-monkeys, monkin, dinosaurs, great-apes-of-the-apelands, wind-singers, anchor-trees, greater-ent, shambling-giants, dream-fangs, machilvoar, singing-trees, hags; dragons: senwyn, pythalomos, ezra-olkanis, pelera, ezelmere, surrey-mahaila, bathemiel, pfustias-adjacent |
| (undead, cross-biome) | Undead / necromantic | **MEDIUM–DENSE** | undead, liches, wights, leather-skeleton, corpse-vampire, ghosts, shades, specters, souljack, lusterwar, flesh-giant, pain-walkers, screamers, corpse-cloud |
| 6 | Mountain / alpine | **MEDIUM** | underbears, ruin-giant, stone-titans, brutemage, mechwurm, imalayka, griffin; dragons: kanzekill, svorinthak, morgnor, findra |
| 9 | Subterranean / Underrealms | **MEDIUM** | underbears, slerp, cirthikin, ratlins, darklings (Lethos), shin-keth (shadow gnolls), the-unmade, magma-lizard, magma-snails, stone-titans, mechwurm |
| 11 | The Skies (aerial) | **MEDIUM** | galebound, sulvyn, lightning-raptor, northern-roc, wyverns, drakes, maned-drake, snagwing, griffin, faeries, pixies, sprites, pseilemori, valkyries; (Syngers race) |
| 5 | Temperate forest | **MEDIUM–THIN** | hags, singing-trees, greater-ent, umbryn, gloam, kimril, snagwing, nelkie |
| 8 | Volcanic / fire | **THIN** | magma-lizard, magma-snails, elebria, cinderbound, vulcanagak (fire dragons), red-devils |
| 13 | Malstaris | **THIN** | shades, umbral-agents, devourer, stalactites-of-geth, volganor; "Mind Fiends, Voids" named but unwritten |
| 17 | Elemental Planes | **THIN** | elemental-knight, void-walker, stone-titans |
| 2 | Hot desert / dune | **THIN** | sand-dragons, julrus-the-fierce, desert-mammoth, twaan (skaag-kin) — that is essentially all |
| 3 | Steppe / plains / savanna | **THIN** | screamers, narcorn, weblin (plains-goblin); therozonaur (domestic) — almost nothing wild & apex |
| 7 | Swamp / marsh / bog | **THIN** | eelapede, rusalka, pfustias (one dragon), sleepers, swamp-heart (a condition), nelkie |
| 12 | Astral Plane | **THIN** | ghosts, nymphs, faeries, mosodori (astral stones), celestial-ripper |
| 10 | Open ocean / coastal / abyssal | **THIN (worst by footprint)** | nylaus-kraken, erzqin, qorgath, tyungula, myapona; water-dragons oboros, straker, lady, symonair, findra; aphoryis (a place) — ~5 true sea-beasts for 601 water bodies |
| 14 | Phlethageros / Wastes / Zylogmus | **THIN (near-empty)** | stalactites-of-geth, volganor, red-devils, plathk; "chimeric beasts" of the Wastes named but unwritten |
| 15 | Celestia | **THIN (near-empty)** | essentially none (belief-shaped mirror) |

---

## C. Ranked thinnest biomes + specific named places (with ids) that beg for signature creatures

Ranked by **(footprint × emptiness)** — biggest payoff for the writer army first.

### 1. OPEN OCEAN / COASTAL / ABYSSAL / REEF — *highest priority*
601 water entities, ~5 real sea-beasts. Most of the world has no signature fauna.
Aim creatures at: **Sea of Fools** (`manual-mph53941-93a8z`, poison-reef ecosystem — should teem),
**Slumber Deep** (`3126`, abyssal Force/Water trench — abyssal/leyline horrors), Alrock Ocean (`6`),
Shattered Sea (`4166`), Gindrik Sea (`3177`), Agreben Sea (`4369`), Frozen Sea (`4116`, cold-water fauna),
Sea of Reflection (`756`), Whispering Sea (`1386`), Riptear Sea, Dismar Deep, Bejeweled Sea (`4375`),
Tarkhon Strait (`2460`, chokepoint predators), reef systems of the Greenwater (`4363`) & Starfish Isles (`3454`).
Needs: pelagic predators, reef swarms, abyssal/trench horrors, coral-symbiotes, leviathans, coastal ambushers.

### 2. HOT DESERT / DUNE SEA — *very high priority*
Enormous deserts, ~4 creatures. Aim at: **Sandreach** (`3662`), **Dunes of Kunagi** (`2651`),
**Luquihn Desert** (`3689`), **Piktiniti Desert** (`1114`), **Wastes of Al G'hesh** (`manual-mpkmfw20-zmzyd`,
necropolis dunes — undead-desert hybrids), Dunes of Evioli (`108`), Kazül (`652`), Sequestria (`3674`).
Needs: dune-burrowers, sand-swimmers, heat-leeches, mirage-predators, scavengers, salt/necropolis fauna.

### 3. STEPPE / PLAINS / SAVANNA / GRASSLAND — *very high priority*
Vast grass seas, ~3 creatures. Aim at: **Azawahasi** (`440`), **Silwyn** (`2817`), **Shiverplains** (`759`),
**Steppe of Aziirn** (`1141`), **Rakite** (`3604`), Ta Minn (`801`), Edari (`129`), Kadroka (`1606`),
The Basin (`430`), centaur plains by Lyagnadarr (`3835`). (Frozen-steppe variant: Celedrim Plains `1248`.)
Needs: herd megafauna, pack hunters, ambush grass-stalkers, burrowing colony beasts, raptor analogues.

### 4. SWAMP / MARSH / BOG — *high priority*
Big swamps, ~5 creatures; ecology explicitly signposted (scholar Vraxuni) yet near-empty.
Aim at: **Plenjorn Swamp** (`993`; states `1022`/`1036`/`1150`), **Phirexes** (`3087`, fog-swamp dread),
**Nashua** (`2921`, toxic marshland — "patient death"), **Shykasas** (`3300`, saltwater swamp),
**Ogzwad Swamp** (`3104`), Lethos (`3250`). Needs: disease-vectors, gas/rot horrors, ambush amphibians,
will-o-wisp/drowning-lure fae, parasitic swarms.

### 5. PHLETHAGEROS / THE WASTES / ZYLOGMUS ETERNUS (slab underside) — *high priority, unique flavor*
An entire hostile inverted-gravity plane + a thousand-mile megadungeon, almost no named fauna; the body
text literally promises "chimeric beasts, radiation, tornadoes" that don't exist yet.
Aim at: **The Wastes** (`region-the-wastes`), **Zylogmus Eternus** (`region-zylogmus-eternus`),
**Phlethageros** (`plane-phlethageros`), Stalactites of Geth environs. Needs: radiation-chimerae,
lava-sky fliers, megadungeon ambush-predators, gravity-inverted hunters, demon lesser-ranks under Volganor.

### 6. VOLCANIC / FIRE / ASH — *medium priority*
Aim at: **Ember Isles** (`4210`), **Smokestack Island** (`4445`), **Pelaria** (`4418`),
**Strymün Isles** (`3314`), Aknimchuk volcanic south (`1361`), Crags of Geth (`591`).
Needs: lava-dwellers, ash-revenants, obsidian fauna, sulfur-vent ecosystems beyond magma-lizard/snail.

### 7. MALSTARIS & THE ASTRAL — *medium priority (whole true planes)*
Malstaris (`plane-malstaris`): names "Mind Fiends" and "Voids" with no entities; Breakneck Canyons /
Black Citadel beg for denizens. Astral (`plane-astral-plane`, `plane-astral-currents`): the sea the world
floats in, with ~5 creatures — needs astral-current predators, buoyant-stone grazers, Aurus-light fauna,
sky-trade-route hazards.

### 8. SUN-FORSAKEN SOUTH / far-south frozen — *medium priority (the north is dense, the south is not)*
The northern ice is well-stocked; the southern polar belt is comparatively empty.
Aim at: **Sun-Forsaken South** (`region-sun-forsaken-south`), **Venalthier** (`4085`),
**Dragon's Spine** (`2201`) high cold, **Pale Peaks** (`2298`, frostwalker origin — more cold-horrors fit),
Bellowing Mtns (`2218`). Needs: south-polar relict megafauna, glacier-ruin guardians, cold-horror variants.

### 9. CELESTIA & ELEMENTAL PLANES — *lower priority, niche*
Celestia (`plane-celestia`) is belief-shaped (author belief-born/mirror entities sparingly). Elemental
Planes (`plane-elemental-planes`) can take more elementals/constructs but are leyline-gated.

### Bonus named single-place hooks that beg for ONE signature creature (and have none)
- **The Apelands** (`1821`) — 40-ft great apes exist, but the "smashed treeline" territorial monster the
  Gamori point to is unwritten; the titan-grave link is open.
- **Caves of Nykthos** (`916`) — has the-unmade; the leyline-cancelled depths can hold more void-touched fauna.
- **Mpehi** (`3761`) / Greenwater deep — Bathemiel is chained here; surrounding deep-water fauna is empty.
- **Dragon's Teeth** (`4208`) — Qorgath births the Erzqin; the reef/island predator web is otherwise empty.
- **Howlwood** (`193`, Ve) — wind-singers only; an isolated-continent forest with room for endemics.
- **Krell Lands** (`211`, Ve) & southern Ve jungle — dinosaurs + Krell; Ve's isolation justifies many endemics.

---

### One-line steer for the writer army
**Stop adding dragons and northern ice-beasts. Aim the bulk of the 500 at WATER, SAND, GRASS, SWAMP, and
the slab-underside planes — the four-fifths of Alaria the current bestiary leaves empty.**
