---
id: "creature-gallhymn"
name: "Gallhymn"
entityType: creature
blurb: "A thumb-sized parasite clinging to the orphan-song at the Celestia seam and drinking it; every note it drains is a forgotten spirit the font drops."
tags: ["creature", "celestia", "psy-magic", "parasite", "controller"]
weight: standard
atmosphere: cursed
role: controller
statblocks:
  - { id: gallhymn-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.5 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-psy-magic", note: "it feeds on devotion riding the Psywinds — the prayer-current and the pooled song it condenses into; a drinker of life-tithe after it has arrived" }
review:
  aiWritten: false
  action: keep
---
A gallhymn is a small dull thing, about the size of a thumb, that lives by drinking other creatures' devotion. It has barely a mind. It cannot make a sound of its own and does not try. What it can do is find a song and fasten to it — a keenfont's standing drone, a pooled prayer that no daemon ever answered, a priest mid-incantation — and siphon the working out through a bite, growing fat and quiet while the thing it drinks from goes thin. Around the orphan-song at the Celestia seam they breed in clusters, because the song there never stops and never moves, and a parasite asks for nothing more than a meal that holds still. What crops them back is the bierdescant, a song-current raptor that picks the colony off the font's underside; the drifting wanmatins that share the same air are too thin to drink, and the gallhymn ignores them.

### How it drinks, and what sours around it

It bites, it attaches, and it stays. While fastened it pulls the song through itself a strand at a time, and a strand of a keenfont is a name, and a name is a forgotten spirit the font was holding aloft. The gallhymn neither knows nor cares. It is not a thief on the road — that distinction matters, because there is a creature it gets mistaken for. The tithereave skims life-tithe off prayer in transit, up the current, before the prayer ever reaches its daemon; its victim is the daemon, cheated of what it was owed. The gallhymn does the opposite end of the journey. It drinks from the pool that already arrived, the orphan-font where the devotion came to rest, and its victims are the persisting dead the font keeps singing. Different cargo, different direction, a different thing harmed.

Around a feeding gallhymn the air goes wrong. A patch of muffled silence spreads from it, a few feet of dead air in which a spoken spell falters, a telepathic word fails to send, a sung working comes apart in the mouth. It is not deliberate — the thing is simply a small hole the song drains into, and sound near a hole behaves strangely. A caster who does not know what is nearby will spend an action on a spell that never lands and never understand why.

### The danger is that you cannot see it work

A gallhymn is no threat in a fight; a determined boot ends one. The danger is arithmetic. A keenfont besieged by a colony of them loses names faster than new grief can replace them, and every name lost is a spirit that finishes its forgetting and ends for good — quietly, invisibly, with nothing at the scene to mark it. Nothing at the scene marks it — no corpse, no wound. Just a font running a little thinner each week, holding a few hundred fewer dead each month, sliding toward the failure that births the Requiem. A party that clears the gallhymn off a font has saved lives they will never be able to name or count. A party that lets a colony grow has murdered thousands and will never know it happened. That is the whole horror of the thing: a parasite too small to fear, killing on a scale no one at the scene can see, one swallowed note at a time.

### Hooks

*The thinning shrine.* The keepers of a seam-shrine report the song is fading and blame a curse, a rival order, the weather — anything but the dull little things crusted along its underside, which they have stopped seeing. Whoever works out that the font is being drained, not cursed, has the easy job. Convincing the keepers to spend a season scraping parasites instead of hunting a villain is the hard one.

*The spell that won't cast.* A caster the party needs keeps failing a critical working in one specific room and is convinced their power is leaving them. A gallhymn has nested in the rafters. The fix is a broom; getting there before the caster does something desperate about a curse that isn't one is the clock.

<!-- author-notes -->
GM answers / mysteries:
- The gallhymn's drinking is the cluster's "invisible attrition" engine: every drained note is a forgotten spirit ended for good, with zero on-scene evidence. The resolution beat is ECOLOGICAL (scrape the parasites / protect the font), explicitly NOT a kill-the-boss beat — distinct from the other four creatures' beats.

Canon-coherence proof:
- Feeds on devotion riding the Psywinds (magic-psy-magic) and the pooled orphan-song it condenses into. Asserts nothing new about prayer mechanics — it is a drinker of life-tithe AFTER arrival at the seam, riding on the cluster's orphan-pool extension (flagged in creature-keenfont author-notes). Not a daemon, not undead, no daemon-lineage.
- Spirit-permanence respected: a name the gallhymn drains is genuinely lost — the spirit ends for good, consistent with "forgotten = permanent end."

Dedup ("what it is NOT" — stated in body):
- tithereave (CR5 lurker): skims life-tithe off prayer IN TRANSIT, before it reaches the daemon (thief on the road; victim = the daemon). Gallhymn drinks from the POOL that already arrived at the orphan-font (victim = the persisting forgotten dead). Different cargo, direction, victim. (Stated explicitly mid-body.)
- Distinct from the keenfont (the source it drinks) and the bierdescant (its predator) — both named in the 5-way prose.

Edge decision: ONE outward edge, one direction — cosmology/attunedTo → magic-psy-magic (verified present in compiled.json, 16 refs). The gallhymn is attuned to the prayer-current/devotion it feeds on; attunedTo a magic source is the truthful type (per entity-relations: attunedTo for plane-/source-native creatures). Reverse not authored.

5-way cross-link (all in prose): drinks the keenfont's pooled song; hunted/cropped by the bierdescant; its success starves the dead the font holds → hastens The Requiem (named via "the failure that births something far worse"); contrasted against the tithereave. Quest-givers unnamed; no scholar attribution.
