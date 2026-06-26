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
A siphonverse is a small climbing plant that feeds on song the way a leech feeds on blood. It has no melody of its own and no use for one. What it needs is a living thing that makes song — a gaeic singer working the old creation-echo, a bellcanticle pouring out its soured note, a person humming on a path — and it climbs that thing, fastens to it, and drinks the song straight out of it until the host has nothing left to sing with.

### How it drinks

The siphonverse moves slow and low, a knot of dark tendrils with a single soft pale mouth-cup, and it hunts by listening. It is drawn up out of the leaf-litter toward any sustained song, and it takes its time finding the seam where the song comes from — the throat of a singer, the bell-mouth of a reed, the root-junction where a Heartwode pushes its working up into a trunk. Then it latches. Once the mouth-cup is seated the host goes mute: the song stops at the source, drawn off into the parasite before it can sound, and the parasite swells on it. A creature drained this way loses more than its voice. The siphonverse takes whatever the song was doing — the gaeic craft, the verbal shape of a spell, the call a person was using to keep their party together in the fog — and runs it dry, and the host feels the loss as a cold weight against the place the song lived.

### The voice it leaves wearing

The siphonverse turns hunter on the second half of the trick. It keeps the last song it drank and plays it back, badly, out of the same mouth-cup. The mimicry is poor up close and quite good across water in the dark, which is the only range that matters in a fen. A siphonverse fat on a drowned cutter's last hum will sit in the reeds and replay that hum toward anyone who comes looking, drawing the searcher off the path and down toward the water where the parasite waits to climb the next living singer it can reach. It is patient about this. A host kept barely alive and producing keeps the larder fuller than a host drained dead, and a siphonverse that has found a long-lived singer will ride it for a season, taking the song and leaving the breath, until the singer is a mute thing dragging a dark knot it can no longer reach to pull off.

### Hooks

*The grove that fell silent.* A Heartwode that has spoken to a tribe for generations — opening its paths, letting its springs run — has gone abruptly quiet, its trunks standing but its workings stopped, and the tribe that depends on its goodwill is starting to wander into ground the grove used to keep them out of. Somewhere in the outer trunks a siphonverse has seated itself on the root-junction the grove sings through. Cut it free and the grove's voice comes back; fail to find it and the grove dies mute, and the acres it managed go feral.

*The voice on the far bank.* A search party out after a lost cutter keeps hearing the cutter calling from across the water, always a little farther in, and two of the searchers are already missing. The voice is a siphonverse wearing the cutter's last hum, and the cutter it took it from is mute and sinking in the reeds within earshot of the thing that ate his song. Both can still be recovered, in opposite directions, and the party has time to reach only one.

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
