---
id: "creature-ironfathom"
name: "Ironfathom"
entityType: creature
blurb: "A drowned war-construct in the Shattered Sea patrols its last sea-floor arc, crushing anything that enters an order it cannot finish."
tags: ["creature", "construct", "aquatic", "wreck", "guardian"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "4166", note: "a derelict war-construct embedded in the wreck-fields of the Shattered Sea, where its final patrol order still has a place to run" }
role: brute
statblocks:
  - { id: creature-ironfathom-dnd5e, system: dnd5e, label: "Standard", cr: 7 }
review:
  aiWritten: false
  action: keep
---
An ironfathom is a war-construct that drowned without dying. It was built to hold a patrol line, and the sea took the ship with everyone aboard while the war that gave the line meaning ended somewhere the machine will never reach. What remained was the command, sealed inside an iron body heavy enough to walk the bottom. So it walks. It has been walking the same dead arc in the Shattered Sea for longer than the wrecks around it have kept their names, from the same barnacled cairn to the same place where a commander's voice is no longer alive to release it.

### The last patrol

The Shattered Sea is full of wreckage that did not sink cleanly. Reefs catch hulls and hold them half-open; storms roll the old timbers over until one shipwreck snags another and the sea floor becomes a field of ribs and smashed cannon. The ironfathom's patrol runs through exactly one such field. Its order was simple enough when the order mattered: hold this arc and crush whatever crossed it. The construct does not know that the passage is gone, or that the enemy it was meant to deny has become dust on another shore. It knows the line.

A thing that enters that line is attacked with the full obedience of an engine that has never learned context. It does not roar or threaten. The round glass lenses still work behind the growth of coral. It turns its square head and comes on with the slow certainty of a dropped anchor. Its fists are tools made for hulls, not bodies, and they break both. Divers die under them, and salvage frames fold. A small boat caught low on the tide over its patrol ground can be punched through from below, the construct rising in a cloud of silt and rotten oak, then sinking again when the hull goes quiet.

### What stops it

Killing an ironfathom is possible in the simple sense that iron breaks. It is not the best answer. Break it and you inherit the wreck-field it was holding shut, and the thing it had pinned under its patrol may be worse than the construct: a powder hold that should not be disturbed, or a hull full of dead soldiers whose pay never reached land. The better answer is the old order. Every ironfathom was built with a release phrase or a seal-pattern pressed into its command plate before the ship that carried it ever left harbor. Give the right proof of command and the construct stops in place, waiting for an instruction from a chain of command that no longer exists.

That is the catch. The word is not written on the machine. It is in the records of whatever admiralty or private war built the thing and sent it down with the ship, and those records are usually older than the salvage claim and better guarded than the wreck itself. A party can smash an ironfathom and win the day. A party that learns who made it, and why, can use it to guard something else, or send it walking one last time at the thing it was really meant to hold back.

### Hooks

*The patrol line on the chart.* A salvage guild has found a wreck-field in the Shattered Sea untouched by any crew that came before, and the reason is walking a slow oval around it in thirty feet of water, crushing every diver who crosses the invisible line. The guild wants the construct broken. One old chart among the claim papers marks the patrol arc in a different hand, and suggests the line was drawn to keep people out of the wreck at the center, not to protect it from thieves.

*The command plate.* A noble house produces a corroded half-plate stamped with the same maker's seal as the ironfathom below the reef and claims the right to command it, but the release phrase on the missing half belongs to a rival archive that has no intention of admitting its ancestors built war-engines for anyone. The construct is killing sailors while two houses argue over a word, and whoever recovers the second half will decide whether the thing is destroyed or sent down another patrol under a new master.

*The thing it pinned.* A recent quake in the Shattered Sea has shifted the wreck-field and shortened the ironfathom's patrol arc by twenty paces, enough for something trapped under an old keel to begin moving in the silt whenever the construct turns away. The local fishers want the ironfathom gone because it kills nets and men. The divers who have heard the knocking under the wreck want it left exactly where it is until someone learns what it has been keeping still.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — a derelict sea-floor war-construct, role brute, CR 7, weight standard. Fills the THIN construct niche (method §3) in ocean biome. It is not an elemental knight, not a living guardian, not a golem in a dungeon; it is a drowned patrol machine with one standing order that never received a cancellation. Live GM lever: the party can smash it, but the more interesting lever is the command word/seal that can stop or repurpose it — and the possibility that its dead patrol is holding something dangerous in.

REASON IT EXISTS HERE — anchored to the Shattered Sea (id 4166, the-shattered-sea-central.md, entityType water), a wreck-field/shoal sea in the seed and canon context (faultback quakes raised shoals; the existing ocean cluster treats it as wreck/reef hazard water). I did NOT invent a specific sinking/event id because none was provided and the brief says anchor by place if no verified wreck/event is available. The body deliberately keeps the war/admiralty/syndicate unnamed until a GM chooses the provenance.

FOOD-WEB / cluster — not food-web prey/predator but wreck-field infrastructure: the ironfathom creates safe-ish exclusion zones for smaller reef life and makes salvage kills that wracksextons/siltgleaners may gather around after the machine crushes something and leaves it. Within-batch contrast: C4 is the only construct and only brute; it is a place-bound patrol, not a hunter by appetite.

NO RESIDUE SECTION — it is salvageable iron and broken gears if destroyed, but that is not a distinct findable supernatural residue, and the body already says "iron breaks." No residue section, per method §5. The interesting aftermath is the freed/unguarded wreck, not what the body leaves.

CANON — no planar/death/magic claim. No daemon/lineage. No "not undead" disclaimer because construct status makes that unnecessary. Construct mindlessness is pure behavior: the command remains, not a spirit.

EDGE — culture/originatedIn → 4166 (The Shattered Sea). Verified: the-shattered-sea-central.md, id "4166". One direction; reverse computes. Seed allowed inhabits 4166 or originatedIn a verified wreck/event; chose originatedIn to the place because no specific wreck/event id was verified and water target is a place, not a plane.

NAME — "Ironfathom": iron (construct body) + fathom (depth/sea-floor). Head -fathom (palette C), grep-clean on name lines. Slug collision-checked clean. Not a reserved pattern.

STATBLOCK — creature-ironfathom-dnd5e.yaml, CR 7, PB +3. Shield guardian / helmed horror analog adapted underwater: construct immunities, Magic Resistance, Immutable Form, Siege Monster, Last Order. Brute expression: two crushing fists + grapple, Hull-Breaker recharge against vessels/structures. Mods/DCs/HP/passive computed by hand; statlint clean.
