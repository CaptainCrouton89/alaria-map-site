---
id: "creature-bellcanticle"
name: "Bellcanticle"
entityType: creature
blurb: "A reed-choir whose gaeic planting-song curdled; it now sings rot and walking madness into what hears it, and clearing it only buys a season."
tags: ["creature", "plant", "swamp", "gaeic", "controller"]
weight: major
atmosphere: cursed
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "its reeds hold a phrase of the Gaeic Melodies from a planting-song; the phrase soured there and now rots flesh and draws people in" }
  - { rel: origin, kind: createdBy, target: "daemon-uihona", note: "an Uihonaii planting-song that names the dead as they take root; sung in Plenjorn over bodies that could not take root there, it went on calling and now calls the living" }
role: controller
statblocks:
  - { id: bellcanticle-dnd5e-standard, system: dnd5e, label: "Standard", cr: 10 }
review:
  aiWritten: false
  action: keep
---
A bellcanticle is a stand of reeds that was taught a creation-phrase and learned it wrong. It grows as a dense ring of pale, bell-mouthed stalks around one drowned hummock in the Plenjorn fen, and when the wind crosses the ring it sings — a long, layered, choir-like note that was once a planting-song and is now something the Tarni who hear it across the water will not name aloud. The reeds are the instrument. The thing doing the singing is the soured working held in the whole ring at once, and it has been singing the same curdled phrase for longer than anyone downstream has been alive.

### How the song curdled

The Uihonaii orcs carry their dead home and lay them in sacred soil, where each body takes root by itself and becomes a tree. While it does, the oldest of them sing a planting-song handed down from the daemon Uihona. It is a gaeic phrase that calls the dead person by name. One such song was carried into the wet ground of Plenjorn and sung over a great many of the drowned, lying close together. A body cannot take root in that ground. The Grand Tolkarsus keeps the drowned whole for months, so the dead lay unchanged under the water while the song went on calling them. The reeds around the hummock picked up the phrase and kept it. None of the dead could answer, and over the years the song began to draw in the living instead.

### What the song does now

Hearing it is the danger. The note works on the perceptual register the Gaeic Melodies have always worked — mood, memory, the body's sense of what it owes — and it pushes all of that toward the bed. A creature that lingers in earshot feels its thoughts begin to slip their order, a soft wrongness that sharpens into the certainty that it should wade in among the reeds and lie down in the soft ground. Those who wade in do not come back out. The hummock takes them in with the rest of its dead, and over a season the ring widens by exactly the bodies it drew. Closer in, the song does the other half of its work directly: it loosens living tissue, the way a green shoot loosens the husk it pushes out of, so that a creature standing among the stalks feels its own flesh begin to give.

### Why cutting it accomplishes nothing

You can scythe the whole ring to the waterline in an afternoon. It buys a season. The working is not in the stalks; it is in the bed and the drowned hummock under it, and the reeds grow back from the root-mat by the next wet season carrying the same note, because the note is what the ground now is. Burning it is the only cut that reaches the working, and burning standing reeds rooted in fen-water is the labor of weeks with fire that will not hold. So the fen-folk do the cheaper thing. They cut the ring each spring to keep it from widening, they lose a cutter or two to the song every few years, and they treat the bellcanticle as weather — a thing you manage and never end. The Glivornaxi who guard the deep swamp have a standing rule that no one cuts alone and no one cuts without stopping their ears, and they have buried enough cutters who broke the rule to keep the rest of them honest.

### Hooks

*The widening ring.* A bellcanticle that has held its banks for a generation has begun to spread faster than the spring cutting can hold, and the village that has always managed it as weather is starting to lose the path that runs past it. Someone has worked out why: the cutting crews have been thinning, because the last two seasons took more cutters than the village can spare, and a ring that outpaces its cutters only widens faster. The village wants the song ended, not managed, and no one who has offered has come back to collect.

*The song that learned a name.* A cutter pulled half-mad from the reeds keeps repeating a name no one in the village knows, in a cadence that matches the bellcanticle's note exactly. The elders know that the Uihonaii planting-song calls the dead by name as their bodies take root. They fear the reeds have begun to do the same, and that the name belongs to someone not yet dead. Whoever the name belongs to, it is being sung toward the bed every time the wind crosses the ring.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — the corrupted gaeic singer and the hub of the Wave 15 song-death cluster (Batch A): a reed-choir / song-flower (role controller, CR 10, weight major, plant, swamp) whose gaeic planting-song curdled in place and now rots or maddens what hears it. Primary beat = (i) killing is futile, clearing buys a season — woven into "Why cutting it accomplishes nothing," NOT stated as a closer slogan. It is the ONLY creature in the batch carrying beat (i); the other four are beat none.

THE NAME IN HOOK 2 — the GM answer: the soured working has begun to recover the call-by-name function of the original Uihonaii planting-song (which names the dead person as the body takes root). It is reaching for a name held in the bed's memory; the danger is that the name it has caught belongs to a living person whose true-name-resonance is bleeding into the bed (a living person grieved-for nearby, or a cutter's own kin). Left as a live lever, not resolved.

CANON / COSMOLOGY (checked against world-systems-invariants.md + magic-gaeic-melodies.md + daemon-uihona.md): Gaeic Melodies = lingering Kethic-residue echo of Gaea's creation-song, a LEARNED craft worked on the perceptual/emotional register, NOT a channeled living source (magic-gaeic-melodies.md). I use only that: a held gaeic phrase, worked as craft, gone wrong. Uihona (daemon, createdBy) is the canonical gaeic-corruption MAKER vector — the bodies of the Uihonaii take root by themselves in the sacred soil, and the song only names them ("the death that grows leaves," daemon-uihona.md). The corruption is a MECHANISM gone wrong (the song calls the dead by name, no body can take root in Plenjorn to answer, and the reeds go on calling), explicitly NOT a daemon prayer/miracle and NOT a Malstaris pull — Uihona is named only as the song's origin/maker, nothing downstream of the deferred daemon-LINEAGE mechanic is touched. Plenjorn's canonical flesh-preservation (Grand Tolkarsus healing water preserves the drowned for months — plenjorn-swamp.md, established by creature-pale-congregation.md) is the load-bearing reason the bed never empties. Glivornaxi guard the deep swamp (plenjorn-swamp.md inhabitedBy race-orc-glivornaxi); Tarni named in passing for the across-water register.

DEDUP — does NOT re-clone the W12 gaeic seed-singers. Heartwode/Sallowfen/Sinkclay are FUNCTIONING gaeic workers (root-mind, water-thief, mud-shaper); the bellcanticle is a gaeic working gone WRONG and stuck. Distinct from Echomoss (which READS and replays a griever's carried resonance to lure — a perceptual trick on an individual); the bellcanticle BROADCASTS a soured planting-song as area control and a body-rot. The Pale Congregation is a fungal corpse-puppeteer (mind in the floor); the bellcanticle is a song-mechanism in a reed-bed that draws the living to drown, then leaves residue — it does NOT animate the drowned (that's downstream: Soddendirge for the wraith, Battenstipe for the rot). No "what it is not" content in the body.

CLUSTER CROSS-LINKS (prose + structure): the bellcanticle is the hub. Siphonverse (A2) drinks its melody. Soddendirge (A3) rose where its song drowned the bed's dead. Cradlepip (A4) is the husk it casts. Battenstipe (A5) fruits on the rot it and the wraith leave. The body keeps these light (the song, the bed, the drowned, the residue) so each creature carries its own weight; the explicit names are edged on the other four pointing back here.

RESIDUE SECTION — deliberately SKIPPED as its own header. The "what it leaves" of a bellcanticle (drowned bodies, melody-rot slick) is the SUBSTRATE the rest of the cluster feeds on, covered in their entries; a residue header here would duplicate and pad. The futility of cutting it lives in its own section because that is the live GM lever, not a death-residue.

EDGES (two, both one-direction, reverse computes; targets verified on disk): cosmology/attunedTo → magic-gaeic-melodies (the curdled craft it holds); origin/createdBy → daemon-uihona (the planting-song's maker, sung wrong). Covers the cluster's gaeic-melodies AND uihona anchors. No edge to a place pin (Plenjorn named in prose for auto-link/readability; the song's wrongness, not its location, is the load-bearing fact).

STATBLOCK — bellcanticle-dnd5e-standard, CR 10, PB +4, validated 0 statlint warnings. SRD analog: a CR-10 controller-plant chassis (shambling-mound family scaled up with a caster-plant's save-or-suffer kit). Rooted Choir = unmovable + regrowth (its can't-be-cut resilience, fire being the one cut that reaches the working — fire vulnerability authored). Curdled Resonance (passive psychic) + Discordant Canticle (the charm-pull-to-the-bed, save DC 16 = 8+4+4 cha) + Rotting Refrain (the body-loosening necrotic) express the three things the song does. No legendary/lair (kept off the solo-boss template on purpose; it is terrain that sings, managed not fought).

VOICE — no boldface, straight quotes, definitional opening, hard burstiness, no rule-of-three, no "not X but Y," no scholar hedges, hook quest-givers unnamed.

Changed fact: the planting-song names the dead as their bodies take root in the sacred soil. The page used to say the song turned them into trees.
