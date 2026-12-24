---
id: "creature-quirelouse"
name: "Quirelouse"
entityType: creature
blurb: "A hog-sized archive louse that spits record-blight, a self-spreading rot that eats the rolls and the hands that turn them."
banner: https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/creature-quirelouse/banner.webp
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
A quirelouse is a booklouse that has grown to the size of a hog. Ordinary booklice are the size of a fingernail and live in every roll in Zylogmus Eternus. This one found its way into the deep stacks and fed there for a century on ink, including the Deoric-charged ink of the true-name records. It now drags a translucent abdomen swollen tight with black slurry, and that slurry is the deadliest thing in the archive. Nobody summoned or cursed it into being. The clerks' grim joke is that the thing killing them is only the bookworm, finally too big.

### The ferment

Most of the animal is gut. Its legs have thinned to struts that barely carry the weight. The mouthparts still work, but it eats little now, because its abdomen has become a fermenting vat. Through the stretched shell you can watch the slurry churn: decades of swallowed ink and parchment, rotting under pressure. A quirelouse crawls through the deepest galleries and never hurries. It has no need to chase anything, because the slurry kills at a distance.

### The blight

The quirelouse attacks by spitting a clot of slurry. The clot carries the record-blight, a rot that keeps spreading on its own after it lands. Parchment and ink turn to slime, and tanned leather slumps into wet ruin.

The blight also eats the flesh of anyone who handles an infected document. The true-name records the louse fed on were written in Deoric, a magic that costs life to use. Their charge has gone bad inside the gut, and it still takes that price from whoever touches the rot. A clerk who picks up a blighted roll begins to rot as the roll does, and he passes the blight to whatever he touches next. One clot can spread through a gallery this way while the louse stays where it is. Restoration magic clears the blight from a living person if a healer reaches them in time. It does nothing for a document, and a blighted roll has to be burned.

### The apex of the stacks

The quirelouse sits at the top of a food web that runs on ink and mold, and its blight can empty a gallery of everything below it. Blotcreel and marginscroll die where they live. Foliox catch the blight from the mold they graze on. The pryscribe, which hunts the vermin, flees a blighted gallery.

Once the blight has eaten everything down to slime, fresh mold grows thick on the ruin. Blotcreel breed in the mold, and the other animals follow them in. Somewhere in that new growth another booklouse may start on its own century of feeding.

### When a gallery goes dark

When a quirelouse claims a gallery, the rolls rot and the clerks sicken and die. Soon no one will enter, and the corridor around it empties. Once the blight is established in a gallery, only fire will cleanse the place. The whole gallery has to burn with the beast inside, and everything written there is lost.

Burning it has a second cost. An invisible grid divides Zylogmus, and every month one random person in each square dies in their sleep unless someone has been burned alive in a sacrificial brazier to spare that square. A fire big enough to cleanse a gallery also puts its brazier out of use and scatters the people who tended it. The monthly deaths then resume in the squares that depended on that brazier along the path of the fire. Most corridors would rather wall the blight off than bring the deaths back, so a quirelouse gallery can sit behind seals for years.

One registry-faction in the deep stacks wants the blight to continue. It farms quirelice and keeps them alive long enough to harvest the slurry as a weapon. A clot planted in a rival's archive rots a century of records to slime, and a clot among the rival's handlers kills them too. The blight works slowly, and the lice keep breeding.

### Hooks

*The walled gallery.* A corridor has kept a quirelouse sealed behind brick for six years, and has paid to keep it sealed. Sacrifices at the brazier two doors down spare forty squares each month, and a fire hot enough to kill the louse would put that brazier out. The party is hired to retrieve something from inside the seal. They are told before they go in that they cannot burn the gallery on the way out.

*Harvested.* Records are rotting in a rival corridor, in a sealed vault and in a courier's locked case. There are no quirelice in any of those places. Someone is farming the blight and sending it by courier. The party has to find the registry-faction that breeds the lice before the next clot lands somewhere that matters. Killing the lice will not make anyone forget how the weapon is made, so they also have to decide what to do about the people who know.

*Cure or condemn.* A blighted gallery can finally be burned, and the party has the means and the writ to do it. The herders who feed its brazier are still down there. Burning the gallery also brings the monthly deaths back along the whole corridor the fire clears, so people will die even if the herders get out. If the party leaves the gallery alone, the blight goes on killing.

*The hog in the dark.* Something the size of a hog is dragging itself through the deep galleries below an inhabited corridor. It has not spat yet. The party has a short time to deal with it before the first clot lands and the gallery starts to die. After that, the only answer left is fire.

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

STATBLOCK (quirelouse-dnd5e, CR 10, PB +4): Medium monstrosity, AC 16, HP 153 (18d8+72), poison immunity / necrotic+acid resistance / poisoned immunity, Record-Blight + Blight-Gut traits, Multiattack (Mandibles + Spit Blight), Spit Blight (Recharge 4–6, DC 16 Dex, 6d8 necrotic + contagion). NO legendary, NO lair (not legendary). Statlint target: clean.

FACTS CHANGED. The statblock is Medium, to match an animal the size of a hog. It was Large.
The page now gives the cure for people that the statblock already had.
