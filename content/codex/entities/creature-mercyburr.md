---
id: "creature-mercyburr"
name: "Mercyburr"
entityType: creature
blurb: "A thumbnail-sized parasite of the Plenjorn reeds. The swamp's healing water closes its bite around it, so it keeps feeding while the host wastes away."
tags: ["creature", "parasite", "vermin", "swamp", "skirmisher"]
weight: minor
atmosphere: nature
role: skirmisher
statblocks:
  - { id: mercyburr-dnd5e-standard, system: dnd5e, label: "Standard", cr: 1 }
relations:
  - { rel: culture, kind: originatedIn, target: "993", note: "endemic to Plenjorn; it exploits the Grand Tolkarsus's mending of the LIVING — the wound it opens closes faster than the host can bleed, so the parasite is never starved off or flushed out" }
review:
  aiWritten: false
  action: keep
---
A mercyburr is a small parasite that lives in the reeds of Plenjorn Swamp. It looks like a burr, a knot of grey hooks the size of a thumbnail, and people pick it up the way they pick up a burr, by wading past the wrong stand of cane. It sets its hooks into a vein and begins to drink. In most country something that small would be a nuisance, because the wound would clot or the host would swat it off. In Plenjorn the swamp's healing water lets it go on feeding for as long as it stays attached.

### Why it keeps feeding

The Grand Tolkarsus runs through the swamp, and its water closes even the worst wounds. The orcs of Tarn guard it closely for that reason. A mercyburr's bite should seal over and push the parasite out within a day. In this water the flesh heals around the hooks as fast as they tear it, which seals the burr in. The host loses blood the whole time and is healed just enough to survive the loss, so nobody bleeds to death from a mercyburr here, and the feeding does not stop.

The same water feeds Plenjorn's other well-known horror. The Pale Congregation, a fungus that walks about in drowned corpses, needs the river to keep its dead hosts whole. A mercyburr needs the river to keep its host alive.

### The wasting

A person carrying a mercyburr does not look bitten. The river keeps closing the skin over the hooks, and all that shows is a small pale welt that never quite goes away. The host tires, loses weight and slowly turns grey. A healer's work does not last, because she finds no wound to close and the burr goes on draining the host after each treatment.

Marsh-orcs who have lost kin this way know what to look for. When someone starts to waste, they strip him and search his skin inch by inch until they find the welt.

### Getting it off in time

Once found, a mercyburr comes off with a firm pull or a knife slid under the hooks. The hard part is finding it soon enough. The host weakens for as long as it feeds, and if the burr is pulled early he recovers over the following days. After a certain point the damage is permanent. Pulling the burr then stops the decline, but rest will not bring back the strength he has lost.

Away from the healing water a mercyburr is an ordinary parasite. The bite closes normally and the host shrugs it off.

### Hooks

*The patient nobody can mend.* A Tarni healer at a shrine on the upper Tolkarsus has a man going grey under her hands. Her healing holds for a day and then he fails again, and she has begun to fear that the water itself has turned bad. The water is fine. He is carrying a mercyburr under a welt that her own healing keeps closing, and she has not thought to look for one. He has less time left than she knows.

*The reed-cutters' season.* A Glivornaxi work-party went to cut cane in a new stand of the swamp, and all of them have come back tired and greying. The elders blame the ground and talk of abandoning a stand the clan needs. The real trouble is that the stand is thick with mercyburrs this year. Someone has to strip and search a dozen proud warriors in time, and first has to persuade them to sit still for it.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. A parasite (role: skirmisher, CR 1) — the low-CR end of the Wave-2 barbell and a clean fill of the THIN vermin/parasite niche. Skirmisher kit: fast and slippery in water (Reed-Quick: bonus-action Disengage, swim 40), latches/detaches and repositions (Slip Free bonus action), advantage vs. a host it has hold of. Not a swarm (the CR 1/2 slot is the cave swarm) — a single small parasite.

THE LIVE LEVER + RESOLUTION BEAT. Beat = rescue-clock (iii), the ONE trackable beat in my batch of 5 (the other four resolve on none). The clock: Mending's Guest drains the host's hp MAXIMUM each day it stays attached in the healing water, and there is a point past which lost max-HP doesn't return on rest — so the play is FIND the painless, river-hidden burr and PULL it before the host wastes past recovery. The lever is gameable both ways: trivial to remove once found (DC 13 Strength), brutal to find (Painless Latch + the river closing the welt over it).

CANON INTEGRATION (verified against the brief + creature-pale-congregation):
- Plenjorn (993): the Grand Tolkarsus's water "cure even the most brutal wounds" and PRESERVES (does not resurrect). I extend the SAME single canon fact the Pale Congregation uses — but in the opposite direction: the Congregation exploits the water's preservation of the DEAD; the mercyburr exploits the water's mending of the LIVING (the wound seals faster than the host bleeds, so the parasite is never starved/flushed and the host can't die of it). This is the explicit "what it is NOT" contrast, drawn in-prose against exactly ONE named neighbor (the pale congregation), once — per the dedup rule. The two share a biome and a root cause (the healing river) and are food-web-adjacent but mechanically inverse.
- Glivornaxi ("Gray Orc" spear-guardians) and the Tarni (upper-Tolkarsus shrine-holders) are both honoured as in the Congregation entry: Glivornaxi work/guard the swamp proper, Tarni hold the headwater shrines. No claim about the War of the Marshes or the Yugurbas algae (not needed). NO necromancy/undeath/death-strand claim — the wasting is plainly biological (lost hp-max), not a soul/shadow/spirit effect.
- NOT attributed to person-vraxuni (the approval-gated Plenjorn-ecology scholar); hook quest-givers are unnamed.

NO RESIDUE SECTION (CR 1, minor) — forbidden on minor/footnote-tier per the rule, and the honest residue is "a dead thumbnail of hooks," not worth a section. The lever is the rescue-clock, not anything it leaves behind.

DEDUP: distinct from hushflukes (a SWARM of disease-flukes — different scope, no healing-water mechanic), from corpse cloud (scavenger swarm), and from the pale congregation (above). "Mercyburr" grep-clean across the corpus.

EDGE: culture/originatedIn → 993 (verified; same target the Pale Congregation uses, authored independently one-direction — duplication across two source entities is fine). Reverse computes at build.

NAMING-HEAD: "Mercyburr" — compound head -burr (mercy = the river's cruel mercy that keeps the host alive; burr = the clinging reed-parasite you pick up wading), used once, no repeat. Not -jack/-hound/-bound.

STATBLOCK: mercyburr-dnd5e-standard.yaml, CR 1, Tiny beast, PB +2. Statlint --strict: ok, 0 warnings.

Prose pass: the blurb said the host "can't die of" the burr, while the body mentions marsh-orcs who lost kin to it. Both now say only that the host does not bleed to death; the wasting can still kill. Mending's Guest in `mercyburr-dnd5e-standard.yaml` agrees with the rescue-clock note: hit point maximum lost in the first seven days returns after the burr is removed and the host finishes a long rest, and what is lost after the seventh day is permanent without *greater restoration* or similar magic.
