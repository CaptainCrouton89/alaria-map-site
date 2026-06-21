---
id: "person-vohlex-dzorrik"
name: "Vohlex Dzorrik"
entityType: person
blurb: "The covenant-breaker — a Dzobi-frontier raptor-rider who would wield or free the buried demon against caste-kingdom Kazül rather than banish it home."
weight: minor
tags: ["npc"]
relations:
  - { rel: polity, kind: rivalOf, target: "faction-the-canyon-covenant", note: "the covenant-breaker; renounced the sending — would wield or free the Engine against Kazül rather than banish it home" }
review:
  aiWritten: false
  action: keep
---
Vohlex Dzorrik rode the Dzobi border longer than anyone the covenant would care to admit, and the border is where he lost his faith. The Dzobi Lands are the most remote stretch of Zintacas, the southwestern frontier where the canyons run down into Kazül, and for years his work was to watch that edge. What he watched was the caste-kingdom creeping onto it — Kazüli toll-houses and customs men where there had been open canyon, a rigid order of nobles and trapped laborers pressing north against ground the tribes once held without asking anyone's leave. The keepers up in the high canyons reckon the buried thing by the law of death. Vohlex came to reckon it by the border.

He broke with the covenant over the one act it was built to perform. The keepers hold the sending so the demon can be returned to Malstaris and the sacrilege undone; Vohlex holds that the demon is the only weapon that could ever answer Kazül for the border, the toll, and the laborers it buries alive in a class they are born into. Send it home, and the tribes throw away the one thing the desert kingdom truly fears. So he would keep it instead — wield it, if a master's key can be put in his hand, and free it onto Kazül if it cannot. To him the sending is not sacred knowledge but a surrender the keepers have rehearsed for generations, and Nyka Vyntheryx's level certainty is the surrender wearing the face of a rite.

This is a real schism, not a difference of temper. He is a raptor-rider, which means he answers to no canyon and can be at the circle from anywhere; his grievance is true, which is what makes him dangerous to argue with; and he is correct that the covenant would rather lose the weapon than keep it. At the climax he is the loose hand — a fourth claimant who might converge with the freeing-cult to break the binding for his own ends, or seize the heir's re-keying and turn the demon on the kingdom that has been eating his frontier. The covenant has not unmade him and does not discuss him. That a death-keeping order produced the one Gozi who would chain the dead thing back into the world, for cause, is left open, because no keeper has an answer to the part of his case that is true.

<!-- author-notes -->
- New NPC for "The Engine in Chains" — the lore-complication inversion (canon-required per `.claude/rules/lore-complication.md`): the named, grounded exception that breaks the covenant's rule. Wildcard at the climax (fourth claimant / converges with the Unbinding). Non-pinned (off-map cast), no coordinates.
- SCHISM carried in prose (per brief): he is NOT a `memberOf` the covenant — he broke from it. Edge authored (one direction, from this more-specific entity): `polity/rivalOf → faction-the-canyon-covenant` + note (the "complicated/opposed stance" pattern — `entity-relations.md`: nuance lives in `note`, not a new kind; cf. `faction-the-unburied` rivalOf+note). The faction file names him in prose (the prose backlink lore-complication asks for); it authors NO reverse edge to him, so one-direction discipline holds.
- Grievance is GROUNDED in canon, not hand-waved: Kazül is canonically a "rigid caste system [that] keeps the nobility wealthy and the laborers trapped" (`kazu-l.md`) bordering Zintacas; the Dzobi Lands are "the most remote part of Zintacas, bordering Kazül" (`dzobi-lands.md`, `900`). Mobility from canon ("the Gozi on their raptors can strike from anywhere" — `zintacas.md`). Tension left unresolved (the keepers have no answer to the true part of his case).
- HARD FENCE still respected even in the inversion: Vohlex would WIELD or FREE the demon as a weapon — he does not worship it. No faction worships the demon; his break is political/vengeful, within the locked cosmology (free = nick the yoke / re-key = re-master the yoke — `demon-binding-cosmology.md` §5).
- NAME (PROVISIONAL, pending sign-off) — gnome onomastics (`onomastics-gnome.md`), pattern = short-exotic given + a frontier/toponymic byname:
  - Given "Vohlex": short-exotic branch (informal/personal/streetname register — fitting a frontier rider, NOT the formal high-syllable death-keeper lineage; the register itself characterizes him as outside the keepers' formal line). Voh- opener + the -lex abrupt-consonant terminal the sheet lists explicitly (cf. Ohblex). "Vohlex" deliberately rhymes the canon gnome name "Ohblex." 2 syllables.
  - Byname "Dzorrik": a frontier byname derived from the canon place-name Dzobi (Dzobi Lands, the SW Zintacas frontier he rides) — Dzo- onset lifted directly from "Dzobi" (so the Dz- onset is grounded in an existing in-locale canon proper noun, not extrapolated) + hard exotic -rrik terminal (doubled -rr-, hard k stop — within the gnome exotic palette; uses none of the forbidden dwarven umlauts or orc apostrophes). The sheet's "outsider-coined geographic label that sticks" custom, extended to a toponymic rider-byname ("Dzorrik," of the Dzobi border).
  - Collision check: `grep -rliE "vohlex|dzorrik"` across `content/codex/entities/` and `docs/` returned zero. Clean.
- Did NOT run `alaria-codex build`.
