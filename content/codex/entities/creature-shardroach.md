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
A shardroach is a finger-long cave vermin that eats diamond, and it never travels alone. Singly it is nothing — a hard-shelled crawler glittering with the dust of what it chews. By the thousand, which is the only way it is ever met, it is a living tide that mines the deepest seams of the rarest stone on Alaria and defends them like a garrison. The swarm follows the crystal. Where the great diamonds lie, miles down in the lightless caves and reservoirs, the shardroaches are already there, gnawing the seams open with jaws that have grown hard enough to cut the hardest thing in the world, and lining the walls of their warrens with the chips and shards they cannot swallow until a shardroach gallery glitters in a torch's light like a king's vault.

### The diamond warrens

It is the warrens that draw people to their deaths. A shardroach swarm cannot digest every fragment it cuts, and the surplus — flakes, splinters, whole small stones worked loose and rejected — gets packed into the walls and floors of the gallery the way a swallow packs a nest, so that the swarm lives inside a casing of raw diamond worth more than the town above it. Every deep-prospector has heard of the glittering galleries. The ones who go down learn the catch, which is that the fortune is the swarm's home, and the swarm is in it, and a man cutting diamond out of a shardroach wall is a man with both hands busy in the middle of a thing that is all teeth. The stone comes out by the handful and the prospector comes out in pieces, and the galleries stay rich because the only way to empty one is to clear the swarm first, and the swarm is what the gallery is for.

### Why they hold the seam

A shardroach swarm does not scatter and it does not chase. It holds. The crystal is everything to it — food, shell-grit, the whole reason the colony exists in that spot — and a swarm reads any intruder in the gallery as a threat to the seam and closes on it as a body, a soldier's wall of mandibles that funnels a fight into the tight stone and does not break. They will not pursue far up a tunnel; drive them off the seam and they fall back to it rather than follow, which is the one mercy in fighting them and the one tactic that works, because a party that can hold a length of passage and bleed the swarm as it comes can sometimes take the gallery, where a party that lets itself be surrounded in the open warren simply feeds it. Their jaws are the danger and the marvel both: grown on a lifetime of cutting diamond, they shear through mail and stone as readily as flesh, and a shardroach swarm pressed hard will chew its own escape straight through a wall.

### Hooks

*The glittering gallery.* A deep-mining concern has found a shardroach warren and the assay is staggering — more raw diamond packed in its walls than the concern's whole season of digging — and they want it cleared, and they are being careful in the contract not to dwell on what cleared it. The job is not the swarm alone but the question of how to hold a chokepoint a mile underground long enough to bleed a tide of diamond-jawed vermin, and whether the diamond is worth what it will cost to stand there.

*Chewed through.* A dwarven hold's sealed deep-vault has been breached from below — a clean round hole cut through stone no tool marked — and the strongroom beyond it stripped not of its gold but of a single cut diamond of great size. A shardroach swarm followed the stone to its prize and cut its way in, and it is somewhere in the deep-roads now with the hold's treasure broken up and packed into its shells, and recovering it means finding the warren before the swarm grinds the stone to grit.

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
