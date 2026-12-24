---
id: "creature-sourpeat"
name: "Sourpeat"
entityType: creature
blurb: "A sessile acid ooze in the Ogzwad peat that lies as a darker patch of standing bog-water and digests whatever wades in."
tags: ["creature", "ooze", "swamp", "acid"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "3104", note: "endemic to the cold acid peat-pools of Ogzwad, the wild southeastern fen of Phirexes" }
role: lurker
statblocks:
  - { id: creature-sourpeat-dnd5e, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
A sourpeat is an acid ooze that lies in the peat pools of Ogzwad and digests whatever wades into it. It looks like a patch of standing bog-water a shade darker than the water beside it, and it stays still when the rest of the marsh stirs. Peat-water is already brown and sour, so the ooze is hard to pick out. The local trappers have learned to step wide around any dark pool.

It can creep along a channel bed, slowly, but it seldom does. Most sourpeats have held the same spot for years and eat what comes to them, such as a heron that stood too long or a boar that misjudged its footing. A frog that swims into one is gone by morning. A Dengar courier who takes a wrong step in the fog loses the foot first.

The rest of the marsh keeps it fed. It takes small drowned animals that nothing larger bothers to claim, and carrion that washes down off the higher hummocks. When a flood tears a body loose from a lullmire, the rooted ambusher of the fog-channels, a sourpeat downstream may get it. The Almsroot, the huge plant that lures travelers into the same black water, leaves it nothing, because the Almsroot keeps everything it catches. The two ignore each other. A sourpeat that catches nothing can wait a long time for its next meal.

### Hooks

*The path that loses a step.* A trapper's plank-route through Ogzwad has been safe for a decade. This season two runners have gone in to the knee at the same dark stretch and come out screaming, with the leather of their boots eaten through and a foot lost each. A sourpeat has crept into the channel under the planks, and it will not move on by itself. Before the route can be re-laid, someone has to wade that water and find where the ooze is lying.

*Tribute in the fog.* The dragon Pfustias, who claims Ogzwad as her domain, takes her tribute in secrets instead of coin. A Dengar courier carrying sealed letters to her vanished on a night of thick fog. The only trace is an oilcloth packet, sitting dry on a hummock at the edge of a still black pool. The pool is a sourpeat, and anyone who wades across to the packet could lose a foot. Pfustias's couriers are told to test every dark patch with a pole before they trust it, and whoever fishes the packet out will see why. What the letters are worth depends on who reads them.

*The quiet disposal.* Someone in a fen-hamlet has worked out that a sourpeat eats flesh and leather clean and leaves no body to find. Bodies have begun going into one particular black pool, and the locals now step very wide around it. The next to go in may be a witness or a debtor, or whoever asks too loudly where the last one went.

<!-- author-notes -->
GM answers:

WHAT IT IS / CANON. Fills the EMPTY ooze niche (method §3) with a passive sessile acid-digester — the simplest, most ecological footing in the cluster, deliberately a low-CR bottom-of-the-food-web piece (CR 1, the batch's CR≤1 entry). No cosmology load: it is plain endemic fauna, justified by Ogzwad's acidic cold peat (real bogs are acidic, low-oxygen, preserving — sour peat-water) and by Ogzwad being the lawless southeastern fen of Phirexes where the dragon Pfustias dwells (tolerating the Dengar, hoarding secrets/information per ogzwad-swamp.md — NOT a routine material-tribute ruler; corrected per review) and the marsh-villages make their own arrangements.

DEDUP (required — there are oozes/sludges nearby):
- creature-chokedamp: a gas-cloud HUNTER that rolls through its own choking cloud and spreads as rot when killed. The sourpeat is the opposite operation — sessile, no cloud, no pursuit, no spread-on-death. Stated by contrast in-prose (one clause), not a litany.
- creature-glasswake (desert heat-leech that shimmers as false CLEAN water to lure): the sourpeat lures NOTHING and mimics nothing clean — it reads as a darker stagnant patch, which is exactly what it is. Contrast in-prose.
- creature-hoargall (a huge cold gel, born of a water leyline, that remembers/voices the drowned): the sourpeat has no memory, no voice, no leyline origin, no scale — a small dumb pit. No collision.
- creature-almsroot / creature-lullmire (Ogzwad/Phirexes LURES): FOOD-WEB corrected per review. Almsroot KEEPS its living victims and gives back nothing but more fen, so it leaves no scraps — it is NOT a sourpeat food source; the two merely share the same black water (overlap/avoidance, stated in-prose), not a feeding link. The sourpeat scavenges the bodies a lullmire LOSES to floods (lullmire drinks the ones it keeps), the small drowned, and the carrion the marsh delivers. Cross-link rewritten in-body accordingly.

NO RESIDUE SECTION (correct for a minor-weight beast per §5): killed, it is a puddle of fouled acid water that the bog dilutes in a day — not worth a section, not stated as one.

VOICE: definitional opening; no boldface; straight quotes; burstiness; the dedup is one prose clause, not the banned bound-family litany; no "not undead" line (an ooze obviously is not undead — disclaimer omitted entirely, helping batch rotation). Minor weight → tight, two short sections, no deep headers.

EDGE: culture/originatedIn → 3104 (Ogzwad Swamp; verified id in ogzwad-swamp.md). One direction; reverse computes. Used originatedIn (region target) rather than the seed's shorthand "inhabits 3104" because inhabits targets a PLANE per entity-relations/§7 and 3104 is a region — matches the lullmire/greywither/pale-congregation precedent.

ROLE/STAT: lurker (sits disguised as standing water, ambushes by being stepped in); statblock creature-sourpeat-dnd5e, CR 1. SRD analog: gray ooze / ochre jelly chassis reflavored to a sessile cold-peat acid pit (False Pool disguise, Corrosive Form, no real mobility).

NAME: "Sourpeat" — sour (the acid; sour peat-water) + peat (the bog medium). Head -peat, palette E, 0-count corpus-wide, grep-clean (creature-sourpeat free). Locked in the Wave-7 ledger.

PROSE REWRITE: the public contrasts with the chokedamp and the glasswake were cut, since the style guide keeps dedup reasoning out of public prose; the DEDUP list above still holds. The body now says a sourpeat can creep slowly but seldom does. The old text said it "goes nowhere", which contradicted the first hook (one has crept under the planks) and the statblock (walk 5, swim 10).
