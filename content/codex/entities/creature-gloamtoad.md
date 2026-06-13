---
id: "creature-gloamtoad"
name: "Gloamtoad"
entityType: creature
blurb: "A fog-touched ambush amphibian of Ogzwad that sits motionless as a hummock and swallows whatever the swamp's larger hunters overlook."
tags: ["creature", "swamp", "amphibian", "ambush", "lurker"]
weight: minor
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "3104", note: "endemic to Ogzwad Swamp, the fog-touched corner of Phirexes the queen does not direct" }
role: lurker
statblocks:
  - { id: gloamtoad-dnd5e-standard, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
A gloamtoad is a broad, silt-crusted amphibian of Ogzwad that hunts by being mistaken for the ground. It sits in the shallows under a coat of swamp-moss and dried scum, utterly still, looking like one more hummock in a marsh full of them, and it stays that way for hours — through the fog Ogzwad never quite loses, which the toad wears like a second skin, vanishing into the murk until the moment it strikes. Then a wide trap-jaw opens where the hummock was, a tongue takes a wading bird or a careless dog off its feet, and the marsh is quiet again.

### The patient mouth

The gloamtoad takes the middle of the food web, the part the big hunters can't be bothered with. A greywither wading through the deep fen flushes frogs and fish and fledgling things by the score and eats almost none of them; the gloamtoad is what waits at the edge of that churn to swallow what the great wader stirred up and left. It is an opportunist and a glutton, and it is in turn exactly the right size to be food itself: the grey waders take adult gloamtoads where the two ranges overlap in the broader wetlands, and in Ogzwad proper the dragon Pfustias's domain is thick with things that would crack one open without slowing down. A gloamtoad's whole life is a wager that the fog will hide it from the thing above it for one more day. Most of them lose the wager eventually. There are always more, because a marsh this rich grows them faster than it eats them.

### Hooks

*The safe ground that isn't.* A Dengar refugee party sheltering at the edge of Ogzwad has lost a child who wandered out onto what the adults swear was solid ground — and the ground that took them is one of forty identical hummocks in the fog, fat and motionless and impossible to tell from the real ones. The child is past saving by the time anyone works out what the swamp did. The live problem is which hummock to put a spear through before the next person trusts the same footing, because a gloamtoad that has fed well on a crossing will sit it again and take whoever steps out next.

*The tribute that bites.* Pfustias accepts tribute from Dengar who wander into Ogzwad, and a desperate smuggler means to pay the dragon with rare live specimens, a clutch of gloamtoads taken from the deep marsh, not understanding that catching one means finding it first in a fog that hides it on purpose, and that the deep marsh where the biggest ones sit is also where the dragon's less patient servants hunt.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — the AMBUSH AMPHIBIAN of the batch (slot 4): a sit-and-wait fog-touched amphibian endemic to Ogzwad Swamp (id 3104 — verified, no fallback to Lethos needed), role lurker, CR 2, weight minor. Built on a giant-toad chassis (camouflage + tongue-pull + grapple + swallow) reflavored to a hummock-mimic with fog-invisibility. Minor weight → kept tight (one short ecology section + two hooks), NO death-residue section (forbidden register for a minor beast; honored).

FOOD-WEB LINKS NAMED (§8.5) — the brief's two ties: (1) "takes what the apex misses" — it swallows the small prey a greywither (slot 5) flushes and leaves while wading the fen; (2) "itself prey for slot 5" — the grey waders take adult gloamtoads where ranges overlap in the broader wetlands. Geographic honesty: Ogzwad (3104, within Phirexes 3087, within Emerald Coast 3014) is far from Plenjorn (993), so the link is framed as "where the two ranges overlap in the broader wetlands" rather than asserting the Plenjorn apex hunts in Ogzwad — the greywither and the gloamtoad are both wide-ranging wetland species with named strongholds. Also tied to the LOCAL apex of its own place: Pfustias (creature-pfustias) and her servants in Ogzwad are named as the predators that crack gloamtoads open, grounding it in the place it actually lives.

CANON consumed from ogzwad-swamp.md: the southeastern corner of Phirexes where Queen Phendexelas's control is weakest; the dragon Pfustias's claimed domain and her tribute custom; "fog-touched but not directed" creatures, "mists respond to weather rather than royal moods" — the gloamtoad's Fog-Touched trait sits exactly on that established fact (weather-fog, not the queen's directed fog of Phirexes proper). Dengar refugees who shelter in Ogzwad (per the place file) supply hook 1. Nothing contradicted; no new claim about Pfustias beyond ogzwad-swamp.md.

DEDUP — distinct from creature-eelapede (giant disease-carrying centipedes that drag prey under — a different body plan and a pursuit/drag MO, not a motionless hummock-mimic) and from the lullmire (slot 2 is a rooted plant lure that drowns via false footing + voice; the gloamtoad is a mobile beast that swallows by camouflaged ambush). Name "gloamtoad" (gloam = Ogzwad's perpetual dim fog + plain "toad" for a minor beast's folk-name) grep-collision-checked clean; no reserved compound head.

RESOLUTION BEAT — none (identification/eradication). WAVE-1 REWORK: the marquee hook formerly resolved on a recover-the-still-living-swallowed-child rescue-clock (beat iii), which collided with creature-lullmire (which owns beat iii in this batch). Rewritten so the child is past saving by the time the cause is understood, pivoting the live lever to the distinctive fog-mimicry axis — "safe ground that isn't," identify which of forty fog-identical hummocks is the killer and put it down before it takes the next wanderer. The swallow/regurgitate mechanic is KEPT in the statblock yaml (untouched); the ENTRY simply no longer resolves on the rescue-clock. Batch beats now clean: lullmire(iii) alone, gloamtoad→identification, greywither(i) alone.

EDGE (one, one direction; reverse computes): culture/originatedIn → "3104" (Ogzwad Swamp). Target verified (ogzwad-swamp.md, id "3104"). Reverse NOT authored. No daemon; no scholar attribution; quest-givers (refugees, smuggler) unnamed. Statlint --strict: 0 warnings for gloamtoad-dnd5e-standard. VOICE: definitional opening, burstiness, no boldface, straight quotes, no tidy triads, no "not undead" lead (an ordinary amphibian — disclaimer omitted as noise).
