---
id: "creature-skelter"
name: "Skelter"
entityType: creature
blurb: "A slope of loose stone that wakes at a loud noise and slides downhill to bury whatever made it, then settles back into scree when it is quiet."
tags: ["creature", "mountain", "elemental", "stone", "skirmisher"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "2218", note: "a wild scree-and-grit elemental of the Bellowing peaks, roused by carried sound; the Fengruk forges' endless din keeps its slopes perpetually half-woken" }
role: skirmisher
statblocks:
  - { id: skelter-dnd5e-standard, system: dnd5e, label: "Standard", cr: 8 }
review:
  aiWritten: false
  action: keep
---
A skelter is a whole slope of loose stone and grit that moves on its own. At rest it looks like any other fan of scree below a cliff. When something nearby makes a loud enough noise, the slope wakes and pours downhill toward the sound.

### Roused by sound

Any hard sound carried through the air can wake a skelter. A shout will do it, and so will a horn, a rockfall, or a hammer-blow echoing out of a forge-gallery. A cragstoop, the great raptor that hunts these peaks by dropping sky-stones, can wake one when its load bursts on a quiet slope.

The skelter has no eyes. It finds its target by hearing alone, and it feeds on the noise as a fire feeds on air. While the noise lasts, it moves faster and hits harder. Anything it reaches is scoured by the sliding stone and buried under it.

Skelters are worst in the Bellowing Mountains. The titans cut hollow forge-galleries through that range, and the Fengruk dwarves hammer in them day and night. The rumble carries for miles and almost never stops, so the skelters there stay half awake. Anywhere else, a disturbed slope settles soon after the noise stops. Here it stays ready to slide for as long as the World Forge is running.

The dwarves had no part in making the skelters. The forges that keep the slopes awake are also their living, and they have found no way to run them quietly. They cross their own passes expecting the slopes to move.

### Passing one

The best way to deal with a skelter is to go quiet. Once the noise close by stops, the skelter loses momentum and comes to a halt. After a full minute of silence it falls apart into ordinary scree and leaves nothing else behind.

It can also be fought. Most steel slides off it, but magic hurts it, and a well-armed party can scatter one. The stone is still lying on the slope afterward, though, and the next loud noise can raise another skelter from it.

Travelers who know the high passes cross them muffled. They bind their animals' hooves, lash down every load so nothing can clatter loose, and keep their voices low. When a slope is about to go, the stones begin to whisper against each other. Guides dread the client who hears that and shouts.

Some travelers die because they take a skelter for a stone titan and try to reason with it. Stone titans are old, aware beings of Golus, the plane of earth, and they come from deep seams underground. A skelter forms on the surface, has no mind, and is never older than the slope it lies on. Talking to it only gives it more noise to follow.

### Hooks

*The slope above the dig.* A rockfall has caved in part of a Fengruk forge-gallery and buried a work-crew alive. The only way to reach them is to dig down from above, and the slope the rescuers must cut into is a skelter. The first stroke of a pick will wake it. The dwarves will pay well to have their people out. The rescuers can lure the skelter away with a louder noise somewhere else, or look for a way down that is quiet enough to leave it asleep.

*The road that won't go still.* A trade road through the Bellowing peaks has been shut for half a year by a skelter on the high saddle. It will not settle, however softly the caravans creep past. Something up there is keeping that one slope loud, and nobody has climbed up to find out what. The road cannot reopen until someone finds the source of the noise and stops it.

*The valley that slides at nothing.* For a season, the skelters of one high valley have been waking when nobody can hear a sound. They pour downhill under a clear sky and have killed herders who did nothing to rouse them. The cause is a pitch too low for people to hear, rising from the sealed titan-tunnels far below the levels the dwarves work. The Fengruk say that noises sometimes come up from there that are not made by any forge. Someone has to go down and find what is making this one before the whole valley comes down.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CANON. A wild stone-and-scree elemental (niche wild-elemental, CR8, role skirmisher) of the Bellowing Mountains (id 2218, in the Dragon's Spine Coast, Aboyinzu). It is mindless, transient, no older than the slope it occupies, and roused purely by carried sound: a loud noise within range sets it sliding toward the source (Sound-Roused = advantage + speed while noise holds; 1 minute of silence destroys it = the "go quiet" resolution). False Talus = it reads as ordinary scree at rest; Coursing Slide / Scouring Rush = the downhill pour that buries.

CANON GUARDRAIL (load-bearing — the reason for the edge choice). The invariant "Air moves only air" forbids treating a sound/wind being as an air-elemental that throws stone — and the air-element-haunt slot is already filled (Galebound, Sulvyn on the Sulus/air layer). The skelter is the inverse: it is a STONE being that is merely ROUSED by carried sound (sound being an air phenomenon), not an air-being and not a force-being. It moves only stone — its own body. Therefore the edge is culture/originatedIn 2218 (a geographic-origin scree elemental of the Bellowing peaks), NOT cosmology/attunedTo magic-air. This keeps it clear of the filled air-haunt niche and obeys the invariant.

BELLOWING RUMBLE (canon honored, not rewritten). The range's noise is canonically the Fengruk dwarves' forges hammering through titan-hollowed galleries (Sildraz the World Forge). The skelter does NOT cause the rumble — it is a victim of it. The forge-noise keeping its slopes perpetually half-roused is the lore-complication (lore-complication.md): the dwarves' own livelihood is what makes their range uniquely deadly to them, and they cannot stop hammering without putting out the forges that are their living. The rumble itself stays exactly the canon explanation.

RESOLUTION BEAT = NONE. The creature resolves on silence/avoidance (go quiet, muffle the crossing), explicitly NOT on "killing is futile" — you CAN scatter one, the point is that doing so is pointless because the slope re-arms, which is avoidance, not the futility beat. No disgorge-on-death, no rescue-clock, no corpse-seeds-next.

NO RESIDUE SECTION. Per the batch residue cap (only Quernmaw carries a residue section), the skelter's death is one dissolve CLAUSE only — it loses cohesion and slumps back into ordinary scree, leaving nothing but the talus it always was. No findable remnant, so no section is earned.

DEDUP / "WHAT IT IS NOT" (in-body, required). Contrasted with creature-stone-titans (the existing Golus deep-seam, sapient, rooted element-beings): the skelter is surface, mindless, transient, and ended by quiet — the opposite of a titan on every axis. Phrasing is its own ("A skelter is not a stone titan."), deliberately NOT echoing Quernmaw's "Here is what it is not" or Cragstoop's "not a sunkite, whatever a sky-trader half-remembers" closer. Name grep-clean (skelter: only the cragstoop cross-reference). Bare name, no compound head — keeps the batch's naming-head spread (Quernmaw -maw, Cragstoop -stoop, Gritburr -burr, Mosscony -cony, Skelter bare), ≤1 of any head.

FOOD-WEB / CLUSTER. Bellowing cluster cross-link to creature-cragstoop, named in visible prose (a cragstoop's dropped sky-stone load is one of the sounds that rouse it) — and cragstoop's own file already names the reverse (its dying drop can rouse a skelter that sweeps the kill off the slope). Fengruk dwarves named for auto-link.

HOOK-2 GM ANSWER (mysteries-must-have-answers). The saddle stays loud for one of two reasons; the canonical answer is a cragstoop that has taken to voiding its sky-stone loads onto that one slope (a creature to find and move, and a live cluster cross-link). Alternate, if a GM wants no second creature: a hidden ventilation shaft the titans cut now funnels the World Forge's din straight onto that saddle, so the slope hears the forges as if standing in them — sealing or rerouting the vent settles it. Hook-3's sub-audible trigger is the canon "What Lies Beneath": "occasionally, sounds rise from the depths, and they are not the sounds of forges" (paraphrased, not quoted) — something in the sealed titan-tunnels is making a pitch below hearing.

EDGE (one, outward, verified). culture/originatedIn 2218 (Bellowing Mountains; confirmed present in compiled.json). Reverse not authored. statlint --strict clean for skelter-dnd5e-standard.

VOICE. No boldface; straight quotes; definitional opener; burstiness; no rule-of-three triads; no AI-vocab; sentence-case ### headers; hooks as *italic titles.* with unnamed quest-givers (no scholar attribution).

PROSE PASS. The forge noise now "almost never stops"; the old text said it never stops and that the forges run forever. The Bellowing Mountains page has rare periods, for holy days or emergencies, when all three forges fall silent together. The stone-titan paragraph no longer calls the titans "rooted," because their own page has them walking the deep seams once a century.

CHANGED FACTS.
- A skelter settles soon after the noise stops, because a full minute of silence ends it. The page used to say within an hour.
- It has no eyes, so the statblock no longer gives it darkvision and lists it as immune to being blinded.
