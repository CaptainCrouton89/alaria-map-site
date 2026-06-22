---
id: "creature-cloudslick"
name: "Cloudslick"
entityType: creature
blurb: "A broad fungal artillery body that launches blinding clouds from fixed knotholes, then sheds spores into the next season of the forest."
tags: ["creature", "forest", "fungal", "plant", "artillery", "heavy-harvester"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "its pod timing and burst pressure key to old root-harmonics beneath long-leafed Canopies" }
  - { rel: culture, kind: originatedIn, target: "165", note: "core range is Goldwood's shaded ravine belts where old deadfall and old weathering have fused into stable rot pockets" }
role: artillery
statblocks:
  - { id: cloudslick-dnd5e-standard, system: dnd5e, label: "Standard", cr: 9 }
review:
  aiWritten: false
  action: keep
---
A cloudslick is the largest of the rot-bound artillery creatures in the forest belt. It sits with wide, slick, white trunks sunk deep into rotten earth and hurls pods like a catapult throws stones, not caring whether the target is beast, branch, or bark until the cloud has done its work.

### Why it is dangerous from far away
A cloudslick does not charge. It makes one decision and enforces it from distance through its pod cycle.

The pods begin in a hard ring around its lower body, where it has grown a ring of fungal valves over months of feeding on old rot and spilled bone. When its body is calm it is mostly harmless. When stirred, it opens one valve at a time and hurls a pressure-bloom that rolls through a clearing before anyone can count how many leaves moved.

The first effect is usually sight. The lungs come next. A cloudslick knows where rot has already opened a corridor, and its pods punish anyone trying to cross too quickly.

### What remains after the blast
A cloudslick does not vanish when it dies. Unless fire or blessed ash burns the blast ring for a full day, a corpse within ten feet of the last burst feeds the next knotbed into the soil. That new knotbed is small at first, then rises and spreads.

This is the same thing people use against it as well as against it. A hunting band can use the residue to track the pod line for a day and a half. But the line will seed the next knotbed if they miss the fire window — a resource and a warning both.

### What it is not
A cloudslick is not a blastspore. Blastspore is seam-tethered and heat-driven. Cloudslick blooms from rain-soaked root and pressure. The trigger and danger are wholly different.

A cloudslick is not a Heartwode. Heartwode is a colossal singular plant that gathers whole woodlands in a voice. A cloudslick is a broad knot-body that breaks range first and lets its spores choose the next fight.

### Hooks
*The second cloud.* A patrol in Goldwood lost a guide to one cloudburst and moved the party downhill. They found the pod residue and counted the new knotbed one hundred and twenty paces away by dawn, then found three more knotbeds by noon where the line had already branched.

*The ash window.* A priest at a boundary chapel claimed the ritual ash was old and useless. Then a cloudslick went down in a dry hollow and the residue bloomed all through the morning. The team held the ash-water and one full day of heat-lamps, and only then could they cut a clean route through the new knotbed.

*The training line.* A rangers’ school in Promisewood shifted drills from single-target pursuit to corridor clearance after losing four students to one line of clouds. The school now teaches a blunt lesson: never close one opening while another is still unburned.

<!-- author-notes -->
GM answers / mystery:
- The creature’s function is area denial and long-range pressure, not mobility.
- Its most important gameplay beat is the residue that persists after death and can seed a new knotbed.
- Parties can predict this creature by looking for long-standing wet rot pockets and repeated mirkmoss growth before the first pod appears.

Canon-coherence:
- `cosmology/attunedTo -> magic-gaeic-melodies` is consistent with other large forest fungal organisms.
- `culture/originatedIn -> 165` is valid with Goldwood’s shaded ravine floor and long-lived rot pockets.
- Artifact residue (`corpse-seeds-next`) is written as ecological succession in prose and not as undead rebirth.

Dedup / what-it-is-not:
- Not blastspore: this creature is rain-rust, not seam-pressure.
- Not Loamheave: no herd drift behavior and no large-seam roaming.
- Not Snagheap: not deadfall, not passive collapse, and not mindless.

Food web:
- The residue patches are a food source for mirkmoss and scent-lines for needleknot.
- It pressures same-path ambushes where fangfern will now attack or withdraw based on shell openings.
- Guardwale treats active cloudslick blooms as sacred nodes and stands watch until the pod cycle ends.

Validation notes:
- This is the one creature with the batch’s `corpse-seeds-next` ecological wrap.
- High CR paired with an unmistakable artillery action set and strong narrative beat.
- One artifact behavior only; no duplicate residue or impossible resets.