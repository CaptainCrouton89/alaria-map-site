---
id: "creature-bore-creep"
name: "Bore-Creep"
entityType: creature
blurb: "A blind cave swarm of pale larvae that slides through fault seams, feeding on warm flesh before the warning bells begin."
banner: https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/creature-bore-creep/banner.webp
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
Bore-Creep is a blind and relentless swarming cloud of cave larvae that moves as one and reads heat on stone to strip flesh from still things before they can call for each other.

### The way it works in a gallery

A Bore-Creep moves through stone as a single distributed organism of thousands of larvae, spreading across fault hairlines and held together by pressure and heat. Each member shifts toward warmth, and the collective reads a gallery by the same gravity: find prey still warm and keep feeding until it stops. They are opportunists reading one signal -- blood-heat -- and nothing else.

The first warning is silence. A passage with Bore-Creep loses echo and scent because the swarm eats the small things that signal life. Then it holds on the new warmth like a closing fist. A miner who steps through after the first bodies are found will learn the second body was what taught the swarm which seam to use next.

### Hooks

*The silent seam.* A survey team in the fungal districts of the lower Mez tunnels finds all three watch-lines down in a single corridor. Nothing was torn open, and nothing screamed. The party that kills the thing they first see is already late because three more groups of trespassers stepped in right behind them.

*The route that killed three.* A guide swears a marked seam is safe because the ore is clean. The mark exists in a different gallery. He learned only after three teams went silent: Bore-Creep keeps a seam quiet by eating the warning-beasts before any alarm can carry.

*The quiet corridor.* A city watch wants one corridor near a bridge line back to a mining camp reopened. The only live body that passed it last moon came back half-conscious, with a clean bite circle in two soft places and no panic cry. If they miss the early signs, the next team follows the same quiet and enters a swarm that can feed faster than help can arrive.

<!-- author-notes -->
GM answers: the warning sequence is this: the first sign is silence in the seam, not a scream, because the larvae remove small warning-beasts. The actionable answer is route reversal and heat masking before sending a full team. Once you confirm a Bore-Creep signature, withdraw from all direct-contact passage and send one scout with salt smoke along a side fault, because the swarm's heat sense breaks when the passage floods with unrelated warmth.

CANON PROOF: nation-mez is a vast fungal cave network with Lyzine warfare structures, and the lower galleries are a credible home for a seam-run swarm that eats warm cave life and gets out before a large-scale alarm. The relation is to nation-mez only, which is a place-level edge and does not overwrite any creature-level canon.

DEDUP / WHAT IT IS NOT: nearest neighbors are seamcreep and weepslip. Seamcreep latches and consumes stone with long, forceful pressure locks. Bore-Creep tracks live heat through fault seams and strips flesh from moving bodies. Weepsilt drops from ceilings in gravity-flood events. Bore-Creep is ground-walked and remains in seams.

ECOLOGICAL LOGIC: food/web link names are existing subterranean fauna. Bore-Creep eats the smallest cave crawlers and dead spill from blind packs; it is then eaten by the CR1 blind-fang (proposed in this batch) and can thin herds for silt-born predators. People do back against it by avoiding fresh warm crossings, then sweeping with smoke and lime and by keeping corridors moving so no single warm anchor appears.

EDGE: one outward edge, culture/originatedIn -> nation-mez, verified. Reverse only.

NAME / ID / FILES: id creature-bore-creep and stat id bore-creep-dnd5e-standard are new and collision-clean by direct grep of `content/codex/entities/*`. Head is `-creep`, unique in this batch and not previously used with a creature name.

BEAT: none (mundane suppression counter: route discipline and passage hardening, no self-renewal, disgorge, rescue clock, or next-generation residue).
