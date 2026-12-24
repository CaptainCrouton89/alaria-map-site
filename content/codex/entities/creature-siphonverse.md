---
id: "creature-siphonverse"
name: "Siphonverse"
entityType: creature
blurb: "A song-thief that fastens onto a living singer and drinks its melody, leaving the host mute while it mimics the stolen voice as a lure."
tags: ["creature", "plant", "swamp", "parasite", "lurker"]
weight: standard
atmosphere: cursed
relations:
  - { rel: culture, kind: originatedIn, target: "creature-heartwode", note: "first found drinking the song from the outer trunks of a Heartwode grove, where a gaeic singer broad enough to lose a phrase and not notice makes the easiest host" }
role: lurker
statblocks:
  - { id: siphonverse-dnd5e-standard, system: dnd5e, label: "Standard", cr: 6 }
review:
  aiWritten: false
  action: keep
---
A siphonverse is a small climbing plant that feeds on song the way a leech feeds on blood. It makes no melody of its own, so it has to find a living thing that does. The host might be a singer working one of the Gaeic Melodies, the learned echoes of Gaea's creation-song. It might be a bellcanticle, a ring of fen reeds that sings a soured note, or a person humming on a path. The siphonverse climbs the host, fastens on, and drinks the song out of it until the host has nothing left to sing with.

### How it drinks

The plant is a knot of dark tendrils with a single soft, pale mouth-cup. It moves slowly, keeps low to the ground, and hunts by listening. Any sustained song draws it up out of the leaf-litter, and it takes its time finding the spot the song comes from. On a person that is the throat, and on a bellcanticle it is the bell-shaped mouth of a reed. On a Heartwode, a whole grove growing from one thinking root-mat, it is the junction where the roots push their magic up into a trunk.

Once the mouth-cup is seated there, the host goes mute. The siphonverse draws the song off before it can sound, and swells as it feeds. It also takes whatever the song was being used for. A gaeic singer loses the craft, a caster loses the spoken part of a spell, and a traveler calling to keep a party together in fog can no longer call. The host feels the loss as a cold weight in the place the song came from.

### The stolen voice

A siphonverse keeps the last song it drank and plays it back through the same mouth-cup to lure its next host. The imitation is poor up close, but across dark water in a fen it is good enough to fool people. A siphonverse that has fed on a drowned cutter's last hum will sit in the reeds and repeat that hum to anyone who comes looking for him. The searcher leaves the path and walks down toward the water, where the parasite waits to climb the next living singer it can reach.

A living host keeps making song, so it feeds a siphonverse for longer than one drained to death. When the parasite finds a long-lived singer it will ride that singer for a season, taking the song and leaving the breath. By the end the singer is mute and dragging a dark knot of tendrils it can no longer reach to pull off.

### Hooks

*The grove that fell silent.* For generations a Heartwode has spoken to the tribe beside it, opening its paths to them and letting its springs run. Now it has gone abruptly quiet. The trunks still stand, but the grove has stopped working its paths and springs, and people from the tribe are starting to wander into ground it used to keep them out of. A siphonverse has seated itself somewhere in the outer trunks, on the root-junction the grove sings through. If the party cuts it free, the grove's voice comes back. If they fail to find it, the grove dies mute and the acres it managed go feral.

*The voice on the far bank.* A search party looking for a lost cutter keeps hearing him call from across the water, always a little farther in, and two of the searchers are already missing. The voice belongs to a siphonverse repeating the cutter's last hum. The cutter himself is alive, mute, and sinking in the reeds, close enough to hear the thing that stole his song. The cutter and his voice can both still be recovered, but they lie in opposite directions and the party has time to reach only one.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — the song-thief parasite of the Wave 15 cluster (Batch A): role lurker, CR 6, weight standard, plant, swamp. A melody-leech that latches onto a living singer, mutes it by drinking the song at the source, and mimics the stolen voice as a lure. Beat = none (only the hub, Bellcanticle, carries beat (i)). Resolution of both hooks is a rescue/recovery lever (free the host, find the mimicked voice) — NOT a futility beat, NOT a disgorge-on-death beat, NOT a corpse-seeds-next beat; it sits in a different register from its clustermates by design.

CANON (magic-gaeic-melodies.md, creature-heartwode.md): the Gaeic Melodies are a learned craft worked on the perceptual register; a "song" in that sense is a workable thing a creature produces, so a parasite that drinks the PRODUCTION (not the source-residue, which is diffuse and uncalled) is coherent. Heartwode is a canon gaeic root-mind that "works the old earth-songs through its root-mat" via its trunks (creature-heartwode.md) — broad enough to lose a phrase from one outer trunk and keep functioning, which is why it is the easiest first host and the originatedIn target. No cosmology claim beyond the established craft; no death-strand, planar, or daemon claim made.

DEDUP — distinct from Echomoss (reads and replays a GRIEVER'S carried name to lure — works on the victim's resonance, makes nothing mute) and from the Pale Congregation's recruitment-spore. The siphonverse's mimicry is of a SONG IT PHYSICALLY STOLE from a host it muted; the lure is a by-product of the theft, and the signature mechanic is the muting (a host that can't sing/cast-verbal/call). Distinct from Bellcanticle (a broadcaster of its own soured song) — the siphonverse produces no song of its own and is the thing that FEEDS on singers, including Bellcanticle. No "what it is not" content in the body.

CLUSTER CROSS-LINKS (prose): drinks the gaeic singers (Heartwode, edged; named) and explicitly names Bellcanticle as a host it feeds on. The "drowned cutter's last hum" ties to the same fen-folk the Bellcanticle and Soddendirge entries draw cutters from. It is the parasite that feeds on the singer — the cluster's "feeds on the singer" node.

RESIDUE SECTION — skipped (correctly): a dead siphonverse is a drained knot of tendrils; no findable, mechanically-distinct, GM-leverable residue. The live lever is the MUTED HOST and the WORN VOICE while it lives, both in-body.

EDGE (one, one-direction, reverse computes; target verified on disk): culture/originatedIn → creature-heartwode. Precedent for originatedIn targeting a creature-as-habitat exists in corpus (originatedIn → creature-dwexes). Justification: a Heartwode grove is a place-like, acres-spanning host organism, and the siphonverse "originated in" the outer trunks of one. Covers the cluster's W12-gaeic-seed-singer anchor. Reverse NOT authored on Heartwode.

STATBLOCK — siphonverse-dnd5e-standard, CR 6, PB +3, validated 0 statlint warnings. SRD analog: a grappler/latcher chassis (roper/darkmantle-family attach kit) reflavored. Songdrinker (host can't speak/sing/cast-verbal/sound-feature while attached) is the signature; Siphon-Latch is the attach-and-drain (3d6 necrotic siphon-heal); Stolen Refrain (DC 13 = 8+3+2 cha charm lure) is the mimic-as-lure; False Cadence (disadvantage on song/voice navigation nearby) is the passive lurker edge. CR-6 lurker.

VOICE — no boldface, straight quotes, definitional opening, burstiness, no rule-of-three, no "not X but Y," no scholar hedges, hook quest-givers unnamed.
