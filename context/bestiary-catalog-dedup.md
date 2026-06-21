# Alaria Bestiary — Catalog, Niche-Coverage Matrix, Dedup Index & Voice Cheat-Sheet

Anti-duplication reference for the ~500-creature authoring effort. Read before proposing any new
creature. Repo: `/Users/silasrhyneer/Code/alaria-map-site`, entities in `content/codex/entities/`.

Corpus as of 2026-06-07: **182 `creature-*` files, 140 `daemon-*` files (322 total).**

## How to use this doc

1. **Collision-check first** — search the Dedup Index (§4) for your proposed name AND concept. If it
   exists, pick something else or extend the existing entry instead of duplicating.
2. **Find an empty/thin niche** — consult the Niche-Coverage Matrix (§3) and aim new creatures at
   `EMPTY` and `THIN` rows. The `WELL-COVERED` rows (dragons, undead, element-beings) are saturated —
   only add there with a genuinely new angle.
3. **Match the house voice** — §5. The current standard is **no boldface, straight quotes, no
   rule-of-three, no AI-vocab.** Both shipped exemplars (ice-wyrms, kanzekill) predate the no-bold
   rule and use bold section lead-ins — do NOT copy that. The element-being wave (cinderbound,
   hourbound, galebound, heftbound, shades, specters, wights, ghosts) is the live model.

### Critical corpus caveat: ~35 `creature-*` files are mis-slugged non-creatures

The `creature-` namespace is polluted with places, factions, peoples, and game concepts that are NOT
bestiary entries. They do NOT cover any monster niche. Marked `[X]` throughout. They are:
places (Anu'itiklik, Aphenlein, Aphoryis, Astalani, Blvnird, Bonnetaz, Bygos Shemazari, Chinayaqax
Munaga, Deadwalk, Diskaya, Dwexes, Morelous, Mystum, Stalactites of Geth, Steppe of Aziirn, Suki
Jungle, Ta Akikis, Theramure, Tower of Chains, Turxis Golathi, Ulkevolm, Sunshine Meadows, Singing
Trees), factions/orders (Chronos, Eidlenight Eight, The Fallen), peoples (Atowatowa, Shemazari),
an NPC (Denvil Iron Claw), concepts/mechanics (True Name, Spirit Damage, Swamp Heart, Mosodori),
and empty stubs (Bode, Monsters, This Thing, Traveling Encounters).

---

## 1. Creature catalog (genuine bestiary, grouped by niche)

Format: **Name** — concept · region/biome · cosmological tie · scope · tier(L=file lines).
Scope: SPECIES / SINGLETON / RACE. Tier: footnote→minor→major→legendary (from depth + scale).
DEVELOPED entries (read in full before authoring near them) are flagged ★.

### Dragons — named singletons (SATURATED)
- **Kanzekill** — Force dragon, 400-yr obsessive hunt for stolen true-name · Dragon's Spine · Force leyline · SINGLETON · legendary ★(L101)
- **Agtakkeri** — "The Flayed Banner," dark-green dragon · Shacklands/Tamadrez · — · SINGLETON · major ★(L78)
- **Elebria** — "The Furnace-Dweller," earth/fire dragon · Pindolin Islands/lava · Earth+Fire · SINGLETON · legendary ★(L91)
- **Findra the Glassy-Eyed** — Force dragon who replaced her eyes · Pindolin Islands · Force leyline · SINGLETON · legendary ★(L91)
- **Oboros the Cunning** — Water dragon who collects debts not gold · Pindolin Islands · Water leyline · SINGLETON · legendary ★(L96)
- **Ezra Olkanis** — ancient dragon older than human Upoceax · Eyendra forest/Riin · — · SINGLETON · legendary ★(L82)
- **Pfustias** — swamp dragon of odd temperament · Ogzwad Swamp/Phirexes · Swamp · SINGLETON · major ★(L82)
- **Pelera** — dark-emerald dragon claiming The Glog · Dragon's Spine Coast · — · SINGLETON · major ★(L69)
- **Chavux** — wild green dragon raiding Adron's strait, untouchable (Naga taboo) · The Blades · — · SINGLETON · major ★(L59)
- **Velorax the Unfinished** — young dragon frozen mid-time-stop above Elderran · Old Tolaria · temporal · SINGLETON · major ★(L58)
- **Lady** — teal dragon at Force/Void leyline intersection · near Tyvern · Force+Void leyline · SINGLETON · major ★(L53)
- **Bathemiel** — chained dragon bound beneath Mpehi pre-human · Free Isles · — · SINGLETON · major ★(L44)
- **Surrey Mahaila** — Dwelyn queen's ancient emerald protector of Enapay · — · — · SINGLETON · major ★(L41)
- **Symonair** — blue dragon claiming his namesake lake · orc lands · — · SINGLETON · major ★(L41)
- **Eyatora** — eldest child of Nagatayora, keeper of the Nagayeshi hatch-ground · — · dragon-progenitor line · SINGLETON · major ★(L29)
- **Senwyn the Agonizer** — dragon of venomous snakes · — · — · SINGLETON · minor (L34)
- **Pythalomos** — dragon of constrictor snakes · — · — · SINGLETON · minor (L32)
- **Svorinthak** — ancient dragon splitting Luquihn Desert from centaur plains · Lyagnadarr Mts · — · SINGLETON · minor (L25)
- **Zosuun** — albino dragon of coastal Gümloskos · Ocean of Azuros · — · SINGLETON · minor (L21)
- **Straker** — tidal dragon · — · tides · SINGLETON · minor (L19)
- **Nyinsylys** — white dragon of glacial highlands · Nirvanis/Knives, Kharvorn · cold · SINGLETON · minor (L19)
- **Shananae** — white dragon of western Nysanna Range · — · cold · SINGLETON · minor (L17)
- **Niquous** — white dragon of central Nysanna Range · — · cold · SINGLETON · minor (L17)
- **Ural of the Third Moon** — purple dragon · — · — · SINGLETON · minor (L17)
- **Tepheranos** — black dragon, brother of Rothogomos · — · — · SINGLETON · footnote (L16)
- **Rothogomos** — black dragon, brother of Tepheranos · — · — · SINGLETON · footnote (L15)
- **Xislmere** — far-north dragon · Knives Mts · — · SINGLETON · footnote (L15)
- **Ezelmere** — dragon saint of the Ythari elves · — · — · SINGLETON · footnote (L13)
- **Iorsi the Terrible** — cruel dragon of wind/snow/ice · — · cold · SINGLETON · footnote (L13)
- **Julrus the Fierce** — sand dragon · desert · — · SINGLETON · footnote (L13)
- **Morgnor** — dragon ruling the Hills of Red Gold · — · — · SINGLETON · footnote (L13)
- **Nabuhe** — evil dragon goddess of winter · — · cold · SINGLETON · footnote (L13)
- **Saygheod the Forgotten** — vengeful forgotten dragon · — · — · SINGLETON · footnote (L13)
- **Strolzaq** — pet dragon of Bzulakar · — · — · SINGLETON · footnote (L13)
- **Nyinsyls** — (empty blurb) dragon · — · — · SINGLETON · footnote (L13)
- **Nagatayora** — the First Dragon / Dragon Allfather, Nagayeshi · — · Gaea's creation · SINGLETON/progenitor · major (L17, tagged hero)

### Draconic species & dragon-kin (WELL-COVERED)
- **Dragons** — species overview: Nagatayora's near-immortal line, hatch at Nagayeshi, scattered since Shattering · global · Gaea-made · SPECIES · legendary ★(L73)
- **Vulcanagak** — fire dragons (species) · — · Fire · SPECIES · minor (L20)
- **Wyverns** — two legs/two wings · — · — · SPECIES · footnote (L13)
- **Drakes** — small wyvern-kin · — · — · SPECIES · footnote (L13)
- **Maned Drake** — furry lion-maned drakes · — · — · SPECIES · footnote (L13)
- **Lindworms** — vicious stupid dragon-descendants · — · — · SPECIES · footnote (L13)
- **Sand Dragons** — not true dragons, breath-weapon convergent · desert · — · SPECIES · footnote (L15)
- **Anthorlax** — 18-ft blue-scaled lizard creatures · — · — · SPECIES · footnote (L13)
- **Talathere** — human-looking dragon-descendants who can dominate dragons · — · draconic blood · RACE · footnote (L13)

### Element-beings & strand-bound haunts (SATURATED — the current-standard cosmology wave)
These embody the "what it leaves behind when it dies" move and the three-strand death model. All ★.
- **Cinderbound** — ash-bodied, Yolus-fire welded into the dying at the World Fire · burned country · Fire(attunedTo magic-fire) · SPECIES · major ★(L77)
- **Hourbound** — lives desynced from the world's clock, Izzus fused in · Besnoumeru/Nektuna · Time(magic-time) · SPECIES · major ★(L93)
- **Heftbound** — miners fused with Dynus force at the Implosion breach · the Collapse crater · Force(magic-force) · SPECIES · major ★(L74)
- **Galebound** — high-air beings into whom Sulus fused, scatter on the wind · open sky · Air(magic-air) · SPECIES · major ★(L47)
- **Frostwalkers** — animated ice + frozen flesh, drawn to heat in deep winter · Pale Peaks · Water/cold-Kethic(magic-water) · SPECIES · legendary ★(L91)
- **Ice Wyrms** — serpents of Pelus-ice that swim through glacier · Pale Peaks · Water/Pelus(magic-water) · SPECIES · legendary ★(L88) [also apex predator]
- **Sulvyn** — Sulus-air briefly self-coheres, holds form a few breaths · high sky · Air(magic-air) · SPECIES · minor ★(L40)
- **Stone Titans** — Golus-substance walking the deep seams, leaves nothing · deep earth · Earth(magic-earth) · SPECIES · minor ★(L33)
- **Void Walker** — Nilus given form + agency, un-makes what crowds it · — · Void(magic-void) · SPECIES · minor ★(L35)
- **The Unmade** — void-bound remnant, half-erased · Caves of Nykthos · Void(magic-void) · SINGLETON · minor (L21)
- **Elemental Knight** — war-construct: elemental-plane fragment in sealed armor · — · elemental(construct) · SPECIES · major ★(L57)

### Undead & death-strand entities (SATURATED)
Grounded in the three-strand death model (soul→Astral, shadow→Malstaris, spirit→Celestia).
- **Undead** — overview: a death-strand kept from leaving rises, mostly mindless/enslaveable · — · death · SPECIES · major (L33)
- **Specters** — soul/shadow stranded mid-transit, bound to maker · — · necromancy/overlay · SPECIES · major ★(L54)
- **Shades** — a freed shadow in the Malstaric kingdoms, holds the dead's secrets · Malstaris · shadow-strand(inhabits malstaris) · SPECIES · major ★(L50)
- **Ghosts** — a freed soul stranded in the Astral, will-less husk of light · Astral · soul-strand(inhabits astral) · SPECIES · major ★(L44)
- **Wights** — corpse-undead keeping cunning + spite via held shadow · — · shadow-strand · SPECIES · major ★(L38)
- **Souljack** — captive soul clamped into bone armor by Deoric thread-work · — · Deoric/soul-binding(inhabits material) · SPECIES · minor ★(L32)
- **Liches** — split their spirit in two, run on a stolen soul+shadow · — · spirit-splitting · SPECIES · footnote (L13)
- **Feriptus** — powerful reclusive lich in fortress Ipt · far N, Nirvanis Mts · necromancy · SINGLETON · footnote (L15)
- **Corpse Vampire** — halflings who turn on death · — · death · SPECIES · footnote (L13)
- **Leather Skeleton** — emaciated skin-and-bones undead · — · death · SPECIES · footnote (L13)
- **Flesh Giant** — colossal undead giant · — · death · SPECIES · footnote (L13)
- **Lusterwar** — combat-revenants who return to keep fighting · — · death · SPECIES · footnote (L13)
- **Pain Walkers** — radiate intensifying pain · — · — · SPECIES · footnote (L16)
- **Screamers** — wailing women lost on plains · plains · — · SPECIES · footnote (L13)
- **Kyth** — spectral ghost-like cave-dwellers · Nirvanis Mts · — · SPECIES · footnote (L17)
- **Ven** — spirit-slaves kept in jars/containers · — · spirit-binding · SPECIES · footnote (L15)
- **Namespeakers** — gold-tattooed, raven-children · — · — · SPECIES/RACE · footnote (L13)
- **Corpse Cloud** — insects that swarm the dead · — · — · SWARM · footnote (L13) [also scavenger/swarm]

### Aberrations, cosmic horror & demons (covered, room for more)
- **The Cold That Hungers** — the thing that killed titan Vorukar, now dormant · Pale Peaks · cosmic/titan-killer · SINGLETON · legendary ★(L102)
- **Issoroth** — reassembling from a wrecked Glyssen sky-worm + the minds of the curious · Veluminante/Free Isles · cosmic-horror/remnant · SINGLETON · major ★(L56)
- **Umbral Agents** — Malstaris-native enforcers, first through a Shadowrift, never alive · Malstaris · shadow-plane(inhabits malstaris) · SPECIES · major ★(L46)
- **Hykravones** — a titan returned from exile, the Gray Prince, sleeps beneath earth · — · titan · SINGLETON · minor (L28)
- **Volganor** — King of Demons, lord of the Stalactites of Geth · Malstaris/Geth · demon-lord · SINGLETON · footnote (L13)
- **Plathk** — ravenous yellow-orange demons from other planes · planar · planar-intrusion · SPECIES · footnote (L13)
- **Red Devils** — (empty blurb) demons · — · — · SPECIES · footnote (L13)
- **Celestial Ripper** — 200-ft planar-traveling beast · planar · planar · SPECIES · footnote (L13)
- **Devourer** — huge maw, swallows anything · — · — · SPECIES · footnote (L13)
- **This Thing** — (empty stub) · — · — · — · footnote (L13)

### Giants, titans & colossi (WELL-COVERED at footnote tier)
- **Titan** — titans created by Azus (overview) · — · titan/Azus · SPECIES · footnote (L15)
- **Titanwurm** — extinct, up to 200 mi long, larger than mountains · — · — · SPECIES(extinct) · footnote (L13)
- **Anchor Trees** — colossal 300-ft Elder Wilds trees · Elder Wilds · titan-tagged/supernatural flora · SPECIES · major ★(L55) [also plant]
- **Greater Ent** — colossal living trees · — · — · SPECIES · footnote (L15, legendary-tagged) [also plant]
- **Jotuns** — frost giants · cold · — · SPECIES/RACE · footnote (L13)
- **Shambling Giants** — moss-and-tree-covered giants · forest · — · SPECIES · footnote (L13)
- **Ruin Giant** — stone giants, foodless, drawn to guard ruins · ruins · — · SPECIES · footnote (L13) [also construct]
- **Gallows Giant** — huge but horribly malnourished giant · — · — · SPECIES · footnote (L13)
- **Brutemage** — giant mages · — · — · SPECIES · footnote (L13)
- (see also Stone Titans under Element-beings; Flesh Giant under Undead)

### Apex predators & megafauna beasts (covered at footnote tier; thin on DEVELOPED)
- **Great Apes of the Apelands** — 40-ft territorial primates, dominant predators · Apelands/Elder Wilds · — · SPECIES · major ★(L40)
- **Wind-singers** — massive solitary apes, eerie canopy chorus · Howlwood/Edari/Ve · — · SPECIES · major ★(L40)
- **Northern Roc** — blue-white roc with full wind control, cold-immune · far N · wind · SPECIES · footnote (L13) [also aerial apex]
- **Lightning Raptor** — pterodactyl that hunts in thunderstorms, hauls prey skyward · — · lightning · SPECIES · footnote (L13) [also aerial]
- **Underbears** — large gray-green tunnel-bears · subterranean · — · SPECIES · footnote (L13) [also subterranean]
- **Monkin** — carnivorous ape-like hominids · jungle · — · SPECIES · footnote (L13)
- **Blood Monkeys** — blood-drinking monkeys · jungle · — · SPECIES · footnote (L13) [also scavenger]
- **Dinosaurs** — wingless dragon-kin · southern jungles of Ve · — · SPECIES · footnote (L13)
- **Therozonaur** — dumb, pain-immune, domesticated giant beast · — · — · SPECIES · footnote (L13) [also domestic]

### Prey / herd / ambient fauna (THIN — mostly footnote one-liners, monster-flavored)
- **Desert Mammoth** — very docile megafauna · desert · — · SPECIES · footnote (L13)
- **Imalayka** — yak-unicorns of the mountains · mountains · — · SPECIES · footnote (L13)
- **Polar Unicorn** — giant shaggy white single-horn beast · polar · — · SPECIES · footnote (L13)
- **Narcorn** — unicorn-bull · — · — · SPECIES · footnote (L15)
- **Myapona** — hippo-tuna cross · water · — · SPECIES · footnote (L13)

### Aquatic & sea monsters (THIN — all footnote)
- **Nylaus Kraken** — sea-snake, 100-ft body · sea · — · SPECIES · footnote (L13)
- **Qorgath** — giant sea monster that births the Erzqin · Dragons' Teeth · — · SINGLETON/breeder · footnote (L13)
- **Erzqin** — bug-eyed 4-armed crustacean sea monsters · Dragons' Teeth · — · SPECIES · footnote (L13)
- **Tyungula** — giant king crab · Solemn Sea · — · SPECIES · footnote (L13)
- **Eelapede** — giant disease-carrying swamp centipedes · swamp · — · SPECIES · footnote (L13) [also vermin]

### Aerial (covered via draconic + fae; few pure flyers)
- **Griffin** — lion body, eagle head · — · — · SPECIES · footnote (L13)
- **Snagwing** — red winged bat-cats · — · — · SPECIES · footnote (L13)
- **Pseilemori** — pretty little winged creatures · — · — · SPECIES · footnote (L13)
- **Valkyries** — majestic winged race · — · — · RACE · footnote (L23)
- (see Northern Roc, Lightning Raptor above; Synger Ship is a vehicle-encounter, [X])

### Subterranean / cave (THIN)
- **Slerp** — white slimy translucent cave mantis · caves · — · SPECIES · footnote (L13) [closest thing to an ooze]
- **Cirthikin** — large burrowing praying-mantis creatures · underground · — · SPECIES · footnote (L13)
- **Kimril** — goat-legged crazy "earthling" creatures · — · — · SPECIES · footnote (L13)
- **Magma Lizard** — obsidian teeth, drips lava, t-rex build · volcanic · Fire · SPECIES · footnote (L13)
- **Magma Snails** — variable-size lava snails · volcanic · Fire · SPECIES · footnote (L13)
- **Mechwurm** — gnome-built aether-powered wurm · mountains · aether/construct · SPECIES · footnote (L13) [also construct]
- (see Underbears above)

### Fey / nature spirits (covered)
- **Faeries** — beings of light, children of Aurus, descend at Faesummer · — · Astral/Aurus(inhabits astral) · SPECIES · minor (L19)
- **Nebúlkano** — blind "star hags" · — · — · SPECIES · minor (L23)
- **Pixies** — Faesong condensed into flesh (see Pixie race entry) · — · Faesong · SPECIES · footnote (L15)
- **Nymphs** — servants of Aurus · — · Aurus · SPECIES · footnote (L13)
- **Sprites** — fae of happiness/joy · — · Faesong · SPECIES · footnote (L13)
- **Nelkie** — small fae spawned in despair, feed on misery · — · Faesong(dark) · SPECIES · footnote (L13)
- **Hags** — nature-attuned, hostile to those wrecking forests · forest · nature · SPECIES · footnote (L13)
- **Sleepers** — hag-like, force irresistible sleep on aware victims · — · — · SPECIES · footnote (L14)
- **Gloam** — furry wings, goat legs/head, human arms · — · — · SPECIES · footnote (L13)

### Mind / dream / psychic (THIN)
- **Dream Fangs** — bite sends prey into hallucinations · — · — · SPECIES · footnote (L13)
- **Machilvoar** — 7-ft tall, feed on human children · — · — · SPECIES · footnote (L15)
- (see Sleepers above; Issoroth above is the developed mind-horror)

### Vermin / insectoid / swarm (THIN)
- **Ratlins** — goblin-rat hybrids, breed fast, plague cities · cities · — · SPECIES · footnote (L15)
- **Corpse Cloud** — insect swarm on the dead · — · — · SWARM · footnote (L13)
- (Eelapede, Cirthikin, Slerp listed above)

### Plant / fungal (THIN — plant only; fungal EMPTY)
- **Anchor Trees**, **Greater Ent**, **Shambling Giants** — listed above
- **Singing Trees** [X-ish] — syren-like trees · forest · — · (place-flavored stub L13)
- NO fungal creatures anywhere.

### "Lesser humanoid monster" races & goblinoids (covered — many are RACE entries)
- **Vexlings** — apex predators of the Moon Wilds: spider-goblin hive, hypnotic gaze, corrosive silver blood, now moving as one army · Moon Wilds/Gorath/Shacklands · — · RACE/hive · major ★(L73) [also swarm/hive predator]
- **Darklings** — pitch-black goblins, supernatural darkness affinity · Lethos/Shacklands · Dark(magic-dark) · RACE · major ★(L76)
- **Rootborn** (file: gillykin) — "not born," transformed beings · Lethos/Shacklands · transformed · RACE · major ★(L67)
- **Twaan** — larger, fiercer, hostile relatives of the skaag · Westwilds · — · RACE · major ★(L46)
- **Orcs** — orc overview · — · — · RACE · minor (L24)
- **Shin-keth** — shadow gnolls · — · Dark(magic-dark) · SPECIES/RACE · footnote (L17)
- **Umbryn** — large dark-attuned panther-like beasts · — · Dark(magic-dark) · SPECIES · footnote (L17)
- **Weblin** — plains-goblins, tan, potbellied · plains · — · RACE · footnote (L13)
- **Wydlings** — "icelings," icy-blue fur-clad goblins · cold · — · RACE · footnote (L13)
- **Trolls** — stupid large brown-green humanoids · — · — · SPECIES · footnote (L13)
- **Coin Imp** — merchant's pet imp · the West · — · SPECIES · footnote (L13)

### Mis-slugged non-creatures `[X]` (NOT bestiary — see §How-to caveat)
Anu'itiklik, Aphenlein, Aphoryis, Astalani, Atowatowa, Blvnird, Bode, Bonnetaz, Bygos Shemazari,
Chinayaqax Munaga, Chronos, Deadwalk, Denvil Iron Claw, Diskaya, Dwexes, Eidlenight Eight, The Fallen,
Monsters, Morelous, Mosodori, Mystum, Shemazari, Spirit Damage, Stalactites of Geth, Steppe of Aziirn,
Suki Jungle, Sunshine Meadows, Swamp Heart, Ta Akikis, Theramure, This Thing, Tower of Chains,
Traveling Encounters, True Name, Turxis Golathi, Ulkevolm. (Synger Ship = vehicle-encounter.)

---

## 2. Daemon roster (140) — for dedup + cosmological ties

Daemons are gods/spirits in Celestia sustained by prayer (life-tithe). Not "monsters," but relevant
because a new creature may be `createdBy` / worship-tied to one, and names must not collide. Organized
by cohort (from blurbs). Domain in parentheses. Most are minor/standard (L20-27); legendary ones ★.

### Dead — Golden Age cohort (slain in God War / Long Winter ~75 kya)
Aedorath (harvest), Asha (deserts/wastes), Belláath (mountains/ascent), Bevvon (feast/ecstasy),
Borráath (fatherhood/lineage), Brethis (night/dreams/prophecy), Cessaréth (ritual purity), Drevun
(earth/stone — last GA god to die), Ezzaróth (the hunt/predator-prey), Graelith (knowledge/libraries),
Helluneth (music/oral memory), Henélleth (mercy/forgiveness), Kaerath (forge fire), Krathokh (the
anchor-vessel binding rite) ★, Morvith (death/transition), Ollureth (the moons/tidal magic), Onnoróth
(rivers/irrigation), Ornath (sky/lightning/storm), Otho (threshold/crossing), Otrakh (madness/seer),
Ozravak (plague/contagion), Romath (kingship/law), Sorveth (sunlight/day/truth), Sulvath
(love/beauty/desire), Therríneth (secrets/mystery cults), Uzdakh (monstrous deep/averted gaze), Uzgaruk
(vengeance), Vaelos (war/honor/conquest), Vassanéth (fate/oaths — first GA casualty), Vraskún (judgment
of souls/Astral threshold), Vrokún (wilderness beyond cities), Vyrréth (cold/winter/still killing),
Yelláreth (motherhood), Dyos (sacrifice/divine war — his cult's act ended the God War) ★.

### Dead — Craggus era cohort
Drollaróth (first ploughing), Harath (healing/herbs), Hellaréth (childbirth/first year), Krakkek
(failed sacrifice/broken altar), Mernath (mourning/legacy), Oshtravak (the thawing waste), Sallaróth
(salt/preservation), Solek (hearth fire/home), Tylloréth (trade/roads), Tyvak (strength/iron/labor),
Vai-Vai (messengers/heralds), Veldrath (protection/shields), Verréneth (fortifications/night-watch),
Vossuróth (wandering scholar), Vrazokh (cremation/pyre).

### Current cohort (living pantheon — the worship economy in motion)
Aelwennar (language/song-archive), Amvinwir (the long-lived city), Aneryxika (island navigation),
Asha→(no, dead), Aurigeum (captured sun/liquid sunlight), Azak (time/clairvoyance/omens), Banaki
(controlled rage), Bexlex (jungle flame/controlled burn), Bylzar (propagation/continuity/gold),
Craggus (god of all mankind after the Long Winter — greatest mortal-born deity) ★, Drashweir
(sky-cavalry/mount-bond), Driftorf (luck-at-sea/gambler's tide), Drmnuul (living stone/deep silence),
Drøm the Patient-Mountain (mountain-shoulder/the slow weight), Drømgar (siege endurance/sealed door),
Elvanweir (poison + democracy), Eluvarin Aelweir (the First Grove/elven dead), En'tashri
(slave-chain/conquest), Foedros (contract/notaries — rising), Frostgrim (frozen waste/hook-and-line),
Gavelos (sea/safe passage), Ghet (freedom/truth — golem who overthrew his master, rising), Grømnuul
(clan-lineage/ancestor-memory), Glutheim (flowing lava/irreversible change), Gromnuul→see Grømnuul,
Hrugobbi (blood-pact/ancestor-armor), Ikvanel (illusion/the prank), Íritiv (theft/alacrity), Ix'Moreth
(crystal-light/stillness), Ix'Vashlu (poisoner's patience), Ix'Vranok (chieftain-by-combat), Jingu
(flame — Flame Twin), Karnaeum (magma-interior/sacred fury), Khalweir (ancestor-voice), Khravobi (blade
discipline/sworn companion), Kiev (flame — Flame Twin), Korn (caste-order/labor as prayer), K'rovaxi
(warband honor/Iron Father), Krazhaya (giant-blood/sea-storm), Krondeum (hammered iron/anvil),
Kraselium (memory-in-exile/diaspora), Krunites (iron/industrial discipline), Kryviel (winter-as-entropy/
emotional vampirism), Kuzvarakt (salt/the chain/the broken human — slaver), Lethring (shadow/ambush),
Lorus (darkness — one of the oldest living, survives on primal fear), Marazin (slow current/hidden
water), Marolan (corsair honor/wave-pact), Mjulya (good will — opponent of Talressses), Mudzwa
(raptor-hunt/jungle canopy), Nellwen (hearth/shared meal — pan-halfling), Olisea (green-water shore/
arrival), Phrelen (alchemy/volatile vapor), Qhytheryx (echo/depth/the sinkhole's answer), Qoponatai
(health/strength), Sainu (violence/pain/suffering), Selvauria (wild-running/the herd as one), Shak Shak
(pyre/oath/fire-tattoo — pan-goblin), Shrazvi (canopy-call/the carrying voice), Skuznek (scorpion cult/
venom-as-virtue), Solas (cunning/wit/humor), Stravko (scholar-tattoo/living ink), Talressses
(manipulation/false prophecy) ★, Tareki (tactical mind/the general's burden), Thrygar (primal howl),
Tixpi (gemstone mechanism/clockwork-prayer), Tromaran (deep-current/the strike from dark water),
Trømgodd (glorious combat/self-inflicted wounds), Trøndmar (wolf-pact/snow-track), Tytheraxi (agony as
purification), Tyvarn (volcanic island/forge under the sea), Uihona (tree-rebirth/cyclic renewal), Uun
(satisfaction & disillusionment), Vaeloten (silence/the sight-bond), Vaerivra (trackless forest/
immediate justice), Varn (wakefulness/productivity), Velaendor (sea-current/oceanic memory — pan-kendor),
Velarion (civic mankind/polity), Velyv (the unseen hand/secret patronage), Vrak'nik (blood-binding/
shaman-pact), Xibrik (reef-craft/coral architecture), Xikraen (oyster-shell blade/silent kill), Ystaeria
(ice-glass/mathematical precision), Zarn'ik (desert survival/sand-spirit watch).

### Rising cohort (newest ascensions)
The Ash-Bearer (war-witness/the conquered's dead), Foedros (contract), Ghet (freedom/truth), The
Hide-Lender (beast-soul binding/animistic communion), The Ladder-Blesser (coin-and-contract/noble-
merchant), The Bell-Witness (chivalric courage/mount-bond), Tiira (goddess of the silver elves —
memory-wiped) ★, The Unhealed (wound-and-witness — cosmologically newest daemon), Vrazhdaya (the broken
spear/defiance — Dark Ages veterans), Xalvaakr (scarred memory/vengeance of the displaced).

---

## 3. Niche-coverage matrix

Status: **FULL** (saturated, add only with a sharp new angle) · **OK** (covered, room for depth) ·
**THIN** (few + mostly footnote stubs — prime targets) · **EMPTY** (open — highest-value targets).

| Niche | Status | Examples (ids = file slugs) |
|---|---|---|
| Dragon — named singleton | FULL | kanzekill, elebria, oboros, findra, ezra-olkanis, pfustias, pelera, chavux, lady, bathemiel (+25 more) |
| Dragon — species/draconic | FULL | dragons, vulcanagak, wyverns, drakes, maned-drake, lindworms, sand-dragons, talathere |
| Strand-born elemental (wild) | OK | sulvyn (air), stone-titans (earth), void-walker (void), ice-wyrms (water) — earth/air/void/water done; **no wild Fire/Force/Time/Light/Lightning/Dark elemental** |
| Element-bound haunt ("-bound" family) | FULL | cinderbound (fire), galebound (air), heftbound (force), hourbound (time), frostwalkers (water) — **gaps: earth-bound, void-bound (only the-unmade singleton), dark/light/lightning-bound** |
| Undead — classic | FULL | undead, ghosts, shades, specters, wights, liches, souljack, leather-skeleton, flesh-giant, corpse-vampire, lusterwar |
| Strand-bound death variant | FULL | ghosts(soul/Astral), shades(shadow/Malstaris), specters(mid-transit), wights — the death cosmology is thoroughly mapped |
| Aberration / cosmic horror | OK | the-cold-that-hungers, issoroth, the-unmade — only 2-3 developed; room for more bespoke horrors |
| Demon / planar-intruder | THIN | volganor, plathk, red-devils, celestial-ripper, umbral-agents — mostly footnote stubs |
| Construct | THIN | elemental-knight (★ only developed), mechwurm, ruin-giant, souljack — few; clockwork/golem space open |
| Giant | OK | jotuns, shambling-giants, ruin-giant, gallows-giant, brutemage, stone-titans, flesh-giant — many but all footnote except stone-titans |
| Titan / colossus | OK | titan, titanwurm, hykravones, the-cold-that-hungers, anchor-trees — mostly singletons/extinct |
| Dragon/draconic (covered above) | FULL | — |
| Apex predator (terrestrial) | OK | great-apes, wind-singers, ice-wyrms, underbears, monkin — only apes developed; big-cat/wolf/reptile apex space open |
| Megafauna | OK | titanwurm, celestial-ripper, desert-mammoth, dinosaurs, therozonaur — thin on developed |
| Prey / herd animal | THIN | desert-mammoth, imalayka, polar-unicorn, narcorn — all footnote; no developed herd ecology |
| Ambient / background fauna | THIN | myapona, snagwing, pseilemori — almost nothing; world lacks ordinary animals |
| Scavenger | THIN | corpse-cloud, blood-monkeys — barely 2; carrion-ecology wide open |
| Aquatic / sea monster | THIN | nylaus-kraken, qorgath, erzqin, tyungula, myapona — all footnote; no developed deep-sea entry |
| Aerial | OK | northern-roc, lightning-raptor, griffin, snagwing, pseilemori, valkyries (+draconic+fae) — pure-flyer ecology thin |
| Subterranean / cave | THIN | slerp, cirthikin, kimril, magma-lizard, magma-snails, underbears, mechwurm — all footnote |
| Vermin / insectoid | THIN | ratlins, eelapede, cirthikin, slerp, corpse-cloud — few, all footnote |
| Swarm (behavior) | THIN | corpse-cloud, ratlins, vexlings(hive) — only vexlings developed |
| Ooze / slime | **EMPTY** | slerp is the only slimy thing and it's a mantis. **No true ooze/slime/jelly anywhere.** |
| Plant creature | THIN | anchor-trees, greater-ent, shambling-giants, singing-trees — only ents; no carnivorous/mobile flora |
| Fungal | **EMPTY** | nothing. No fungal creature, spore-beast, or mycelial entity exists. |
| Fey / nature spirit | OK | faeries, pixies, sprites, nymphs, nelkie, hags, nebulkano, sleepers, gloam — fae-of-emotion space well-seeded |
| Mind / dream / psychic | THIN | dream-fangs, machilvoar, sleepers, issoroth — only issoroth developed |
| Goblinoid / lesser humanoid | OK | darklings, vexlings, weblin, wydlings, shin-keth, ratlins, trolls, orcs, twaan, rootborn |
| Beast tied to a daemon (createdBy) | **EMPTY** | no creature currently authored as a daemon-spawned beast — wide-open cosmological hook |
| Vehicle / animate object | THIN | synger-ship, mechwurm — almost none |

### Highest-value targets for new authoring
1. **Ooze / slime / jelly** — totally empty.
2. **Fungal / spore / mycelial** — totally empty.
3. **Daemon-spawned beasts** (`origin/createdBy` → a daemon) — empty; 140 daemons available as origins.
4. **Ambient fauna, prey/herd, scavengers, ordinary animals** — the world is nearly all monsters; it
   needs the bottom of the food chain (this also feeds the apex predators that already exist).
5. **Wild & bound elementals for the uncovered elements** — Fire/Force/Time/Light/Lightning/Dark have
   no wild elemental or "-bound" haunt; the framework (§5 death-residue move) is established and reusable.
6. **Developed aquatic / subterranean / vermin** — many footnote stubs to either expand or surround.

---

## 4. Dedup index (flat alphabetical — collision-check here first)

`[X]` = mis-slugged non-creature (place/faction/concept/people), not a real bestiary entry.
`[D]` = daemon. Plain = genuine creature.

Aedorath[D], Aelwennar[D], Agtakkeri, Amvinwir[D], Anchor Trees, Aneryxika[D], Anthorlax, Anu'itiklik[X],
Aphenlein[X], Aphoryis[X], Asha[D], Ash-Bearer (The)[D], Astalani[X], Atowatowa[X], Aurigeum[D], Azak[D],
Banaki[D], Bathemiel, Belláath[D], Bell-Witness (The)[D], Bevvon[D], Bexlex[D], Blood Monkeys, Blvnird[X],
Bode[X], Bonnetaz[X], Borráath[D], Brethis[D], Brutemage, Bygos Shemazari[X], Bylzar[D], Celestial Ripper,
Cessaréth[D], Chavux, Chinayaqax Munaga[X], Chronos[X], Cinderbound, Cirthikin, Coin Imp, Corpse Cloud,
Corpse Vampire, Craggus[D], Cessaréth[D], Darklings, Deadwalk[X], Denvil Iron Claw[X], Desert Mammoth,
Devourer, Dinosaurs, Diskaya[X], Dragons, Drakes, Drashweir[D], Dream Fangs, Drevun[D], Driftorf[D],
Drmnuul[D], Drollaróth[D], Drøm the Patient-Mountain[D], Dromgar/Drømgar[D], Dwexes[X], Dyos[D],
Eelapede, Eidlenight Eight[X], Elebria, Elemental Knight, Eluvarin Aelweir[D], Elvanweir[D], En'tashri[D],
Erzqin, Eyatora, Ezelmere, Ezra Olkanis, Ezzaróth[D], Faeries, Fallen (The)[X], Feriptus, Findra the
Glassy-Eyed, Flesh Giant, Foedros[D], Frostgrim[D], Frostwalkers, Galebound, Gallows Giant, Gavelos[D],
Ghet[D], Ghosts, Gloam, Graelith[D], Great Apes of the Apelands, Greater Ent, Griffin, Glutheim[D],
Grømnuul[D], Hags, Harath[D], Heftbound, Hellaréth[D], Helluneth[D], Henélleth[D], Hide-Lender (The)[D],
Hourbound, Hrugobbi[D], Hykravones, Ice Wyrms, Ikvanel[D], Imalayka, Iorsi the Terrible, Íritiv[D],
Issoroth, Ix'Moreth[D], Ix'Vashlu[D], Ix'Vranok[D], Jingu[D], Jotuns, Julrus the Fierce, Kaerath[D],
Kanzekill, Karnaeum[D], Khalweir[D], Khravobi[D], Kiev[D], Kimril, Korn[D], Krakkek[D], Kraselium[D],
Krathokh[D], Krazhaya[D], Krondeum[D], Krovaxi/K'rovaxi[D], Krunites[D], Kryviel[D], Kuzvarakt[D], Kyth,
Ladder-Blesser (The)[D], Lady, Leather Skeleton, Lethring[D], Liches, Lightning Raptor, Lindworms,
Lorus[D], Lusterwar, Machilvoar, Magma Lizard, Magma Snails, Maned Drake, Marazin[D], Marolan[D],
Mechwurm, Mernath[D], Mjulya[D], Monkin, Monsters[X], Morelous[X], Morgnor, Morvith[D], Mosodori[X],
Mudzwa[D], Myapona, Mystum[X], Nabuhe, Nagatayora, Namespeakers, Narcorn, Nebúlkano, Nellwen[D], Nelkie,
Niquous, Northern Roc, Nyinsyls, Nyinsylys, Nylaus Kraken, Nymphs, Oboros the Cunning, Olisea[D],
Ollureth[D], Onnoróth[D], Orcs, Ornath[D], Oshtravak[D], Otho[D], Otrakh[D], Ozravak[D], Pain Walkers,
Pelera, Pfustias, Phrelen[D], Pixies, Plathk, Polar Unicorn, Pseilemori, Pythalomos, Qhytheryx[D],
Qorgath, Qoponatai[D], Ratlins, Red Devils, Romath[D], Rootborn (file: gillykin), Rothogomos, Ruin Giant,
Sainu[D], Sallaróth[D], Sand Dragons, Saygheod the Forgotten, Screamers, Selvauria[D], Senwyn the
Agonizer, Shades, Shak Shak[D], Shambling Giants, Shananae, Shemazari[X], Shin-keth, Shrazvi[D], Singing
Trees[X], Skuznek[D], Sleepers, Slerp, Snagwing, Solas[D], Solek[D], Sorveth[D], Souljack, Specters,
Spirit Damage[X], Sprites, Stalactites of Geth[X], Steppe of Aziirn[X], Stone Titans, Straker, Stravko[D],
Strolzaq, Suki Jungle[X], Sulvath[D], Sulvyn, Sunshine Meadows[X], Surrey Mahaila, Svorinthak, Swamp
Heart[X], Symonair, Synger Ship[X], Ta Akikis[X], Talathere, Talressses[D], Tareki[D], Tepheranos,
Theramure[X], Therozonaur, Therríneth[D], This Thing[X], Thrygar[D], Tiira[D], Titan, Titanwurm, Tixpi[D],
Tower of Chains[X], Traveling Encounters[X], Trolls, Tromaran[D], Trømgodd[D], Trøndmar[D], True Name[X],
Turxis Golathi[X], Twaan, Tylloréth[D], Tytheraxi[D], Tyungula, Tyvak[D], Tyvarn[D], Uihona[D],
Ulkevolm[X], Umbral Agents, Umbryn, Undead, Underbears, Unhealed (The)[D], Unmade (The), Ural of the Third
Moon, Uun[D], Uzdakh[D], Uzgaruk[D], Vaelos[D], Vaeloten[D], Vaerivra[D], Vai-Vai[D], Valkyries, Varn[D],
Vassanéth[D], Velaendor[D], Velarion[D], Veldrath[D], Velorax the Unfinished, Velyv[D], Ven, Verréneth[D],
Vexlings, Void Walker, Volganor, Vossuróth[D], Vrak'nik[D], Vraskún[D], Vrazhdaya[D], Vrazokh[D],
Vrokún[D], Vulcanagak, Vyrréth[D], Weblin, Wights, Wind-singers, Wydlings, Wyverns, Xalvaakr[D], Xibrik[D],
Xikraen[D], Xislmere, Yelláreth[D], Ystaeria[D], Zarn'ik[D], Zosuun.

### Recurring naming patterns to AVOID re-using (or to deliberately echo)
- **"-bound" suffix** = the locked element-bound haunt family (cinderbound, galebound, heftbound,
  hourbound). Only coin a new "-bound" if authoring a genuine element-bound haunt for an open element.
- **"The [Verbed]-er/[X]-Witness/[X]-Lender/[X]-Blesser"** = rising-cohort daemon title style
  (Ash-Bearer, Hide-Lender, Ladder-Blesser, Bell-Witness, The Unhealed). Avoid for creatures.
- **Epithet-named dragons**: "[Name] the [Adjective]" (Iorsi the Terrible, Senwyn the Agonizer, Oboros
  the Cunning, Saygheod the Forgotten, Findra the Glassy-Eyed, Velorax the Unfinished). Heavily used.
- **Ix'- / Ix-** = lizardfolk daemon/onomastic prefix. **Vr-/Kr-/-okh/-akh** = harsh orc/goblin daemon
  cluster. **-eth/-óth/-úneth** = Golden-Age daemon ending. Don't collide a creature into these.

---

## 5. Voice cheat-sheet (house style for new creatures)

Source of truth: `docs/worldbuilding/lore-style-guide.md` + `.pi/rules/creature.md`. The live model is
the element-being wave (cinderbound, hourbound, galebound, heftbound, shades, specters, wights, ghosts,
sulvyn, void-walker, stone-titans, elemental-knight). Read 2-3 in full before authoring.

### Hard formatting rules (these are what graders flag)
- **NO BOLDFACE. Anywhere.** Not in section lead-ins, not on first-use terms, not on proper nouns.
  The two shipped exemplars (ice-wyrms, kanzekill) DO use bold — they predate the rule. Do NOT copy.
- **Straight quotes only** (`"`), never curly. No emoji.
- **Headers `###`/`####` only**, sentence-case ("When one is destroyed," not "When One Is Destroyed").
  Body opens at `###`. Common section names in the live wave: `What [the element] took`, `Appearance`,
  `Origin`, `What they reach for`, `When one is destroyed`, `Laying them to rest`, `Hooks`.
- **No rule-of-three.** Tidy triads ("X, Y, and Z") are the #1 machine tell. Use one example or two, or
  break the symmetry with a fourth. Watch parallel triple-clauses, not just triple-nouns.
- **No AI-vocab**: delve, tapestry, intricate, testament, vibrant, pivotal, landscape (abstract),
  showcase, underscore, foster, garner, interplay, crucial, enduring, enhance, highlight. No "serves
  as"/"stands as" (write "is"/"has"). No "not just X but Y." Max one em-dash per sentence.
- **No "scholars believe/note"** or unnamed-collective hedges. Assert directly. Scholar attribution is
  approval-gated — do not invent it.
- **Third person; present tense for standing facts, past for history.** No first person, no editorializing.

### Burstiness (the headline rule)
Vary sentence length hard. Short declarative. Then a long one that winds through a subordinate clause,
circles back, picks up a qualifier before it lands. A fragment. The gear-change is the point — uniform
subject-verb-object sentences are the primary machine signal. (See ice-wyrms' death section and
cinderbound's opening for the rhythm.)

### How the best entries OPEN
A definitional first sentence that states what the thing *is* and its core wrongness, immediately —
not a warm-up. Then the cosmological hook before description:
- Cinderbound: "The Cinderbound are what the World Fire made of the people who stood closest to it when
  the Yolus seam tore."
- Hourbound: "The Hourbound are people whose living slipped its moment and never caught up."
- Ice Wyrms: "Massive serpentine creatures that swim through ice as easily as fish swim through water."
The blurb (≤25 words) usually doubles as / seeds the opening line.

### Cosmological grounding (what earns depth)
Tie the creature into the locked systems, don't float it. The reusable spine in the live wave is the
**three-strand death model**: a life is soul (→Astral) + shadow (→Malstaris) = the life-pair, plus the
spirit/self/name (→Celestia, lasts only while named). A creature's nature comes from how an element
or working interacts with those strands. Always check `docs/worldbuilding/world-systems-invariants.md`
before any planar/strand/death claim. Use the `cosmology/attunedTo` edge (→ a magic source) for
plane/leyline-native beasts, `origin/createdBy` (→ a daemon/maker) for crafted/spawned ones — one
direction only, reverse computes.

### The signature move: "what it leaves behind when it dies"
The strongest current entries devote a section to the death-residue, and define the creature by CONTRAST
with how neighbors end. The legible axis the wave established:
- **element-native** (Elemental Knight, Stone Titans, Ice Wyrms): dissolves, leaves NOTHING — the element
  drains back to its plane.
- **affinity-overlay** (a fire-gifted but living person; umbryn, shin-keth): dies a NORMAL death, three
  strands take their roads.
- **element-bound** (Cinderbound, Hourbound, Galebound, Heftbound): dies AMBIGUOUSLY — compromised
  strands can't take their roads, leaving a distinct REMNANT (fire-haunt fixed in place; hour-remnant
  fixed in place but unstuck in time; gale-remnant scatters on the wind).
Make a new creature's residue *distinct* from existing ones, and state the contrast in the prose.
Pair it with a "Laying them to rest" section: a real, knowable cure (mysteries must have answers).

### Hooks formatting (CURRENT style)
3-4 hooks under `### Hooks`. Each is an *italic title.* (period inside, NOT bold) then 2-4 sentences of
prose that point outward to a faction/person/decision a GM can pull. Example (cinderbound):
> *The warm threshold.* A scorched doorway in a village ... has stayed warm for thirty years ...
NOTE: ice-wyrms/kanzekill use **bold** hook titles — that's the OLD style. Use *italics.*

### Voice insets / in-world quotes (optional)
The newest entries use a blockquote + em-dash attribution to an *unnamed* in-world voice for texture
(hourbound: "— a Besnoumeru time-gang factor"). This is allowed and effective. Naming a roster scholar
is the approval-gated path — don't do it unilaterally.

### Mechanics & author-notes sentinels
- `<!-- mechanics -->` — stat blocks / encounter rules go below it (still public, just separated). Only
  ~7 creatures use it (bode, chavux, dragons, issoroth, senwyn, stone-titans, vexlings). Most creatures
  need none — length follows story weight.
- `<!-- author-notes -->` — must be the LAST block; stripped from all public output. Use it to record
  the GM-facing answer to any in-text mystery (mysteries-must-have-answers), canon-coherence notes, and
  edge decisions. The element-being wave uses this heavily and it's the recommended pattern — see
  cinderbound.md / hourbound.md for the model (GM answer + §-proof + edges + provisional flags).

### Length by importance
Footnote species = 2-3 tight sentences, no headers. A singleton with a campaign hook or a
cosmologically-grounded species = multi-section depth (the ★ entries run 40-100 lines). Earn each
section; two paragraphs with one live hook beat four padded sections.
