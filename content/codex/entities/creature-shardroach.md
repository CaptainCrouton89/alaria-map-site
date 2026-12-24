---
id: "creature-shardroach"
name: "Shardroach"
entityType: creature
blurb: "A swarm of finger-long cave vermin that mine diamond with adamant jaws and line their warrens with a fortune no one can carry out alive."
tags: ["creature", "swarm-vermin", "cave", "soldier"]
weight: minor
atmosphere: nature
role: soldier
statblocks:
  - { id: shardroach-dnd5e, system: dnd5e, label: "Swarm of Shardroaches", cr: 2 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-diamonds", note: "its whole biology is keyed to diamond — it eats the crystal, grows jaws hard enough to cut it, and breeds only where the deep seams run, so the rarest stone on Alaria and the swarm that mines it are found in the same few lightless places" }
review:
  aiWritten: false
  action: keep
---
A shardroach is a hard-shelled cave vermin the length of a finger that eats diamond. One alone is harmless, a crawler glittering with the dust of what it chews, but shardroaches are only ever met in swarms of thousands. The biggest diamonds on Alaria lie miles underground, in lightless caves and reservoirs, and the swarms live beside them. They gnaw the seams open with jaws hard enough to cut diamond, and they attack anyone who comes near. The chips they cannot swallow end up in the walls of their warrens, which glitter in torchlight like a king's vault.

### The diamond warrens

A swarm cuts more diamond than it can digest. It packs the leftover flakes and splinters, and sometimes whole small stones it has worked loose, into the walls and floor of its gallery, much as a swallow builds a nest out of mud. Over time the swarm surrounds itself with a casing of raw diamond worth more than the town above it.

Every deep-prospector has heard of the glittering galleries, and some go down to find one. The diamond comes out of the wall by the handful, but a prospector needs both hands to dig it out, and the swarm is living in the gallery while he works. Most who try it are cut to pieces. The only way to empty a gallery is to clear the swarm first, and because so few people manage that, the galleries stay rich.

### Why they hold the seam

The swarm depends on its seam for food and for the grit that hardens its shells, and it settles only where there is crystal to eat. It treats any intruder in the gallery as a threat to the seam. The whole swarm closes in together, uses the tight stone to hem the intruder in, and does not scatter when it takes losses.

It will not chase anyone far up a tunnel. If it is driven off the seam, it falls back toward the crystal as soon as it can. A party can use this. By holding a length of narrow passage and killing the shardroaches as they come, it can sometimes wear the swarm down and take the gallery. A party that lets itself be surrounded in the open warren will probably be eaten.

A lifetime of cutting diamond gives shardroaches jaws that shear through mail and stone as easily as flesh. A swarm that is hard pressed will chew straight through a wall to escape.

### Hooks

*The glittering gallery.* A deep-mining concern has found a shardroach warren with more raw diamond packed in its walls than the concern digs in a whole season. It wants the warren cleared, and its contract is carefully vague about what lives there. The party will have to hold a passage a mile underground long enough to wear down the swarm, and should decide beforehand how much the diamond is worth to them.

*Chewed through.* Something has breached a dwarven hold's sealed deep-vault from below, leaving a clean round hole with no tool marks on the stone. The gold in the strongroom is untouched. The only thing missing is a single cut diamond of great size. A shardroach swarm followed the stone to the vault and cut its way in. It is now somewhere in the deep-roads with the diamond broken up and packed into its shells, and the dwarves want the pieces back. The party has to find the warren before the swarm grinds them to grit.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. CR2 swarm-vermin, role SOLDIER — batch-W3-1 cave slot #5. Fills the swarm-vermin niche at the LOW end of the curve (the wave needs CR≤2 that are NOT minions — this is a SOLDIER, not a minion, per the binding steer). A crystal-feeding cave swarm that mines diamond seams and lines its warrens with the rejected shards — "a fortune nobody can carry out alive" (the seed spark). Deliberately TIGHT per the seed: minor weight, short, NO residue section.

WHY HERE / EDGE. cosmology/attunedTo → "magic-diamonds" (verified; the seed's assigned edge). Grounded in magic-diamonds.md: diamonds are "quite rare on Alaria," the biggest lie "miles, and miles underground—in caves and underground reservoirs," "extremely dangerous to retrieve—there are a lot of creatures (and natural hazards) deep underground." The shardroach IS one of those creatures, and its existence explains part of WHY deep diamond is so dangerous to retrieve: the swarm is found wherever the deep seams run because its whole biology is keyed to the crystal (eats it, grows diamond-cutting jaws, breeds only on the seams). attunedTo here = its biology is keyed to the material, not a leyline — the seed pre-verified and sanctioned this target. Reverse NOT authored.

DEDUP. Distinct from creature-slerp (the only other "slimy" cave thing, a white cave mantis) and from the existing footnote cave vermin (cirthikin etc.) — the shardroach is defined by the diamond-mining/warren-hoard mechanic, which none of them carry. Kept the contrast to a single in-text clause rather than a header (TIGHT entry; varying structure from the heavier four). No litany.

RESOLUTION BEAT = none. NO residue (a swarm leaves diamond-packed walls — but that is the LURE/hook, present while it lives, not a death-residue; explicitly not framed as "what it leaves behind when it dies"). Soldier expression: it HOLDS the seam, closes as a wall, funnels the fight into tight stone, falls back rather than pursuing — the gameable counter is holding a chokepoint and bleeding it (stated in "Why they hold the seam").

FOOD-WEB / BIOME: a deep-cave swarm of the same lightless seams as the rest of the batch; the diamond-jaw "chews through stone/metal" ties it to the dwarven deep-roads (hook #2) and to the deep-prospecting edge of the cave biome.

CANON SAFETY. Pure biology — no daemon/lineage/death-strand/planar claim. Quest-givers (mining concern, dwarven hold) UNNAMED; no scholar attribution. Voice: no boldface, straight quotes, definitional opener, burstiness, no rule-of-three.

NAME. "Shardroach" — shard (the diamond chips it cuts and hoards) + roach (the swarm of hard-shelled crawlers). Folk/prospector register. Head -roach; grep-clean (0 hits; no creature uses -roach as a head). Deliberately avoided -grub (creature-brinegrub), -tick (creature-stagtick), -mite (creature-cogmite), -lick (creature-ichorlick). Slug creature-shardroach and stat id shardroach-dnd5e collision-checked free.

STATBLOCK (shardroach-dnd5e, CR2, PB+2) — hand-computed: STR6(-2) DEX16(+3) CON12(+1) INT2(-4) WIS10(0) CHA4(-3). HP 55 = 10d8+10 (10×4.5=45, +10; flat=conMod1×10=10 ✓). No proficient saves. No perception skill → passivePerception 10 = 10+wisMod0 ✓. Bites +5 (dex3+PB2), reach 0 ft (swarm), 14 (4d6) piercing at full / 7 (2d6) at half HP. Standard swarm resistances (bludgeoning, piercing, slashing — one comma-combined element) + standard swarm condition-immunity set. Adamant Jaws (diamond-cutting: ignores nonmagical resistance/immunity to piercing, chews objects/structures) = the live lever (it cuts into sealed vaults). Soldier traits (the swarm's space is the seam it holds; falls back rather than pursues — in prose). CR2→PB+2, XP 450. SRD chassis: Swarm of Insects scaled to CR2. Lints clean to 0.
