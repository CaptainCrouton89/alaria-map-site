---
id: "creature-drossfilm"
name: "Drossfilm"
entityType: creature
blurb: "Thin living film of old forge-runoff that passes for dead slag on the rock overhead, then clings and burns when touched."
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
A Drossfilm is a thin, faintly living film of dross, the waste that ran off the star-forges of the Vyko and cooled. It is found in those abandoned smithies, on the underside of the astral islands. Ordinary slag falls to the floor there, but the film creeps upward and clings in the high pockets and seams of the smithy-shelves. While it lies still it looks like a dull crust of spent slag. When a hand or boot brushes it, it wakes, clings to whatever touched it, and burns with the forge-heat still held in the film. Salvagers in the dead forges have larger creatures to watch for, and while they do, a patch of floor or ceiling beside them may be a Drossfilm.

Clinkerswabs, the constructs that still sweep the forge floors, push any film that has dropped to the floor over the edge of the shelf along with the other debris. Where the Clinkerswabs have abandoned a shelf, the Drossfilm has had time to spread. A careful salvager checks whether a pocket has been swept and keeps bare hands out of any that has not.

<!-- author-notes -->
GM answer / lever (footnote, no mystery to resolve): the live lever is the camouflage read — a Drossfilm is indistinguishable from inert spent slag until brushed, so it punishes the reflexive grab/lean in the cluttered forges; and the tell is ecological — where Clinkerswabs (#4) still sweep, the film is cleared, so an UNSWEPT pocket is the dangerous one. A GM hands players the unswept-pocket tell and lets the careless learn it the hard way. No residue section (footnote weight forbids it; a killed Drossfilm just goes cold and inert — back to being the slag it imitates). No Hooks (footnote register, like slagmote/grippet). Resolution beat = none.

WHAT IT IS / CANON. The CR1 ooze lurker (footnote) of the slab-underside batch — the low end of the curve the wave wants, routed to LURKER not minion. Consumes plane-celestial-forges.md (the Vyko star-forges) and magic-fire (the forge-element): it is the spent forge-runoff, the dross, still holding a little banked forge-heat (hence its fire attunement and its hot cling). The film climbs by its own creeping. Loose matter in the forges falls to the floor, as creature-clinkerswab and creature-forgestoker have it; only sky-stone, and the Hangslick made of it, pulls upward. No daemon, no death-strand — emergent forge-leaving.

DEDUP / WHAT IT IS NOT (the near-neighbours are dense here — handled in-prose by contrast):
- creature-slagmote.md (CR1 grazer of forge-slag): the slagmote EATS spent slag and FLITS, a bright mobile grazer. The Drossfilm IS the spent runoff gone alive — a still, clinging film that imitates inert slag and lurks. Opposite behaviour (mobile grazer vs immobile ambush-skim), different relationship to the slag (eats it vs is it).
- creature-hangslick.md (#3, CR8 ooze): the Hangslick is a sky-stone dissolver that eats anchor-crust and drips upward off the underside; the Drossfilm is a fire-attuned forge-runoff skim that clings and burns, footnote-scale, and dissolves nothing. Different element (fire vs sky-stone), different feeding (none — it is a passive cling-ambusher), different scale.

FOOD-WEB / CLUSTER CROSS-REF: explicitly tied in-prose — the Clinkerswab (#4) sweeps the loose film off worked floors (so unswept = dangerous), and it is the cooled runoff of the very forge the Forgestoker (#1) tends. The Rimedam (#2) ignores it (it is cold-banked, not a live warmth-source worth drinking).

EDGE (one; one-direction, reverse computes): cosmology/attunedTo → magic-fire (palette-verified; the forge-element it is the spent residue of — deliberately DIFFERENT from the hangslick's magic-sky-stone attunement so the two oozes in the batch do not converge on one source). Reverse NOT authored. Prose names the Vyko and the Clinkerswabs for readability/auto-link.

NAME: "Drossfilm" — dross (forge scum / spent runoff; fresh forge vocabulary, 0 prior creature use) + film (a thin skim). Compound head -film, FRESH (0 corpus uses), ledger-appended; grep-clean (drossfilm = 0). Not a reserved/at-2 head.

ROLE/STAT: role lurker (camouflaged as inert slag; ambush cling-and-burn on contact; Stick adhere). CR1, PB+2, Medium ooze. SRD analog: a low-CR ooze chassis (gray ooze-scaled) reflavored to a fire-attuned camouflaged forge-film. Statlint --strict computed by hand, target ok:true / 0 warnings.

PROSE REWRITE: the public contrast with the slagmote and the Hangslick was cut because the page now describes the Drossfilm only by what it does. The DEDUP section above keeps the distinction: it does not graze slag and it dissolves no anchor-stone.
