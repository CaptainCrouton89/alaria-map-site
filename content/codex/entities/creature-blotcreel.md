---
id: "creature-blotcreel"
name: "Blotcreel"
entityType: creature
blurb: "A swarm of ink-drinking vermin that blackens every page it crosses and breeds in spilled tallies — crush it and the ink-clot hatches the next."
tags: ["creature", "zylogmus", "swarm-vermin", "minion"]
weight: footnote
atmosphere: dangerous
role: minion
statblocks:
  - { id: blotcreel-dnd5e, system: dnd5e, label: "Standard", cr: 0.25 }
relations:
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "endemic to the wet-ledger galleries; the base of the stacks' ink food web" }
review:
  aiWritten: false
  action: keep
---
A blotcreel is a swarm of fingernail vermin that drinks ink and bleeds it back out, so that everything the swarm crawls across is left running and black. It breeds in the wet-ledger galleries of Zylogmus Eternus, where the counting never stops and spilled tallies pool in the filing-creels, and a gallery left a season unswept finds its old rolls grazed pale and its fresh ones drowned under ink that was a page's worth of writing an hour before. A blotcreel does not bite so much as foul: a clerk who swats through one comes away inked to the elbow and short a ledger, and the swarm is little real threat to anything that can simply walk away from it — though it draws the pryscribe that runs the stacks hunting blooms, and the black mildew it leaves behind is exactly what the corridors' grazing foliox are kept to crop. Crush the mass and you have not killed it; the wet ink-clot where it died sits, and darkens, and in a few days crawls apart into a new swarm.

<!-- author-notes -->
GM answers / build log:

WHAT IT IS — the footnote base of Batch 4's five-creature ink food web (writer-common: ink-swarm, CR ≤1, minion, swarm-vermin, head -creel). Footnote weight: 4 sentences, NO headers, no Hooks section, no residue section (correctly skipped — it is vermin). Definitional opening, burstiness, straight quotes, no boldface, no rule-of-three.

BANNED BEAT (iv) — "the corpse seeds the next of its kind." This is Batch 4's ONE allowed use of the four banned resolution beats (assigned to the ink-swarm by the brief). Stated in a single closing CLAUSE (the ink-clot hatches a new swarm), NOT a residue section. No other Batch 4 creature uses a banned beat.

FOOD-WEB CROSS-LINKS (named in prose) — breeds the ink/mildew bloom that the foliox grazer crops; preyed on by the pryscribe (corridor vermin-hunter). The marginscroll shares these galleries as the other half of the vermin base. The quirelouse's blight kills blotcreel swarms along with everything else (named in the quirelouse entry, not restated here at footnote length).

DEDUP — no name-mechanics, no spirit-strand, no undeath. Distinct from the existing Zylogmus true-name cluster (graywrit/drovenomen/lacuna/the-unsaying): a blotcreel is a physical ink-drinking pest, it touches paper and skin, never a name. Distinct from W7 Wryledger (a clerk-haunt that MISFILES names): the blotcreel does not file or alter records, it physically blackens them illegible.

EDGE — culture/originatedIn → region-zylogmus-eternus (verified id; the brief's mandated region edge for endemic archive fauna; footnotes need only the one). Reverse not authored.

NAME — "Blotcreel": blot (ink blot) + creel (the wicker filing-basket; the galleries store wet ledgers in creels and the swarm breeds in them). Head -creel: corpus-0, fresh, ledger-appended in both ledgers. Slug + name grep-clean.

STATBLOCK (blotcreel-dnd5e, CR 1/4, PB +2): swarm of Tiny beasts, AC 12 (dex 14), HP 18 = 4d8 (con 10, flat 0), bite +4 to hit (dex+2 +PB2), 2d4 piercing, standard swarm resistances + condition-immunity set, blindsight 10, passive 9 (10 + wisMod −1). Statlint clean.
