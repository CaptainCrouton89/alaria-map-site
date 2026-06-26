---
id: "creature-eldcrucible"
name: "Eldcrucible"
entityType: creature
blurb: "The oldest forge's wraith: an age of abandoned labor grown into one vast heat-haunt that pours phantom slag on anyone who reaches its deep gallery."
tags: ["creature", "bound-haunt", "astral", "fire", "lurker", "legendary"]
weight: major
atmosphere: ancient
role: lurker
statblocks:
  - { id: eldcrucible-dnd5e-standard, system: dnd5e, label: "Standard", cr: 14 }
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-celestial-forges", note: "the standing residue of an age of labor in the lowest, oldest gallery of the Vyko forges, grown into a single vast haunt of the place" }
review:
  aiWritten: false
  action: keep
---
The Eldcrucible is what an age of forge-work becomes when no one comes to end it: a single haunt as wide as the gallery it fills, grown out of the labor of the oldest and deepest forge in the astral underbelly. The Vyko cut that gallery first, when they began the long work of hammering out the stars, and they worked it longest. Every shift sunk into the Ezz of the place, and the place never cooled, and the shifts did not disperse. They settled. They thickened. What stands in the lowest hall now is the sum of all that labor, awake and enormous, a furnace-glow that fills the dark from wall to wall and moves through it like a tide of banked heat.

You do not see it coming. It lives in the shimmer its own heat throws, a wavering of the air over molten light, and a party can stand in its gallery and read the place as merely hot until the shimmer reaches out and takes one of them. That is its single best trick and the reason it fights as a lurker: it is patient, it is camouflaged in the one thing its hall has too much of, and it opens by deciding which of you stands closest to where it has been the whole time. When it strikes it strikes with weight, a lash of half-molten residue that breaks bone and burns at once, and against a crowd it tips a phantom melt down the gallery in a slow scouring cone that leaves the floor under a skin of cooling slag.

A reader who has met the lesser furnace-spirits along the upper galleries arrives with the wrong scale in mind. A Hearthember is one tender's shift; a Musterbellows is one floor's foreman; the Eldcrucible is the whole of the first forge, and the others are pale candles carried into a place that is itself the fire. It will not leave the gallery. An age of work fixed it there as surely as the slagward is fixed to its threshold, and the same logic governs both — the Eldcrucible is the standing residue of place and labor, held in the Ezz rather than in any captured soul, so no necromancer reads it and no rite of rest reaches it. The thing to understand is that it was never bound against its will. There was no will. There was only the work, repeating, until the repetition was a thing that could turn and look at you.

### What it keeps from the dead Vyko

The oldest forge held the oldest orders, and the Eldcrucible remembers them the way a worn channel remembers water. It still reads a Vyko maker's mark as authority. A creature that carries a genuine one, and knows the forge-cant to use it, can walk the gallery as a smith returning to a cold shop — the haunt parts around the sign and goes quiet, and for as long as the sign holds it will answer the old questions in re-enacted clamor: which stars were cut here, what was poured in this hall, where the first forge's records were sealed when the work stopped. No living house holds such a mark anymore. The few that surface come off broken slagwards and looted Vyko caches, and a forger's copy reads as exactly what it is the instant it is presented, ten feet from a thing the size of a gallery that has been waiting an age to be given a true one.

### Hooks

*The first forge's record.* A looted inventory tablet points to the sealed archive of the Celestial Forges — what the Vyko cut, and why they stopped — in the deepest gallery, behind the Eldcrucible. The haunt will not be fought through; the only way past is a true maker's mark and the cant to use it, and the nearest one is set in a slagward two galleries up that has been keeping its own door shut against exactly this for an age.

*The candle that woke the fire.* A crew working the upper galleries broke one too many furnace-spirits, the flares carried down, and something in the lowest hall has begun to climb. The deep heat is rising through the foundry floor by floor. They have a few days before it reaches the level they are stripping, and the choice is to clear out, to find the maker's mark that stands it down, or to learn the hard way that an age of labor does not tire.

<!-- author-notes -->
GM answer / what it is: the CR 14 legendary-tier apex of Batch C — a lurker bound-haunt, the deepest-forge wraith named in the batch plan as "grown vast on an age of abandoned labor." Live levers: (1) it cannot be fought through, only stood down with a true Vyko maker's mark + forge-cant — and that mark is held by a slagward elsewhere, a deliberate session-chain; (2) the rising-heat clock if the upper galleries are disturbed (ties C2 to C1/C4's working floors). Resolution beat = none in the kill-it sense (the answer is the sign, not the sword); this is the only major in my batch and earns the depth + lair/regional kit.

CANON: Celestial Forges = abandoned Vyko star-forges, astral underbelly (verified, plane-celestial-forges). I assert only what canon supports — "they began hammering out the stars" / "cut stars here" mirrors the plane's own blurb ("crafted the stars") and the slagward exemplar; I invent the sealed first-forge archive as a hook, not a cosmological claim. Ezz-substrate framing (residue of labor held in the Ezz) matches the Melera/Ezz-Rift invariant; explicitly NOT a bound soul, NOT undead, no strand claim — "not undead" hygiene stated once, mid-body, varied, never the opener (rotated per anti-convergence). No daemon-lineage / daemon mechanic. The slagward maker's-mark / forge-cant authority device is reused as established forge canon (the slagward file authored it), not reinvented.

DEDUP: distinct from slagward (CR 8 construct sentry — a made body holding a threshold; the Eldcrucible has no body, is a place-residue, and lairs rather than guards a line) — the distinction is drawn as one positive scale-clause ("fixed there as surely as the slagward is fixed to its threshold"), not a contrast section. Distinct from Hearthember (C1, single-shift minion) and Musterbellows (C4, one floor's foreman) by scale, stated as the candle/fire image. No "what it is not" section in body.

DEATH-RESIDUE: deliberately NO residue-on-destruction section. Per the rule, residue is optional/exceptional, and the slagward already owns the cooling-core lever in this forge cluster; repeating it here would be the monotony the rule forbids. The Eldcrucible's lever is the maker's mark while it lives, not what it leaves.

EDGE: cosmology/inhabits → plane-celestial-forges (verified). One direction. Truest tie for the most place-bound creature in the batch. Prose names slagward, Hearthember, Musterbellows; no second edge.

NAMING-HEAD: "-crucible", assigned C2, grep-0 as a name-ending. Prefix "Eld-" (archaic: old/ancient) grep-0 as a creature name. Non-banned.

STATBLOCK: eldcrucible-dnd5e-standard.yaml, CR 14, PB +5. Full legendary kit: 3 legendary actions (legendaryCount 3) + lair actions + regional effects. Lurker concealment via Molten Glare (heavily obscured in heat-shimmer, Hide as bonus action). AC 17, 199 hp (19d10+95), Slag-Lash multiattack, Crucible-Pour cone (Recharge 5–6, DC 18, 14d6). Spell/save DC 18 = 8 + PB 5 + CHA 5. statlint --strict: 0 warnings.
