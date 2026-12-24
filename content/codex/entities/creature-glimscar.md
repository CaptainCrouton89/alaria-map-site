---
id: "creature-glimscar"
name: "Glimscar"
entityType: creature
blurb: "A black-shelled beast born where a miracle granted too much sunlight and fused rock to glass; it hoards daylight inside its shell and blinds attackers with it when struck."
tags: ["creature", "light", "mountain", "daemon-spawned"]
weight: standard
atmosphere: dangerous
role: skirmisher
statblocks:
  - { id: glimscar-dnd5e-standard, system: dnd5e, label: "Standard", cr: 3 }
relations:
  - { rel: origin, kind: createdBy, target: "daemon-aurigeum", note: "woke in the glass-scar where an over-granted miracle of decanted sunlight burst a distribution vault" }
  - { rel: culture, kind: originatedIn, target: "53", note: "haunts the failed Aureum sun-works of the Blood Mountains" }
review:
  aiWritten: false
  action: keep
---
A glimscar is a fast, low-slung predator with a shell of black glass and a store of captured daylight inside it. It lives in the wrecked sun-works of the Aureum, the dwarves who once piped sunlight a mile underground through chains of mirrors. The Aureum swore to keep that light moving and never to hoard it. A glimscar hoards it. It forms where a large amount of their light spilled in a dead vault with nobody left to tend it, and it fights to keep every bit it has.

### Where they wake

Aurigeum, the daemon the Aureum worship, holds the captured sun in trust. His miracles are normally slow and measured, with the light drawn off as a liquid and passed down the mirror-chain on a schedule. Glimscars come from the times he gave too much at once.

This happened in halls that were about to fall. Creatures from the deep had broken in, or the chain was failing and the dark was already coming up the shafts, and a glass-tender prayed for more light than the vessels could hold. Sometimes Aurigeum granted it. The light burst the distribution vault and fused the surrounding rock into a scar of black glass. With no chain left to carry it and no tender left to name the mirrors, which is what lets them hold his light, it pooled in the scar. In time the pool drew together into a body with an appetite.

Most glimscars live in the Blood Mountains, in the Aureum country that Chimea overran. Most of the old sun-works there went dark when their light ran out, but a few burst this way.

### The light it keeps

The glimscar's body is Aureum light, still bound by their oath, shut inside a shell of cooled black glass. The shell works like a lantern with its slide closed. No light leaks out, so the creature casts an ordinary shadow and can lie unlit in a crack in the scar where a party may walk straight past it. It lets light out only to attack or to escape.

It also takes light in. A glimscar can drink the lamplight and torchlight around it, and a gallery that has grown darker than its lamps should allow may have one nearby.

### How it fights

A glimscar runs across broken glass faster than a creature its size should be able to. A seam of stored daylight runs along the striking edge of each limb, so its blows cut and burn together.

It does not like to spend its light. When it is cornered, or hit hard enough to crack the shell, it lets some go in a soundless flash that blinds everything close to it. While its attackers are blinking, it darts away behind a fold of glass.

Several glimscars together are worse. As they close in they drink the light out of the air between them, and the ground around the party goes dark. The next bright thing the party sees is the flash.

### Hooks

*The Last Lamp's neighbor.* The Aureum resistance called the Last Lamp holds Candelum, a hidden hall in the Blood Mountains. Its sealed tank of century-old sunlight is the only live light left in the range, and the defenders ration it one measure at a time. A glimscar has been drawn to it and has settled in the dark works one gallery over. It has not broken into the hall. It is waiting for the light. The defenders could feed it from their ration or try to kill it, and they cannot tell which would cost fewer lives. They also fear that the flash when it dies will crack the glass that holds their reserve.

*The buyer of dark.* The Nydor broke away from the Aureum because they believe captured light is meant to be withheld, and they run their slave camps in artificial darkness. The Aureum call this the dead-sun heresy. A Nydor agent has worked out what a glimscar is and wants one taken alive. The agent's masters would pay to study how a beast can drink the light out of a room, keep it, and give nothing back. The agent is hiring people to cage it, and the difficulty is that it lets off a blinding flash when it is frightened.

*The shadow that came back.* A surveyor charting the overrun Aureum works mapped one lamp-lit gallery as safe. In the weeks since, it has gone dark. The air in it swallows torchlight faster than a torch can give it, and he will not go back in. A glimscar has woken in the scar below and is climbing toward the last warmth in the works, darkening the passages ahead of it as it comes.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / SLOT — the miracle-scar fauna: CR 3, role skirmisher, standard weight, the EMPTY daemon-spawned niche. Born where a GRANTED MIRACLE burned the land (an over-granted flood of decanted sunlight fused rock to a black glass scar), it lives in the scar and embodies Aurigeum's domain — CAPTURED, oath-bound, hoarded light — in animal form. NO death-residue (per the wave brief and the §5 default-skip): a killed glimscar's vented flash is a combat effect, not a findable remnant; the body is cooled glass and spent.

DAEMON-AS-MAKER (createdBy daemon-aurigeum), NOT lineage. Aurigeum's domain (daemon-aurigeum.md, race-dwarf-aureum.md): captured sunlight, oath-bound light, the VESSEL the sun is sworn into; the Aureum vow is "carry the light, never hoard it"; decanted liquid sunlight is physically real ("a broken vial is a broken vow"); the Nydor heresy reads the captured part as the POINT (withhold light, make dark, break people). The glimscar literalizes the heresy: it HOARDS the light and makes darkness, the vow walking inverted. Daemon-as-maker via createdBy is in-scope; no daemon-lineage (the glimscar does not breed or descend; it wakes from pooled spilled light — a made thing, not a daemon child; substrate/knowledge/worship gates untouched).

CANON-EXTENSION LOGGED (minor, coherent — flagged per the anti-slop bar). race-dwarf-aureum.md establishes vault FAILURE as light going DARK (the sun's band slid off the intake crossings, so nothing fed the chain), not as a burning discharge. I extend ONE step: a vault failing while still holding its decanted reserve can vent that stored light catastrophically and fuse rock to glass — coherent with the established facts that decanted light is a physical substance held in glass and that "a broken vial is a broken vow" (a spill is canon; I scale the spill to a vault). Candelum is the inverse precedent already in canon: a sealed distribution hall whose stored reserve is intact and being spent slowly. I assert no new cosmology, no fifth magic source, and nothing about Bryn or Kunus. NO CONFLICT with the locked invariants; this is an extension of one place-fact, not a contradiction.

DEDUP / "WHAT IT IS NOT" (REQUIRED — a near-neighbor exists). creature-sunscald.md is a CR 6 element-NATIVE Kunus light-elemental at the Temple of Bryn: it IS light, throws no shadow, cannot dim or hide, leaves NOTHING on death, edge = cosmology/attunedTo magic-light. The glimscar is stated in-body, by name, on the exact axis of difference: MADE (daemon miracle) vs NATIVE (wild seam); a shelled hunter that CONTAINS light vs light that hunts; casts a shadow and hides unlit vs shadowless and cannot hide; HOARDS/withholds light (drinks it, makes dark) vs cannot stop radiating; edge = origin/createdBy daemon-aurigeum vs attunedTo magic-light; Blood Mountains Aureum works vs Sandreach Bryn-scar; CR 3 skirmisher vs CR 6 artillery. Also distinct from creature-glasswake (salt-flat ooze) and creature-findra-the-glassy-eyed (a Force dragon). No collision.

WHY HERE — culture/originatedIn → "53" (Blood Mountains, verified): the range holds the failed Aureum sun-works, the occupied country Chimea took a century ago, and Candelum / the Last Lamp (race-dwarf-aureum.md). The hooks use the Last Lamp (rationed sealed light) and the Nydor (dead-sun heresy) as the live levers, both straight from canon.

EDGES (two, one direction each; reverses compute): origin/createdBy → daemon-aurigeum (verified). culture/originatedIn → "53" Blood Mountains (verified). Reverses NOT authored. Prose names Aureum/Aurigeum/Nydor/Candelum/Kunus/sunscald for readability and auto-link; no second cosmological edge (createdBy carries the daemon tie).

STATBLOCK — glimscar-dnd5e-standard, CR 3, skirmisher. SRD analog: a fast Medium elemental/mephit-scale skirmisher reflavored to captured-light. Hand-checked: dex17→+3, con14→+2, F=+2·7=14 ✓, hp avg 7·4.5+14=45.5≈45 ✓, dex save +5 (3+PB2), perception +3 (wis1+PB2), stealth +5 (dex3+PB2), pp 13=10+3 ✓, Searing Lash +5 (dex3+PB2), Glare Burst DC 13 = 8+PB2+dex3 ✓. Hoarded Light is the dedup mechanic made literal (drinks ambient light → darkness; casts a shadow; can lie unlit). statlint --strict clean.

NAME — "Glimscar" = glim (archaic cant for a held light / lantern) + the glass scar it wakes in. grep-collision-checked clean; no reserved naming head; deliberately avoids the "sun-/glass-/glare-" name-cluster already carrying sunkite, sunscald, and glasswake, and avoids the reserved "-bound" Light-bound coinage. No scholar attribution.
