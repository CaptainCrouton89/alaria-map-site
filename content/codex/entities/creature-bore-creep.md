---
id: "creature-bore-creep"
name: "Bore-Creep"
entityType: creature
blurb: "A blind cave swarm of pale larvae that slides through fault seams, feeding on warm flesh before the warning bells begin."
tags: ["creature", "cave", "vermin", "subterranean", "minion"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "nation-mez", note: "the lower fungal galleries and fractured galleries of Mez where blind predators and abandoned mining seams are common" }
role: minion
statblocks:
  - { id: bore-creep-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.5 }
review:
  aiWritten: false
  action: keep
---
Bore-Creep is a blind and relentless swarming cloud of cave larvae that moves as one, reads heat on stone, and strips flesh from still things before they can call for each other.

### The way it works in a gallery

A Bore-Creep is not one body but a single moving patch of life. Thousands of larvae spread across a fault hairline, keep together by pressure and heat, and move toward the warmest disturbance in the dark. They are not patient hunters. They are opportunists with a single instinct: find the same body that another creature touched and keep feeding until it goes still.

Its first warning is the quiet. A passage with Bore-Creep will lose echo and scent because the swarm eats the little things that signal a gallery’s normal life, then it keeps at the new warmth like a hand on one point. A miner who steps through the wrong seam after seeing the first bodies will discover the second body was the one that taught the swarm where to look.

### What it is not

Bore-Creep is not a seam-dweller in the seamcreep sense. Seamcreep moves by gripping stone and can live on pressure alone, but Bore-Creep cannot hold a wall unless there is live warmth to follow. It is also not a weepsilt. Weepsilt waits above, then falls. Bore-Creep starts in the line and moves as a spread, and it never drops from a ceiling.

### Hooks

*The seam that fed itself.* A survey team in the fungal districts of the lower Mez tunnels finds all three watch-lines down in a single corridor. Nothing was torn open, and nothing screamed. The party that kills the thing they first see is already late because three more groups of trespassers stepped in right behind them.

*The wrong guide marks.* A guide insists that a marked seam is safe because there is no broken ore in it. The mark is right in a different gallery. He has learned the hard way that Bore-Creep can keep a seam quiet by eating every scratch-breath before any of the patrol can answer it.

*The quiet corridor.* A city watch wants one corridor near a bridge line back to a mining camp reopened. The only live body that passed it last moon came back half-conscious, with a clean bite circle in two soft places and no panic cry. If they miss the early signs, the next team follows the same quiet and enters a swarm that can feed faster than help can arrive.

<!-- author-notes -->
GM answers: the warning sequence is this: the first sign is silence in the seam, not a scream, because the larvae remove small warning-beasts. The actionable answer is route reversal and heat masking before sending a full team. Once you confirm a Bore-Creep signature, withdraw from all direct-contact passage and send one scout with salt smoke along a side fault, because the swarm’s heat sense breaks when the passage floods with unrelated warmth.

CANON PROOF: nation-mez is a vast fungal cave network with Lyzine warfare structures, and the lower galleries are a credible home for a seam-run swarm that eats warm cave life and gets out before a large-scale alarm. The relation is to nation-mez only, which is a place-level edge and does not overwrite any creature-level canon.

DEDUP / WHAT IT IS NOT: nearest neighbors are seamcreep and weepslip. It is not seamcreep because seamcreep is a seam-latching aberration that uses pressure to hold and consume rock, while Bore-Creep is heat-tracking larvae that must be fed by live vibration. It is not weepsilt because this creature is ground-run and never drops from a ceiling. Those differences are in feed chain and hunt geometry, not surface flavor.

ECOLOGICAL LOGIC: food/web link names are existing subterranean fauna. Bore-Creep eats the smallest cave crawlers and dead spill from blind packs; it is then eaten by the CR1 blind-fang (proposed in this batch) and can thin herds for silt-born predators. People do back against it by avoiding fresh warm crossings, then sweeping with smoke and lime and by keeping corridors moving so no single warm anchor appears.

EDGE: one outward edge, culture/originatedIn -> nation-mez, verified. Reverse only.

NAME / ID / FILES: id creature-bore-creep and stat id bore-creep-dnd5e-standard are new and collision-clean by direct grep of `content/codex/entities/*`. Head is `-creep`, unique in this batch and not previously used with a creature name.

BEAT: none (mundane suppression counter: route discipline and passage hardening, no self-renewal, disgorge, rescue clock, or next-generation residue).
