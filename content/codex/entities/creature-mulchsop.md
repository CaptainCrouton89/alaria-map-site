---
id: "creature-mulchsop"
name: "Mulchsop"
entityType: creature
blurb: "A leaf-mould colony ooze that digests the Elder Wilds floor from underneath, eats any dead thing it touches, and parts harmlessly around living wood."
tags: ["creature", "ooze", "forest", "elder-wilds", "decomposer"]
weight: footnote
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "1806", note: "endemic to the Elder Wilds floor; it spreads wherever the old rainforest drops enough deadfall to feed on" }
role: minion
statblocks:
  - { id: mulchsop-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
A mulchsop is a sheet of colonial slime that eats the Elder Wilds floor from beneath, a damp brown crust no thicker than a hand and wide as a wagon-bed, creeping the leaf-litter on a current of its own digestion. It is the lowest stomach the rainforest has: it renders fallen wood, drowned beetles, and the droppings of larger game down to the black mould the Anchor Trees root in, and it parts around living wood, which it cannot stomach, so a sapling it has half-buried stands unharmed in a pit of cleaned ground. The harm it does people is small and particular — a traveler bedded on bare litter wakes to find boot-soles, pack-straps, and the underside of a waterskin gone soft and holed, because the mulchsop cannot tell dead leather from dead branch, and a party that loses its skins a week into the Wilds learns the wood has a floor that eats. Where it grazes thick the deadfall never heaps deep, which is its one mercy, since a floor kept clean grows no snagheaps.

<!-- author-notes -->
WHAT IT IS / NICHE. A CR1 minion ooze filling the EMPTY ooze niche (method §3 — "ZERO exist," differentiate by FEEDING + residue, not color). The mulchsop is a decomposer-base detritivore: the bottom of the forest food web, exactly the THIN "prey/ambient/bottom of food chain" gap the matrix asks for. It is deliberately a true footnote — 2-3 sentences, NO headers, NO residue section (method §5/§11: residue forbidden on footnote weight), the live lever embedded inline (it silently destroys a party's dead-organic gear — waterskins, leather, packs, paper — deep in the Wilds where resupply is impossible).

WHY HERE / FOOD WEB. Elder Wilds (id 1806, region — "ancient rainforest, Anchor Trees, Heartwode range," verified byId). It eats deadfall and renders it to mould the Anchor Trees (creature-anchor-trees.md, canon Elder Wilds residents) root in — named in-prose. Cross-link to the batch: the mulchsop is the decomposer that CONSUMES the deadfall a snagheap (creature-snagheap, this batch) would otherwise heap up from, so ground the mulchsop has cleared grows no snagheaps — an inverse ecological link stated in the last clause. It shares the Elder Wilds floor with the latchspur (creature-latchspur, whose large-game hosts trample and graze it) and sits under the Heartwode's water-rationed groves.

EDGE (one only, one direction; reverse computes): culture/originatedIn → 1806 (Elder Wilds). Target verified in compiled.json byId (region). Default endemic edge per the batch seed. No daemon, no death-strand, no cosmology claim — purely ecological, so the daemon-gate defers are untouched.

DEDUP. No existing ooze entities at all (the niche is empty), so no concept collision. Slug + name "Mulchsop" grep-clean across content/codex/entities/. Naming head "-sop" — not a reserved head (-hound/-back/-wade/-wake/-maw/-kin), grep-clean, the only "-sop" in the batch and corpus.

BEAT = none. RESIDUE = none (footnote). VOICE: definitional opener, straight quotes, no boldface, no rule-of-three, burstiness (short lever clause against the long digestion sentence). STATBLOCK: mulchsop-dnd5e-standard, CR1, role minion. Gray-ooze SRD analog reflavored from cave-acid to forest-floor decomposer. hp 22 = 4d8+4 (flat 4 = conMod+1 ×4); AC 8 (DEX −2); passive 8 (10 + wisMod −2); +3 pseudopod (STR+1 +PB2). Acid corrosion capped at −5 AC. statlint target 0w.
