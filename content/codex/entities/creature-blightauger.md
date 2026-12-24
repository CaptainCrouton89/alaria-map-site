---
id: "creature-blightauger"
name: "the Blightauger"
entityType: creature
blurb: "A buried Wastes parasite that lunges from the hardpan, bores into a passing Barrowtusk or caravan beast, and rides for weeks draining it hollow."
banner: https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/creature-blightauger/banner.webp
tags: ["creature", "the-wastes", "parasite"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "region-the-wastes", note: "lies encysted in the deep hardpan, reading the ground for a large host to surface into and ride" }
role: lurker
statblocks:
  - { id: creature-blightauger-dnd5e, system: dnd5e, label: "Standard", cr: 7 }
review:
  aiWritten: false
  action: keep
---
The Blightauger is a parasite of the deep Wastes that bores into a large animal and rides it for weeks, draining it until it dies. Most people first see one already attached to a Barrowtusk or a caravan ox. It is a grey segmented creature about as thick as a man's leg, with its head driven into the hide below the host's shoulder and the rest of its body trailing slack down the flank. By then the host has usually stopped trying to throw it.

An unattached auger spends nearly all of its life coiled in the hardpan, a foot under the crust, with nothing showing on the surface. It is all muscle and boring-plate, and on open ground it can barely drag its own length along, so it waits for something big to walk over it. When that happens it surfaces in one stroke and bores in. From then on the host does the walking for both of them.

### The ride

Once the auger's head and anchor-plates are in, nothing the host does will shake it off. It lies flush against the flank and feeds slowly. An auger that killed its host in an afternoon would need another by nightfall, and on the flats an animal big enough to carry it might pass once a week.

Each day it draws off blood and marrow-fluid, and the host loses strength that does not come back while the auger feeds. A Barrowtusk can carry one for the better part of a month. It stays on its feet until the last few days, when it begins to stagger at noon and lie down in the middle of a march.

When the host finally dies, the scavengers of the Wastes take the carcass. Bonegorge packs gather within the day, and the Duskseethe swarms over the carcass at dusk. The next tornado may pile the clean bones and other debris into a hollow. Sometimes the heap gets up and walks as a Wracklimb. The auger competes with none of them, because it has already fed on the living animal and leaves the dead one alone.

### Cutting one loose

A riding auger is easy enough to kill if you can reach it. The body hanging down the flank is exposed, and it fights poorly after spending its strength on anchoring. The danger is to the host. When the body is cut away, the boring-head and its anchor-plates stay behind, a hand's length of barbed tube sunk through hide and muscle.

A wound with that stub in it does not close. The radiation of the Wastes gets into the gap and the wound festers, and the flesh around the stub turns grey and slick. A caravan beast that looked saved at dusk is dead by the third or fourth day.

To save the host, someone has to dig out the whole stub, barbed tube and anchor-plates together, in one piece and before the rot takes hold. A single barb left behind will still kill the animal. The caravan farriers who work the deep Wastes carry a long curved gouge for this job. They say the cutting is easier than getting to the animal in time.

### Buried and waiting

A buried auger is almost blind and hunts by tremor. It can feel weight crossing the flats through sixty feet of packed earth, and it can tell the slow, heavy tread of a possible host from traffic too small to bother with. It holds still until the weight is directly overhead, then comes up so fast that its head is in before the host has finished startling.

Saltharrier packs help it without meaning to. They run their prey onto the open crust and off its feet, and a big animal stumbling there is an easy host for any auger underneath. People crossing on foot are mostly too light to wake one. A laden pack-beast is heavy enough, and a man who stops to dig in the wrong place can wake one too.

The auger outlives its host. Heavy from feeding, it works its head free of the cooling carcass and drags itself a little way off. There it seals itself into the crust again. It can lie there for years until the next big animal passes over. Many augers are buried across the deep hardpan, and no one has a reliable way to tell which stretches have one underneath.

### Hooks

*The third-day clock.* An auger brought down a caravan's lead ox two days out, and the farrier cut the body off before anyone understood that the head was still in the animal. The ox is up and pulling and looks saved, but the flesh around the stub is already turning grey and it has three days at the outside. The only person within reach who can gouge the anchor-plates out whole is back at the waystation the caravan just left. The caravan can turn sixty people around for one ox, push on and lose it, or let the party open the wound on the trail with whatever tools they are carrying.

*What rode the herd-bull.* A clan has tracked one Barrowtusk for a season, and now it has started lying down at noon and staggering off its line. The clan puts the stumbling down to old age and means to kill the bull while it is weak. A hunter who has seen this before knows that an auger is riding it and draining it. The carcass is going to drop somewhere along a migration route that the clan and a salt-caravan both depend on, and every Bonegorge pack in the country is already drifting in to hold the kill.

*The salted flat.* A surveyor wants a straight new road cut across a stretch of deep hardpan that the local drovers will not take their beasts over, and he has hired the party to guard the work. The drovers say the flat is "full of augers" and has swallowed pack-trains for as long as anyone remembers. The surveyor thinks this is superstition dressed up to charge a toll. The drovers are right, and the road-crew's draft animals are heavy enough to wake what is buried there.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. Standard-weight ambush parasite (role: lurker, CR7) — the parasite layer that sits on TOP of the existing Wastes food web rather than another link in it. A buried hardpan ambusher that reads ground-tremor, surfaces into a large passing host (Barrowtusk, caravan beast, a Saltharrier-foundered grazer), bores in, anchors, and rides for weeks draining the host's hit-point maximum down to nothing. It does not hunt prey of its own; it parasitizes the chain's big movers. Pure ecology, no cosmology — the only canon-system touch is the Wastes' ambient radiation as the agent that turns a botched extraction fatal.

REASON IT EXISTS HERE. culture/originatedIn → region-the-wastes (VERIFIED present in compiled.json, entityType region). The Wastes are the one biome that supplies all three things the auger needs at once: deep packed hardpan to lie encysted in, daily tornadoes + megafauna that put big hosts on the move across open flats, and the ambient radiation that makes the embedded boring-stub a death sentence if left in. The radiation is consumed straight from region-the-wastes canon (matches the Scaldwhirl/Wracklimb register), used as the rescue-clock's teeth, not as a cosmological claim.

FOOD-WEB LINKS (required, §8.5). It is the parasite cap on the same chain the other four sit in: it RIDES Barrowtusks (#5) and caravan beasts; it takes hosts a Saltharrier (#3) pack has run onto the crust and off their feet; a Barrowtusk it eventually empties drops as a carcass that feeds the Bonegorge (#2) packs and the Duskseethe (#1) tide, and the bone left picked clean is the wracklimb-stock the existing Wracklimb self-assembles from. Named in prose (bonegorge, duskseethe, wracklimb, Barrowtusk, Saltharrier). It competes with none of them — it feeds first, on the living host, and leaves the dead one to the scavenger layer. Distinct from the Scaldwhirl (wild grit-elemental) entirely.

RESOLUTION / BEAT. Beat iii (rescue-clock) — the ONE banned beat used across the five, carried here and nowhere else, and the ONLY residue section in the five. EARNED and mechanically distinct: cutting a LIVE auger off leaves the barbed boring-stub embedded; the Wastes' radiation festers the open wound and the host dies in 3–4 days unless the whole stub (tube + anchor-plates) is gouged out in one piece while fresh. That is a remove-it-correctly / save-the-victim-in-time problem with a hard clock — a live GM lever, not flavor. RESIDUE PLACEMENT: the residue section ("### Cutting one loose") is MID-file, between "### The ride" and "### Buried and waiting" — NOT the closer (closer is "### Hooks"). The encyst-and-wait lifecycle line is stated as flavor inside "### Buried and waiting," deliberately NOT as the resolution and NOT as beat iv: the same individual auger survives and relocates; it does NOT seed or become a new auger from the corpse, so it is not corpse-seeds-the-next. No other section is allowed to read as a beat — "The ride" is the drain mechanic, "Buried and waiting" is the lurker ambush.

DEDUP. Head -auger is fresh: grep across content/codex/entities/ returns no creature using it (the lone "auger" substring match is a location prose word in loc-the-jahazai-cut.md, not a creature head). Name "Blightauger" grep-clean (the "blight" matches in the corpus are events/places — event-the-camaran-blight etc. — never a creature with this head). Not confused with neighbors: not the Wracklimb (an inert tremor-tracking debris construct — the auger is a living parasite that also tracks by tremor, but it rides a host and drains it, it does not shamble toward motion); not the Scaldwhirl (a ranged grit-elemental); not the Bonegorge/Duskseethe scavenger-and-vermin base (those eat the dead carcass; the auger eats the living host before it becomes a carcass). No "not undead" disclaimer — nothing about it invites that confusion, so per §5 the disclaimer is omitted rather than recited.

EDGE. culture/originatedIn → region-the-wastes (verified). One direction only; the reverse (inhabitedBy/contains) computes at the central build. No second edge — a mundane parasite needs no attunement or maker.

STATBLOCK. creature-blightauger-dnd5e, CR7, PB+3. Chassis: a burrowing ambush-grappler reflavored to the parasite (low walk 10 / burrow 20, blindsight+tremorsense ground-reading, natural-armor brute body). Signature traits: Buried Ambusher (the lurker signature — Hide while buried in the hardpan, advantage on the first attack against a surprised creature). Signature actions: Boring-Head (the grapple-and-anchor opener — on a hit, a Huge-or-smaller target is grappled, escape DC 15, and the auger anchors to it) and Drain (the slow kill — vs an anchored creature, no attack roll, 22 (5d8) necrotic AND an equal reduction to the target's hit point maximum that lasts until removed; death when max hits 0). Multiattack lets it open with two Boring-Head strikes or, once anchored, Boring-Head + Drain — the "ride and empty" loop expressed mechanically. All mods/saves/skills/HP-vs-hitDice/passivePerception/attack/escape-DC computed by hand; statlint --strict clean (ok:true, warnings:0). Hook NPCs (farrier, surveyor, clan hunter, drovers) left unnamed — no scholar attribution.

The original account describes a bull staying on its feet until the last days of the infestation, not how long it keeps eating. The walking heap of bones and debris comes from creature-wracklimb.md.
