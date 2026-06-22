---
id: "creature-blastspore"
name: "Blastspore"
entityType: creature
blurb: "A fungus rooted in a hot seam that lobs pressurized spore-pods at anything that disturbs it — and chokes a corridor no one can reopen."
tags: ["creature", "slab-underside", "wastes", "fungal", "plant", "artillery", "standard"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "region-the-wastes", note: "roots only in the warm radiation seams of the Wastes underside; the seam-heat drives the pressure it fires its pods with, and it cannot fruit in cold rock" }
role: artillery
statblocks:
  - { id: blastspore-dnd5e-standard, system: dnd5e, label: "Standard", cr: 5 }
review:
  aiWritten: false
  action: keep
---
A blastspore answers a footstep with a lobbed pod. The fungus does not move — it is a knot of pale, hardened fruiting-bodies rooted into the lip of a hot seam — but it feels the rock through that root, and when something heavy enough crosses the tremor it swings a ripened pod around and fires it, a pressurized sac driven by the seam's own heat that arcs out and bursts where it lands.

### What the pod does
The burst is a cloud, and the cloud is the point. Anything caught in it breathes spores tuned to lodge in a warm, wet lung and germinate there — not to kill outright, but to fill the airway with growth until the victim is coughing, half-blind, and pulling for breath that comes thin. People who survive a heavy dose cough up pale matter for a week and never quite trust the lung again. The pod is the blastspore's whole offense, and it has range and patience the prey does not.

### The corridor you cannot clear
The worse trick is what the cloud leaves. Spores that settle in warm rock take root, so every pod a blastspore fires seeds the ground around it, and a seam-corridor the fungus has worked over for a season is not a place you fight through twice — it is spore-choked the length of it, fouling every breath, and the only answers are to abandon the route or burn the whole corridor to bare stone and wait out the regrowth. This is why a single rooted blastspore can close a crossing as surely as a collapse. There is nothing to kill in the corridor. The thing that fired is forty feet back at the seam-lip, still rooted, still ripening the next pod.

### What feeds it
A blastspore roots where the dead pile up, and on the underside the dead are delivered. Its richest stands grow at seams a thrallcyst has been steering hosts toward — the parasite walks its infested prey into the spore-cloud to die, the corpse rots warm against the seam, and the fungus fruits fat on what the parasite brought. So an unaccountably heavy blastspore colony is a sign of a thrallcyst infestation upstream of it, and starving the fungus means clearing the parasite, not the fungus. The searbrood that holds the same warm seam grazes the colony's base without dislodging it, and the two foul a crossing better together than either does alone. Its very heaviest stands grow in the warm shadow beneath a clamped vaulthulk, where the seam-heat pools out of the burning rivers' glare and the dead the parasite delivers gather thickest of all.

### Hooks

*The seam-dust crop.* A salvage guild farms a stand of blastspores from behind shielded bulkheads, cropping the ripe pods before they fire and milling the spores into a sought sedative-poison the lowtown markets call seam-dust. The crop is lucrative and the work kills croppers slowly, and a rival cell wants either the route to the stand or the stand burned — and the guild has quietly bred its colony fatter than any wild one, which means it has been feeding it, and no one has asked with what.

*The corridor that closed itself.* A mapped underside route has gone unusable: a patrol that pushed through it came back coughing blood and one short, reporting a passage fouled end to end with pale haze and no creature in sight. The seam at the far end holds the blastspore that did it; the haze is the corridor it has seeded over a season, and clearing the route means burning the whole length, not killing one fungus.

*The fruiting that won't stop.* A warm seam that always carried a small, ignorable blastspore has erupted — a colony three times its old size, firing pods at anything that passes a hundred feet off. Nothing changed at the seam. A thrallcyst infestation took hold in the crustgnaws and searbrood upstream and has been driving a steady line of dying hosts down to feed it, and the fungus will keep swelling until the parasites are cleared.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — the FUNGAL ARTILLERY of batch W10-3: CR 5, role artillery, niche fungal (both deficit-priority). A sessile fruiting fungus rooted in a hot radiation seam that lobs pressurized spore-pods (heat-driven launch) at intruders. The live lever is the spores: (1) what they do to a LUNG (germinate in the airway, choke rather than kill — gives the GM a lingering consequence, not just damage); (2) a FACTION that harvests them (the seam-dust crop, a milled sedative-poison with a body count among the croppers); (3) a SEAM YOU CANNOT CLEAR (a fired corridor stays spore-seeded — closes a route as surely as a collapse, with the fungus itself out of reach). All three live levers the seed asked for, delivered.

HIDDEN ANSWERS: hook 1 — the guild's colony is "fatter than any wild one" because the guild has been feeding it corpses/offal behind the bulkheads (the same mechanism the thrallcyst exploits in the wild); left as an unresolved GM lever. Hook 3 — the eruption's cause IS the thrallcyst infestation upstream; stated as the answer the GM holds.

CANON COHERENCE (region-the-wastes.md; planar-stack.md:9-11; world-systems-invariants.md:25): roots in the Wastes-underside hot seams (radiation seams are established corpus-wide); no cosmological over-claim — it is a plain (if dangerous) fungus exploiting the only warmth on the underside. originatedIn region-the-wastes is the verified anchor (scout §4); chosen over plane-phlethageros to spread the batch's anchors (crustgnaw/thrallcyst take phlethageros). No daemon, no lineage; substrate gate untouched.

DEDUP / WHAT IT IS NOT: no existing slab/Wastes creature is a fungal artillery. Checked against creature-sumpdampen (cold damp OOZE that snuffs flame — different kingdom, different function), creature-stonescoria (bound-earth that hurls scoria — mineral artillery, not spore), creature-heatvent (a fixed fire-vent that flares in place — an elemental hazard, not a fungus, and not ranged-pod-based). No "what it is NOT" header needed in-body: no near-neighbor close enough to confuse a reader (the contrast with heatvent is a fire-vent vs a fungus, not a samey pair). Logged here instead.

FOOD-WEB CROSS-REFERENCE (named in-prose): fed by corpses the thrallcyst (#4) delivers — the keystone biological knot of the batch; shares its hot seam with searbrood (#2, a named symbiosis); grows in the warm pockets a vaulthulk (#5) shelters; the crust-base (crustgnaw #1) feeds the hosts that feed it.

RESOLUTION-BEAT: none. No death-residue section — the spores are LIVE behavior (a standing hazard / a crop / a seeded corridor), authored as ongoing ecology, NOT as "what it leaves behind when it dies." Killing the fungus does not clear the corridor (the spores are already seeded), which is a live lever, not a death-residue trophy.

NAME: "blastspore" = blast (the pressurized artillery launch) + spore (fungal). Head -spore, fresh single-use (corpus 0, grep-confirmed). Slug + name grep-clean. Appended to repo Wave 10 ledger.

VOICE: opens on the MECHANISM (the lobbed pod), not definitional/cosmology/scene — distinct opener from the other four. No boldface, straight quotes, burstiness, no rule-of-three, no scholar hedge. Section order distinct (mechanism → effect → route-closure → what-feeds-it → hooks).
