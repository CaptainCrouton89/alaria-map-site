---
id: "creature-drossfilm"
name: "Drossfilm"
entityType: creature
blurb: "Cooled forge-runoff gone faintly alive, pooling upward as inert slag until a bare hand wakes its burning cling."
tags: ["creature", "ooze", "astral", "celestial-forges", "lurker", "footnote"]
weight: footnote
atmosphere: dangerous
role: lurker
statblocks:
  - { id: drossfilm-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-fire", note: "it is the live skim of cooled forge-runoff, the spent dross of the star-forges, still holding the forge-element's heat in its film" }
review:
  aiWritten: false
  action: keep
---
A Drossfilm is a thin living skim of the dross that ran off the Vyko forges, a slick of cooled forge-runoff gone faintly alive, that pools in the high pockets and seams of the smithy-shelves — upward, against the rock, the way everything of the underside gathers against the drop instead of away from it. It lies still and dull and reads as exactly what it mostly is: a crust of spent slag not worth a second look. Brush it and it wakes, clinging to the hand or boot that touched it and biting in with the forge-heat still banked in its film, so that the danger of the dead forges is not only the great things that walk them but the floor and the ceiling of them, which in places is quietly waiting to be touched. Unlike a slagmote, it does not graze the slag; unlike a Hangslick, it dissolves no anchor-stone — it is the spent skim itself, waiting to cling. A drift of Clinkerswabs sweeps the loose film off the worked floors and over the edge, which is why a forge-shelf that the swabs have abandoned is the one where the Drossfilm has had time to spread — and a careful salvager reads an unswept pocket as a pocket to keep his bare hands out of.

<!-- author-notes -->
GM answer / lever (footnote, no mystery to resolve): the live lever is the camouflage read — a Drossfilm is indistinguishable from inert spent slag until brushed, so it punishes the reflexive grab/lean in the cluttered forges; and the tell is ecological — where Clinkerswabs (#4) still sweep, the film is cleared, so an UNSWEPT pocket is the dangerous one. A GM hands players the unswept-pocket tell and lets the careless learn it the hard way. No residue section (footnote weight forbids it; a killed Drossfilm just goes cold and inert — back to being the slag it imitates). No Hooks (footnote register, like slagmote/grippet). Resolution beat = none.

WHAT IT IS / CANON. The CR1 ooze lurker (footnote) of the slab-underside batch — the low end of the curve the wave wants, routed to LURKER not minion. Consumes plane-celestial-forges.md (the Vyko star-forges) and magic-fire (the forge-element): it is the spent forge-runoff, the dross, still holding a little banked forge-heat (hence its fire attunement and its hot cling). Upward-pooling grounded in the underside's inverted gravity (everything gathers against the rock, toward the slab, not toward the drop) — consistent with the rest of the batch (hangslick's buoyancy, grippet's cling). No daemon, no death-strand — emergent forge-leaving.

DEDUP / WHAT IT IS NOT (the near-neighbours are dense here — handled in-prose by contrast):
- creature-slagmote.md (CR1 grazer of forge-slag): the slagmote EATS spent slag and FLITS, a bright mobile grazer. The Drossfilm IS the spent runoff gone alive — a still, clinging film that imitates inert slag and lurks. Opposite behaviour (mobile grazer vs immobile ambush-skim), different relationship to the slag (eats it vs is it).
- creature-hangslick.md (#3, CR8 ooze): the Hangslick is a sky-stone dissolver that eats anchor-crust and drips upward off the underside; the Drossfilm is a fire-attuned forge-runoff skim that clings and burns, footnote-scale, and dissolves nothing. Different element (fire vs sky-stone), different feeding (none — it is a passive cling-ambusher), different scale.

FOOD-WEB / CLUSTER CROSS-REF: explicitly tied in-prose — the Clinkerswab (#4) sweeps the loose film off worked floors (so unswept = dangerous), and it is the cooled runoff of the very forge the Forgestoker (#1) tends. The Rimedam (#2) ignores it (it is cold-banked, not a live warmth-source worth drinking).

EDGE (one; one-direction, reverse computes): cosmology/attunedTo → magic-fire (palette-verified; the forge-element it is the spent residue of — deliberately DIFFERENT from the hangslick's magic-sky-stone attunement so the two oozes in the batch do not converge on one source). Reverse NOT authored. Prose names the Vyko and the Clinkerswabs for readability/auto-link.

NAME: "Drossfilm" — dross (forge scum / spent runoff; fresh forge vocabulary, 0 prior creature use) + film (a thin skim). Compound head -film, FRESH (0 corpus uses), ledger-appended; grep-clean (drossfilm = 0). Not a reserved/at-2 head.

ROLE/STAT: role lurker (camouflaged as inert slag; ambush cling-and-burn on contact; Stick adhere). CR1, PB+2, Medium ooze. SRD analog: a low-CR ooze chassis (gray ooze-scaled) reflavored to a fire-attuned camouflaged forge-film. Statlint --strict computed by hand, target ok:true / 0 warnings.
