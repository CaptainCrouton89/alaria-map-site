---
id: "creature-keenfont"
name: "Keenfont"
entityType: creature
blurb: "A song of mourning that sustains itself at the Celestia seam. It keeps thousands of forgotten spirits from ending, and killing it ends them all."
tags: ["creature", "celestia", "spirit", "true-name", "leader"]
weight: major
atmosphere: sacred
role: leader
statblocks:
  - { id: keenfont-dnd5e-standard, system: dnd5e, label: "Standard", cr: 10 }
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-celestia", note: "it condenses and stands at the Celestia seam where orphan devotion collects with nowhere to ride; not a daemon, not prayed-to, holds no reserve" }
review:
  aiWritten: false
  action: keep
---
A keenfont is a song of mourning that has grown strong enough to go on without a singer. It sounds as a low, unbroken drone at the Celestia seam, the edge where the living world meets the plane that holds the spirits of the dead.

The song is made of devotion that had nowhere to go. Prayer in Alaria is a tithe of life. The Psywinds carry a little of the worshipper's life to the daemon named in the prayer. The daemon saves it to spend on miracles. Grief keened for the dead is addressed to no daemon at all, and some prayers still rise to daemons that ended long ago. Both drift up the same current until it thins against the seam, and there they pool. Once enough has gathered, a single note sounds and never quite ends. Each new lament sustains it. Nobody prays to the song itself, so it has no reserve of life. It knows no Deoric and can grant no miracles.

### The names in the song

Most of what gathers in a keenfont is keening, and people in Alaria keen by saying who the dead person was, over and over. The font fills with the true names of the mourned, thousands of them, and repeats them for as long as they stay in the drone.

A spirit in Celestia ends for good when its true name is forgotten. A name sung by the keenfont counts as remembered, so the spirit it belongs to goes on existing even when nobody alive could say who it was. The font cannot keep every name, and it cannot keep any of them forever.

The font preserves these spirits by accident. It has no idea it is keeping anyone alive and no say in whose names it sings. A litanarch chooses the names it hoards and rules the haunts it keeps by reciting them. The spirits in the song owe the keenfont no obedience.

### What it does to people

Pilgrims who linger near the drone come away grieving for strangers and humming names they never knew. Some are charmed by the song and cannot leave. If the font is attacked, it wails through its attackers. The song itself was never alive, so a necromancer cannot read it and turning undead has no effect on it. Anyone who hires a party to deal with one will call it a monster, and the party will see plenty of evidence for that.

### Why killing it is a disaster

When a keenfont dies, the drone stops. Every spirit whose true name survived only in the song ends in that instant. That is thousands of the dead, and nothing can bring any of them back.

The grief is left over. With no song to hold it, it collapses inward and rises again as the Requiem, the most dangerous creature on this part of the seam and far hungrier than the font it came from.

A party does better to leave the font droning, to feed it with fresh mourning, or to defend it. A GM should let them feel the pull to kill it anyway, and give them a chance to learn what that would do before they try.

### What lives around the song

Tiny parasites called gallhymn cling to the edges of the font and drink the song. Every name a gallhymn drains belongs to a spirit the font can no longer keep. The bierdescant, a predator that rides the air currents above the font, eats the gallhymn and keeps their numbers down. It protects the font without meaning to, and it hunts in the same air the pilgrims walk through.

When the song overflows, the excess condenses into drifting motes called wanmatins. A party can read the font's health from these creatures. If the wanmatins are crowding the air, the gallhymn are spreading and the bierdescant have fled, the font is failing, and the Requiem will follow.

### Hooks

*The pilgrimage that won't come home.* A border shrine has lost a season of pilgrims to a droning in the high passes. Most who walk up never walk back down, and the few who do return can't stop humming a dead stranger's name. A patron will pay to have the source destroyed. The party has to find out what destroying it would do before they earn that pay, and then deal with a patron who will not believe them.

*The name in the drone.* Someone's grandmother is thought to have died unmourned years ago, and her spirit should have ended by now. A traveler swears he heard her name in the keening at the seam. She is one of the thousands the font is keeping by accident. The party would have to go into the song, which wears down everyone who enters it, and pick her name out of all the others. Then they must decide whether to try to learn her true name well enough to remember it when the font fails.

*The cult that feeds it.* A small order has worked out what the font is and what its death would do. Its members tithe their own grief into the song to keep it going, and they will use violence against anyone sent to kill the "monster." They are right about the danger. The effort of keeping themselves in mourning is wearing them down. They are recruiting.

<!-- author-notes -->
Only the spirits whose names the keenfont alone remembered end when it dies. The grandmother hook depends on someone learning her name before that happens.

GM answers / mysteries:
- The font's "incidental name-keeping" is the real answer to why a reservoir of grief matters cosmologically: keening carries the dead's true names, so the undifferentiated drone is thick with names, and a true name held in any living-or-singing mind delays a Celestia spirit's permanent forgetting (world-systems-invariants: spirit persists only while the true name is remembered; forgotten = permanent end). The font holds thousands aloft by accident. It cannot save all of them and is besieged (gallhymn drain it, the seam is finite).
- Why killing it births the apex: the pooled orphan-grief, suddenly vessel-less, collapses and re-stands as The Requiem (creature-the-requiem, CR15). This is the cluster's central lever.

Canon-coherence proof:
- Prayer = life-tithe riding the Psywinds (magic-psy-magic) up the current to a daemon's reserve R. EXTENSION FLAG (coherent, asserts nothing new about R mechanics): prayer/devotion whose addressee never existed or has ended does NOT vanish — it pools as orphan devotion at the Celestia seam. This is the one new claim in the cluster; it sits beside the locked prayer-economics rather than altering them. No miracle is granted, no reserve is banked, no Deoric grammar is invoked.
- NOT a daemon: no Deoric grammar, not prayed-to, holds no reserve R, grants no miracle — substrate/knowledge/worship gates untouched. NOT undead (stated once in the body, as "turning undead has no effect on it" — this is the cluster's single "not undead" disclaimer per the anti-convergence rule). NO daemon-lineage downstream (the deferred mechanic is not touched).
- Spirit-persistence rule respected exactly: the font incidentally keeps names "said," delaying forgetting; it cannot save all and is besieged. It does not resurrect, does not violate permanence — when it fails, the held spirits do end for good.

Dedup (the body keeps one short comparison with the litanarch; the rest lives here):
- litanarch (CR14 leader): deliberate CURATOR, hoards/recites specific names, RULES a court of named haunts. Keenfont = undifferentiated POOL, curates nothing, rules no court.
- not a daemon: no Deoric grammar, not prayed-to, banks no reserve, grants no miracle. not undead: no corpse, no necromancer reads it, turning does nothing.
- (The other cluster dedups — tithereave, graveskein, the-unsaying, cantrote, wispshrike/skirlwing — are carried by the sibling entities per the locked plan; A1 owns the litanarch + daemon + undead distinctions.)

Edge decision: ONE outward edge, one direction — cosmology/inhabits → plane-celestia (verified present in compiled.json, 158 refs). The font condenses and stands AT the Celestia seam; inhabits a plane is the truthful type. Reverse not authored. Prose names plane-celestia, magic-psy-magic, the gallhymn/bierdescant/wanmatins/litanarch/Requiem for readability and auto-link.

5-way cross-link (all in prose): gallhymn cling and drink it; bierdescant patrols and protects it; wanmatins are its overflow/omen; the litanarch is the curator-contrast; its death births The Requiem. Quest-givers unnamed; no scholar attribution.

PROSE PASS. The grandmother hook said she "died unmourned"; it now says she "is thought to have died unmourned," because the font holds only names that someone keened. Somebody did mourn her, and who that was is open for the GM to use.
