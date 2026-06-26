# Naming-head ledger (concurrent-wave coordination)

Shared, git-free coordination doc for the bestiary scale-up. Three sibling waves (W5/W6/W7) author at once; the corpus on disk does NOT show their uncommitted creature names. Before locking a creature name, grep the `^name:` lines AND check the RESERVED lists below. Append your locked heads under your wave heading. On a write race, re-read and retry.

RETIRED (never use): `-hound`, `-burr`, `-jack`.
AT-2 AVOID (already at the corpus cap): `-back`, `-rook`, `-fold`, `-ward`, `-mote`.

Gate: ≤1 of any head per batch, ≤2 corpus-wide.

### Wave 7

Batch A (radiant / White-Sun outcropping) — node mqo1pexv-9fde13e9:
- `-gleam` → Baregleam (A1, controller/flyer, cave Kunus-light)
- `-bleach` → Glassbleach (A2, lurker/aberration, Temple of Bryn glass)
- `-kindle` → Shoalkindle (A3, artillery/aberration, sunlit reef)
- `-bound` → Glarebound (A4, leader/light-bound haunt, Palace of Light / Sunless Vigil)
- (definite-article, NO compound head) → The Effulgence (A5, brute/legendary, Astral near Astraeva)

Batch C (ocean fill) — node mqo1pk44-93ed6960:
- `-brine` → Hollowbrine (C1, ooze, Slumber Deep)
- `-surge` → Cragsurge (C2, flyer, Dragon's Teeth)
- `-weir` → Slackweir (C3, controller, Tarkhon Strait)
- `-fathom` → Ironfathom (C4, construct, Shattered Sea)
- `-abyss` → Choirabyss (C5, leader, Slumber Deep / Sea of Fools)

Batch E (swamp fill) — node mqo1ppk5-b1f690e2:
- `-peat` → Sourpeat (E1, ooze, Ogzwad)
- `-bog` → Straybog (E2, controller, Phirexes)
- `-muck` → Reekmuck (E3, flyer, Nashua)
- `-sludge` → Fellsludge (E4, brute, Plenjorn)
- `-sump` → Brimsump (E5, leader, Plenjorn / Shykasas)

Batch D (subterranean/cave fill) — node mqo1pmj1-8a786642:
- `-silt` → Weepsilt (D1, ooze/lurker, Argysis)
- `-seam` → Lockseam (D2, construct/soldier, Caves of Nykthos)
- `-stope` → Boltstope (D3, aberration/artillery, Nykthos deep / magic-void)
- `-gloom` → Mazegloom (D4, mind-psychic/controller, Mez)
- `-burrow` → Quakeburrow (D5, aberration/brute, Caves of Nykthos)

Batch B (true-name outcropping) — node mqo1phrx-59310ed2:
- `-call`   → Trothcall (B1, controller, true-name)
- `-ledger` → Wryledger (B2, artillery, clerical name-magic)
- `-cipher` → Brinecipher (B3, artillery, ocean/coast)
- `-nomen`  → Drovenomen (B4, leader, Zylogmus Eternus)
- (definite-article, NO compound head) → The Unsaying (B5, leader/legendary, Celestia)
  AVOIDED `-knell` (W6-E reserved + Ashknell corpus=1). All single-use, none retired/at-2.

Batch F (Sandreach glass / astral lanes / dark deeps) — node mqo1ps7r-77cb9f6e:
- `-dusk` → Tatterdusk (F1, skirmisher/flyer, astral)
- `-glint` → Lensglint (F2, controller/construct, desert/Sandreach)
- `-vesper` → Cullvesper (F3, artillery/mind-psychic, astral)
- `-umbra` → Pitchumbra (F4, brute/aberration, desert glass scour-zone)
- `-bound` → Sablebound (F5, leader/dark-bound haunt, Malstaris-touched cave)
  `-bound` is the deliberate element-bound family (galebound/glarebound precedent), not a head-cap violation.

### Wave 8 (Celestia / judgment ecology; sub-orch mqon1bgn-cdd23de7) — ACTIVE
Partition: celestia + astral/Celestial-Forges adjacency. Must avoid W9 Zylogmus/registry and W10 ground ecology. Six batches; each writer claims its locked heads under its batch line below from its reserved pool (≤1/batch, grep corpus first). Pools reserved by Wave 8 (W9/W10 avoid these):
- Batch A (outcropping): `-choir, -psalm, -hymn, -antiphon, -font, -plainsong, -descant, -matins`
- Batch B (judicial): `-writ, -seal, -dictum, -assize, -gavel, -docket, -decree, -summons`
- Batch C (failed ascent): `-ash, -shroud, -veil, -penance, -shrift, -lapse, -husk, -fallow`
- Batch D (astral souls): `-spire, -drift, -strand, -lumen, -tide, -lane, -span`
- Batch E (custodial/punitive): `-vigil, -doom, -bane, -scour, -bell, -peal, -lash, -brand`
- Batch F (prayer-current/tithe economy; forges DROPPED — scout: not Celestia-adjacent): `-gild, -halo, -corona, -pyre, -censer, -thurible, -tallow, -slake`

_Locked heads (writers append under their batch line):_
- Batch A (Celestia outcropping — orphaned-worship-as-song food web; node mqonne8y-5bd78998):
  - `-font`    → Keenfont (A1, leader/true-name-spirit source-singer, CR 10, plane-celestia)
  - `-hymn`    → Gallhymn (A2, controller/parasite, CR 1/2, magic-psy-magic)
  - `-descant` → Bierdescant (A3, skirmisher/flyer hunts the parasites, CR 5, plane-celestia)
  - `-matins`  → Wanmatins (A4, minion/prey mote, CR 1/4, magic-psy-magic)
  - (definite-article, NO compound head) → The Requiem (A5, brute/mind-psychic consequence, CR 15, legendary, plane-celestia)
  All four heads single-use + corpus-fresh (`-font`/`-hymn`/`-descant`/`-matins` 0-count among creature `^name:` lines; only Fontala[place]/Choirabyss[head -abyss] touch the words). Coined names grep-0 (keenfont/gallhymn/bierdescant/wanmatins/requiem clean). A3 front `bier`=0 corpus hits (avoided stoop/skirl/shrike/wake collisions). Distinct from litanarch name-curator + tithereave tithe-thief + graveskein death-thought cluster (cluster orbits ORPHAN WORSHIP, not name-curation).
- Batch B (node mqonnmvg-53b2798a; judicial Celestia / En'tashri's unbroken column):
  - `-gavel`   → Stillgavel (B1, soldier/custodial sentence-enforcer, CR 4, Celestia)
  - `-docket`  → Chaffdocket (B2, minion/swarm-vermin clerk-process, CR 1/4, Celestia)
  - `-decree`  → Hollowdecree (B3, artillery/mind-psychic crier, CR 6, Celestia/Psywinds)
  - `-seal`    → Oathseal (B4, controller/true-name-spirit verdict-binder, CR 9, Celestia; createdBy En'tashri)
  - `-summons` → Quillsummons (B5, skirmisher/flyer writ-courier, CR 2, Celestia/Psywinds)
  All five single-use within batch; corpus-clean (each head 0-count among creature `^name:` lines; coined names grep-0). Distinct from Graywrit/Wryledger/Drovenomen name-FILING cluster: this apparatus JUDGES + SENTENCES (active compelled column), it does not archive names.
- Batch C (failed ascent; node mqonnw4o-4cb25fa8): `-shrift` → Wanshrift (C1, minion/parasite, CR1/2, magic-light) · `-ash` → Bierash (C2, lurker/scavenger, CR4, Palace of Light 262) · `-penance` → Searpenance (C3, soldier/flyer, CR5, magic-light) · `-lapse` → Hostlapse (C4, leader/mind-psychic, CR11, magic-psy-magic) · `-fallow` → Pipfallow (C5, skirmisher/prey, CR1, magic-psy-magic). All five heads 0-count corpus-wide among creature `^name:` lines (greps clean); coined names grep-0. Avoided -shroud[at-2: Dimshroud/Sandshroud], -veil[at-1: Screeveil], -husk[at-1: Foundrhusk]. Distinct prefixes, none reserved/retired.
- Batch D (node mqono5rd-a0bf70d9; astral soul-road ecology):
  - `-strand` → Mournstrand (D1, soldier/scavenger, deep Astral soul-drift)
  - `-lane`   → Wendlane (D2, skirmisher/flyer, Astral convergence-lanes)
  - `-lumen`  → Wanlumen (D3, controller/parasite, Astral soul-husks/living travelers)
  - (definite-article, NO compound head) → The Sounding (D4, lurker/apex/legendary, deep Astral toward the Astraeva sink)
  - `-spire`  → Glowspire (D5, minion/swarm-vermin, Astral soul-lanes)
  All five single-use within batch; corpus-clean (no creature `^name:` collision; `-strand/-lane/-lumen/-spire` were 0-count creature heads). Avoided `-drift`/`-tide` (already corpus-1: Sallowdrift/Drovetide).
- Batch E (custodial/punitive — SANCTITY-police; sacred-vs-defiled axis, downstream of the verdict; node mqonoft3-be335383):
  - `-doom`  → Sanctdoom (E1, soldier/custodial sanctity-sentinel, CR 8, createdBy daemon-aurigeum)
  - `-vigil` → Lastvigil (E2, lurker/scavenger carrion-of-condemned anchor-eater, CR 2, inhabits plane-celestia)
  - `-lash`  → Verdictlash (E3, artillery/mind-psychic brand-scourge caster, CR 6, attunedTo magic-light)
  - `-brand` → Fetterbrand (E4, controller/parasite binds-the-unsanctified, CR 5, attunedTo magic-deoric)
  - `-peal`  → Vergepeal (E5, minion/swarm-vermin lictor-swarm, CR 1/4, inhabits plane-celestia)
  All five heads 0-count corpus-wide among creature `^name:` lines; coined names grep-0. DELIBERATELY avoids Batch B's En'tashri/unbroken-column + Hollow-/Hallow- prefixes (B = the COURT/verdict; E = the PUNISHMENT/CUSTODY/CARRION + sanctity-police, sacred-vs-defiled). None retired/at-2/W7-used.
- Batch F (prayer-current/life-tithe economy food web; node mqonore3-0d0c911e):
  - `-gild`     → Mothgild (F1, skirmisher/flyer, CR1/2, prayer-mote drifter / prey-base on the Psywinds)
  - `-censer`   → Ashcenser (F2, soldier/scavenger, CR4, carrion of spent/failed prayers)
  - `-thurible` → Falsethurible (F3, controller/parasite, CR6, latches a live prayer and MISROUTES it)
  - (definite-article, NO compound head) → The Clamor (F4, artillery/wild-elemental/legendary, CR16, storm of undelivered prayer on the Psywinds)
  - `-halo`     → Scarhalo (F5, artillery/flyer, CR8, miracle-scar fauna)
  All single-use within batch; corpus-clean (no creature `^name:` collision; `-gild/-censer/-thurible/-halo` were 0-count creature heads). DROPPED `-slake` (Seamslake already corpus-1) and `-corona` (too near existing creature-coronach); `-pyre/-tallow` unused.

### Wave 9 (Zylogmus Eternus / record-beast ecology; sub-orch mqon1kut-f0e00d1c) — IN FLIGHT
Partition: zylogmus-eternus + record outposts only. Must avoid W8 celestia/astral/forge and W10 ground ecology. Append locked heads here before writers ship.
Batch 6 (exported bureaucratic hazards / ruins + civic record outposts; node mqoo1aid-4464f028):
- `-keep` → Dustkeep (B1, lurker/scavenger, CR 1/8, ruin records-room)
- `-chronicle` → Fallowchronicle (B2, soldier/prey herd, CR 4, ruin environs / trade road)
- `-eon` → Scriveon (B3, controller/parasite, CR 9, infested town records)
- (non-compound folk) → The Foxing (B4, artillery/swarm-vermin, CR 10, archives at range)
- (non-compound definite-article) → The Indenture (B5, controller/record-construct legendary, CR 16, ruined registry-complex)
  All heads single-use; `-keep/-chronicle/-eon` corpus-0; none retired/at-2.

Batch 1 (Zylogmus registry outcropping — the cross-referenced 5) — node mqoo0061-6f85ba63:
- (folk/single-word, NO compound head) → Vellum (registrar/source, CR 11, leader, record-construct)
- `-roll`  → Gnawroll (record-eating nuisance, CR 1/4, minion, swarm-vermin)
- `-seal`  → Hushseal (censor/predator-of-nuisance, CR 6, controller, parasite)
- `-tally` → Dregtally (scavenger of discarded entries, CR 2, skirmisher, scavenger)
- (definite-article, NO compound head) → The Distraint (enforcement/consequence, CR 16, brute, true-name-spirit, legendary)
  `-roll`/`-tally` fresh (first compound use; the bare-word `creature-tally` "The Tally" is a desert plague-swarm — different partition/morphology, no collision). `-seal` second corpus use (W8 reserved Oathseal, not yet on disk → ≤2 cap held). All single-use within batch; none retired/at-2.

Batch 4 (ledger-vermin & ink food-web; node mqoo0rgm-39ac4fa3):
- `-creel`  → Blotcreel (ink-drinker swarm, CR 1/4, minion, swarm-vermin)
- `-scroll` → Marginscroll (scroll-hive mite, CR 2, soldier, swarm-vermin)
- `-scribe` → Pryscribe (corridor vermin-hunter, CR 5, skirmisher, scavenger)
- (folk) → Foliox (mold/ink-bloom grazer, CR 4, soldier, prey)
- (folk) → Quirelouse (apex blight-spitter, CR 10, artillery, swarm-vermin)
  `-creel`/`-scroll`/`-scribe`/`-louse` corpus-0 fresh; `-ox` at corpus-2 (Brennox prior; folk beast-noun within ≤2 gate, parallel to sunkite). No head clash with Batch 1/Batch 6. Quirelouse differs from Batch 6's The Foxing (CR10 artillery): Quirelouse is a single discrete beast at the apex of a named 5-creature LIVING food web inside the Zylogmus stacks, blight = physical gut-ferment clots; The Foxing is a ruin/civic-registry staining-at-range. None retired/at-2.

Batch 2 (census & the counted — the death-grid as a census made physical) — node mqoo09nm-25a282a6:
- `-census` → Mothcensus (roll-vermin swarm, CR 1/4, minion, swarm-vermin)
- `-clerk`  → Tallowclerk (brazier-livestock prey, CR 1/2, minion, prey)
- `-chart`  → Tellchart (true-name census-taker, CR 5, soldier, true-name-spirit)
- (folk/single-word, NO compound head) → Reckling (tally-spitting parasite, CR 6, artillery, parasite)
- (definite-article, NO compound head) → The Quorum (binds the uncounted, CR 11, controller, mind-psychic)
  `-census`/`-clerk`/`-chart` corpus-0 fresh; no head clash with Batch 1/4/6. Reckling/Quorum grep-clean (bare-word `creature-tally` "The Tally" desert swarm is a different partition — no collision; -clerk used only as body-text in other files, never a creature name-head). All single-use within batch; none retired/at-2.

Batch 3 (archived oaths & stored deaths; node mqoo0imy-de8a7ba3):
- `-vault`  → Gallvault (B3-1, minion/parasite, CR 1/8, oath-breach parasite)
- `-docket` → Culldocket (B3-2, skirmisher/scavenger, CR 1/2, oath dead-letter vaults)
- `-slate`  → Vowslate (B3-3, soldier/record-construct, CR 4, broken-oath husk)
- (single-word, NO compound head) → Huecry (B3-4, skirmisher/true-name-spirit, CR 6, oath-breaker hunter)
- (definite-article, NO compound head) → The Reprieve (B3-5, lurker/scavenger, CR 11, vault of stored deaths)
  `-vault`/`-slate` fresh single-use (corpus-0 creature names). `-docket` 2nd corpus use w/ W8 Chaffdocket (not on disk; ≤2 cap held). Huecry/The Reprieve no productive head. B3-4 renamed off Distraint (B1 took The Distraint). None retired/at-2.

Batch 5 (false permanence & the mind — the mind-psychic cluster; node mqoo10x4-cdd089c6):
- `-glyph` → Driftglyph (B5-1, minion/mind-psychic, CR 1/8, Zylogmus archive-haze; eats one memory)
- `-rune`  → Strayrune (B5-2, skirmisher/mind-psychic, CR 2, Zylogmus corridors; erases the route)
- `-tome`  → Grafttome (B5-3, controller/parasite, CR 6, Zylogmus archive; overwrites with a false record)
- (single-word folk, NO compound head) → Bedlam (B5-4, artillery/mind-psychic, CR 4, Zylogmus; hurls others' preserved thoughts)
- (definite-article, NO compound head) → The Indelible (B5-5, leader/true-name-spirit/legendary, CR 16, Zylogmus archive → Celestia; forces eternal recall)
  `-glyph`/`-rune`/`-tome` fresh single-use (corpus-0; no sibling Wave-9 clash). Bedlam grep-0 in name-lines (susurrus/clamor avoided). The Indelible distinct from The Unsaying (inverse verb: forces remembrance vs erases) and from sibling The Indenture/The Distraint. None retired/at-2.

### Wave 10 (thin-niche ground ecology + Malstaris-shades; sub-orch mqon1vet-03ba5d32) — OPEN
Partition: the-wastes/slab/grass/mountain + exactly one Malstaris-shade outcropping. Must avoid W8 celestia/astral/forge and W9 Zylogmus/registry. Append locked heads here before writers ship.

[resolved by sub-orch mqon1vet] W10-3 had a SPLIT-BRAIN: two nodes authored slab. Late-booting ghost node mqonkdws-5bc51c89 (which the roadmap had listed dead) overwrote node mqonna98-be547c15's complete reviewed set and left its own 5-creature set on disk (Crustgnaw/Searbrood/Blastspore/Thrallcyst/Vaulthulk — the Batch W10-3 entry below). The ghost was REAPED (node closed) and the on-disk ghost set is the canonical B3, pending an independent read-five. mqonna98's heads -puff/-worm are freed (its set is gone).

Batch W10-1 (Malstaris-shade PILLAR cluster; node mqonl6zx-0b99c3d7) — LOCKED:
- `-bloom` → Hushbloom (CR6 controller/fungal, shade-source). `-bloom` at corpus-2 with Wickbloom (W6); legal (≤2 corpus-wide, ≤1 per batch).
- `-spit` → Wanspit (CR3 artillery/parasite, feeder). Fresh head.
- `-harrow` → Gloamharrow (CR9 skirmisher/predator, hunter). Fresh head.
- `-speck` → Mirkspeck (CR0.5 minion/prey swarm, nuisance). Fresh head.
- `-pall` → Gravepall (CR14 leader/megafauna, apex consequence). Fresh head.
All 5 prefixes distinct (hush-/wan-/gloam-/mirk-/grave-); all 5 grep-clean; none retired/at-2. Edges: all inhabit plane-malstaris; gloamharrow +participatedIn event-shadowrift; gravepall +originatedIn manual-mpkmfw20-zmzyd.

Batch W10-5 (mountain / alpine ecology) — node mqonokdo-4f820e9d:
- `-nip` → Ledgenip (W10-5 #1, minion/prey, CR0.5, Crags of Geth cliff-ledge grazer)
- `-pall` → Gauntpall (W10-5 #2, soldier/scavenger, CR4, Steadfast carrion mob)
- `-drove` → Crestdrove (W10-5 #3, skirmisher/predator, CR11, Crags of Geth pack hunter)
- `-levin` → Peaklevin (W10-5 #4, artillery/wild-elemental, CR13, Shrieking Peaks storm-cell, magic-air)
- `-tor` → Grimtor (W10-5 #5, lurker/megafauna, CR16, Majesty Mountains cliff-anchored ambusher)
  Heads are single-use within batch; `-pall` is corpus-2 with W10-1 Gravepall and legal under the ≤2 cap; `-nip`/`-drove`/`-levin`/`-tor` are fresh corpus-wide. None retired (-hound/-burr/-jack) or at-2.

Batch W10-2 (the-wastes ecology food web) — node mqonjz3q-b5785b6c:
- `-seethe` → Duskseethe (CR1, minion/swarm-vermin, Al G'hesh dunes)
- `-gorge` → Bonegorge (CR2, soldier/scavenger, the Wastes)
- `-harrier` → Saltharrier (CR4, skirmisher/predator, the Wastes salt-crust flats)
- `-auger` → Blightauger (CR7, lurker/parasite, the Wastes)
- `-tusk` → Barrowtusk (CR8, brute/megafauna keystone, the Wastes)
  All 5 heads fresh (0 prior corpus use); none retired/at-2.
Batch W10-3 (slab/slab-underside ecology; node mqonkdws-5bc51c89): Crustgnaw(-gnaw, CR0.25 minion prey), Searbrood(-brood, CR2 soldier swarm-vermin), Blastspore(-spore, CR5 artillery fungal), Thrallcyst(-cyst, CR6 controller parasite), Vaulthulk(-hulk, CR10 brute megafauna). All 5 heads fresh single-use (corpus 0 prior); none retired/at-2.

Batch W10-6 (wastes/slab cross-fill DEFICIT; node mqonqv8k-2b48fba1):
- `-quill` → Rustquill (CR1 artillery/parasite, the-wastes / Al G'hesh — barbed brood-blight vector, flicks a solid quill; NOT a clot-spitter)
- `-jamb` → Charnjamb (CR2 soldier/scavenger, slab-underside / Phlethageros — holds a corpse-seam)
- `-pace` → Glarepace (CR4 skirmisher/predator, the-wastes / Sandreach 3662 — persistence heat-exhaustion courser; NOT a clot-mark follower)
- `-mold` → Wendmold (CR7 controller/fungal, slab-underside / Caves of Nykthos 916 — disorienting spore-mat herds to dead-ends)
- `-saddle` → Bloodsaddle (CR12 lurker/parasite, the-wastes — buried ambush blood-rider of a megafauna host)
  All 5 heads fresh/single-use (corpus 0 prior: quill/jamb/pace/mold/saddle); none retired/at-2; none in W8/W9 pools. Deliberately re-designed #1 (was clot-spitter) + #3 (was -harrier/pack) to avoid collision with W10-1 Clotspit/Wanspit/Wakegaunt + W10-2 Saltharrier/Blightauger.

Batch W10-4 (grass/steppe/plains food web) — node mqonlxy1-f512a559:
- `-whirr` → Gorsewhirr (CR1 minion/prey — flush covey ground-bird; →340 Gilded Plains)
- `-fret` → Hidefret (CR2 soldier/swarm-vermin — biting blood-fly swarm; →340)
- `-skulk` → Gristleskulk (CR3 skirmisher/scavenger — fast carrion pack; →340)
- `-cap` → Mirthcap (CR5 controller/fungal — grave-meadow laughing-fungus; →636 Meadow of Laughing)
- `-swell` → Stillswell (CR15 lurker/predator — grass-leviathan apex; →340)
  All 5 heads single-use, fresh corpus-wide; none retired (-hound/-burr/-jack) or at-2 (-back/-rook/-fold). Avoided W4-grass heads (-sward/-tide/-snap/-skiff/-grip), dawnlope's -lope, and all sibling-W10 heads (-seethe/-gorge/-pall/-drove/-spore/-cyst/-hulk/-gnaw/-brood/-spit/-gaunt/-quill/-jamb/-pace/-mold/-saddle/-nip/-levin/-tor/-harrier/-auger/-tusk).
