---
id: "creature-spore-finch"
name: "Spore Finch"
entityType: creature
blurb: "A tiny forest bird that eats Choirhusk fruiting bodies and carries living spores onto clearings through its down-fluff and seed gut."
banner: https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/creature-spore-finch/banner.webp
tags: ["creature", "animal", "forest", "elder-wilds", "gaeic-melodies", "disperser"]
atmosphere: nature
weight: minor
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "The Spore Finch follows the fungal song line because its feeding choices are keyed to the Choirhusk cycle it circles." }
  - { rel: culture, kind: originatedIn, target: "1806", note: "Endemic to the Elder Wilds understory where it can feed, roost, and re-seed its way across stable fungal lines." }
role: minion
statblocks:
  - { id: creature-spore-finch-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.25 }
review:
  aiWritten: false
  action: keep
---
The Spore Finch is a tiny disperser with soft wingbeats, a glossy beak, and a narrow appetite for ripe fungal cups.

### The forager that makes circles
When the Choirhusk fruiting ring thickens, Spore Finch flocks come down from the canopy and feed while dropping only one full seed each time. They spread the spores in straight lines from old travel routes and in broken arcs over rot lines, because the spores cling to its feathers and pass through the crop before it flies again.

The Spore Finch does not hunt. It is the first mouth on the ring, the animal that eats the Choirhusk before anything larger arrives. The Choirhusk grows into its body and out again. Briarrot waits beneath those strips when the birds move heavy and slow. The Choirwretch watches those same flights for one true sign: a bird that lands with a wrong gait means it is carrying a false pulse. The Choirblight is where those mistakes become dangerous in numbers.

### Hooks
*The flock that circles twice.* A village on the Wet Wall notes a thin line of missing children: each one chased one Spore Finch to one ring and never returned. The old woman on the margin says the birds fly in circles around one knot before a person follows them to a dark stand, but no one had tracked the knot to a creature before now.

*The seed trade.* A trapper who hunts small game keeps finding seed sacks that look normal from the same ring every week. Every sack comes from the same place, and every time one is opened a little more fruit appears at the base of one root line. The trapper thinks he can sell it. The first buyer of six sacks never rose from a wagon again.

*The empty nest line.* Two neighboring clans claim the same Spore Finch nest ridge is empty at first light and full at dusk. The birds return with their crop and do not settle. Where they settle, they do not feed again, and where they feed, the Choirwretch hides.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. This is a CR0.25 minion, prey/disperser role and slot A2, defined by low appetite and high ecological lever: it moves viable spores from the Choirhusk into new clearings while making itself edible if disturbed. This turns it into a reliable campaign hook for crossing into fungal territory.

WHY IT EXISTS HERE. Elder Wilds (1806), specifically canopy-to-understory transition where old fruiting circles are predictable and the climate supports repeated dispersal flights. Edge `culture/originatedIn -> 1806` and `cosmology/attunedTo -> magic-gaeic-melodies` are both canonical and verified.

DEDUPE CHECK. The niche here is an active forager that carries spores between rings, distinct from the latching host-parasites elsewhere in the same forest. It feeds and leaves on schedule; its role is to spread the ring, never to hijack a host. It is a disperser that can be targeted, never the spore itself.

CROSS-LINKS WITHIN BATCH.
The entity references the full network in its body. It feeds from The Choirhusk, gets cleaned from Briarrot's strips, is a preferred signal for The Choirwretch, and contributes predictable losses when The Choirblight is near.

RESONANCE / CANON SAFETY. No daemon claim. No death-strand effect. The attunedTo edge is strict: it exists by Gaeic-echo tuning, not by mind magic.

VOICE / BANNED CONSTRUCTION CHECK. Opener is definitional and direct. The forbidden contrast construction was checked for and avoided. No boldface, no scholar attribution.

BEAT / RESOLUTION. No banned beat used. This is a live lever creature: track and intercept migration, or let it move one more ring.