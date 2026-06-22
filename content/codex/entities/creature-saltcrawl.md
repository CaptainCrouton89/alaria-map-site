---
id: "creature-saltcrawl"
name: "Saltcrawl"
entityType: creature
blurb: "A pallid cave-floor scavenger that eats salted carrion and void-flakes, cleaning barrow mouths before larger things notice the meal."
tags: ["creature", "cave", "scavenger", "void", "salt"]
weight: footnote
atmosphere: cursed
relations:
  - { rel: culture, kind: originatedIn, target: "3816", note: "breeds along the fast-edge cracks of the Salt Tomb and spreads through other salt-lined barrow mouths as carrion is hauled between sites" }
role: minion
statblocks:
  - { id: saltcrawl-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
A saltcrawl is a cave-floor scavenger built for burial salt and bad meat. Its pale plates rasp dried flesh from the Salt Tomb's outer cracks, then take the road in packs when Gravescuttle swarms open a barrow or a Barrowgrind leaves a seam full of ground bone; Hushchitin eat them by the dozen, and old delvers use a saltcrawl trail as proof that something larger has already fed. *The clean floor.* A breached crypt near Deadman's Lake has no smell, no flies, and no bodies left to count, only hundreds of tiny salt-pitted tracks leading into a fresh crack where the Seamcreep's quiet begins.

<!-- author-notes -->
GM answers:
- The clean-floor mystery is mundane ecology plus the Salt Tomb's edge: saltcrawls stripped the corpses and carried the soft remains into cracks, which hides the breach's body count. The fresh crack leads toward Seamcreep growth, giving the GM a next-room lever.
- Canon proof: Salt Tomb id 3816 is a salt-block burial structure under a localized Izzus stall; I only use its outer/edge cracks and salt material, not the sealed core or a new time mechanic. Void-flakes are tiny Nilus-scoured mineral scraps from other barrow mouths, not a void plane claim.
- Dedup / what it is NOT: creature-hollowbrine is a cold abyssal ooze that fills underwater cavities and drains warmth. Saltcrawl is a dry-to-damp cave-floor scavenger, an animal pack, and a carrion cleaner. creature-seamslake is an acid film inside stone seams; Saltcrawl walks the floor and eats leftovers. creature-void-walker is native Nilus absence; Saltcrawl is living fauna that can digest void-scoured salt without unmaking anything.
- Food web: Saltcrawl scavenges after Gravescuttle (creature-gravescuttle), Hushchitin (creature-hushchitin), and Barrowgrind (creature-barrowgrind); Hushchitin preys on Saltcrawl. Existing-fauna references by id: distinct from creature-hollowbrine, creature-seamslake, creature-void-walker.
- Edge: culture/originatedIn -> 3816 (Salt Tomb), verified in wave13-canon-ids.md. One direction only.
- Name/head: Saltcrawl uses locked head -crawl from Batch E. Grep of creature name lines found no existing -crawl head use; slug and stat id collision checks were clean.
- Beat/weight: CR1 footnote minion; no death-residue section; no banned resolution beat.
