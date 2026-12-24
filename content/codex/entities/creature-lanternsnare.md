---
id: "creature-lanternsnare"
name: "Lanternsnare"
entityType: creature
blurb: "A reef colony in the Sea of Fools that lures fish and swimmers with a cold light, then traps them in water it has thickened."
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
A lanternsnare is a reef colony that catches fish and swimmers with a light. It grows in the Sea of Fools, where the water element seeps up from the Pelus leyline through the coral. The colony uses that seep to hang a pale flame over a patch of still water and to thicken the water underneath. Small reef fish drift in toward the glow and cannot swim back out, and the colony's tendrils reach up and take them.

### The cold light

The flame gives no heat. The colony draws up the same chill that elemental Water holds in its deep places, carries it along its polyp-stalks, and gives it off at the tips as a steady pale light. Anything with eyes finds that light hard to ignore. A reef fish that sees it turns toward it and keeps turning. A swimmer who treads water in the glow for a moment too long feels sure that the bright thing ahead is worth a closer look, and starts swimming toward it without deciding to.

The colony can put out its light in an instant, and while dark it looks like any other rock on the reef. It hides this way from animals that are too big to lure and too dangerous to fight. Newcomers to the Sea of Fools learn to find the reef by its lanterns, and they learn to distrust any patch of water that is calmer and prettier than the chop around it.

### How it feeds

The water around a lanternsnare is dense and slow, closer to cold syrup than to sea. A person caught in it can kick hard and go nowhere. The tendrils fold around whatever is stuck there and pull it down to the feeding-polyps, which dissolve it with slow acids. A colony can hold several catches at once in the thick water and digest them over a day, with its light still burning to draw in more.

Lanternsnares also eat sweetgill, the fat, slow fish that stores the reef's poison in its flesh, and the poison does them no harm. Crews in the Sea of Fools need to know both dangers. A sweetgill poisons the people who eat it, and they die hours later and miles away. A lanternsnare kills swimmers on the spot, when they come to look at the light.

### Hooks

*The kind anchorage.* One strait in the Sea of Fools, where the wind often fails, has a patch of water that stays flat in any weather. Small boats have always sheltered there. Lately the ones that stay overnight are found empty at dawn, still tied at their moorings. The flat water belongs to a lanternsnare that has grown wide enough to take a moored skiff's crew one by one over a quiet night. The nearby harbor depends on the anchorage and cannot afford to lose it, but it cannot keep losing crews either.

*The pearl that glows.* A diving crew works a rich pearl bank by the light of a lanternsnare. The diving is good and nobody has been taken yet, so they tell themselves the cold glow is only foxfire on the coral. The youngest diver has started to dream about the light on her nights off, and on each dive she swims a little farther toward it. Someone has to persuade the crew to give up the bank before she fails to surface.

*Fire on the water.* Lanternsnares have closed a channel, and a coastal lord wants it cleared. The only reliable way to kill a colony is to burn it, with a fire hot enough to char living coral underwater. That takes oil, rafts and a full tide of careful work, and it could easily destroy the whole reef. The fishers who live off the reef would rather lose the channel. The merchants who need the channel would rather lose the reef.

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

PROSE REWRITE — "The kind anchorage" used to say the boats were found "drifting empty" with their painters "still made fast". A tied boat does not drift, so they are now found empty at their moorings.
