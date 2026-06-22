---
id: "creature-straybog"
name: "Straybog"
entityType: creature
blurb: "A Phirexes aberration spread across standing water that reroutes travelers into the deep mire — stilling the surface to a false mirror, never touching them."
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
A straybog is an aberration that has spread itself thin across a stretch of standing water and wants, more than anything a mind so alien can be said to want, to be left undisturbed. It does not eat what it kills. It kills to keep its water still. A thing crossing the marsh disturbs the surface the straybog has spread itself across, and the straybog answers the way you might smooth a wrinkled sheet — by folding the look of the water until the intruder takes themselves off into the deep, where they sink and stop troubling it. The bodies feed the lower fen. The straybog wanted only the quiet back.

### The mirror

The straybog's body is a film, near-invisible, laced through the top inch of a long pool. While it holds still the water it lies in goes glassy and perfectly flat, and a flat marsh in thick Phirexian fog becomes a mirror. The reflected reeds read as a solid bank. The reflected sky reads as open channel. A traveler picking a path by sight is picking it from a marsh that has been doubled and turned over, and the firm hummock they aim for is the image of a hummock floating on six feet of black water. They do not feel a lure and they hear no voice. They simply walk where the ground looks safe, and the ground that looks safe is the place the straybog has arranged for them to drown.

### No way back

The cruelty is in the second move. Once a traveler is committed out across the false surface, the straybog raises the standing water behind them — a slow swell along the firm path they came in by, until the dry route is gone under and the only ground that still looks solid is further out, deeper in, toward the sucking center of the mire. A party that turns to retreat finds the way they entered is now open water, and the marsh, helpfully, shows them another firm bank ahead. There is always another bank ahead. That is the whole trick. The straybog herds without ever closing a jaw, walking its quarry deeper one reasonable step at a time until the mud has them to the waist and the next reasonable step is the one that goes under.

### Not the rooted liar

It is worth being clear that a straybog is not a lullmire, because the two share a region and a reputation and the wrong answer to one gets you killed by the other. A lullmire is a rooted plant that builds a false-firm mat you step onto and calls you with a half-heard voice, then grips you in a root-cage and drinks you for days. A straybog builds nothing you stand on and says nothing at all. It never touches you. It works only on what you see, and what it kills it does not keep — the deep mire and the sucking mud do the drowning, and whatever the straybog has steered down into the dark belongs after that to the sourpeats and the sludges and the things lower than either. Fight a lullmire and you tear open a cage. There is no cage here. There is only the water, and the lie laid across the top of it.

### Reaching them in time

A person herded into the deep mire is not dead the moment they go to the waist. The sucking ground takes its time, and that time is the only mercy the straybog leaves, because it leaves it by accident — it has no interest in keeping anyone, only in being rid of them. A party that breaks the straybog's hold, by killing the film or by getting close enough that one of them can drag the surface back to honest water, can still haul the mired traveler out before the mud closes over them. The hard part is the same problem that drowned them: every reading of the ground is a lie until the aberration is dealt with, so the rescuers are wading the same false marsh toward a person they can hear but cannot trust their eyes to reach.

### Hooks

*The honest guide who isn't.* A fen-village's best fog-guide has begun, lately, to lead parties wrong — out onto banks that aren't there, always at the same stretch of channel — and the village is ready to hang him for selling travelers to the marsh. He is not selling anyone. A straybog has settled across his old safe route and turned it into a mirror, and the man's lifetime of reading that water is now the exact thing leading his charges to drown. Clear the channel and you clear his name; fail to, and an innocent guide hangs for an aberration's work.

*The clock in the mud.* A Dengar surveyor and her two bearers walked into the deep fen four hours ago and have not come back, and one of them can still be heard calling, faint and steady, from somewhere out in the white. The fog will not lift and the ground cannot be trusted, and somewhere between the searchers and the voice lies the thing that made the marsh a mirror. Reach the survivor before the mud does, across a swamp that lies to your eyes the whole way out.

*The dry road that drowned.* A causeway that has stood passable for a generation flooded in a single night with no rain, stranding a tax-caravan on a shrinking island of true ground while the marsh around it shows a dozen false roads off. A straybog has spread under the causeway and raised the water to cut it. The caravan-master will pay anything to be told which of the visible paths is real. Only one is, and the straybog is making sure it does not look it.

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
