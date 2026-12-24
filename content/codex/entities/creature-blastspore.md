---
id: "creature-blastspore"
name: "Blastspore"
entityType: creature
blurb: "A fungus rooted in a hot seam that fires pressurized spore-pods at anything that disturbs it. Its spores choke a corridor until the rock is burned bare."
tags: ["creature", "slab-underside", "wastes", "fungal", "plant", "artillery", "standard"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "region-the-wastes", note: "roots only in the warm radiation seams of the Wastes, on the underside of the world; the seam-heat drives the pressure it fires its pods with, and it cannot fruit in cold rock" }
role: artillery
statblocks:
  - { id: blastspore-dnd5e-standard, system: dnd5e, label: "Standard", cr: 5 }
review:
  aiWritten: false
  action: keep
---
A blastspore is a fungus that fires pods of choking spores at anything heavy enough to shake the rock near it. It grows in the Wastes, on the underside of the world. It roots at the lip of a hot seam, one of the cracks where heat leaks out of the stone. It looks like a knot of pale, hardened fruiting-bodies, and it cannot move from the spot where it rooted. It feels footsteps through its root. When something heavy comes close, it swings a ripe pod around and fires it, using pressure built up by the heat of the seam. The pod arcs out and bursts where it lands.

### What the pod does
The burst releases a cloud of spores that lodge in warm, wet lungs and germinate there. The growth fills the airway until the victim is coughing, half-blind, and short of breath. People who survive a heavy dose cough up pale matter for a week, and their lungs never feel quite sound again. The pods are the blastspore's main weapon. They outrange most of its prey, and the fungus can wait as long as it needs to for something to come within reach.

### The corridor you cannot clear
Spores that settle on warm rock take root, so every pod also seeds the ground where it bursts. After a season of this, a corridor along the seam is choked with spores from end to end, and every breath taken in it is foul. Travelers can abandon the route, or they can burn the whole corridor to bare stone and wait out the regrowth.

A single blastspore can close a crossing this way as surely as a collapse. Fighting through does not help, because there is nothing in the corridor to kill. The fungus that fired the pods is forty feet back at the lip of the seam, ripening the next one.

### What feeds it
Blastspores feed on corpses, and a parasite called the thrallcyst brings them. It steers its infested hosts toward warm seams, where they walk into the spore-cloud and die. The bodies rot against the warm rock and the fungus grows fat on them. An unusually heavy blastspore colony is therefore a sign of a thrallcyst infestation upstream, and the way to starve the fungus is to clear out the parasite.

Searbrood, the swarming vermin that defend warm seams, often share a crack with a blastspore. They graze the base of the colony without dislodging it, and a crossing held by both is worse than one held by either alone.

The heaviest stands of all grow beneath a vaulthulk, a hill-sized grazer that clamps itself to the ground for years at a time. Seam-heat pools in the shadow under its body, out of the glare of the burning rivers, and the thrallcyst's dead gather most thickly there.

### Hooks

*The seam-dust crop.* A salvage guild farms a stand of blastspores from behind shielded bulkheads. Its croppers cut the ripe pods before they fire and mill the spores into a sedative poison that sells in the lowtown markets as seam-dust. The trade is lucrative, and the work slowly kills the croppers. A rival cell wants to seize the route to the stand or burn the stand down. The guild has also quietly bred its colony fatter than any wild one, which means it has been feeding it, and no one has asked with what.

*The corridor that closed itself.* A mapped underside route has become unusable. A patrol that pushed through it came back coughing blood and one member short. They reported pale haze from one end of the passage to the other and no creature in sight. The blastspore responsible is rooted at the seam at the far end, and it has been seeding the corridor for a season. Killing it will not clear the haze. To reopen the route, someone has to burn the whole length of it.

*The fruiting that won't stop.* A warm seam has always carried one small blastspore that crews could ignore. Now the colony is three times its old size and fires pods at anything that passes within sixty feet. The seam itself has not changed. Upstream, a thrallcyst infestation has taken hold in the crustgnaws and searbrood, and it is driving a steady line of dying hosts down to feed the fungus. The colony will keep swelling until the parasites are cleared.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — the FUNGAL ARTILLERY of batch W10-3: CR 5, role artillery, niche fungal (both deficit-priority). A sessile fruiting fungus rooted in a hot radiation seam that lobs pressurized spore-pods (heat-driven launch) at intruders. The live lever is the spores: (1) what they do to a LUNG (germinate in the airway, choke rather than kill — gives the GM a lingering consequence, not just damage); (2) a FACTION that harvests them (the seam-dust crop, a milled sedative-poison with a body count among the croppers); (3) a SEAM YOU CANNOT CLEAR (a fired corridor stays spore-seeded — closes a route as surely as a collapse, with the fungus itself out of reach). All three live levers the seed asked for, delivered.

HIDDEN ANSWERS: hook 1 — the guild's colony is "fatter than any wild one" because the guild has been feeding it corpses/offal behind the bulkheads (the same mechanism the thrallcyst exploits in the wild); left as an unresolved GM lever. Hook 3 — the eruption's cause IS the thrallcyst infestation upstream; stated as the answer the GM holds.

CANON COHERENCE (region-the-wastes.md; planar-stack.md:9-11; world-systems-invariants.md:25): roots in the hot seams of the Wastes, on the underside of the world (radiation seams are established corpus-wide); no cosmological over-claim — it is a plain (if dangerous) fungus exploiting the only warmth on the underside. originatedIn region-the-wastes is the verified anchor (scout §4); chosen over plane-phlethageros to spread the batch's anchors (crustgnaw/thrallcyst take phlethageros). No daemon, no lineage; substrate gate untouched.

DEDUP / WHAT IT IS NOT: no existing slab/Wastes creature is a fungal artillery. Checked against creature-sumpdampen (cold damp OOZE that snuffs flame — different kingdom, different function), creature-stonescoria (bound-earth that hurls scoria — mineral artillery, not spore), creature-heatvent (a fixed fire-vent that flares in place — an elemental hazard, not a fungus, and not ranged-pod-based). No "what it is NOT" header needed in-body: no near-neighbor close enough to confuse a reader (the contrast with heatvent is a fire-vent vs a fungus, not a samey pair). Logged here instead.

FOOD-WEB CROSS-REFERENCE (named in-prose): fed by corpses the thrallcyst (#4) delivers — the keystone biological knot of the batch; shares its hot seam with searbrood (#2, a named symbiosis); grows in the warm pockets a vaulthulk (#5) shelters; the crust-base (crustgnaw #1) feeds the hosts that feed it.

RESOLUTION-BEAT: none. No death-residue section — the spores are LIVE behavior (a standing hazard / a crop / a seeded corridor), authored as ongoing ecology, NOT as "what it leaves behind when it dies." Killing the fungus does not clear the corridor (the spores are already seeded), which is a live lever, not a death-residue trophy.

NAME: "blastspore" = blast (the pressurized artillery launch) + spore (fungal). Head -spore, fresh single-use (corpus 0, grep-confirmed). Slug + name grep-clean. Appended to repo Wave 10 ledger.

VOICE: opens on the MECHANISM (the lobbed pod), not definitional/cosmology/scene — distinct opener from the other four. No boldface, straight quotes, burstiness, no rule-of-three, no scholar hedge. Section order distinct (mechanism → effect → route-closure → what-feeds-it → hooks).

CHANGED FACTS.
- The pods reach 60 feet, as in the statblock. The last hook used to say a hundred.
- The vaulthulk stands clamped to the ground of the Wastes, as its own page says. This page used to have it hanging.
- The Wastes are the underside of the world. This page used to give them an underside of their own.
