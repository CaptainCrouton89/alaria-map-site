---
id: "creature-brinegrub"
name: "Brinegrub"
entityType: creature
blurb: "A salt-pale parasite that breeds in a blood-altar's sump and drinks the offered life before it ever reaches the daemon above."
tags: ["creature", "desert", "parasite", "daemon-spawned"]
weight: footnote
atmosphere: cursed
role: minion
statblocks:
  - { id: brinegrub-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
relations:
  - { rel: origin, kind: createdBy, target: "daemon-kuzvarakt", note: "made to clean the spent blood of the salt-camp sacrifices; cannot tell waste from consecrated tithe, so it skims the offering" }
  - { rel: culture, kind: originatedIn, target: "3700", note: "breeds in the altar-sumps of the Kuzagt camps across the Salt Flats" }
review:
  aiWritten: false
  action: keep
---
A brinegrub is a finger-long parasite, the dirty white of old salt-crust, that lives in the blood-channel of a working altar and drinks the offering before the god it was meant for can. Kuzvarakt made the first of them to scour the spent blood out of the Kuzagt sacrifice-sumps, a tidy thing that kept the salt-camp altars clean — but a grub fat in a sump cannot tell the blood that has already paid from the blood still being offered, and where it breeds, the tithe stops climbing. The overseers go on cutting throats on schedule and the miracles come weak or not at all, and nobody thinks to look in the drain.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / SLOT — the tithe-leech: a footnote-weight (CR 1, role minion) prayer-economy PARASITE, the EMPTY daemon-spawned niche. Kept to a 2-sentence body with no headers and NO death-residue, per the footnote rule and the wave brief. The single GM lever is the failing cult: a blood-altar congregation whose granted miracles have gone weak or silent and who cannot find the cause, because the cause is in the altar's own drain skimming the offering. That is "a cult whose miracles keep failing and no one knows why" rendered as a creature, exactly the slot.

DAEMON-AS-MAKER (createdBy daemon-kuzvarakt), NOT lineage. Kuzvarakt's domain is salt, the chain, and the broken human; his worship runs on blood-rites (Kuzagt drink fermented captive blood, the camp altars are his working temple — daemon-kuzvarakt.md, race-elf-kuzagt.md, bonnetaz.md). The irony is load-bearing and the anti-convergence choice: the daemon of the CHAIN made the thing that BREAKS the chain of prayer — he made it as a janitor of the sumps and it became a leak in his own tithe. A daemon as MAKER via createdBy is in-scope; NO daemon-lineage/reproduction is invoked (the grub is an animal-tier parasite that breeds on its own, not a daemon descendant; substrate/knowledge/worship gates untouched). It steals the LIFE-TITHE (the life-cost the offering carries up to Celestia per daemon-economics), not a soul/shadow/spirit strand — no death-cosmology claim, no Celestia-return claim.

WHY HERE — anchored to the Salt Flats (id 3700, verified; within Luquihn within Sandreach) and the Kuzagt camp-altars of Bonnetaz. The grub is a salt-flat thing: salt-pale, lives in brine-and-blood sump-runnels. Cross-references the existing Salt-Flats fauna (creature-glasswake, the salt-glass ooze) only by shared biome, not by concept — glasswake is a heat/water-leech mirage-ooze of the open pan; the brinegrub is an altar parasite of the camps. No collision.

EDGES (two, one direction each; reverses compute): origin/createdBy → daemon-kuzvarakt (verified). culture/originatedIn → "3700" Salt Flats (verified). Reverses NOT authored. No worships edge authored (that belongs downstream on the worshipper). No scholar attribution.

STATBLOCK — brinegrub-dnd5e-standard, CR 1, minion. SRD analog: a small attaching parasite (stirge/giant-leech register) reflavored. Tithe-Siphon is the lore mechanic stated as a GM-facing trait (the offering is diverted into the grub; divination shows only that the offering was made and never arrived). Hand-checked: dex14→+2, con13→+1, F=+1·6=6 ✓, hp avg 6·3.5+6=27 ✓, stealth +4 (dex2+PB2), pp 10=10+wis0, attack +4 (dex2+PB2). statlint --strict clean.

NAME — "Brinegrub" = brine (the salt-and-blood sump it breeds in) + grub, a plain English compound in house register (cf. Cinderbound, Glasswake). grep-collision-checked clean; no reserved naming head.
