---
id: "creature-ichorlick"
name: "Ichorlick"
entityType: creature
blurb: "A blind, pale cave grazer that licks the dried titan-blood pooled as red dirt in the deep caverns, carrying a faint resonance that makes its flesh worth more to a ritualist than to anyone hungry."
tags: ["creature", "subterranean", "grazer", "prey", "minion"]
weight: footnote
atmosphere: nature
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-titan-blood-bones", note: "grazes the dried titan-blood that pools as red dirt where the corpses came to rest; carries its Aurus/Nydus resonance as a low-grade taint" }
role: minion
statblocks:
  - { id: ichorlick-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.5 }
review:
  aiWritten: false
  action: keep
---
An ichorlick is a blind, pale, slow-moving grazer of the deep caverns that lives by licking the dried titan-blood the dark keeps. Titan blood does not stay liquid; it has long since dried to a dark red dust like dirt, pooled thickest in the caverns where the great corpses came to rest, and the ichorlick crops it the way a surface beast crops a salt-lick, sweeping the red seeps with a blunt rasping tongue and the mineral crust around them with the rest. It is the bottom of the deep food web. Underbears dig droves of them out, cirthikin take the strays, and a slerp will close on a sick one — they are the protein half the sunless predators run on, and they go in skittish scattering herds because everything down there eats them. The catch in the eating is the only reason a person notices them: the titan-blood taint settles in their flesh and rings faintly in harmony with soul and shadow, so ichorlick meat is no use to a hungry traveler and oddly valuable to anyone working a ritual that leans on titan blood, which is why deep-delvers who would not bother hunting vermin will sometimes haul a carcass back up for a buyer who does not want to eat it at all.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / CONCEPT. CR0.5 grazer minion, footnote weight — a base-of-the-food-web prey beast for the subterranean cluster (the world lacks the bottom of the curve). A blind pale cave grazer that licks dried titan-blood deposits. Live (small) GM lever: its titan-blood-tainted flesh is worthless as food but valuable to a ritualist — a cheap deep-cave commodity with a buyer, and a reason a party might be hauling carcasses (or be hired to). Role minion (skittish scattering herd; barely fights).

REASON IT EXISTS HERE / CANON. Edge attunedTo magic-titan-blood-bones. Consumed from magic-titan-blood-bones.md: titan blood "has long since dried into a dark red substance resembling dirt or powder... sometimes concentrated in caverns where the corpses came to rest"; titan materials "vibrate in harmony with the sources of soul and shadow" (Aurus/Nydus) and are the only materials that hold Deoric charge durably; they are among the rarest/most valuable substances on Alaria. The ichorlick grazes the dried red-dirt deposits (pure canon mechanism, no invention) and carries the Aurus/Nydus resonance as a low-grade taint — hence its flesh's ritual value and food-worthlessness. The "reason it exists HERE" is the cosmological/material condition (deep caverns where titan corpses fell), not a single pinned place.

DEDUP / NICHE. Grazer niche per the dedup scan is OPEN for cave/titan-blood (existing grazers: cisternback = desert water, sodkin = savanna colony, sunkite = astral — none cave). No collision. No "what it is NOT" needed (footnote weight, clear niche).

FOOD-WEB CROSS-LINKS (the required obligation — a footnote prey beast's whole job is to feed the existing apexes). Universal prey: underbears, cirthikin, slerp, ratlins all eat it; it is the protein base of the sunless web. Grazes the titan-blood seeps + (logged, not all in body) cave fungus like wickbloom and underloam's farmed rot. Ties to the titan-blood substrate shared with stone-titans / undermaul / faultback (deep tainted seeps). The glintmason and coilshale of this batch also predate the small/sick ones. Named in body without restating their lore.

BEAT: none. NO residue section (forbidden on footnote; an ordinary carcass — except that the carcass itself is the commodity, stated in one clause, not a section). NO "not undead" line. NO hooks (footnote weight — 2-4 tight sentences, no headers, per the length-follows-weight rule; deliberately the most minimal silhouette in the batch for the read-five-in-a-row gate).

EDGE (one direction; reverse computes): cosmology/attunedTo -> magic-titan-blood-bones — verified resolves (magic). Prose names Aurus/Nydus (soul/shadow) / underbears / cirthikin / slerp for readability; no edges to those.

NAME. "Ichorlick" — ichor (the mythic/titan blood it licks) + -lick (a salt-lick grazer; what it does). Head -lick is unique in the corpus as a creature head (grep-clean, 0 exact hits), distinct from the batch's other heads (-wright/-grike/-mason/-shale), not reserved, not -jack/-hound. Slug creature-ichorlick grep-clean.

VOICE/STAT. No boldface; straight quotes; definitional opening; burstiness (short declaratives against one long winding sentence); no rule-of-three; no AI-vocab; one em-dash max per sentence. Statblock ichorlick-dnd5e-standard.yaml, CR0.5, PB +2: no saves; skill perception +2 (0+2); HP 22 = 4d8+4 (avg 18+4, flat 1·4=4); passivePerception 12 = 10+2. SRD analog: a CR1/2 herd-beast (giant-goat/deer-ish) chassis reflavored to a blind cave salt-licker + the ichor-taint and skittish-herd traits.
