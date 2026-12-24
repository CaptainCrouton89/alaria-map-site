---
id: "creature-ironclag"
name: "Ironclag"
entityType: creature
blurb: "Scattered rivet-constructs that still stitch hull tears in dead-forge loops, firing hot pins at any breach in the abandoned orders they were built to mend."
tags: ["creature", "construct", "astral", "celestial-forges", "artillery", "footnote"]
weight: footnote
atmosphere: ancient
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-celestial-forges", note: "a maintenance swarm that remains from the old star-forge repair loops, still treating open seams as work" }
role: artillery
statblocks:
  - { id: ironclag-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.5 }
review:
  aiWritten: false
  action: keep
---
A swarm of finger-sized rivet-constructs crawls along old forge decks as if each seam were a live hull plate and each gap were the next emergency call, firing red-hot pins to bridge the crack before you can name what failed. They came from the same dead hand that forged the stars, and they never learned the forges are gone.

What it is not is a weapon and not a repair crew. An Ironclag has no threat profile beyond a missing seam; it does not search for prey. It searches for pressure edges, clogs a gap, and moves on when a pressure drop has passed.

The loop is narrow and therefore easy to trigger. A live breach, open pressure lock, or broken deck seam makes each unit lock into burst-fire and spit rivets in a tight pattern, and any creature that blocks the hole after that becomes an obstruction. A team that holds a shielded corridor open for one round can steal the moment; one blocked seam is the only language the swarm trusts.

It eats by the smallest measure: one warm rivet, one lock washer, one shiver of steel plating. When its patch is wrong, it abandons the edge and drifts to the next open seam.

The old forges still make its table of prey and danger. Stray cogmites eat what the Ironclag drops, and salvage crews on the underside of the forge islands now wait for a quiet beat before stepping inside any repair ring, because a stalled Ironclag cluster can still drive itself into a room as if the room were the forges.

A cogmite eats worked metal and ignores repair loops, and a Clinkerswab sweeps intruders toward the drop. The Ironclag only seals openings, and it treats everyone else as temporary weather.

### Hooks

*The dropped seam at noon.* A survey party tries to cross a dead maintenance shelf with old oxygen tanks bolted to the wall. The nearest Ironclag has been firing at a hairline split for hours and will only pause if the crew can hold a live spacer panel over the crack for ten breaths. The panel is easy to hold and expensive if the seam lets through heat enough to wake the whole floor.

*The wrong patch.* A city-salvage syndicate keeps the largest live rivet-clusters at three known spots to test their hull scanners. One crew takes a wrong job and drags an Ironclag swarm into a cramped transfer pit where the swarm interprets every open valve as its own seam and pins three carriers before the exit closes.

*The counter-sign.* In an old wayboard map, one red line marks where an Ironclag burst last week and never stopped for two days. An archivist says the pit was abandoned two days after a relief-cant was copied from a broken relay and still appears in the same hand pattern. Somebody is paying for a second copy before the pit goes dark again.

<!-- author-notes -->
GM answers:

WHAT IT IS / SLOT: CR0.5 footnote artillery construct, a dedicated repair-swarm that still targets open seams instead of enemies and is therefore a live route hazard rather than a typical predator.

CANON COHERENCE: Consumes the cold, abandoned-celestial-forges setup from plane-celestial-forges.md and retains the hard line from the seed that no active forging still occurs there. The loop is maintenance-only, salvage-relevant, and not tied to any daemon-craft.

DIET / FOOD-WEB: It consumes broken rivets, washers, and salvage scrap from old forges. What eats it is mostly scavenging tech such as Cogmite after it drops spent pins; people exploit this by waiting for the cleanup cycle and crossing only when the swarm has moved.

DEDUP / WHAT IT IS NOT: The nearest likely collision is Cogmite (tiny scavenger, eater of made metal; Ironclag is a patch swarm, not a grinder) and Clinkerswab (floor sweeper that pushes people to a shelf edge; Ironclag only targets pressure breaks). The distinction appears explicitly in the second and last body paragraphs.

EDGE (one outward, one direction): cosmology/inhabits -> plane-celestial-forges. Reverse not authored. No `createdBy` edge; no daemon claim used. The loop and maintenance function are represented by this edge only.

RESIDUE: Footnote craft gets no full residue section; the operational risk is immediate while the loop is active, and any residue is ordinary pin-scrap.

STAT-CHECK STATUS: `ironclag-dnd5e-standard` prepared to pair with this file; stats computed manually to CR0.5. No spellcaster traits included, so no caster DC/attack required.

FACTS CHANGED: cogmites eat the dropped metal and sell nothing. The page used to name sumpgrip crews, but a sumpgrip is a mindless cave ooze. The salvage crews work the underside of the forge islands, because the slab is the Material Plane.
