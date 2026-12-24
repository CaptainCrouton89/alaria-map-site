---
id: "creature-tatterdusk"
name: "Tatterdusk"
entityType: creature
blurb: "A ragged, dusk-colored astral flyer that mobs larger creatures and sky-ships in flocks, rasping at lift-stone and rigging and scattering when anyone fights back."
tags: ["creature", "astral", "flyer", "skirmisher"]
weight: minor
atmosphere: nature
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-astral-plane", note: "rides the low astral currents in the transitional zone, working the same lanes the sky-trade flies" }
role: skirmisher
statblocks:
  - { id: tatterdusk-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
A tatterdusk is a small stone-eating flyer of the low astral currents, dangerous only because it travels in flocks. Its body is a dusk-grey sheet the size of a torn cloak, frayed at every edge, and it hangs flat and slack on the current until it finds stone to eat or something to harass. One alone can do very little. A flock is dozens strong, and forty of them together will attack a larger astral creature or a moored sky-ship. They rasp grit and chips off any stone they can reach and gnaw at the rigging, then fly off in every direction as soon as anyone swings at them.

From a distance, a single tatterdusk drifting slack is easy to mistake for a downskiff, another cloak-sized sheet that rides the low currents. Downskiffs are harmless. They sink to the plains to comb seed-fluff from the thermals, plainsfolk read them as a sign of fair weather, and a cornered one gives off a thread of static and slips away. A crew that takes a tatterdusk for a downskiff should expect the rest of its flock to be close by.

Tatterdusks eat the same loose astral rock that sunkites graze, but they feed in quick mouthfuls and keep moving, and a flock can strip a drifting stone in moments. Poachers ignore them, since they have no gizzard full of valuable ground stone as a sunkite does. Sky-crews cannot ignore them, because a ship hangs from a lift-stone made of that same rock and the flock will eat it as readily as any other. No single tatterdusk grinds away enough to matter. When a whole flock swarms a deck, though, the crew loses lines and footing in the stinging grit, and the lift-stone can lose a dangerous amount before they beat the flock off.

Getting rid of a flock for good is hard. Any real blow scatters it, and it gathers again one lane over. If a crew kills ten, the rest still come back.

*The lane gone ragged.* A short-haul current that local ships trust has filled with tatterdusks this season, and crews are coming in scraped, spooked, and short of line. The old hands are more worried about what drove the flocks there. Tatterdusks normally keep to the quiet edges of a current, and so many would crowd into the middle of a low, busy lane only if something from the deep astral had moved them.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

HOOK ANSWER ("The lane gone ragged"). The GM-true cause of the sudden density: a cullvesper (F3, same astral transitional-zone lanes) has moved onto the deep current and is hunting the fixated minds aboard the through-traffic. Its hunting-pressure has pushed the tatterdusk flocks off the quiet edges and down onto the low, busy lane where they normally never crowd. The scraped, spooked crews are a symptom; the cullvesper one lane deeper is the cause, and the real job behind the nuisance is finding and breaking it. (A hailcourser or a disturbed sunkite shoal works as an alternate cause if the GM has no cullvesper in play, but the canonical answer is the cullvesper.)

WHAT IT IS / SLOT. Batch F #1: CR1, SKIRMISHER, flyer, biome astral — the wave's single skirmisher (per the seed gate, no second of any role in the batch). MINOR weight: a tight headerless body (two short paragraphs + one inline *italic.* hook), no ### sections, NO death-residue (forbidden on minor weight). The live GM lever: a flock-nuisance that can close a low sky-lane and whose sudden density is itself a sign that something deeper out has moved them.

ROLE = skirmisher (the textbook hit-and-run pack: darts in, rasps, Scatter-disengages, re-forms; individually trivial, dangerous as a flock). Maps the seed's "darts the currents in flocks, harrying larger astral movers, nipping lift-stone or rigging, scattering when answered." Not a swarm statblock (a single tatterdusk is the stat node; the flock is fiction + Flock Harrier advantage), so it stays a skirmisher, not a minion.

DEDUP / "WHAT IT IS NOT". creature-downskiff.md is the explicit near-neighbor (also a ragged near-weightless astral sheet-drifter on the low currents). Now distinguished IN-BODY explicitly and by name (para 2: "can pass for a downskiff at a glance... the likeness ends there"): the downskiff is a HARMLESS fair-weather omen that combs organic seed-fluff off thermals and only manages a thread of static if cornered; the tatterdusk actively HARRIES in flocks, gnaws stone/lift/rigging, and fights by scattering — opposite temperament (omen vs nuisance), opposite diet (the downskiff eats fluff, the tatterdusk gnaws rock), and a downskiff drift is harmless while a tatterdusk flock attacks. Both travel in groups. Verified against downskiff.md (near-weightless, seed-fluff diet, static-only escape, fair-weather omen). Also distinct from creature-sunkite (the patient solitary stone-grazer with the poachable gizzard; the tatterdusk is impatient, flocking, and worth nothing dead) — named in-body. Not the same as a sunkite "herd" (sunkites graze loosely together but are still solitary grazers; tatterdusks are an actual flock-skirmisher).

WHY HERE / EDGE. cosmology/inhabits → plane-astral-plane (verified; entityType plane). It rides the low astral currents of the transitional zone where the sky-trade flies (the sunkite/downskiff/hailcourser register), so the plane is the right inhabits target. One edge, one direction; reverse computes. (Note: downskiff uses plane-astral-currents; sunkite/hailcourser use plane-astral-plane — I matched the latter, the plane proper, per the sunkite precedent for inhabits.)

CLUSTER CROSS-LINKS (intra-batch + corpus, required). Shares the astral lanes with the sunkite (stone-grazer) and the Cullvesper (F3, the mind-artillery) — same transitional-zone current; named the sunkite in-body. The hook's "something deeper moved them" is a deliberate open hand-off to a GM (could be a Cullvesper's hunting, a hailcourser, a sunkite shoal-cause — left unresolved as a lever).

CANON. Light plane-native astral animal; no soul/strand claim (souls move the Astral independently of the physical currents per plane-astral-currents.md; the tatterdusk rides the air/medium, not the soul-roads). No daemon, no lineage. Not undead; no disclaimer needed.

NAME. "Tatterdusk" = tatter (its frayed, ragged scrap-body) + -dusk (its dusk-grey color and edge-of-vision flicker). Head -dusk: grep-clean, 0 prior creature-name uses (corpus "dusk" hits are body text), ledger-checked + appended under Wave 7 Batch F. Full name + slug grep-clean; not a retired/at-2 head or reserved pattern.

STATBLOCK. tatterdusk-dnd5e-standard, CR1, PB+2. A light astral flyer (fly 60, hover; no walk). Astral Drift (hover/weightless), Flock Harrier (advantage when another tatterdusk is within 5 ft of the target — the pack mechanic, not a swarm), Rasping Nip (the bite; tears extra against unattended objects/lift-stone), and Scatter (bonus-action Disengage + fly half — the scatter-when-answered). Numbers by hand: attack +5 = dex3 + PB2; Nip 1d4+3 = avg 5; HP 22 = 5×3.5 + 5, flat 5 = con+1 × 5; perception +3 = wis1 + PB2; stealth +5 = dex3 + PB2; passive 13 = 10 + 3; dex save +5 = dex3 + PB2. Statlint --strict clean.

CORRECTION: statblock size is Small, to match a body the size of a torn cloak.
