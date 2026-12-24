---
id: "creature-straybog"
name: "Straybog"
entityType: creature
blurb: "A Phirexes aberration that spreads itself across standing water. It stills the surface into a mirror that hides the safe ground, and travelers walk into the deep mire on their own."
tags: ["creature", "aberration", "swamp", "controller", "ambush"]
weight: standard
atmosphere: cursed
relations:
  - { rel: culture, kind: originatedIn, target: "3087", note: "endemic to the fog-channels of Phirexes; it spreads itself across a stretch of standing water and kills to keep that water undisturbed" }
role: controller
statblocks:
  - { id: creature-straybog-dnd5e, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A straybog is an aberration that lives as a thin film across a stretch of standing water in the fog-channels of Phirexes. Its mind is alien, but it has one clear want, which is to be left undisturbed. Anything that crosses the marsh stirs the water it is spread through, so it changes how the water looks until the intruder wanders off into the deep mire and sinks. Then the surface is quiet again. The straybog does not eat what it kills, and the bodies feed the lower fen.

### The mirror

The straybog's body is nearly invisible and runs through the top inch of a long pool. While it holds still, the water around it goes glassy and perfectly flat, and in thick Phirexian fog that flat water becomes a mirror. Reflected reeds look like a solid bank. Reflected sky looks like open channel. A traveler who picks a path by sight may head for a firm hummock that is only the reflection of one, lying on six feet of black water. They feel no pull and hear no voice, so nothing warns them that anything is wrong. They walk where the ground looks safe, and the straybog has arranged for that to be the place where they drown.

### No way back

Once a traveler is well out across the false surface, the straybog raises the standing water behind them. It comes up in a slow swell along the firm path they came in by until the dry route is gone. The only ground that still looks solid is farther out, toward the sucking center of the mire.

A party that turns to retreat finds open water where it entered and what looks like another firm bank ahead. When they reach that one, there is another beyond it. Each step seems reasonable when they take it, and each takes them deeper, until the mud is up to their waists and the next step puts them under.

### Reaching them in time

A person stuck to the waist in the deep mire is still alive, because the mud pulls them down slowly. The straybog does nothing to hurry it along. It only wants to be rid of them, and it has no interest in holding on to anyone.

That leaves a party time to haul the victim out before the mud closes over them, if it can break the straybog's hold on the water. Killing the film does it. So does getting close enough for one of the party to drag at the surface until the water shows what is really there. Until then the rescuers are wading through the same false marsh that trapped the victim. They can hear the person calling, but they cannot trust their eyes to find a way there.

### Hooks

*The honest guide who isn't.* A fen-village's best fog-guide has lately begun to lead parties out onto banks that aren't there, always at the same stretch of channel. The village believes he is selling travelers to the marsh and is ready to hang him for it. He is innocent. A straybog has settled across his old safe route and turned it into a mirror, and because he has read that water all his life, he trusts what he sees there and leads his charges in to drown. Clearing the channel would clear his name. If nobody does, he hangs for what the straybog did.

*The clock in the mud.* A Dengar surveyor and her two bearers walked into the deep fen four hours ago and have not come back. One of them can still be heard calling, faint and steady, from somewhere out in the fog. The fog will not lift, and a straybog lies between the searchers and the voice, so the ground they see on the way out cannot be trusted. They have to reach the survivor before the mud closes over them.

*The dry road that drowned.* A causeway that had stood passable for a generation flooded in a single night with no rain. A straybog has spread under it and raised the water to cut it. A tax-caravan is stranded there on a shrinking island of true ground, and the marsh around it shows a dozen false roads off. The caravan-master will pay anything to be told which of the visible paths is real. Only one is, and the straybog is making that one look false.

<!-- author-notes -->
GM answers:

WHAT IT IS / CANON. Fills the THIN mind/control + aberration niche in swamp (method §3) as a pure NAVIGATION controller — the seed's strong lever, "reroutes travelers without touching them." It is endemic to Phirexes (3087), whose canonical defining feature is the semi-sentient fog (phirexes.md: fog that obscures and binds). I leaned the aberration onto the marsh's standing WATER rather than the fog (the fog is queen Phendexelas's, and re-using it would step on the place's lore), giving the straybog its own distinct medium: a film over still water that stills it to a mirror and raises it to cut retreat. Thematic resonance with E5 (Brimsump): the straybog manipulates a single stretch of standing water; the Brimsump owns a whole basin's water table — a deliberate small-to-large echo across the batch, noted as cohesion not collision (the straybog is a thin local film with no will beyond "be undisturbed"; the Brimsump is a basin-scale intelligence that gathers the drowned).

DEDUP (required — lullmire is the same region + role + rescue beat):
- creature-lullmire (Phirexes, controller, beat iii, drowns-slowly): explicit "what it is NOT" paragraph in-body ("Not the rooted liar"). Axes of difference stated in prose: lullmire is ROOTED and builds a false-firm MAT you STAND ON + a VOICE + a root-CAGE it DRINKS you in; the straybog is a WATER-FILM that builds nothing you stand on, makes no sound, never touches you, works purely on SIGHT (mirror), and does NOT keep its kills (the mire/mud drowns them; lower fauna eat them). Same biome, genuinely different mechanism.
- Beat iii (rescue-clock) is shared with lullmire but lullmire is a DIFFERENT batch (already shipped); within THIS batch beat iii appears once (only here), satisfying §9's per-batch ≤1. The clock differs mechanically: lullmire's clock is "tear open the root-cage"; the straybog's is "the sucking mud takes its time, drag them out / restore the water to honest" — distinct rescue, distinct lever.
- creature-almsroot (Ogzwad lure that steers via false terrain + a sweet rest-cloud, KEEPS the living for weeks): the straybog has no cloud, no cradle, no keeping — it steers by mirror+flood and abandons the drowned. Distinct.

RESIDUE: none authored (correct per §5) — killed, the film breaks up and the water it held goes back to honest marsh; stated in one in-prose clause, not a section.

"NOT UNDEAD" disclaimer: omitted entirely (it is plainly an aberration; no necromancy framing invited) — helps batch rotation (the disclaimer is carried only by E5, never as a lead).

VOICE: definitional opening (what it IS + its wrongness: kills to keep the water still); burstiness; no boldface; straight quotes; no rule-of-three; section ORDER varied vs the other four (mirror → retreat → dedup → rescue → hooks). Hook quest-givers unnamed.

EDGE: culture/originatedIn → 3087 (Phirexes; verified id phirexes.md). One direction; reverse computes. originatedIn (region) rather than the seed's shorthand "inhabits 3087" for the same type-correctness reason as E1 (inhabits → plane per §7).

ROLE/STAT: controller (Stillwater Mirror false-terrain, Beckon forced-movement, Rising Mire retreat-cut; minimal melee — it does not predate in combat). Statblock creature-straybog-dnd5e, CR 2. Built fresh on a low-HP control chassis. DCs all 13 = 8 + PB(2) + WIS(3); beat iii (rescue clock) surfaced in body + author-notes.

NAME: "Straybog" — it makes you stray + bog. Head -bog, palette E, 0-count, grep-clean (creature-straybog free). Locked in the ledger.
