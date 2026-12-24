---
id: "creature-scarhalo"
name: "Scarhalo"
entityType: creature
blurb: "A predator that nests where a major miracle has torn the Psywinds. It drinks the grace leaking from the tear and fires it back as a lance of light."
tags: ["creature", "psywinds", "astral", "elemental", "miracle", "artillery"]
weight: standard
atmosphere: sacred
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-psy-magic", note: "it feeds on the down-current residue of an answered prayer — the grace a major miracle sends back down the thought-current to manifest, and the scar that the violence of its arrival tears and leaves bleeding" }
  - { rel: cosmology, kind: inhabits, target: "plane-psywinds", note: "nests in a scar torn in the Psywinds, which hangs low over the site of the miracle" }
role: artillery
statblocks:
  - { id: scarhalo-dnd5e-standard, system: dnd5e, label: "Standard", cr: 8 }
review:
  aiWritten: false
  action: keep
---
A scarhalo is a predator that nests in the wound a miracle leaves behind. When a daemon answers a great prayer, it spends life out of its own reserve, and that life travels back along the Psywinds as grace to the place where the miracle happens. A major miracle arrives hard enough to tear the current. The tear hangs open as a scar, a hundred feet or less above the site of the miracle, and leaks leftover grace for years. The scarhalo drinks the leak and stores it as a corona of light around its body. When it attacks, it releases that light in a single searing lance.

### The scar

By the priests' reckoning, a major miracle costs a daemon as much life as about 890 worshippers give by praying once each. Most of that life is used up in doing the work. The rest is more than the event on the ground can absorb, and this overspill is what tears the current. Bigger miracles leave bigger scars.

A scar closes only when it has finished leaking, and until then it feeds whatever holds it. A scarhalo will not leave its nest while the grace runs, and it drives off any rival that comes to drink.

### Harvesting the halo

The halo can be cut from a freshly downed scarhalo while it is still bright. A clean cut yields a parcel of grace with enough power for a single healing equal to a daemon's minor miracle. Hunters sell these parcels for good money to field-healers with no god of their own to petition and to believers who would rather harvest a miracle than wait to be granted one.

The halo is a charge held under pressure. If the cutter opens it wrong, all the grace comes out at once as a burst of raw radiance, and these bursts have killed more would-be harvesters than living scarhalos ever have. The cutter also has to be quick. Within an hour of the creature's death the halo goes dark, and its grace drains back into the scar it came from.

### Danger to pilgrims

A fresh major miracle draws scarhalos to its new scar within days. It also draws the faithful, who gather to see what their god has done. The scarhalos hunt these crowds, and they open with their lances, often while the pilgrims are still on their knees giving thanks.

### Ashcensers and mothgilds

At a distance a scarhalo is easily mistaken for an ashcenser, since both gather where the prayer-current runs strangely. A sky-crew can tell what happened to a congregation's prayers by which creature it sees. Ashcensers feed on failed prayers, so a crowd of them means many prayers went astray. A scarhalo feeds on the grace left by a miracle, a sign that a god has answered.

Both often turn up where a great miracle has lately been worked. The ashcensers feed on the prayers that failed to reach the god, and the scarhalos nest in the scar the miracle left. The praying crowd also draws mothgilds, tiny gold moths that graze on prayer, down toward the ground. A scarhalo will dive on the moths, and on the slower ashcensers, when they drift close to its scar.

### Hooks

*The clean cut.* A frontier town with no temple of its own has come to rely on scarhalo grace for its healing. The one cutter who knew the work has just died of a bad cut without teaching anyone else. The town wants the party to bring in someone who can harvest clean, or to learn the cut themselves. Bringing down the scarhalo is the easier half of the job. Then someone has to open a straining halo with a crowd of onlookers pressed around it, and everyone within fifteen feet will burn if the knife slips. A buyer one valley over will pay for the parcel whether or not anyone here survives the cutting.

*Pilgrims to a hunting ground.* Word has spread that a god worked a true miracle at a remote shrine, and the faithful are already on the roads to stand where it happened. The party is hired to escort the first column. The miracle tore a fresh scar in the air just above the shrine, and scarhalos are already arriving to nest in it. Every hour the pilgrims spend on the road gives the predators more time to settle in. They lance anything that gathers in the light. The party must decide whether to turn the pilgrims back or try to kill enough scarhalos to lead the column through under fire.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CANON. Batch F slot F5 — artillery, CR 8, standard. Miracle-scar fauna: nests at the scar a major miracle tears in the Psywinds, feeds on the bleeding grace, banks it in a halo, discharges it as a radiant lance. Built on locked canon: a daemon works a miracle by withdrawing life L from its reserve R (world-systems-invariants.md Daemons row; daemon-economics Calibration-A). Numbers transcribed: scar from a major-miracle surge ≈ 89 HP; harvested halo = a minor miracle ≈ 34 HP / one lesser restoration. These are the canon figures, used verbatim, not invented.

CANON EXTENSION (flagged deliberately, per spec — read this before signing off). Canon states prayer climbs UP the current (living → daemon). The RETURN path — how an answered miracle's grace travels back DOWN to manifest in the world — is UNSTATED in canon. The scarhalo asserts a down-current direction for miracle-manifestation: the surge travels down the same thought-current to the manifestation point and tears a scar there. This is a modest, deliberate extension that contradicts nothing in world-systems-invariants — the prayer→reserve→miracle economy is untouched; only the unstated geometry of the answer's delivery is filled in. Called out explicitly so a reviewer sees it was a chosen extension, not an accident. If canon later fixes the return path differently, this is the line to revisit.

FOOD-WEB CROSS-REFERENCE (required): mirrors the ashcenser (F2) explicitly across the current, in "Ashcensers and mothgilds" — ashcenser eats failed prayer (up-current dead INPUT, worship that never arrived); scarhalo eats spent miracle (down-current spent OUTPUT, the answer's residue). The two scavengers are the same flow's two ends. Also stoops on mothgilds (F1) and ashcensers (F2) on the dive (named; the Flyby trait supports it). Eaten-by: larger current-hunters (kept generic).

DEDUP / what it is NOT. vs creature-ashcenser (F2): opposite end of the same current — output residue vs input failure; the contrast IS the spine of the entry, so no collision. vs creature-mothgild (F1): mothgild grazes the shimmer shed by prayer CLIMBING; scarhalo drinks spent-miracle grace BLEEDING from a scar — different substrate, different end of the flow. NOT a daemon (it grants nothing, holds no reserve; the harvested halo is a one-use parcel, not worship). NOT undead — the "not undead" line is deliberately NOT spent here (rotated; the batch states it once, in the Clamor). NO death-residue section: on death the halo simply goes dark and bleeds back into the scar within the hour — covered in "Harvesting the halo", no disgorge-blast, no manufactured residue closer. The botched-HARVEST discharge is a player-caused lever in the trait, not a death event of the creature.

LEVER (a legit GM lever, NOT a banned beat — "a harvested material with a body count," per the creature rule). The banked halo cut from a downed scarhalo heals like a minor miracle (lesser restoration / 34 HP, once); poachers and the faithful hunt them; a wrong cut discharges the stored grace and kills the harvester (DC 15 to extract; 35/10d6 radiant on failure, DC 16 Dex for half, within 15 ft). Plus the draw-trap: a fresh major miracle tears a new scar and pulls scarhalos within days, endangering the pilgrims who came for the miracle. Both are investigation/skill levers, not futile-kill/disgorge/rescue-clock beats.

WHY HERE / ECOLOGY. Nests at a miracle-scar in the Psywinds (attunedTo magic-psy-magic, inhabits plane-psywinds) that hangs low over the site of the miracle. Eats: bleeding scar-grace; stoops on mothgilds + ashcensers. Scar-Bound: will not leave the scar; killed, another arrives within days while the scar still bleeds (the standing-larder fact). People-do-back: harvest the halo (clean = a minor miracle; wrong = a lethal discharge), or wait out the bleed. The "how to be rid of them" question has a concrete answer (close the scar = wait out the years-long bleed), not an open mystery.

EDGES (one direction; reverse computes): cosmology/attunedTo → magic-psy-magic (the current it feeds on — verified id, batch spine); cosmology/inhabits → plane-psywinds (the current the scar is torn in). TWO edges (varies edge-count: the Clamor and ashcenser/falsethurible carry one each). No worships/createdBy (not a daemon, no patron; the god whose miracle tore the scar is generic and unnamed — daemon-gate untouched).

NAME: "Scarhalo" — scar (the miracle-wound in the current it nests at) + halo (the corona of banked grace it wears and spends, and the radiant register of a miracle's residue). Full coined name grep-clean: the only entity named Scarhalo is this one (the sibling hits for "scarhalo" are food-web body references). The -halo head is unused by any existing CREATURE head; one place uses it (Kanghalo, a town), which does not collide with a creature name. Ledger-checked + appended under Wave 8 Batch F; not retired/at-cap.

ROLE/STAT: artillery (Grace-Lance, a 120-ft line, is the primary; Searing Mote a ranged poke; Talon for melee only; Flyby to stoop and kite). CR 8, PB +3. Hand-check (transcribed from the locked spec and re-verified, not recomputed): Searing Mote +6 = PB3+wis3; Talon +5 = str2+PB3; Grace-Lance DC 14 = 8+PB3+dex3; HP 135 = 18×5.5+36, flat 36 = con2×18; saves dex+6/wis+6 = mod3+PB3; perception+6 = wis3+PB3; passive 16 = 10+6; Grace-Lance 36=8d8, Searing Mote 13=3d8, harvest discharge 35=10d6. The harvest extract DC 15 and discharge save DC 16 are fixed harvest DCs, not ability-derived creature saves. Talon damage "9 (1d10 + 2)" transcribed verbatim from the locked spec. Statlint --strict clean on scarhalo-dnd5e-standard.

The priests' nearly ninety units are the 89 HP of a major miracle, about 890 prayers in daemon-economics (Calibration-A). The account keeps the return path along the Psywinds without suggesting Celestia lies overhead. Some prayers can fail where others have reached a god. The pilgrim hook gives no rate of arrival for predators and assumes no bandits, as in the original.
- The scar and the nest hang a hundred feet or less above the site of the miracle. The page used to put them there in one place and a few thousand feet up in the astral sky-lanes in another, so the inhabits relation now points to the Psywinds instead of the Astral Plane.
