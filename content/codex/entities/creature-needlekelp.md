---
id: "creature-needlekelp"
name: "Needlekelp"
entityType: creature
blurb: "A drifting mat of tooth-thread kelp that turns calm water into a feeding net around anything bleeding."
tags: ["creature", "ocean", "swarm", "vermin", "kelp"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "756", note: "blooms on the mirror-calm Sea of Reflection, where low rookeries and still slicks feed drifting mats" }
role: soldier
statblocks:
  - { id: needlekelp-dnd5e-swarm, system: dnd5e, label: "Swarm", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A needlekelp mat is a colony of tooth-thread animals that lets sailors mistake hunger for weed. Each strand is a green-black ribbon no thicker than a bootlace. Clear hooks edge it, and gas bladders keep the whole mat a handspan under the surface. On the Sea of Reflection it gathers under mirror-calm slicks, where low glasspetrel rookeries and quiet fish schools move above still water that hides it. Blood teaches it the rest. Then it closes from every side with the patient speed of floating rope.

### What the mat eats
Needlekelp eats the soft lives that panic near the surface. Glasspetrel chicks are easy when a rookery drifts low. Men overboard are easier, because a swimmer kicks the mat into a knot and teaches every strand where warm skin is. The mat is slow in open water, so it makes a net and waits for the current to bring dinner through it.

Gallowskua learn the pattern. They circle a needlekelp kill until the mat is heavy and slow, then cut away strips with their hooked wings and swallow the softened meat between the strands. Hollowbrine (`creature-hollowbrine`) enters the same meal later, down in wreck-cracks and rib-hollows where the warm scraps settle. A slackweir (`creature-slackweir`) wrecks ships by bending a channel; needlekelp only inherits wreckage when the bodies rise into its drift.

### What gives it away
The first tell is a skin of bubbles with no chop under it. The second is the absence of small fish. Crews on the Sea of Reflection keep hooked poles on every rail and cut a path through a mat before lowering a boat, because an oar through needlekelp is replaceable and a hand in the same water is already part of the net. Fire helps only if oil is poured first. Fresh water makes the strands writhe and loosen, which is why cautious ships keep rain barrels sealed for crossings that look calm.

### Hooks
*The green harbor mouth.* A mirror-calm cove on the Sea of Reflection wakes to find its whole harbor sealed by needlekelp, with two boats trapped inside and the tide carrying the mat tighter around the pilings. Cutting it loose will open the harbor. Finding what bled enough to bloom it will explain why the next mat is already forming offshore.

*The wrong cargo.* A merchant has been shipping living needlekelp in brine barrels as a cheap harbor defense. One barrel broke in the hold. The ship is afloat, the crew is trapped above deck, and every hatch now opens onto a feeding net that knows the taste of people.

<!-- author-notes -->
GM answers:

WHAT IT IS — C2 drifting biter swarm, CR 2 soldier, swarm-vermin. It is a living kelp-like mat of tiny tooth-thread animals, not a plant hazard. The live lever is simple: it seals a harbor or ship and forces a rescue/clearance under pressure without using the formal rescue-clock beat.

CANON COHERENCE — edge to Sea of Reflection `756`, verified in wave13-canon-ids and a Batch C anchor. Its open/TODO lore plus mirror-calm name support a surface swarm that hides under slick water and low rookeries. No planar, strand, daemon, or magic-source claim. Fresh water loosening it is mundane brine ecology.

DEDUP / WHAT IT IS NOT — Distinct from hollowbrine: hollowbrine is a cold clear ooze that occupies cavities and steals heat; needlekelp is a mobile surface swarm that bites and nets. Distinct from slackweir: slackweir moves the channel to wreck ships; needlekelp cannot command water and only blooms around blood/current lines. Distinct from sunkite: no Astral stone grazing, no sky-trade hazard.

FOOD WEB — eats glasspetrel chicks and swimmers; gallowskua scavenges heavy mats; hollowbrine takes scraps after a kill sinks into wreck hollows. Existing fauna ids named in public prose: `creature-hollowbrine`, `creature-slackweir`.

EDGE — `culture/originatedIn` → `756` Sea of Reflection. One direction only; target verified in canon-ids.

NAME / HEAD — Needlekelp locks head `-kelp`; grep-confirmed zero existing creature name-line uses. The name keeps the visual fake-out and the bite mechanic in one compound.

VOICE — Public prose has no boldface, no scholar hedge, straight quotes only, definitional opener, hooks with italic titles, and no banned "not X but Y" construction.
