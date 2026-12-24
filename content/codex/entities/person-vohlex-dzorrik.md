---
id: "person-vohlex-dzorrik"
name: "Vohlex Dzorrik"
entityType: person
blurb: "A Gozi raptor-rider from the Djobi border who broke with the Canyon Covenant. He wants to turn the demon buried in Kazül against the kingdom instead of sending it home."
weight: minor
tags: ["npc"]
relations:
  - { rel: polity, kind: rivalOf, target: "faction-the-canyon-covenant", note: "the covenant-breaker; renounced the sending — would wield or free the Engine against Kazül rather than banish it home" }
review:
  aiWritten: false
  action: keep
---
Vohlex Dzorrik is a Gozi raptor-rider who has broken with the Canyon Covenant, the death-keepers of Zintacas. The covenant wants to banish the demon buried under Kazül's desert. Vohlex wants to use it against Kazül.

He rode the Djobi border longer than anyone in the covenant cares to admit. The Djobi Lands lie southwest of the canyons, on the Kazül side of the present border, though the Gozi still count them as the most remote part of Zintacas. For years his work was to watch that edge, and he saw Kazül creep across it. Toll-houses and customs men appeared in what had been open canyon. Behind them came the kingdom's caste order, with its nobles and its trapped laborers, pushing northeast onto ground the tribes had once held without asking anyone's leave. The keepers in the high canyons judge the demon by the law of death, which says it must go back where it belongs. After those years on the border, Vohlex came to judge it by what it could do to Kazül.

### The break with the covenant

The covenant's keepers memorize the sending, the knowledge of how to return a bound demon to Malstaris, the plane of shadows it was taken from. They mean to use it on this demon and undo the sacrilege of its capture. Vohlex believes the demon is the only weapon that could make Kazül answer for the border, the tolls and the laborers it traps for life in the class they were born into. If the keepers send it home, he argues, the tribes will have thrown away the one thing Kazül truly fears.

His first choice is to command the demon himself. The Ederhi binding that holds it can be rewritten to name a new master, and he wants that master to be him. If that cannot be done, he will free the demon and let it loose on Kazül. He regards the sending as a surrender that the keepers have rehearsed for generations and mistaken for a sacred rite. When Nyka Vyntheryx, the keeper sent to perform it, speaks of it with her usual calm certainty, he hears her giving up.

The covenant has not cast him out, and its members do not discuss him. They have no answer to the part of his case that is true. Kazül really has taken the land, and the covenant really would rather lose the weapon than keep it. The keepers also cannot explain how an order sworn to send the demon home produced the one Gozi who would keep it chained in the living world, and with good cause.

### At the binding-circle

Vohlex answers to no canyon tribe, and his raptor can bring him to the demon's binding-circle from anywhere. Three other parties want the demon. Nyka means to banish it. The Unbinding, a cult among the laborers digging toward the circle, means to free it. Prince Izeran of Kazül has hired a binder to rewrite the binding in his own name.

Vohlex is the fourth claimant, and he could go either of two ways. He might join the cult in breaking the binding, since a freed demon loose in Kazül serves his purpose too. Or he might seize the prince's rewriting for himself and turn the demon on the kingdom that has been taking his frontier. Anyone who tries to talk him out of it has to begin by admitting that his grievance is just.

<!-- author-notes -->
- New NPC for "The Engine in Chains" — the lore-complication inversion (canon-required per `.claude/rules/lore-complication.md`): the named, grounded exception that breaks the covenant's rule. Wildcard at the climax (fourth claimant / converges with the Unbinding). Non-pinned (off-map cast), no coordinates.
- SCHISM carried in prose (per brief): he is NOT a `memberOf` the covenant — he broke from it. Edge authored (one direction, from this more-specific entity): `polity/rivalOf → faction-the-canyon-covenant` + note (the "complicated/opposed stance" pattern — `entity-relations.md`: nuance lives in `note`, not a new kind; cf. `faction-the-unburied` rivalOf+note). The faction file names him in prose (the prose backlink lore-complication asks for); it authors NO reverse edge to him, so one-direction discipline holds.
- Grievance is GROUNDED in canon, not hand-waved: Kazül is canonically a "rigid caste system [that] keeps the nobility wealthy and the laborers trapped" (`kazu-l.md`) bordering Zintacas; the Djobi Lands are "the most remote part of Zintacas, bordering Kazül" (`dzobi-lands.md`, `900`). Mobility from canon ("the Gozi on their raptors can strike from anywhere" — `zintacas.md`). Tension left unresolved (the keepers have no answer to the true part of his case).
- HARD FENCE still respected even in the inversion: Vohlex would WIELD or FREE the demon as a weapon — he does not worship it. No faction worships the demon; his break is political/vengeful, within the locked cosmology (free = nick the yoke / re-key = re-master the yoke — `demon-binding-cosmology.md` §5).
- NAME (PROVISIONAL, pending sign-off) — gnome onomastics (`onomastics-gnome.md`), pattern = short-exotic given + a frontier/toponymic byname:
  - Given "Vohlex": short-exotic branch (informal/personal/streetname register — fitting a frontier rider, NOT the formal high-syllable death-keeper lineage; the register itself characterizes him as outside the keepers' formal line). Voh- opener + the -lex abrupt-consonant terminal the sheet lists explicitly (cf. Ohblex). "Vohlex" deliberately rhymes the canon gnome name "Ohblex." 2 syllables.
  - Byname "Dzorrik": a frontier byname derived from the canon place-name Djobi (Djobi Lands, the SW Zintacas frontier he rides) — Dzo- onset lifted directly from "Djobi" (so the Dz- onset is grounded in an existing in-locale canon proper noun, not extrapolated) + hard exotic -rrik terminal (doubled -rr-, hard k stop — within the gnome exotic palette; uses none of the forbidden dwarven umlauts or orc apostrophes). The sheet's "outsider-coined geographic label that sticks" custom, extended to a toponymic rider-byname ("Dzorrik," of the Djobi border).
  - Collision check: `grep -rliE "vohlex|dzorrik"` across `content/codex/entities/` and `docs/` returned zero. Clean.
- Did NOT run `alaria-codex build`.
- PROSE PASS, facts changed: (1) The page put the Djobi Lands inside Zintacas. The painted border runs northeast of the "Djobi Lands" label, so they are drawn on the Kazül side; the page now says so and keeps "the most remote part of Zintacas" (`dzobi-lands.md`) as the Gozi's own reckoning. (2) Kazül pushes northeast, not north: Zintacas lies northeast of it on the map and in `kazu-l.md`. (3) The Unbinding, Izeran and his binder, previously only alluded to, are named from `faction-the-canyon-covenant.md`.
