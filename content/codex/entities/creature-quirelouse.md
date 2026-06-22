---
id: "creature-quirelouse"
name: "Quirelouse"
entityType: creature
blurb: "A swollen archive-louse whose gut ferments a record-blight it spits at range — a self-spreading rot that eats the rolls and the hands that turn them."
tags: ["creature", "zylogmus", "swarm-vermin", "artillery", "blight"]
weight: major
atmosphere: cursed
role: artillery
statblocks:
  - { id: quirelouse-dnd5e, system: dnd5e, label: "Standard", cr: 10 }
relations:
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "endemic deep-stack apex of the ink food web" }
  - { rel: cosmology, kind: attunedTo, target: "magic-deoric", note: "its blight is degraded Deoric charge ingested from true-name records; it is no caster, only a vector" }
review:
  aiWritten: false
  action: keep
---
A quirelouse is a booklouse that did not stop growing. It is the same fingernail vermin that lives in every roll in Zylogmus Eternus — but this one found the deep stacks, and the deep stacks fed it for a century on ink, including the Deoric-charged ink of the true-name records. Now it is the size of a hog, dragging a translucent abdomen swollen tight with black slurry, and that slurry is the deadliest thing in the archive. The grim joke of the stacks is that nothing was summoned and nothing was cursed to make it. It is just the bookworm, finally too big.

### the ferment

The animal itself is almost an afterthought hung off the gut. The legs have thinned to struts that barely carry the weight; the mouthparts still work but the beast eats little now, because the abdomen is no longer a stomach so much as a vat. Through the stretched translucent shell you can watch the slurry move — a slow fermenting black, decades of ingested ink and parchment and record reduced to a churning rot under pressure. A quirelouse does not rush. It drags itself through the deepest galleries at a crawl, and it has all the time it needs, because the thing it carries does the hunting for it.

### the blight

At range it voids a clot of that slurry, and the clot is the record-blight: a rot that spreads on its own once it lands. It eats parchment and ink to slime; tanned leather slumps into wet ruin, and the page is not where it stops. It eats the flesh that handles an infected document, because the slurry carries Deoric charge gone bad — the true-name records the louse fed on were written in a magic that costs life to use, and the degraded charge leaking through the rot still demands that price. So a clerk who picks up a blighted roll sickens the way the roll does. The blight grows in him, and it grows in whatever he touches next. The louse never has to close the distance. It spits. Then the gallery rots toward it.

### the apex of the stacks

Everything in the ink food web ends at the quirelouse, including the food web. Its blight kills blotcreel and marginscroll in their galleries. Foliox take it from the infected mold; the pryscribe flees a blighted gallery and is right to flee. But the rot does not leave a dead place behind it. Where the blight has eaten everything down to slime, fresh mold blooms thick on the ruin. Blotcreel breed in that mold, and the cycle reseeds itself in the louse's wake. The quirelouse is not killing the web. It is the part of the web that turns the stacks over and starts them again — and the new bloom is exactly what feeds the next louse, somewhere, slowly, toward its own century.

### when a gallery goes dark

A gallery a quirelouse claims goes dark. The rolls rot, the clerks sicken and die, no one will enter, and the corridor empties around it. An established blight is cleansed by one thing only: fire. You burn the gallery entire — rolls and walls, beast inside — and you accept that everything written there is gone.

The trouble is that Zylogmus runs on the death-grid, and a gallery's squares are spared their monthly death only while a sacrificial brazier there is fed. Burn out a blighted gallery and you cook the brazier cold and scatter the people who tended it — so cleansing the blight surrenders those squares back to the grid, and the monthly deaths resume along the path the fire took. Kill the blight and you condemn the square. Most corridors choose the blight they can wall off over the deaths they cannot, and a quirelouse gallery sits behind seals for years because no one can afford the cure.

And there are those who do not want it cured at all. A registry-faction in the deep stacks farms quirelice on purpose, keeping them alive long enough to harvest the blight as a weapon. A clot in a rival's archive rots a century of their records to slime; a clot among their handlers does worse. To that faction the louse is not a disaster to be contained. It is the most patient siege engine in the world, and it breeds itself.

### not a name-eater

The quirelouse looks, at a distance, like it belongs to the true-name horrors of the deep stacks — the graywrit, the drovenomen, the lacuna, the Unsaying. It does not. Those things consume names and file them and erase the spirit-strands written into a record; they reach into what a document means. The quirelouse reaches into what a document is made of. It is a physical rot. It eats paper and ink, leather and flesh. It cannot touch a name any more than mold can. A roll its blight has eaten is simply gone to slime, and the spirits named in that roll end the only ordinary way a named spirit ends — with no one left who can read them — never consumed, never unsaid. Nothing raised it and no necromancer made it; it is alive and stupid, only a louse that grew. That is the horror of it. The deadliest thing in the archive is not a curse. It is the vermin everyone always had.

### Hooks

*The walled gallery.* A corridor has kept a quirelouse sealed behind brick for six years and paid to keep it sealed, because the brazier two doors down spares forty squares from the grid and the fire that would kill the louse would cook that brazier cold. The party is hired to retrieve something from inside the seal. Everyone already knows it cannot be burned on the way out.

*Harvested.* Records are rotting in archives that have no louse — a rival corridor away, a sealed vault, a courier's locked case. Someone is farming the blight and posting it. Find the registry-faction that breeds the lice before the next clot lands somewhere that matters, and decide what to do about a weapon that cannot be un-invented.

*Cure or condemn.* A blighted gallery can finally be burned — the party has the means and the writ. But the herders who feed its brazier are still down there, and burning the blight resumes the monthly deaths along the whole corridor the fire clears. The cure and the cost are the same act. There is no version where everyone lives.

*The hog in the dark.* Something the size of a hog is dragging itself through the deep galleries below an inhabited corridor, slow and certain, and it has not spat yet. There is a window — narrow, closing — to deal with it before the first clot lands and the gallery starts to die. After that the only answer left is fire.

<!-- mechanics -->

See `content/codex/stats/quirelouse-dnd5e.yaml`.

<!-- author-notes -->
GM answers / build log:

WHAT IT IS — Batch 4 creature #5, the MAJOR-weight apex of the five-creature Zylogmus ink food web. Multi-section: definitional opener → `### the ferment` → `### the blight` → `### the apex of the stacks` → `### when a gallery goes dark` (the closer) → `### not a name-eater` (dedup) → `### Hooks` (4). Section order leads with the gut/ferment, NOT lockstep with the others. House voice: definitional opening, burstiness, straight quotes, no boldface, no rule-of-three, sentence-case headers, hooks as `*italic titles.*`.

ROLE = artillery (spits the blight at range; slow, fragile-legged, melee is the weak fallback). Mechanically: Spit Blight (Recharge 4–6, 60 ft, 10-ft sphere, 6d8 necrotic + contagion + blighted ground); Record-Blight contagion trait; Blight-Gut (sprays contagion when it takes piercing/slashing — punishes melee, reinforces "shoot it from range / burn it" intent). Speed 20/20. Artillery, distinct from the four melee creatures of the batch.

CLOSER (`### when a gallery goes dark`, NOT a banned beat) — established blight cleansed ONLY by fire (burn the whole gallery). But the death-grid: a gallery's squares are spared only while their brazier is fed; burning the gallery cooks the brazier cold and resumes the monthly deaths along the fire's path. Kill the blight and you condemn the square. This is a moral lever, not a resolution beat.

LORE-COMPLICATION (set a rule, invert it, leave unresolved) — RULE: burn the blight. INVERSION: a registry-faction farms quirelice to harvest the blight as an archive-poison / siege-weapon instead of burning them. Grounded, named (a deep-stacks registry-faction), unresolved (both true).

FOOD-WEB CROSS-LINKS (named in prose, `### the apex of the stacks`) — its blight kills blotcreel + marginscroll, takes foliox, drives off/kills pryscribe; the rot then grows fresh bloom that reseeds the cycle. ECOLOGICAL RESEED (mold → blotcreel → the whole web restarts), explicitly NOT a quirelouse-respawn — so NOT banned beat (iv). The new bloom feeds the next louse "somewhere, slowly" — generational, not self-resurrection.

DEDUP / "what it is NOT" (REQUIRED, `### not a name-eater`) — vs the true-name cluster (graywrit / drovenomen / lacuna / the-unsaying, all verified entities): they consume/file/erase NAMES and spirit-strands (reach into what a document MEANS); the quirelouse is a physical rot that eats what a document is MADE OF (paper, ink, leather, flesh) and cannot touch a name. A rotted roll is gone-to-slime; the spirits named end only the ordinary way (no reader left), never consumed/unsaid. Rotated not-undead disclaimer placed at the END of the section (not the opener): not raised, no necromancer, alive and stupid.

CROSS-BATCH FLAG (for reviewer / orchestrator) — concurrent Batch 6 has "The Foxing" (CR 10 artillery, ruin / civic-registry staining-at-range). Quirelouse is differentiated: a single discrete LIVING beast at the apex of a named 5-creature endemic food web inside the Zylogmus stacks; its blight = physical gut-ferment projectile clots. The Foxing is an exported ruin staining. FLAG FOR CROSS-BATCH READ-FIVE — confirm the two read as distinct, not duplicate CR-10 artillery rot-at-range.

EDGES (two — a major apex earns connectivity):
- culture/originatedIn → region-zylogmus-eternus (verified id; endemic deep-stack apex). Reverse not authored.
- cosmology/attunedTo → magic-deoric (VERIFIED id; magic-deoric.md exists). Justified like lacuna→magic-void: the blight IS degraded Deoric charge — ingested from the deep stacks' true-name records, leaking its life-cost through the rot, which is WHY the blight consumes living flesh. NOT a Deoric caster, does not understand names; a dumb vermin carrying degraded charge. Reverse not authored.

NAME — "Quirelouse": quire (a gathering of leaves / the unit of the stacks) + louse (the vermin it is). Folk-name head (-louse), per the locked spread. Ledger-appended in both naming-head ledgers (Batch 4 block). Slug + name grep-clean.

STATBLOCK (quirelouse-dnd5e, CR 10, PB +4): Large monstrosity, AC 16, HP 152 (16d10+64), poison immunity / necrotic+acid resistance / poisoned immunity, Record-Blight + Blight-Gut traits, Multiattack (Mandibles + Spit Blight), Spit Blight (Recharge 4–6, DC 16 Dex, 6d8 necrotic + contagion). NO legendary, NO lair (not legendary). Statlint target: clean.
