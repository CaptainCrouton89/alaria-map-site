---
id: "creature-glintflare"
name: "Glintflare"
entityType: creature
blurb: "A small, bodiless light elemental of the deep crystal grottoes that fires beams of stored glare and bursts of searing air at whatever enters its chamber."
tags: ["creature", "cave", "wild-elemental", "light"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-light", note: "element-native: where a light leyline bleeds up through the grown crystal of the deep caverns, the focused glare gathers into a standing pocket that holds and discharges it" }
role: artillery
statblocks:
  - { id: glintflare-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A glintflare is a wild elemental of light that lives in the dark grottoes branching off the Crystal Caverns. It is a hovering knot of glare about the size of a curled cat, with no body inside the light. The grottoes it lives in have never had any other light.

Glintflares form where Kunus, the light leyline, bleeds up through the crystal of the deep caverns. The crystal focuses the leaking light the way a burning-glass focuses the sun, and where enough of it gathers, it holds together as a creature. The glintflare stays in that one chamber, drifting around it in slow circuits and storing the light that seeps from the seam until it can hold no more.

### How it fights

A glintflare attacks anything that enters its chamber, and it shoots first. The beam of a lantern is enough to set it off, and so is the heat of a body. It keeps its distance and fires a hard lance of stored glare that crosses the grotto in a straight line and burns whatever it hits. As long as the crystal feeds it, it can keep firing.

If attackers press it or corner it against a dead end, it releases everything it has stored in one soundless burst of light and superheated air. The burst fills the chamber and blinds anyone looking at it. In a cave, being blinded can be a death sentence. Afterward the glintflare is dim and vulnerable for a while. It retreats to a crystal seam and draws on the leyline until it is full again.

The one way to get past a glintflare without fighting it is to flood its chamber with light from outside. It aims by the contrast between its target and the surrounding dark, so sunlight or a bright enough spell leaves it confused and quiet.

### Hooks

*The bright cave on a black map.* A crystal-charter's diggers were following a diamond seam off the Crystal Caverns when they lost two of their number to a grotto that "lights up and burns" the instant a lamp shows in its mouth. The seam they want runs straight through it. The charter will pay to have the chamber cleared, and a party that can work out how to flood it with light from a safe angle will do better than one that tries to fight its way in.

*The lantern that wasn't.* A party caught in the deep caverns overnight sees a steady glow far down a side passage. It looks like another expedition's camp, or a way out. The glow is a glintflare, and it will start shooting as soon as they come close enough.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / SLOT. Batch W4-6 #5: CR2 wild-elemental, ARTILLERY, CAVE filler, MINOR weight. The seed's "pocket of cave-heat/crystal-glare that discharges blinding light or superheated air at what disturbs its dark." A leyline-native light-elemental (method §4.2): a light leyline bleeds up through the grown crystal of the deep caverns; the crystal lenses/focuses it; the glintflare is the focused glare holding itself together and banking the seam's output. The live GM lever: it holds a chamber a charter needs to dig through, and the counter is environmental (flood it with outside light to kill the contrast it aims by), not just damage.

ROLE = artillery (ranged-primary, discharges at range without closing; a recharge area-burst when pressed). Statblock glintflare-dnd5e-standard, CR2: Glare Lance (ranged radiant attack, +5 to hit, repeatable), Searing Burst (Recharge 5–6; area fire + blinded on a failed Dex save DC 13), Crystal-Focused (recharges by drinking a leyline/crystal seam; spent and vulnerable after a full dump), Light Body (it sheds light and cannot hide its glow — hence hook 2). attunedTo magic-light, immune fire/radiant.

WHY HERE / EDGE. cosmology/attunedTo → magic-light (verified magic entity) — element-native attunement, the correct kind for a leyline-native elemental. The Crystal Caverns (3030, palette's water-filled leyline caverns, and the cave member's natural home) and its diamond seams are named in prose as the place. One edge (attunedTo), one direction; reverse computes. (magic-diamonds considered for the crystal, but the creature IS focused LIGHT, not crystal — light is the true attunement; the crystal is the lens, named in prose.)

DEDUP — load-bearing vs three existing light/glare creatures, stated IN-PROSE (one clause, minor-weight appropriate): vs creature-glimscar.md (a dark-SHELLED beast that hoards captured daylight and flares it only when STRUCK) — glintflare has no shell, is the bare light, and is PROACTIVE ranged artillery that shoots first; vs creature-sunscald.md (a mobile light PREDATOR cat-shape at a surface Kunus seam) — glintflare is a small cave-bound artillery emplacement, not a hunting body, and forms at a CRYSTAL-lensed leyline in the deep dark, not a surface seam; and distinct from #1 Sunscour in this same batch (fire/dust storm vs light/crystal cave-glare — different element edge, biome, CR band, role, silhouette). Not undead, no daemon.

CANON / VOICE. Leyline-native light fauna is sanctioned (method §3 "MISSING wild: ... Light"; §4.2 leyline-native). No new cosmology beyond a light leyline bleeding through the cavern crystal (consistent with the Kethic/light element and leyline-bleed model). Crystal Caverns confirmed (3030). Voice: opening varied off the "is a/the X" frame (opens on the scene — the coal of stolen day in the pitch dark), straight quotes, no boldface, no rule-of-three, burstiness. Hook quest-givers unnamed (charter, party) per the attribution gate. No death-residue closer (batch ships zero).

NAMING. "Glintflare" — glint (the crystal-caught gleam) + flare (the discharge). Head -flare grep-clean (0 prior name-endings; fresh). Full name grep-clean. Ledger-appended (W4-6).

PROSE REWRITE. The in-prose comparison with glimscar and sunscald described under DEDUP was removed from the public text; the distinctions themselves still hold. The old text had the glintflare both drifting "through caverns" and holding one chamber. It now drifts within its one chamber, which matches creature-baregleam.md ("a fixed pocket").
