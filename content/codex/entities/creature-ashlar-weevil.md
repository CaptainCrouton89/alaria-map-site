---
id: "creature-ashlar-weevil"
name: "Ashlar Weevil"
entityType: creature
blurb: "A stone-boring beetle that nests in dressed masonry and eats out the joints. It is the reason Nyavminthk Castle keeps losing its walls."
banner: https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/creature-ashlar-weevil/banner.webp
tags: ["creature", "ruins", "swarm-vermin", "soldier"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "1653", note: "infests the worked stone of Nyavminthk Castle; its borings are why the fortress keeps losing courses of wall" }
role: soldier
statblocks:
  - { id: ashlar-weevil-dnd5e, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
An ashlar weevil is a thumb-long beetle that eats dressed stone and the mortar between the blocks. It is named for ashlar, the squared masonry of a built wall, which is where it prefers to nest. The weevils bore fine galleries through the soft mortar and the joints and leave the faces of the blocks alone, so a wall can look sound for years after its insides have been hollowed out.

They are slow, and a single weevil is harmless, but they live in colonies. A new colony takes years to spread through a course of masonry. When something finally strikes or strains the hollowed stone, the whole colony pours out of the joints as a swarm.

A person is in little danger from the weevils until the wall gives way or someone disturbs a nest. A roused swarm defends its stone stubbornly and cannot be driven off it. The weevils bore into the joints of armor as readily as the joints of a wall, and the fight itself can bring the wall down on whoever is standing beside it.

### The walls of Nyavminthk

The worst known infestation is at Nyavminthk Castle, the crumbling fortress at the heart of Echem Yiakraxes. It has been losing courses of wall for as long as anyone has watched it, because generations of weevils have hollowed out the curtain walls. A wall that stood yesterday can have a breach in it this morning with no attacker to blame. The Chulpe predators that ring the castle get in through these gaps.

### Getting rid of them

Masons have long known the cure. Weevils cannot bore through a hard lime-and-ash mortar, so they cannot start a colony in a wall whose joints have been raked out and refilled with it. The wall stays clear as long as the pointing is kept up.

Burning a roused swarm out of a single nest is easy enough. Clearing Nyavminthk would mean putting scaffolding along miles of failing curtain wall, and the Chulpe will not let masons reach it. Keeping the mortar sound afterward would take a full garrison, which the castle no longer has.

### Hooks

*The breach that opens itself.* A garrison still holding part of Nyavminthk wakes to find that a length of curtain wall has collapsed into rubble overnight, and the Chulpe are already testing the gap. Nobody attacked. The weevils had been working on that course for a decade, and it finally gave way. The defenders can make a fast, crude repair, which the swarm will bore through again by next season. They can also find and burn the nests behind the next three sections before those fall too.

*The mortar that holds.* A mason has worked out exactly which mortar the weevils cannot bore and is selling the recipe. The mason is also selling a secret: a rival's new-built keep was pointed with the wrong mortar, and weevils are already eating it from the inside. It will start shedding walls in a few years, and nobody there knows. A buyer could use what the mason knows to save the keep or to let it fall, and the mason does not much care which.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CANON. The CR2 RUINS-biome SWARM-VERMIN, role SOLDIER (per the brief's hard steer: a CR2 must NOT be a minion; this is a soldier — a swarm that holds ground stubbornly and defends its nest, rather than a fragile glass-cannon minion). Minor weight, tight (definitional opener + two short paragraphs + a single ### Hooks with two). Fills the thin swarm/insectoid niche.

REASON IT EXISTS HERE + FOOD-WEB. Built on Nyavminthk Castle (ruins id 1653: "crumbling fortress at the heart of Echem Yiakraxes, ringed by Chulpe predators"). The weevils are the MECHANISM behind the canon "crumbling" — the fortress sheds stone because they bore the mortar-joints, not because of age. Named food-web link to EXISTING fauna: the CHULPE predators that canonically ring Nyavminthk get IN through the gaps the weevils open — the vermin make the breaches the predators exploit. Echem Yiakraxes named in prose; I assert nothing new about Nyavminthk beyond explaining its documented decay.

DEDUP. Stone-boring masonry swarm is an open niche; no collision. Distinct from any existing swarm by its specific diet (dressed-stone joints/mortar) and its structural-collapse effect, which is the whole point.

RESOLUTION BEAT = NONE. NO death-residue section (FORBIDDEN at minor weight, and the brief says "Tight, no residue"). The "cure" is the mundane mason's answer (repoint with a mortar they cannot bore), stated plainly — a real, gameable lever scaled to a minor creature, not a cosmological laying-to-rest.

EDGE. culture/originatedIn -> 1653 (Nyavminthk Castle). Verified. One direction; reverse computes. Chulpe named in prose only (no edge).

VOICE/STRUCTURE. Tight minor-weight shape, distinct silhouette from the four heavier entries (no multi-section march). No boldface, straight quotes, no rule-of-three, burstiness. Hook quest-givers unnamed (a garrison, a mason). Statblock ashlar-weevil-dnd5e CR2 (PB+2), swarm chassis: Bites +4 (DEX2+PB2), 14 (4d6) / 7 (2d6) at half hp, swarm condition-immunity set, tremorsense 30 for stone-sensing; passivePerception 12 (10 + perception 2) computed by hand; 0 statlint warnings.

NAME. "Ashlar weevil" — ashlar (dressed/squared masonry, the real architectural term) + weevil (a real stone/wood-boring beetle family). Head -weevil, distinct from the batch's other heads and grep-clean across the corpus; not a reserved pattern, not one of the banned -hound/-burr/-jack/-back.

GARRISON. The page said the castle no longer has a garrison, while the first hook has one still holding part of it. The body now says it no longer has a full garrison, so both can be true.
