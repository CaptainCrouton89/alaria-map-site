---
id: "creature-festerfrill"
name: "Festerfrill"
entityType: creature
blurb: "A gilled bloom that fruits on the living, firing barbed spores into warm flesh so the infected walk off carrying the next crop inside them."
tags: ["creature", "fungal", "swamp", "parasite", "artillery"]
weight: standard
atmosphere: cursed
relations:
  - { rel: culture, kind: originatedIn, target: "343", note: "blooms along the slow Snakemarsh channels, where wading game and the marsh-dwellers' boats bring warm hosts within spore-range" }
role: artillery
statblocks:
  - { id: festerfrill-dnd5e-standard, system: dnd5e, label: "Standard", cr: 6 }
review:
  aiWritten: false
  action: keep
---
A festerfrill is a fungus that gave up waiting for things to die. Where its cousins crowd a corpse and break it down, the festerfrill grows on a channel-bank in a low fan of overlapping gills, dull red and weeping, and it fruits by firing into the living. When something warm wades within reach it cocks the whole bloom and looses a volley of barbed spores in a stinging cloud, and the spores that lodge in a wound or get drawn down a breath root at once, without waiting for the host to fall. Over the next days a fan of pale gills pushes up through the skin along the line of a cut, or fruits in the corners of the eyes and the soft of the mouth, and the host walks on for a while carrying the next generation in their flesh, shedding spores into every channel they cross until the fungus has bled them down to a corpse it can finally crowd.

### How it takes a host

The barbed spore is the whole trick. It is built to catch and to stay: a splinter of fungus with a hooked sheath that lodges in broken skin or in the wet lining of throat and lung, where it germinates faster than a body can wall it off. A clean shallow hit festers and slows a person. A lungful kills slower and spreads further, because an infected host who keeps moving is exactly what the festerfrill wants — a walking sower that carries its spores days of travel from the bank where the bloom sits, coughing the start of new festerfrills into ground the parent could never have reached. Caught early, the infection is survivable. The pale gills can be cut out of a fresh wound, and a clean draught of the right marsh-herb will kill what has rooted in the lung before it sets. Left a few days, it has fruited too deep to dig out, and then it runs its course, and the host becomes the corpse the bloom was always growing toward.

### Why the slow channels

A festerfrill needs warm bodies in reach and time to work them, so it blooms where the water is slow and animals and people have to pass close to the bank. The Snakemarsh channels suit it exactly: wading game comes down to the banks to drink, the few hundred people who live in the marsh pole their boats through the same narrow water for want of any other road, and the sluggish current keeps a host within spore-range long enough for the bloom to range it. A bank thick with the dull-red fans is a stretch the marsh-folk pole through fast and low, oars in tight, because to brush the gills or stir the cloud is to take the barbs, and to take the barbs in the wrong place is to carry the fungus home. The blooms have closed quiet stretches of the Snakemarsh to traffic for a season at a time. The danger is quieter than a death in the water: pass the bank and you find, days later, gills pushing up through a scratch you forgot you took.

### Hooks

*The slow cough.* A poled-boat trader came back from a Snakemarsh run with a cough he cannot shake and a red weep starting in the corner of one eye, and a marsh-herbwife has told him plainly he has days before the gills set too deep to cut, and that the draught that would kill it is brewed from a herb that grows only on the banks where the blooms are thickest. Someone has to go back to the worst of it to bring back the cure for the man who came from there.

*The closed channel.* The banks of one Snakemarsh channel have gone dull red and weeping for a hundred yards. An extended family of marsh-dwellers lives on tree platforms at the far end, and the channel was their only direct route to their fishing water. The long detour is costing them more food than they bring home, and the nearest family has not offered to help. Clearing the channel means burning the blooms off both banks from the water, in spore-range, in a craft that will not let a person stand back from the work.

<!-- author-notes -->
WHAT IT IS / NICHE. CR 6 artillery, biome swamp, niche PARASITE (per spec — niche is parasite, NOT fungal). The deliberately parasitic link of the decomposer chain: where the other four feast on the already-dead, the festerfrill manufactures fresh dead by infecting the living and letting them walk off and ripen. Artillery = ranged barbed-spore volley (the primary) + a lingering infection rider. Live lever: a contagion that closes a channel and a rescue-clock infection (cut/cure within days or it sets).

TWO-ARTILLERY DISAMBIGUATION (batch carries bogsmut + festerfrill). Bogsmut: sessile CR0.5 footnote, an involuntary burst when touched or struck that deals poison damage and briefly blinds and chokes, no lifecycle. Festerfrill: CR6, AIMS a ranged spore volley at chosen living hosts, lodges a germinating parasite, and spreads via walking carriers. Wholly different trigger, intent, range, and threat-shape.

BEAT none (the brief is explicit). CRITICAL DEDUP-FROM-OWN-LIFECYCLE: a parasite's natural arc ("host dies, new fungus fruits from corpse") would collide with cryptlichen's assigned beat iv (corpse-reseeds-the-next). I deliberately steered festerfrill OFF beat iv: its resolution is a CONTAGION-VECTOR / rescue-clock (the infected living host is a mobile SOWER spreading spores to new ground and new victims; the cure is cutting/drugging the infection in time), NOT "kill the bloom and its corpse seeds the next." The fungus does eventually crowd the corpse it made, but that is stated as the end of one host's arc, never framed as the creature's reproduction-on-death resolution. Distinct beat from cryptlichen.

FOOD WEB. The chain's recruiter: it converts the living into the bog-dead the rest of the chain (bogsmut → dampfelt → sallowstool → cryptlichen) then processes. Placed at Snakemarsh (343) rather than Plenjorn (993) to spread the batch's geography across the GREEN LIST swamp pins and exploit Snakemarsh's canonical slow channels (Sinkclay's home; co-resident, no conflict — Sinkclay reshapes mud and lures acoustically, festerfrill infects from the bank).

EDGE (one only, one direction; reverse computes): culture/originatedIn → "343" (Snakemarsh), verified swamp pin. Reverse NOT authored; prose names Snakemarsh / marsh-folk for auto-link.

CANON. Biological — a parasitic fungus (Ophiocordyceps/Massospora analogue: barbed germinating spores, infected hosts as mobile dispersers). No death-strand, daemon, or magic claim; deferred gates untouched. Animates nothing — the host walks under its own failing power while alive, then simply dies; no undeath, no disclaimer needed.

DEDUP. Distinct from pale-congregation (animates the DEAD as puppets; festerfrill never puppets — it infects the living and lets them die normally), bloatloam (vents a choking gas cloud — area denial, not an infecting parasite), bogsmut (passive non-infecting puffball). Name/slug grep-clean; head "-frill" 0 prior uses, 1 in batch.

RESIDUE none (no residue section — the host-corpse arc is in-line, not a death-residue lever). VOICE: definitional opener ("a fungus that gave up waiting for things to die"), straight quotes, no boldface, no rule-of-three, burstiness; section order (open → How it takes a host → Why the slow channels → Hooks) ordered to differ from sallowstool and cryptlichen. STATBLOCK festerfrill-dnd5e-standard, CR6, PB+3: HP 90 (12d8+36; flat 36 = conMod3·12); AC 13; saves con 6 (3+3) / wis 4 (1+3); perception 4 (wis1+PB3) → passive 14; Spore Spit ranged +4 (dex1+PB3); Spore Volley DC 14 (8+PB3+con3); Frond +3 (str0+PB3); blindsight 60; statlint --strict target 0w.
- Snakemarsh has only a few hundred people in scattered family groups (snakemarsh), so the closed channel now cuts off one family where it used to starve a village.
- The infection no longer deals damage every turn. It poisons the host at once, tests close contacts once a day, and from the end of the third day lowers the host's hit point maximum by 1d8 a day until a cure or death. An ordinary person with 4 hit points lives at least three days, so the trader can get home and be saved.
