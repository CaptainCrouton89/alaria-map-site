---
id: "creature-musterbellows"
name: "Musterbellows"
entityType: creature
blurb: "A dead foreman's authority still running its forge-floor, mustering the loose furnace-spirits into worked lines and driving them at a quota met an age ago."
banner: https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/creature-musterbellows/banner.webp
tags: ["creature", "bound-haunt", "astral", "fire", "leader"]
weight: standard
atmosphere: ancient
role: leader
statblocks:
  - { id: musterbellows-dnd5e-standard, system: dnd5e, label: "Standard", cr: 13 }
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-celestial-forges", note: "the standing residue of a Vyko foreman's authority, bound to the foundry floor it once ran in the abandoned star-forges" }
review:
  aiWritten: false
  action: keep
---
Musterbellows is dead foreman-authority still running a floor with no workforce left to command. It holds the shape of the Vyko overseer it was, a tall column of forge-glow bent at the shoulders as if leaning over a line, and it moves the gallery the way a foreman moves a shop: correcting the pace and counting what falls short. The floor it runs has stood empty for an age. The quota it drives toward was met before the makers left. None of that has reached the Musterbellows, because the order it carries is to make the line work, and the line, in its reading, is always behind.

What it works with is the loose furnace-spirits that drift its galleries. A Hearthember left alone is a sullen coal-ghost stoking a dead grate at its own slack pace; within earshot of a Musterbellows it is conscripted. The foreman sounds the old quota in the forge-cant and the scattered embers along the row snap into a worked line, flaring hotter and throwing farther, a crowd of idle haunts driven into something that fights like a crew. This is the danger of the thing. Alone it is a heavy, slow striker. On its own floor, with a gallery of furnace-spirits to muster, it turns a wandering hazard into a coordinated kill, and it spends the lesser haunts freely because it counts them as tools that are behind.

It can be commanded, by the right voice. The Musterbellows still reads a Vyko maker's mark as authority, the same sign a slagward stands down for, and a creature that presents a true one and knows the forge-cant outranks it on its own floor — the foreman defers, stands its line down, and waits for orders that will not come. No living workhouse holds such a mark. The ones that surface are looted from the forges, and a forgery earns the holder a floor of mustered fire instead of a quiet gallery. The thing keeping the floor is the residue of a role pressed into the Ezz of the place, the standing shape of one overseer's command, and there is no soul caught inside it to release. It cannot be reasoned with past its order and it cannot be laid to rest as the dead are. It can only be out-ranked, or broken, or left to drive its empty quota in the dark.

### Hooks

*The floor that runs itself.* A salvage company has lost two crews to a single deep gallery and cannot work out why a stretch of idle furnace-spirits suddenly fights like a war-band. The answer is the foreman pacing the dark at the far end of the floor, mustering the row each time it hears intruders working the line. Kill the Musterbellows and the gallery goes slack again; out-rank it with a true maker's mark and the forge-cant, and it will stand the whole floor down and hand the company the run for free.

*The quota nobody set.* For weeks a salvage crew has worked the gallery above a Musterbellows. The Hearthembers there took no notice of anyone who left their grates alone. Now they have started fighting as a line. The foreman has not left its own floor. The Eldcrucible has stirred in the deepest hall, and the heat climbing from it carries the foreman's call fifty feet up an open shaft, so that every loose furnace-spirit in the next gallery hears the quota too.

<!-- author-notes -->
GM answer / what it is: the CR 13 leader of Batch C — the foreman-wraith / forge-logic ghost that "musters the lesser furnace-spirits and drives them at phantom quotas." Live lever: it is a force-multiplier, not a solo threat — its danger is the gallery of Hearthembers (C1) it conscripts, so the play is to out-rank it (maker's mark + forge-cant, stand the whole floor down) rather than grind it. Ties C4→C1 mechanically (Phantom Quota aura + Drive the Quota) and C4→C2 in the second hook (the Eldcrucible's rising heat carries its call to the next gallery; it never leaves its own floor). Resolution beat = none.

CANON: Celestial Forges = abandoned Vyko star-forges, astral underbelly (verified, plane-celestial-forges). Residue-of-a-role-held-in-the-Ezz framing matches the Ezz-substrate invariant and the slagward exemplar; explicitly NOT a bound soul, NOT undead, no strand claim — "not undead" hygiene stated once, late-body, varied, not the opener (rotated per anti-convergence). The maker's-mark / forge-cant authority device is established forge canon (slagward), reused not reinvented — and reused with a twist fitting a leader: the mark out-RANKS it (stands its workforce down), where for the slagward it merely relieves the post. No daemon mechanic. Batch plan: C4 "answers to the same dead workflow as B5" — referenced in prose as the foreman/overseer logic of the forges generically (B5's name not yet known to me; kept as the shared dead-workflow conceit rather than a false specific).

DEDUP: distinct from Hearthember (its conscripts) and the Eldcrucible (now part of Forgewraith; the apex it does not command — the deep gallery out-scales it) by role and scale, drawn positively. Distinct from slagward (a sentry holding one threshold; the Musterbellows runs a whole floor and commands others) — the one positive distinction is the maker's-mark clause. No "what it is not" section. No residue-on-death section (a leader-haunt; nothing findable/distinct to leave — skipped per the rule).

EDGE: cosmology/inhabits → plane-celestial-forges (verified). One direction; reverse computes. Truest tie (it is bound to its foundry floor). Prose names Hearthember, Eldcrucible, slagward; no second edge.

NAMING-HEAD: "-bellows", assigned C4, grep-0 as a name-ending (existing files containing "bellows" — stonebellow, tidelung etc. — are substring/body matches, not name-endings). Prefix "Muster-" (to assemble/drive a workforce) grep-0 as a creature name. Non-banned.

STATBLOCK: musterbellows-dnd5e-standard.yaml, CR 13, PB +5. Leader kit: Phantom Quota aura (allies within 30 ft can't be charmed/frightened, +1d6 fire on hits) + Drive the Quota bonus action (one ally reacts to move + attack). AC 17, 180 hp (19d10+76), Bellows-Slam multiattack, Stoke the Line AoE (Recharge 5–6, DC 18, 10d6). No legendary (not legendary-tier per spec). Spell/save DC 18 = 8 + PB 5 + CHA 5. statlint --strict: 0 warnings.
