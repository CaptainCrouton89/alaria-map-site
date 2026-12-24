---
id: "creature-noonmirage"
name: "Noonmirage"
entityType: creature
blurb: "The remnant of a dead desert goddess's rite, haunting a dry well and projecting a false oasis that draws thirsty travelers to their deaths."
tags: ["creature", "desert", "daemon-residue", "mind-psychic", "controller"]
weight: standard
atmosphere: cursed
relations:
  - { rel: origin, kind: createdBy, target: "daemon-asha", note: "residue of her dead domain of the dry-well rite; the lie of water gathering at the dry mouth, with no goddess left to listen — not an active miracle" }
role: controller
statblocks:
  - { id: creature-noonmirage-dnd5e, system: dnd5e, label: "Standard", cr: 7 }
review:
  aiWritten: false
  action: keep
---
A noonmirage is a creature of hot, empty air that haunts a single dry well or sun-baked hollow in the open dunes. From there it projects a false oasis across the desert, with palms, a still pool, the sound of moving water and a wall of shade. A thirsty traveler can see it from a mile away. None of the water is real, and the ground around the well is where the people and animals it draws in are killed.

### How the false oasis works

An ordinary mirage only fools the eye. The noonmirage also reaches into the mind of anyone who sees its oasis and sharpens the thirst that is already there. A parched traveler becomes certain that the water is real. He turns toward it and keeps walking, however hard his guide swears at him.

The thirstier the victim, the stronger the pull. A fresh, watered party may shrug it off and walk on. A herd three days dry will walk straight in, and so will a caravan that has missed its last real well.

The noonmirage feeds on the ones who reach the false pool and kneel to drink. It pulls the water out of their bodies while they crouch over bare sand, and it leaves a dried husk curled at the lip of the empty well. It feeds in no other way, and it feeds rarely. Most of the creatures drawn to the oasis are killed by something else.

### What hunts at the oasis

Prey arrives at a noonmirage's hollow already weak, and it stays there, so other desert creatures come to hunt. A gyrepinion that learns of the hollow wheels above it and picks off the gathered prey at leisure. The false oasis also throws off a heat-shimmer, and where that is worst a gleamswelter can form and burn whatever is still standing. Fleethaze herds run themselves half to death to reach the water, then die milling about in the open. A party that comes to deal with the noonmirage may have to face its neighbors as well.

Travelers who know the real oases can sometimes spot the false one. Esedin Lake, for example, has the city of Dustforge on its shore and paths worn to it. A traveler who is already thirsty can rarely tell the difference.

### What made it

Asha was the Golden Age goddess of deserts, wastes and dry emptiness. She died in the Long Winter, when every well in her domain froze inside one season. Her rite was the noon-prayer at the dry well. A worshipper knelt at the lip, spoke down into the empty shaft, and waited for the silence to come back up. Asha listened in places where nothing else did, so her people prayed at wells that had gone dry and never at working ones.

She is gone, and with no prayers left to draw on she works no miracles. Her rite has outlasted her. At certain dry wells, where the heat and emptiness she presided over still gather, the shaft at noon begins to draw the living as it once drew her worshippers. They come thirsty and kneel at the lip to wait, and nobody is listening. The noonmirage is what remains of that rite. No will directs it. It repeats the gathering, and it shows people water because water is what they want from a desert well.

### Hooks

*The well that calls.* People who stop at a waypoint well on a Luquihn caravan track have started to die. The well still gives good water, but at noon drovers wander out of camp toward a green hollow that none of the guides can find, and three have not come back. A noonmirage haunts a dry well half a mile away. Guarding the camp does not help, because the guards are drawn off too. The only lasting fix is to find the dry well and destroy the noonmirage there.

*Asha's mark.* A scholar of dead cults has traced the skull-and-dry-well marks carved on rocks across the Kalamesh, and she has noticed that the worst mirage-grounds sit exactly on the old marked wells. She wants to know whether the goddess is less dead than the histories say. Asha is dead, and only her rite continues, but the scholar is right that the marked wells are dangerous. What she could usefully learn is whether a marked well can be quieted for good, or only cleared of whatever has gathered there.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — the mirage-manifester of the Mirage Court (Wave 14 Batch A, A2): the engine the other four orbit. A residue of dead Asha's dry-well domain that projects a false oasis (vision + mind-touch) to gather the thirsty at a death-ground. "Asha's mark" hook answer: the goddess is genuinely dead and gone (canon — daemon-asha, dead cohort, no reserve, forgotten domain); what persists is the rite's shape running without a listener. The mirage does NOT itself do most of the killing — it relocates death (the keystone lever: destroy the maker, the false oasis ends, the gleamswelter starves, the gathering stops).

CANON COHERENCE (daemon-asha.md + world-systems-invariants Daemons/Death rows): Asha = Golden Age goddess of deserts/wastes/dry-emptiness, dead in the Long Winter (~75kya), her rite the noon-prayer at the DRY well (full well had occupants and was not her place), iconography skull-and-dry-well. All consumed verbatim from daemon-asha.md. She works no miracles (forgotten/no-reserve — Daemons invariant), so the noonmirage is RESIDUE, never an active miracle (note on the edge says exactly this, mirroring the welldredge precedent). No new claim about Asha asserted. References Esedin Lake (3687, the real oasis, with Dustforge on its shore) and Luquihn/Kalamesh — canon anchors.

DEDUP (the false-water-lure niche is crowded — careful distinctions, kept OUT of public prose per rule 5):
- creature-glasswake (CR3 controller, ooze, Salt Flats): glasswake IS a physical shimmer-puddle you walk up to, optical-only, and it kills by desiccation-contact itself. The noonmirage projects a whole OASIS across a mile, reaches into MINDS (mind-psychic touch, the assigned niche), and does NOT do the killing — it gathers for a court. Different role-mechanic (ranged mind-control engine vs body-trap), different locale (open Kalamesh dry wells vs Salt Flats crust).
- creature-welldredge (CR5 artillery, also createdBy daemon-asha, Al G'hesh necropolis): welldredge is a salt-and-bone PHYSICAL artillery body congealing in necropolis tomb-shafts that spits brine. The noonmirage is a near-bodiless controller of MINDS in the open dunes, projecting illusion. Both are honest Asha-residue (the domain persists in two different ways at two different places); I deliberately echoed welldredge's "the place remembers the shape and fills it" framing because it IS the same canon mechanic, but the manifestation, role, locale, and mechanic are distinct. Not named in public prose.
- creature-lureshuck (faewood husk faking a fae-court lure in a drained oasis): faesong/plant mechanism, not psychic mirage. Distinct.
- creature-wellwidow (oasis ambusher that lies buried at a REAL oasis): named in prose only as the contrast a knowledgeable traveler draws (the real oasis has a city and worn paths) — stated as ONE positive clause about telling true from false, not a "what it is not" section.

RESOLUTION BEAT (rotation): the keystone-engine beat — destroy the maker and the manifestation/court collapses. Distinct from A1's "clearing buys a season." No death-residue section. The "not undead" disclaimer is carried ONCE in the batch, here, briefly, as the "Residue, Not a Living Thing" statblock trait + the in-prose "nothing listens now" framing — not used as the opener, varied wording.

FOOD-WEB CROSS-LINKS (by name, in prose): gathers fleethaze (A3); its grounds are hunted by gyrepinion (A1); a gleamswelter (A4) condenses from its shimmer. Realizes the outcropping's center.

EDGE DECISION (one outward, one direction): origin/createdBy → daemon-asha. daemon-asha is a DEAD daemon, so per the rules createdBy is the correct relic/residue framing (NOT worships, which requires a living prayer-recipient). Verified on disk (daemon-asha.md). Reverse not authored. Considered attunedTo magic-light (the optical mirage) but rejected: the creature's whole identity is Asha's dead-domain residue, and the welldredge precedent fixes createdBy daemon-asha as the canon-true edge for an Asha-residue.

NAME: "Noonmirage" — noon (Asha's noon-prayer; the hour mirages stand strongest) + mirage (literal). Head -mirage: 0 prior creature-name uses (grepped corpus + /tmp/w14-names.txt; Batch A exclusive pool). "noon" prefix: 0 prior. Slug grep-clean.

VOICE: definitional opening; no boldface; straight quotes; burstiness; no rule-of-three; no "not X but Y"; no AI-vocab; hooks italic/outward; quest-givers unnamed (the "scholar of dead cults" is an unnamed hook NPC, not a roster scholar attribution). Role controller; statblock CR7 (Promise of Water charm-engine + Drink the Lie + innate illusion). Numbers hand-verified, statlint clean.

PROSE REWRITE: the blurb said the oasis is thrown "for miles"; removed, because the body says a mile, as does the statblock's False Oasis trait ("up to a mile"). The real oasis named in the body is now Esedin Lake, because Benshu's Promise is on another continent and has no buildings or people.
