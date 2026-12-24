---
id: "creature-ashcenser"
name: "Ashcenser"
entityType: creature
blurb: "A slow carrion-drifter that strains the prayer-current for worship that never landed — and gathers thickest above a god that has just gone silent."
tags: ["creature", "psywinds", "astral", "scavenger", "soldier"]
weight: standard
atmosphere: cursed
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-psy-magic", note: "it works the same thought-current that carries worship upward, but feeds only on the dead end of it — the prayers that failed to reach a daemon and now drift, spent, with nowhere left to climb" }
role: soldier
statblocks:
  - { id: ashcenser-dnd5e-standard, system: dnd5e, label: "Standard", cr: 4 }
review:
  aiWritten: false
  action: keep
---
An ashcenser eats prayers that died on the way up. Most worship climbs the Psywinds and reaches the daemon it was sent to; some does not. A prayer can be malformed, aimed at a god already starved to nothing, or bent off its heading by a falsethurible until it arrives nowhere, and a prayer that arrives nowhere does not vanish. It drifts on the current, spent, a cooling fleck of life-essence with no reserve to fall into. The ashcenser is the thing that drifts behind, straining those failures out of the air by the thousand and grinding them to a fine devotional ash in a gut that swings beneath it like a thurible on a long chain.

### How it feeds

It is a broad, slow, ash-colored sail of a creature, more drifting net than predator, and it does not hunt the living at all. It hunts the dead end of the current — the eddies and backwaters where failed worship collects the way silt collects in the slack of a river. It cannot make a prayer fail; it has no part in the misrouting or the starving that kills them. It only arrives after, and cleans up, and in cleaning up it is the most honest creature on the whole current, because it eats nothing that was still going to work. It strains mothgilds out of the same eddies by the cloudful, since the little grazers gather wherever prayer runs thick and a great many of them are riding the failures down. A bad eddy can hold a dozen ashcensers turning slow circles, fat and patient, and the sky-crews who fly those lanes have learned to read them.

### What their gathering means

Here is the use of the thing, and the reason a sky-captain will note an ashcenser in a log the way she would note a reef. A single one means nothing; failures happen, prayers misfire, the current always carries some wastage. A crowd of them, gathering and thickening over one stretch of sky above one city, means that an enormous amount of worship from that city is suddenly arriving nowhere, and that has two likely causes. A falsethurible may have bent the whole congregation's prayer toward some other god that is already dead. Or the city's own god has died, its reserve gone under at last, so that an entire faithful city is praying up a current that no longer has anything at the top of it. The scavengers find that out before any priest does. The priests below feel nothing wrong yet. The omens were fine last season. But the ashcensers have already gathered, because the food has never been so good, and a watcher who knows how to read them knows a god has gone silent weeks before the cult does. A tithereave leaves no such sign while the god it robs is alive. It takes the life out of the prayers, but the words still arrive, so nothing is left drifting for an ashcenser to eat. The ashcensers gather only once the god has been robbed to death.

### Hooks

*The reef that should not be there.* A sky-trade house notices ashcensers thickening over a current their charts mark as clean, directly above a wealthy temple-city, and they want to know why before they reroute a season of cargo around it. The answer is worth more than the cargo: the city's patron daemon has quietly starved to death, every prayer it receives now falls into nothing, and whoever carries that news will be holding the most destabilizing secret in the region — a faith that does not yet know it is praying to a corpse.

*The honest witness.* A priesthood accused of heresy — of letting their god's worship leak away — wants to prove the leak is a predator on the lane and not their own failing, and the only impartial evidence is the ashcensers themselves: where they gather, and on what. A line of them leading away from the city's own current points to a falsethurible bending the prayers aside. A crowd thickening along that current points to a god that has died. If the thief is a tithereave, the ashcensers will show nothing at all until then. The priesthood's survival rests on someone reading the drift correctly.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CANON. Batch F slot F2 — soldier, CR 4, scavenger, the carrion of dead worship. It feeds only on FAILED prayers (the spent dead-end of the current), never on live worship. Built on locked canon: prayer climbs the Psywinds toward a daemon's reserve R, contributing ε life-essence; a daemon starved below R_min ends permanently (world-systems-invariants.md Daemons row; daemon-economics: ε≈0.1 HP/prayer, R_min≈50). The ashcenser asserts nothing new — a prayer that fails to land is left as spent essence drifting the current, and the scavenger strains it. It cannot CAUSE failure (explicit), so it does not touch the live economy; it is downstream of it.

WHY HERE / ECOLOGY. Drifts the prayer-current's eddies/backwaters where failed worship collects. Eats: failed prayers + mothgilds (the within-batch prey link — F1 named). Eaten-by: scarhalo and larger current-hunters (lurker/apex tier). Does-to-people: nothing directly (it ignores the living) — its danger is what it INDICATES. People-do-back: read the gathering as a diagnostic. The live GM lever is the DIAGNOSTIC, not the bite: a crowd of ashcensers over a city = a falsethurible aimed at a dead god, or (worst) the city's own god DEAD while the city still prays to it, perhaps robbed to death by a tithereave. This makes the scavenger a detector that reaches the players before the cult knows — a strong, distinctive lever.

FOOD-WEB CROSS-REFERENCE (required): names mothgild (F1, prey it strains), falsethurible (F3, one cause of the failures it eats), and tithereave (W7, which can kill a god but leaves no failed prayers while the god lives, because a skimmed prayer still arrives).

DEDUP. vs creature-tithereave (W7): tithereave STEALS the life-tithe off a LIVE prayer before arrival (theft, invisible, starves the god); ashcenser eats only ALREADY-FAILED prayers AFTER the fact (pure scavenger, causes nothing). Stated in prose ("it cannot make a prayer fail"). vs creature-pale-congregation / other carrion: different substrate entirely (worship-essence, not corpses). NOT undead, NOT a tithe-thief — "not undead" line deliberately NOT spent here (rotated; the batch states the not-the-dead point once, in the Clamor). NO residue section: an ashcenser that dies just stops drifting and comes apart as ordinary spent matter — said implicitly, given no section (forbidden to manufacture one).

STRUCTURE / ANTI-CONVERGENCE. Order: definitional opener → how it feeds → the DIAGNOSTIC payload (the distinctive beat) → hooks. No residue closer. No banned resolution beat (it is an indicator creature; resolution = investigation, not futile-kill/disgorge/rescue-clock/corpse-seeds). Section order differs from the other four (the "what their gathering means" diagnostic sits where a residue section would in a lesser entry).

EDGES (one direction; reverse computes): cosmology/attunedTo → magic-psy-magic (the prayer-current it scavenges — verified id, batch spine). Single edge (kept lean to vary edge-count across the five). No worships/createdBy (a scavenger, no daemon patron; the dead god it indicates is generic/unnamed — no daemon entity invoked, no createdBy, no lineage; daemon-gate untouched). Prose names the Psywinds, the daemons, tithereave/falsethurible/mothgild for readability + auto-link.

NAME: "Ashcenser" — ash (the devotional ash it grinds spent prayer into) + censer (the swinging incense-vessel of worship, which its pendulous gut resembles). Head -censer: grep-clean as a creature head (0 `^name:` hits; sole corpus "censer" is body text in hell-s-paradise.md); ledger-checked + appended; not retired/at-cap.

ROLE/STAT: soldier (durable drifting net; Tollkeeper's Reach reaction sticks it to a space; Smother-Smoke cone control). CR 4. By hand: PB +2; Raking Censer +5 = str3+PB2, 2d6+3=10; HP 75 = 10×5.5+20, flat 20 = con2×10; saves con +4/wis +4 = mod2+PB2; perception +4 = wis2+2; passive 14 = 10+4; Smother-Smoke DC 12 = 8+PB2+con2. Statlint --strict clean.
- A tithereave no longer strands prayer for ashcensers to eat. It takes all the life-tithe and the words still arrive (creature-tithereave), so a gathering means a diversion to a dead god or the death of the city's own god.
