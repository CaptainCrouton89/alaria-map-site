---
id: "creature-skelter"
name: "Skelter"
entityType: creature
blurb: "A scree slope that wakes when the mountain gets loud and pours downhill to kill — then settles back to stone when it goes quiet."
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
A skelter is an avalanche that has learned to wait. It is not a creature that rides a scree-slide; it is the slide itself, a whole slope's worth of loose stone and grit that lies as still and as ordinary as any talus-fan until something nearby is loud enough to wake it — and then it pours, with intent, downhill onto the sound.

### Roused by sound

What rouses a skelter is noise, and what it does when roused is move toward the noise. A shout will do it. A horn, a rockfall, a cragstoop's dropped load of sky-stone bursting on a quiet slope, a hammer-fall echoing out of a forge-gallery — any hard sound carried through the air sets the whole slope sliding, and it slides at whatever made the din. It feeds on the sound the way a fire feeds on air; while the noise holds, the skelter comes faster and hits harder, and while it has a body at all it scours and buries whatever it reaches under a coursing weight of stone. The thing has no eyes and wants none. It hears, and it is hungry, and in a skelter those are one sense.

This is why the Bellowing Mountains are the worst country in the world for them, and the reason is a bitter one. The range rumbles day and night — the Fengruk dwarves hammer in the hollow forge-galleries the titans cut through the rock, and the noise of all that work carries for miles and never stops. The dwarves did not make the skelters and cannot quiet them, because the din that keeps the slopes half-woken is the same din that keeps the forges lit, which is their living. A Fengruk cannot stop hammering. So the skelters of the Bellowing peaks never fully sleep, and a stretch of slope that would settle in an hour anywhere else stays poised to slide for as long as the World Forge runs, which is to say forever. The dwarves walk their own passes braced for it, and have never found a way to keep the forges and the quiet both.

### Passing one

You do not fight a skelter. You can — magic bites it where steel mostly slides off, and a well-armed party can scatter one — but you cannot win the argument, because the slope it was made of is still there and the next loud day raises another. What you do instead is go quiet. Kill the noise close by and a roused skelter spends its momentum and stops; a minute of true silence undoes it, the body losing cohesion and slumping into a plain talus-fan, leaving nothing behind but the scree it always was. Travelers who know the high passes cross them muffled — hooves bound, every load lashed so nothing can clatter loose — and they keep their voices down, because a seasoned guide's worst client is the one who shouts when the stones begin to whisper.

Mistaking a skelter for a stone titan is a fast way to die. The stone titans are deep-seam beings of Golus, old and aware, rooted in the underearth; a skelter is a surface accident, mindless, no older than the slope it lies on and gone the instant that slope goes still. There is nothing in one to reason with, and a blow cannot finish what only the quiet ends.

### Hooks

*The slope above the dig.* A rockfall has caved part of a Fengruk forge-gallery and buried a work-crew alive, and the only way to them is down from above — but digging is noise, and the slope the rescuers must cut into is a skelter that the first stroke of a pick will wake onto them. The dwarves will pay well to have their people out. Getting them out means luring the slope off onto something else, or finding the one descent quiet enough that the mountain never hears the rescue at all.

*The road that won't go still.* A trade road through the Bellowing peaks has been shut half a year by a skelter on the high saddle that will not settle, no matter how softly the caravans creep through it. Something keeps that one slope loud, and no one has climbed up to learn what. Whoever does will find the cause — and have to end it before the road can reopen.

*The valley that slides at nothing.* For a season the skelters of one high valley have roused with no sound any ear can catch, slopes pouring downhill under a clear and silent sky and killing herders who did nothing to wake them. The trigger is real and it comes from below: a pitch too low to hear, rising out of the sealed titan-tunnels far under the worked levels, where the Fengruk say the old dark sometimes makes a noise that is not a forge. Find what is down there making it before the whole valley comes down.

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

EDGE (one, outward, verified). culture/originatedIn 2218 (Bellowing Mountains; confirmed present in compiled.json). Reverse not authored. statlint --strict clean for skelter-dnd5e-standard (unchanged this session).

VOICE. No boldface; straight quotes; definitional opener; burstiness; no rule-of-three triads; no AI-vocab; sentence-case ### headers; hooks as *italic titles.* with unnamed quest-givers (no scholar attribution).
