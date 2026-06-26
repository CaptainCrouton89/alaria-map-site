# Wave 8 Batch E — locked design (sanctity-police / custodial-punitive Celestia)

Node mqonoft3. Theme RE-GROUNDED off En'tashri (Batch B took the judicial/unbroken-column/En'tashri turf). Batch E axis = SACRED vs DEFILED/PROFANE, downstream of the verdict: punishment, custody, branding the *defiled*/unsanctified, carrion of the cast-out. Threshold ecology = Celestia marches + Material-side thin places / Kunus light-seams. Canon guardrails honored: Deoric is DEAD inside Celestia (so deoric/light creatures work at Material-side thin places/seams); daemons can't fabricate in Celestia except via belief-reflection of a Material practice; spirits in Celestia have no body, only Ezz-forged weapons kill them; permanent death = forget / un-say / Ezz-blade.

Files to create (entity .md + stats <id>.yaml each). NEVER edit existing files/JSON/git. No build.

| slot | name | id | role | CR | niche | edge (one, outward) | beat | weight |
|---|---|---|---|---|---|---|---|---|
| E1 | Sanctdoom | creature-sanctdoom | soldier | 8 | custodial | createdBy daemon-aurigeum | non-banned (kill→sanctuary collapses) | major |
| E2 | Lastvigil | creature-lastvigil | lurker | 2 | scavenger | inhabits plane-celestia | non-banned (protect-anchor/ate-evidence) | standard |
| E3 | Verdictlash | creature-verdictlash | artillery | 6 | mind-psychic | attunedTo magic-light | (iii) rescue-clock (cleanse stigma before custodians) | standard |
| E4 | Fetterbrand | creature-fetterbrand | controller | 5 | parasite | attunedTo magic-deoric | (ii) disgorge-on-death (kill→frees bound) | standard |
| E5 | Vergepeal | creature-vergepeal | minion | 0.25 | swarm-vermin | inhabits plane-celestia | non-banned (silence to evade) | minor |

Stat ids: sanctdoom-dnd5e, lastvigil-dnd5e, verdictlash-dnd5e, fetterbrand-dnd5e, vergepeal-dnd5e.

Banned-beat tally: (ii) once E4, (iii) once E3, (i)/(iv) unused. "Not undead" disclaimer once (E2, mid-body, varied). NO dedicated residue section on any (default skip); E1 death-consequence woven into prose. Section order varies: E1 6-sect / E2 ~4 / E3 ~3 / E4 ~4 / E5 no-headers.

Concept one-liners:
- E1 Sanctdoom: custodial sentinel of consecrated ground (Celestia-reflection of the Aureum oath-light sanctity-order). Casts the defiled OUT of sanctity permanently (excommunication = the doom); the unhoused are forgotten/un-said first. Kill it → the sanctuary it kept collapses (barred flood back / sanctity fails). Inversion: once a stigma is on it can't tell falsely-accused from truly-defiled → wrongful excommunication + a named mercy-cell that shelters the falsely-cast-out.
- E2 Lastvigil: carrion scavenger that eats the soul/shadow ANCHOR-VESSELS of the cast-out (canon: anchors are near-extinct relics) — it is part of WHY so few survive; eating an anchor makes exile/death permanent (no return). NOT undead (rotate disclaimer here). Lever: protect the last intact anchor / it ate the only proof someone could return.
- E3 Verdictlash: ranged oath-light artillery; burns a STIGMA OF DEFILEMENT (psychic+radiant) and SCOURS sanctuary-wards (magic-light over-expression scours, canon). Rescue-clock: cleanse the stigma before the custodians come.
- E4 Fetterbrand: feral parasite that LATCHES + BINDS (restrains/holds) the unsanctified with a fixed deoric FETTER-glyph (template-level, below grammar gate — canon-safe). Order exploits it; it misfires (binds wrong target). Kill it → frees the bound (disgorge).
- E5 Vergepeal: lictor-swarm; gathers around the custodians, RINGS OUT the location of the marked (denies hiding), harries them toward collection. Deafen/silence it → it fails (evade). Short, no headers.

Food web: E4 binds the unsanctified → E1 collects + E3 brands from range + E5 announces location. E2 = wild outsider scavenger (eats anchors of the cast-out), tolerated/resented (eats relics the order would keep).

STATUS: ledger claimed. Writing files. Then: `node scripts/codex.mts report statlint --strict` on the 5 block ids → must be 0 warnings. Then crtr push report.

## Hand-computed statblocks (lint-validated; transcribe verbatim into <id>.yaml)

All PB derived from CR. ability mod = floor((score-10)/2). HP avg = N*(S+1)/2 + flat; flat must = conMod*N. passivePerception = 10 + perception. save = mod or mod+PB. Marquee non-spell action DCs are free-text (lint ignores) but I set them 8+PB+keyMod for honesty.

### E1 sanctdoom-dnd5e  (CR 8, PB +3)  "Large aberration (daemon-spawned), lawful evil"
AC 18 natural armor. HP 136 = 16d10 + 48  (CON 16→+3; 16*5.5=88 +48=136; flat48=3*16). speed walk 40.
abilities STR20(+5) DEX11(+0) CON16(+3) INT12(+1) WIS18(+4) CHA14(+2).
saves str 8, con 6, wis 7.  skills athletics 8, perception 7, insight 7.  passivePerception 17.
damageResistances ["psychic"]; conditionImmunities ["charmed","frightened"]. senses darkvision 120, passivePerception 17. languages ["Deoric","telepathy 60 ft."].
Attacks +8 to hit (STR5+PB3); grapple/escape DC 16 (8+3+5). Cast Out marquee DC 15 (8+PB3+WIS4).
Traits: Consecrated Ground (bound to the precinct it keeps; adv on attacks while within it; can't be moved out against its will). Sanction (adv vs branded/Unsanctified/Excommunicate targets). Sanctuary's Anchor (death-clause: when it dies the consecration it held fails — the barred cross back, the precinct's shelter collapses over 1 min).
Actions: Multiattack (two Reliquary Maul). Reliquary Maul +8, reach 10, 2d8+5 (14) bludg + 1d8 radiant (4). Cast Out (Recharge 5–6): one creature within 30 it can see, DC 15 WIS save, 6d8 (27) radiant/psychic + Excommunicate on fail (can't benefit from any sanctuary/sanctified ward, no cover from the custodians, can't turn invisible/hidden from them; ends on remove curse / re-consecration). 

### E2 lastvigil-dnd5e  (CR 2, PB +2)  "Medium monstrosity, unaligned"
AC 13 natural armor. HP 45 = 7d8 + 14 (CON 14→+2; 7*4.5=31.5 +14=45.5→45; flat14=2*7). speed walk 30, climb 30.
abilities STR12(+1) DEX16(+3) CON14(+2) INT5(-3) WIS14(+2) CHA7(-2).
saves dex 5.  skills stealth 5, perception 4.  passivePerception 14. senses darkvision 60, passivePerception 14. languages ["—"].
Bite +5 (DEX3+PB2). Ambush rider +2d6.
Traits: Carrion of the Condemned (adv on Perception to locate a site of permanent-death or a soul/shadow anchor-vessel within 1 mile; drawn to it). Anchor-Eater (it can devour an anchor-vessel over 1 min; once eaten the tether is gone — no return for the spirit it held, and divination about it fails). Ambusher (adv vs creatures that haven't acted; +2d6 on hit with adv). NOT undead — biological scavenger (state in lore).
Actions: Multiattack (bite + claws). Bite +5, 1d8+3 (7) pierce. Claws +5, 1d6+3 (6) slash. (no recharge marquee — lurker first-strike via Ambusher.)

### E3 verdictlash-dnd5e  (CR 6, PB +3)  "Medium aberration, lawful evil"
AC 14. HP 90 = 12d8 + 36 (CON 16→+3; 12*4.5=54 +36=90; flat36=3*12). speed walk 30, fly 40 hover.
abilities STR9(-1) DEX14(+2) CON16(+3) INT13(+1) WIS18(+4) CHA14(+2).
saves wis 7, con 6.  skills perception 7, insight 7.  passivePerception 17.
damageResistances ["radiant"]; conditionImmunities ["blinded"]. senses truesight 30, darkvision 120, passivePerception 17. languages ["Deoric","telepathy 60 ft."].
Casting WIS18: spell save DC 15 (8+3+4), spell attack +7 (3+4).
Traits: Sees the Defiled (knows whether a creature in sight holds legitimate sanctity/a remembered name; adv on attacks vs the Defiled/Unsanctified). Scouring Light (its workings ignore wards from sanctified ground; over-bright — it sheds bright light 20 ft).
Actions: Multiattack (two Scourging Lash). Scourging Lash: ranged spell attack +7, range 120, 2d10 radiant (11) + 2d6 psychic (7). Brand of Defilement (Recharge 5–6): DC 15 WIS, 6d8 (27) radiant on fail + Defiled stigma (revealed; can't benefit from sanctuary; custodians get adv to find/hit it) — lift via remove curse / cleansing rite. Strip Sanctuary (1/day): scours one sanctified ward/sanctuary effect within 60 ft (it ends).

### E4 fetterbrand-dnd5e  (CR 5, PB +3)  "Small aberration, unaligned"
AC 14 natural armor. HP 84 = 13d6 + 39 (CON 16→+3; 13*3.5=45.5 +39=84.5→84; flat39=3*13). speed walk 10, climb 30.
abilities STR12(+1) DEX16(+3) CON16(+3) INT7(-2) WIS16(+3) CHA10(+0).
saves dex 6, con 6.  skills stealth 6, perception 6.  passivePerception 16.
conditionImmunities ["charmed","frightened"]. senses blindsight 30, darkvision 60, passivePerception 16. languages ["understands Deoric but can't speak"].
Latch +6 (DEX3+PB3). Marquee DC 14 (8+PB3+WIS3).
Traits: Binding-Word (Template) — carries ONE fixed deoric fetter-glyph; it executes that template and cannot compose novel commands (below the grammar gate — canon-safe). Mark Outlives the Marker — the Unsanctified brand it burns persists even if the parasite is destroyed (only a cleansing rite / re-sanctification removes it); but the physical fetter (restraint) ends when it dies → frees the bound (DISGORGE beat).
Actions: Latch +6, reach 5, 2d6+3 (10) pierce, and it attaches (grapple, escape DC 14). Fetter the Unsanctified (Recharge 5–6): a creature it is attached to / within 10 ft, DC 14 WIS save, on fail Restrained 1 min + branded Unsanctified, repeats save end of turn ending restraint on success (brand persists). 

### E5 vergepeal-dnd5e  (CR 1/4, PB +2)  "Medium swarm of Tiny aberrations, unaligned"
AC 12. HP 27 = 6d8 (CON 10→+0; 6*4.5=27; flat 0). speed walk 10, fly 30 hover.
abilities STR6(-2) DEX15(+2) CON10(+0) INT5(-3) WIS12(+1) CHA8(-1).
skills perception 3.  passivePerception 13.
damageResistances ["bludgeoning, piercing, slashing"]; conditionImmunities ["charmed","frightened","grappled","paralyzed","petrified","prone","restrained","stunned"]. senses blindsight 10, passivePerception 13. languages ["understands Deoric but can't speak"]. cr 0.25.
Tolling Bites +4 (DEX2+PB2), reach 0.
Traits: Swarm (occupies others' space; can't regain/gain temp HP; moves through Tiny openings). Peal of Summons (a creature branded/Unsanctified within 30 ft of the swarm can't hide or benefit from being unseen, and the custodians know its location; if the swarm is deafened or in a silenced area this trait fails). Drawn to the Marked (homes on Unsanctified/branded creatures).
Actions: Tolling Bites +4, reach 0, one creature in the swarm's space, 2d6 (7) piercing, or 1d6 (3) if the swarm has half HP or fewer.

## REMAINING WORK (fresh window): write 5 entity .md + 5 .yaml per above + lore-style-guide voice (definitional opener each; vary section order/closer; burstiness; no boldface/straight-quotes/no rule-of-three; hooks as *italic titles*; trailing <!-- author-notes --> NON-NEGOTIABLE logging GM mystery answers, canon-coherence proof, dedup vs lacuna/the-unsaying/the-assize/stillgavel/Batch-B, edge decisions). Then `node scripts/codex.mts report statlint --strict` → expect: ok, 0 warnings on the 5 ids. Then crtr push report (slugs · biome · niche · cr · role · head · beat · weight · edge id · statlint-clean). Batch E is NOT the outcropping (Batch A is) → no mandatory 5-way crosslink map required, but note the food web.
