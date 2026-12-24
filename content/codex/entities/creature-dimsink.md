---
id: "creature-dimsink"
name: "Dimsink"
entityType: creature
blurb: "A black cave-ooze that dissolves its prey in acid and consumes the light, warmth and scent that would guide survivors out."
tags: ["creature", "ooze", "cave", "dark", "lurker"]
weight: standard
atmosphere: cursed
role: lurker
statblocks:
  - { id: dimsink-dnd5e, system: dnd5e, label: "Standard", cr: 7 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-dark", note: "it does not merely live in the dark; it eats light as substance, the way a dark-shaper swallows a lantern's glow — pooling shadow where there was none and feeding on the warmth-trace a body leaves behind" }
review:
  aiWritten: false
  action: keep
---
A dimsink is a slow black cave-ooze that dissolves bodies and drinks the light, warmth, and scent survivors need to find the way out. It looks like a sheet of cold tar, and it creeps over the floors and walls of lightless caves in the deep galleries. Anything it catches is dissolved in acid. Most of the cavers it kills are never touched by it at all. They die lost, because it has eaten their trail.

A living body sheds warmth onto stone, and a boot leaves scent. Creatures underground use traces like these to retrace their own path in the dark. A dimsink eats them clean off the rock. People who escape the ooze itself can wander a cave they have already crossed without recognizing any of it, until they die of thirst or something else in the dark finds them.

### What it drinks

A dimsink is attuned to the element of dark, and it gathers shadow around itself the way a dark-shaper does. Near a dimsink, a lantern's flame burns low and gives only a dim glow, and the wider circle of light a party steers by disappears. The ooze feeds on that light. It drinks the glow off a torch as readily as the heat off a corpse, and the place where it has fed is left darker and colder, with fewer signs of who passed through.

It digests flesh when it gets the chance, but it lives mainly on these traces. A cave full of moving, warm-blooded animals keeps it well fed.

### The lost

A dimsink does not need to chase anything. It lies across a gallery that a herd uses, or a passage a caving party will have to come back through, and it feeds on the trail behind them while they go in. When they turn around, the passage is still open, but every mark, scent, and trace of warmth that would have told them which way they came is gone from the stone. They may pass the dimsink on the way without knowing it, because it has eaten the light that would have shown it to them. It takes some of them later, once they are exhausted. Most die in the cave without its help.

Lost parties often make things worse by hunting for the creature. They search cracks and hollows in the walls, while the dimsink lies in the open, flat on the floor or draped down a rock face. The longer they search, the more of their remaining trail they lose, and they stay exposed and disoriented where it can reach them.

Experienced parties pay out a knotted line behind them or keep a tally of the route on something they carry. Either way, they can still retrace their steps once the ooze has eaten the marks on the stone.

### The blinded stone

Where a dimsink has fed long and hard, the rock stays blind for a season, even if the ooze is killed. Rock it has only crept across recovers within a day. Blinded stone does not hold a trace. A torch set down there throws a smaller ring of light than it should, and a warm hand laid flat leaves no warmth for the next person to feel. Chalk marks and scuffs fade much too fast.

Caving crews who work those reaches learn where the blinded patches are and mark their edges on the sound rock around them. Anyone who strays onto one can lose their bearings just as the dimsink's prey did, with no dimsink there to blame. The stone recovers slowly, over months.

### Hooks

*The crew that walked it twice.* A mining company has lost three survey teams in one gallery. The bodies, when found, lay in passages the teams had already mapped and marked, as though experienced surveyors had forgotten ground they knew. The company suspects a curse, or bad air that drives people mad. The cause is a dimsink that eats the survey marks off the rock as fast as the teams can cut them, and it will do the same to whoever the company sends next.

*The blinded shrine.* Pilgrims have found their way through one length of tunnel by feel for generations, following worn handholds and remembered turns. Now they are straying and dying on a path their grandmothers walked blind. A dimsink fed there, and the stone has gone blind behind it. Whoever is hired must find out whether the ooze is still in the tunnel or long gone. Killing it will not restore the stone, and the pilgrims will keep coming in the meantime.

*The dark that follows the lamp.* A merchant is carrying a worked piece of darkstone up from the Denrik coast. He reports that something has been pacing his party in the deep passages and drinking the light from his lanterns, and his guards are walking by a glow that barely shows them their own feet. Darkstone gives off its own aura of darkness, which could either attract a dimsink or protect against one. No one in the party knows which, and they will find out before they reach the surface.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. CR7 ooze, role LURKER — batch-W3-1 cave slot #2. Fills the ooze niche (one of the CR≈3 niches the wave allows, used here at CR7 to span the curve). The hook (per the seed spark) is the trail-erasure: it eats the LIGHT/WARMTH/SCENT TRACE off stone as much as the flesh, so prey it doesn't dissolve can't backtrack and dies lost. The lurker expression is literal: it doesn't pursue; it lays itself on a route and feeds on the trail behind passers-by.

WHY HERE / EDGE. cosmology/attunedTo → "magic-dark" (verified). Justification grounded in magic-dark.md: dark is an ELEMENT, shadow as SUBSTANCE — a dark-shaper can "swallow a lantern's glow, blind a room," "pool [shadow] where there was none." The dimsink is a creature attuned to that element: it eats light as substance and pools darkness around itself exactly as the entry describes a dark-working. magic-dark.md is also explicit that dark is NOT void (absence) and NOT necromancy — the dimsink is consistent with that: it drinks/relocates light and warmth (presence-eating-presence at the elemental level), not Nilus negation and not a death-strand operation. Prose names the Denrik coast/darkstone (darkstone-caves.md: sole darkstone source, dark+earth leylines, perpetual undispellable shadow, "strange creatures adapted to a realm of eternal shadow") to anchor it in the cave biome without a second edge. Reverse NOT authored.

DEDUP. Per the read-five convergence fix, the standalone "Not a seamslake" contrast section was removed (the-underfold also keeps its comparison in the author notes). The tactical point it carried — a dimsink is OUT IN THE OPEN, works by making you LOST not by ambushing from rock, and searching the stone for it only burns your remaining trail — was folded into "The lost" as a counter-tactic paragraph, with no "people confuse them" opener and no contrast header. The seamslake is no longer named.

RESIDUE — YES, one of the batch's ≤2 residue sections, and it is genuinely findable + mechanically distinct + a live lever: "the blinded stone." Where a dimsink fed long, the rock won't hold a trace for a season (smaller light-rings, no warmth-trace, marks fade) — so cavers get lost there even after the ooze is dead, and crews must mark the blinded patches. NOT a death-cosmology residue (an ooze has no strand-binding); it is an ECOLOGICAL after-effect of the feeding. Resolution otherwise = none (it is an ordinary killable ooze; the residue is the twist, not a self-renewal). This is standard weight, so residue is permitted (never on footnote/minor). Did NOT use the bound-family litany.

FOOD-WEB CROSS-REFS: overlaps creature-the-underfold (batch #1) — its trail-eating makes the Underfold's scent-herding easier (a beast that can't backtrack is a beast more easily folded); kept implicit. The seamslake comparison is private, as noted above. The blurb allows survivors to find their way out with the line or tally described in "The lost".

CANON SAFETY. Pure elemental-attuned biology; no daemon, no lineage, no death-strand claim. NOT void and NOT necromancy (explicitly kept on the magic-dark side of the canon line). Quest-givers (mining company, pilgrims, merchant) UNNAMED; no scholar attribution. No boldface, straight quotes, symptom-first definitional opener (varied from #1), burstiness, no rule-of-three.

NAME. "Dimsink" — dim (it dims the light) + sink (where light, warmth, and trace go to be lost). Folk/caver register. Head -sink; grep-clean (0 hits; no creature uses -sink as a head — gravewell/welldredge are -well, creature-murkling is -murkling). Deliberately avoided gloam-/murk- prefixes (creature-gloam, creature-murkling already exist) and the -well/-grub/-tick heads (gravewell, brinegrub, stagtick). Slug creature-dimsink and stat id dimsink-dnd5e collision-checked free.

STATBLOCK (dimsink-dnd5e, CR7, PB+3) — hand-computed: STR18(+4) DEX6(-2) CON18(+4) INT3(-4) WIS8(-1) CHA1(-5). HP 152 = 16d10+64 (16×5.5=88, +64; flat=conMod4×16=64 ✓). No proficient saves (ooze). Stealth +1 (dex-2+PB3). passivePerception 9 = 10 + wisMod(-1), no perception skill ✓. Blindsight 60, blind beyond. Pseudopod +7 (str4+PB3), reach 10 (Large). Engulf/escape DC 15 = 8+PB3+str4. Acid immunity (it IS acid); cold resistance (eats heat); standard ooze condition-immunity set. CR7→PB+3, XP 2900. SRD chassis: Black Pudding scaled up + bespoke Light-Drinking/Trail-Eater. Lints clean to 0.

CHANGED FACTS.
- A lantern near a dimsink keeps a dim flame and loses its outer light, as in the statblock. The page used to say its light shrank to nothing.
- Stone the ooze has only crossed recovers within a day, and stone it has fed on for a week or more stays blind for a season. The page and statblock now agree.

Possible answers: what the darkstone does in "The dark that follows the lamp"

It attracts the ooze. The dimsink is following the stone's aura and drinks the lanterns only because they are close to it. If the merchant leaves the stone behind, the dimsink settles on it and lets the party go. He will not want to, and whoever comes back for the stone must take it from under the ooze.

It protects the party. The dimsink is following the lanterns and the guards' body heat, and it cannot pick out either one inside the stone's aura. Anyone within a few feet of the unwrapped stone is safe if the lamps are out. The guards keep the stone wrapped at the rear because it frightens them, which leaves most of the party exposed.

It does neither, and there is no dimsink. The stone's aura is dimming the lanterns, and the thing pacing the party is a rival's crew who want the stone. They have noticed the merchant's fear and are staying out of sight until his guards desert him. The party's chalk marks stay on the rock behind them, and a dimsink would have eaten them.
