---
id: "creature-ashlar-weevil"
name: "Ashlar Weevil"
entityType: creature
blurb: "A stone-boring beetle that nests in dressed masonry and eats the joints out of it — the reason Nyavminthk Castle keeps shedding its own walls."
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
An ashlar weevil is a thumb-long beetle that eats dressed stone, and a wall full of them is a wall coming down on a schedule no one set. The name is for the cut blocks they prefer — ashlar, the squared masonry of a built wall — which they bore through in fine galleries, working the soft mortar-courses and the joints rather than the block-face, so that a wall stays standing and looks sound long after its insides have been honeycombed to lace. They are slow and they are patient and one alone is nothing. They do not come one alone. A founding colony spreads through a course of masonry over years, and the swarm is the colony roused, a seething sheet of carapace pouring out of the joints when the stone they have hollowed is finally struck or stressed.

Nyavminthk Castle is the great case of them. The crumbling fortress at the heart of Echem Yiakraxes has been shedding courses of wall for as long as anyone has watched it, and the cause lives in its stone: weevils, generation on generation of them quietly turning the curtain walls into shells. The Chulpe predators that ring Nyavminthk get in through the gaps the weevils open; a breach no one cut, appearing in a wall that stood yesterday, is the swarm's work finishing under its own weight. The weevils themselves are no great danger to a person until the masonry they have been working gives way, or until a colony is disturbed at its nest, at which point they swarm with a soldier's stubbornness and will not be driven off the stone they hold — they bore into armor-joints as readily as mortar-joints, and a person caught against a weevil-riddled wall can have the wall come down as the swarm comes up.

The way to be rid of them is the old mason's answer and it is unglamorous: deny them the joint. A colony cannot found in stone pointed with a hard lime-and-ash mortar they cannot work, so a wall repointed properly and kept repointed sheds them; the trouble at Nyavminthk is that repointing a fortress of failing curtain walls means scaffolding miles of stone the Chulpe will not let masons reach. Burning a roused swarm out of a single nest is easy enough. Keeping a whole castle's worth of mortar too hard to nest in is the work of a garrison that Nyavminthk no longer has.

### Hooks

*The breach that opens itself.* A garrison still holding part of Nyavminthk wakes to find a length of curtain wall simply gone in the night, the stone slumped into rubble and the Chulpe already testing the gap. There was no attack. The weevils finished a course they had been working for a decade, and the wall the defenders were counting on is now the way in. Holding the line means either a fast crude repair the swarm will be through again by next season, or finding and burning the nests behind the next three sections before they go the same way.

*The mortar that holds.* A mason who has worked out exactly which mortar the weevils cannot bore is selling the recipe — and the knowledge that a rival's new-built keep was pointed with the wrong stuff, and is quietly being eaten from the inside, and will start shedding walls in a few years with no one the wiser until it does. Whoever buys the recipe can save a fortress or condemn one, and the mason does not much care which.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CANON. The CR2 RUINS-biome SWARM-VERMIN, role SOLDIER (per the brief's hard steer: a CR2 must NOT be a minion; this is a soldier — a swarm that holds ground stubbornly and defends its nest, rather than a fragile glass-cannon minion). Minor weight, tight (definitional opener + two short paragraphs + a single ### Hooks with two). Fills the thin swarm/insectoid niche.

REASON IT EXISTS HERE + FOOD-WEB. Built on Nyavminthk Castle (ruins id 1653: "crumbling fortress at the heart of Echem Yiakraxes, ringed by Chulpe predators"). The weevils are the MECHANISM behind the canon "crumbling" — the fortress sheds stone because they bore the mortar-joints, not because of age. Named food-web link to EXISTING fauna: the CHULPE predators that canonically ring Nyavminthk get IN through the gaps the weevils open — the vermin make the breaches the predators exploit. Echem Yiakraxes named in prose; I assert nothing new about Nyavminthk beyond explaining its documented decay.

DEDUP. Stone-boring masonry swarm is an open niche; no collision. Distinct from any existing swarm by its specific diet (dressed-stone joints/mortar) and its structural-collapse effect, which is the whole point.

RESOLUTION BEAT = NONE. NO death-residue section (FORBIDDEN at minor weight, and the brief says "Tight, no residue"). The "cure" is the mundane mason's answer (repoint with a mortar they cannot bore), stated plainly — a real, gameable lever scaled to a minor creature, not a cosmological laying-to-rest.

EDGE. culture/originatedIn -> 1653 (Nyavminthk Castle). Verified. One direction; reverse computes. Chulpe named in prose only (no edge).

VOICE/STRUCTURE. Tight minor-weight shape, distinct silhouette from the four heavier entries (no multi-section march). No boldface, straight quotes, no rule-of-three, burstiness. Hook quest-givers unnamed (a garrison, a mason). Statblock ashlar-weevil-dnd5e CR2 (PB+2), swarm chassis: Bites +4 (DEX2+PB2), 14 (4d6) / 7 (2d6) at half hp, swarm condition-immunity set, tremorsense 30 for stone-sensing; passivePerception 12 (10 + perception 2) computed by hand; 0 statlint warnings.

NAME. "Ashlar weevil" — ashlar (dressed/squared masonry, the real architectural term) + weevil (a real stone/wood-boring beetle family). Head -weevil, distinct from the batch's other heads and grep-clean across the corpus; not a reserved pattern, not one of the banned -hound/-burr/-jack/-back.
