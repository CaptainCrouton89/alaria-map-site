---
id: "creature-lanternsnare"
name: "Lanternsnare"
entityType: creature
blurb: "A reef-colony that hangs a cold, heatless light over still water it thickens to a grip, so what swims in to look never swims out."
tags: ["creature", "aquatic", "reef", "water", "controller"]
weight: standard
atmosphere: cursed
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-water", note: "Pelus bleeds through the reef it grows on; it works the heavy water directly, thickening it into a grip and shedding the cold register as light" }
role: controller
statblocks:
  - { id: lanternsnare-dnd5e-standard, system: dnd5e, label: "Standard", cr: 3 }
review:
  aiWritten: false
  action: keep
---
A lanternsnare is a reef-colony that fishes with a light. It grows where the Pelus element seeps up through the coral of the Sea of Fools, and it has turned that seep into a trade: it holds a pale flame over a patch of dead-still water, the water below it goes heavy and slack, and the small bright lives of the reef drift in toward the glow the way moths come to a candle that has learned to wait. They do not drift back out. The light is the lure and the heavy water is the wall, and somewhere in the calm the tendrils are already reaching.

### The cold light

The flame a lanternsnare holds gives no heat. It is the cold register of Water made to shine, the same chill that the element keeps down in its deep places, drawn up the polyp-stalks and kindled at the tips into a steady pale lantern that hangs over the colony and pulls the eye. Things with eyes cannot easily leave it alone. A reef-fish that catches the glow turns toward it and keeps turning, and a swimmer who treads water a moment too long in its light feels the same quiet certainty that the bright thing ahead is worth a closer look, and closes the distance without deciding to. The colony can snuff the light in an instant and sit dark as any rock, which is how it survives the things too big to lure and too dangerous to fight. Strangers to the Sea of Fools learn the reef by its lanterns and learn to mistrust a patch of water that is calmer and prettier than the chop around it has any right to be.

### How it feeds

Under the lantern the water is the trap. A lanternsnare works the heavy medium directly, drawing the water around itself dense and slow until a fish that swims in is swimming through something nearer to cold syrup than sea, and a person caught in it kicks hard and goes nowhere. Then the tendrils come up out of the colony, fold around whatever the calm has gathered, and draw it down into the feeding-polyps, where the slow acids of the colony do the rest. It is in no hurry. A lanternsnare can hold several catches at once, pinned in the thick water, and work them down over a day while the lantern goes on shining for the next. It eats the sweetgill among everything else, shrugging off the reef-toxin that the fat slow fish is made of — and the two are the Sea of Fools' two deaths, which a crew had better not confuse. The sweetgill is a passive poison that kills only the family who eats it, hours and miles later; the lanternsnare is the active hunger that kills the swimmer who came to look, now.

### Hooks

*The kind anchorage.* A becalmed strait in the Sea of Fools holds one reliable patch of flat water in any weather, and the small boats have always sheltered there, and lately the small boats that shelter there overnight are found drifting empty at dawn with their painters still made fast. The flat water is a lanternsnare grown wide enough to take a moored skiff's crew one by one over a quiet night, and the harbor that depends on the anchorage cannot afford to lose it and cannot afford to keep it.

*The pearl that glows.* A diving crew works a productive bank by a lanternsnare's light, telling themselves the cold glow is only foxfire on the coral, because the diving is good and the glow has not reached for anyone yet. The youngest of them has started to dream of the light on her off nights and to swim toward it a little farther each dive. Someone has to decide the bank is not worth it before she stops surfacing.

*Fire on the water.* A coastal lord wants a fouled channel cleared of the lanternsnares that have closed it, and the only thing that reliably kills a colony is burning it out — fire enough to char living coral underwater, which means oil, and rafts, and a tide's careful work, and a real chance of taking the whole reef with it. The fishers who live off that reef would rather lose the channel than the reef. The merchants who need the channel would rather lose the reef.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — a colonial coral-symbiote LURE/controller (the briefed slot 2), CR 3, role controller. A sessile reef-colony that lures small fish and swimmers with a cold light into a thickened-water trap and grapple/entangle. SRD chassis: a roper-style grapple-lure reflavored and downscaled to CR 3 (False Coral false-appearance + a charm lantern + multi-target snaring tendrils + a digest action). Statblock validated 0 statlint warnings.

WHY ATTUNED TO WATER (the briefed edge: cosmology/attunedTo magic-water) — grounded in magic-water.md, NOT invented. Water = the Kethic element channeled through the Pelus leyline; it is a HEAVY, shape-holding medium that "holds a push long after the hand that gave it has stopped," it "leans toward life," and its cold register is where it has come nearest catastrophe (the Frost Fall, Pelus drift). The lanternsnare is a leyline-NATIVE organism (parallel to creature-gravewell being Force-native): Pelus seeps up through the reef it grows on, and it works that element two ways — (1) it thickens the water into a slack, syrup-dense grip (Water's "keeps its shape / holds a push" = the Heavied Water trait, difficult terrain + disadvantage to escape the grapple), and (2) it sheds Water's COLD register as a heatless pale light (the Cold Lantern charm-lure). Both abilities derive from the single attunement. No new magic source invented; no contradiction of the locked four-source system.

DEDUP / "WHAT IT IS NOT" (method §8, required — same sea as a near-neighbour) — the sweetgill contrast is FOLDED INTO PROSE at the close of "How it feeds" (no dedicated "Not the …" header — removed in Wave-1 rework to break the structural twin with creature-swallowdark): distinguished from creature-sweetgill (passive poison-storage prey that kills the EATER, hours later — the lanternsnare is an ACTIVE luring predator that kills the SWIMMER, now, and preys ON the sweetgill, tolerating its toxin). Also distinct from the other lures in the corpus: creature-stillhaul lures with a DEAD-CALM that looks safe (a made instrument of Tromaran, daemon-economic) — the lanternsnare lures with a LIGHT and is a natural Water-native colony, no daemon (that contrast is carried in creature-swallowdark's body to spread it). creature-pale-congregation lures with charm-SPORES in a swamp (fungal) — different element, biome, and kingdom. No collision.

RESIDUE — NONE (per the brief: "No death-residue"). A killed colony is char and dead coral; said implicitly, no section spent on it. The burn-it-out FIRE VULNERABILITY is a live GM lever (hook 3, "Fire on the water") and a real cost (it risks the whole reef), not a death-residue.

RESOLUTION BEAT — none (per the wave steer: default to no signature beat; the wave's one beat-use is spent on creature-swallowdark's rescue-clock).

FOOD-WEB LINK to the pilot four — preys on the sweetgill (named, with the toxin-tolerance explained); shares the Sea of Fools reef the sweetgill originated in. Toxin immunity in the statblock (Toxin-Steeped) makes the link mechanical.

EDGE (one, one direction; reverse computes): cosmology/attunedTo → magic-water (verified id "magic-water" resolves). Reverse NOT authored. Sea of Fools (manual-mph53941-93a8z) named in prose only — NO second edge to the place (the Sea-of-Fools body is currently empty; the reef-toxin premise is consistent with creature-sweetgill's framing, which also asserts it creature-side; no place file edited). No daemon. No scholar attribution (the hook quest-givers — the harbor, the lord, the diving crew — are unnamed).

NAME — "lanternsnare" = lantern (the cold-light lure) + snare (the thickened-water grapple). Plain English compound, house voice. Grep-collision-checked clean. "-snare" is NOT a reserved compound head; not a -bound; not a daemon-title.

VOICE — definitional opening ("A lanternsnare is a reef-colony that fishes with a light"); burstiness varied; no boldface; straight quotes; no rule-of-three; no AI-vocab; section order intentionally different from the other four (lure → feed-with-folded-sweetgill-contrast → hooks). CR 3, controller — fills the batch's CR 3-7 band and the controller role (one of five distinct roles).
