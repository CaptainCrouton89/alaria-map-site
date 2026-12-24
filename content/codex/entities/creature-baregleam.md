---
id: "creature-baregleam"
name: "Baregleam"
entityType: creature
blurb: "A drifting swarm of living light from the deep caves. Anything hidden or invisible that its glow falls on can be plainly seen."
tags: ["creature", "light", "cave", "wild-elemental", "flyer"]
weight: minor
atmosphere: dangerous
role: controller
statblocks:
  - { id: creature-baregleam-dnd5e, system: dnd5e, label: "Standard", cr: 1 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-light", note: "element-native: where a Kunus seam bleeds up through deep crystal it sometimes breaks into a drift of motes instead of pooling into one pocket, and the motes are honest light given a swarm to ride in" }
review:
  aiWritten: false
  action: keep
---
A baregleam is a swarm of living light that drifts through deep caves and exposes whatever is hidden there. It forms in grottoes where a seam of Kunus, the light leyline, bleeds up through grown crystal. The leaking light usually gathers into one fierce pocket. Sometimes it breaks apart instead, into hundreds of bright motes that move together like a school of small fish. A single mote can do nothing on its own.

The swarm lights a space from every side at once, so a hunter holding still has no shadow to hide in and its camouflage stands out. Invisible creatures and invisible magic show a clear outline for as long as they are in the glow. The motes do little harm themselves, but in the deep galleries being seen is often enough to get something killed.

### Nothing hides in it

Light magic can only add brightness, and the baregleam has the same limit. It cannot deepen the dark or lengthen a shadow, and it cannot dim its own glow.

Prey animals in the deep galleries pay it little attention. A blind cave-fish is no worse off in the light than in the dark. Ambush predators hate it, because they depend on going unseen. One of them is an ooze that lies in hairline cracks in the rock and waits for an animal to get wedged within reach. When a baregleam drifts through, the ooze and the other patient hunters of the lightless reaches are exposed, and their hunt is ruined. A party that sees the swarm coming should be ready for it to light up something dangerous that was already in the chamber.

### Traveling near one

A baregleam is a nuisance to anyone prepared for it. Standing inside the swarm reddens the skin and dazzles unshielded eyes. Travelers close the slides on their lanterns when one drifts near. They also try not to let their eyes adjust fully to the dark beforehand, because the glare is worse for eyes that have. Deep-dwellers who expect to meet one wear protection against the light and don't bother with any against heat.

Baregleams share their grottoes with glintflares, which grow from the same leaking seams. A glintflare is the single fierce pocket that the light more often forms. It stays in one chamber and shoots a burning beam at any lantern or warm body that enters its dark. It aims by contrast, so enough light from outside leaves it confused and quiet. A baregleam released into the chamber will do this while the swarm stays bright enough. It also shows the people who brought it to every lurker in the gallery.

### Hooks

*The cleared seam.* A crystal-charter wants to work a diamond seam in the deep grottoes, but the seam runs through a chamber where a glintflare burns anyone who enters. A captured baregleam, released before the diggers go in, will keep the glintflare quiet for as long as the swarm holds together. Its light will also show the whole crew to the cave-lurkers waiting outside the chamber.

*The thing the swarm found.* A baregleam drifting through a side-gallery has lit up an ambusher that the deep-folk had learned to step around in the dark. The creature is furious, and it knows it can be seen. The local guides will not go back in while the swarm holds the passage. They will pay to have the swarm driven off, or to have the ambusher killed before it moves somewhere dark that the baregleam can't reach.

*The honest lantern.* A guide on a deep route has learned to trap a baregleam in a crystal cage, and sells it as an "honest lantern" to caravans terrified of invisible cave-things. The cage works. It also exposes every smuggler, fugitive and magically hidden pilgrim on the route, often at the worst possible bend. The guide wants protection from the first client whose secret the lantern gives away.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / SLOT. Batch A (radiant) A1: CR1 CONTROLLER, FLYER, subterranean (cave Kunus-seam), MINOR weight. A wild light-elemental that is honest light given a swarm body — its function is REVELATION, not damage (the live GM lever: it strips concealment, so it ruins the deep galleries' ambush ecology and exposes lurkers). Distinct angle from every existing radiant creature: it neither scorches (glintflare/glimscar) nor scours (sunscald) nor grazes (sunkite) — it reveals. Role = controller (it controls the battlefield's information; its aura denies invisibility/stealth/darkness rather than dealing meaningful damage).

CANON. Light is the Kethic element of radiance via the Kunus leyline (magic-light.md): "light only ever adds" — consumed as the creature's core limitation (it cannot deepen dark or lengthen shadow; it can only flood brightness in). The subterranean-radiance model is the canonical one established by creature-glintflare (Kunus seams bleed up through deep crystal and lens into wild light pockets); the baregleam is the same seam-source that broke into a drift of motes instead of one pocket. No new cosmology invented; no fifth source.

DEDUP / "WHAT IT IS NOT" (folded into behavior prose, not a parallel pre-hooks section): vs creature-glintflare — same seam-source, same grottoes, but glintflare is STATIC and BURNS (a fixed pocket shooting a stored lance at lantern-beams/body heat in its dark), while baregleam is MOBILE and REVEALS (a drifting swarm that floods contrast, near-harmless heat). Corrected against glintflare canon: baregleam is a COUNTERMEASURE to a glintflare when it floods the chamber with enough outside light to confuse/quiet it, not an enabler. The known GM answer for hook 1: the captured baregleam works if released into the chamber first and kept bright; the glintflare goes confused/quiet while the swarm persists, but the crew becomes visible to other cave lurkers. Also distinct from sunscald (land seam-elemental that scours by ambient glare, CR6 artillery), glimscar (dark-shell daemon-spawned hoarder), sunkite (astral stone-grazer that banks Aurus-light). Not confusable; the only near-neighbor a reader could mistake is glintflare, retired in behavior prose.

FOOD-WEB CROSS-LINKS (required, intra-cluster + biome): shares grottoes with creature-glintflare (named; a countermeasure/neighbor, not a burn-partner). Hated by cave LURKERS whose ambushes it ruins — named the canonical cave ambusher creature-seamslake ("the ooze wedged in a hairline seam," w7-canon §3b) by description and the deep-gallery hunters generally; prey (blind cave-fish, fungivores) are indifferent to it. This is the brief's "hated by cave lurkers; shares grottoes with glintflare."

RESOLUTION BEAT: none (it is a wandering hazard/revealer, no death-residue section — MINOR weight forbids one; honest answer is the motes simply scatter and the light goes back down the seam, said implicitly). NOT-UNDEAD disclaimer: omitted entirely (it is plainly a wild elemental, never mistaken for a haunt — no need to spend the disclaimer here, keeping it free for A4).

EDGE (one, one direction; reverse computes): cosmology/attunedTo → magic-light (verified, magic-light.md). Element-native attunement, the correct kind for a leyline-native elemental (matches glintflare/sunscald). Crystal Caverns / deep grottoes named in prose, not edged. No daemon involvement.

NAME / HEAD. "Baregleam" = bare (it lays the dark bare) + gleam (head). Head -gleam locked in context/naming-head-ledger.md under Wave 7 (Batch A); grep-clean across content/codex/entities/ (0 prior). Plain-compound register matching sunkite/glintflare/sunscald. Not a reserved pattern.

STATBLOCK (creature-baregleam-dnd5e, CR1, PB+2): SRD swarm chassis (swarm of tiny beasts) reflavored to a swarm of light-motes. Revealing Glare = the controller engine (no invisibility/Hidden benefit, magical darkness suppressed, disadvantage to Hide, darkvision-reliant creatures treated as in bright light). Light Body (sheds light, can't hide its glow, immune to blinded — it has no eyes to dazzle). Dazzling Bloom (Recharge 5–6) = a blind-AoE + reveal (DC 11 Con). Searing Motes = chip radiant only (harmless to the prepared). Mods/HP/passive/DC computed by hand; statlint-clean.
