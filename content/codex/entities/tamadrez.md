---
id: "3337"
name: "Tamadrez"
entityType: region
blurb: "A divided island country: creole harbor villages in the north that buy their freedom from Gorath, and a southern coast where Gorath takes Drasnian slaves."
banner: https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/3337/banner.webp
coordinates: [202, 351]
zoomLevel: 2
tags: ["state", "nation", "shacklands"]
sources: ["all_sections_formatted/Rimihuica.md#L7229"]
relations:
  - { rel: spatial, kind: within, target: "3275" }
  - { rel: polity, kind: tributaryOf, target: "3178", note: "slave-supply levy, paid by the nominally independent north" }
review:
  aiWritten: false
  action: keep
  notes: "Wave-6 political body authored (W7). Covers the whole island of Pesalolo: a free creole north, and a southern coast held by Gorath. The north is tributary to Gorath via slave-supply levy + the navigation-fee bribe economy; resistance that waits for a succession opening. No capital pin (loose village collection)."
---
Tamadrez is one country in two parts, and together they cover the island of Pesalolo. The Freedom Mountains run the length of it and divide the north from the south. Along the southern shore is the Slaver's Coast, which Gorath has controlled for three centuries. Its ships call from port to port there and carry Drasnian dwarves away to the markets of Azantir, thousands of them every year.

The north is free on paper. In practice it is the part of the country Gorath decided was not worth the cost of conquering. There is no king and no capital, only a string of harbor villages along the northern shore: Pelaka, Huka, Bakau, and a dozen smaller, each run by its own headman and represented to the empire by a Harbor-Reeve who answers for the tribute. The villages share a coast, a creole tongue three centuries in the making, and a common understanding of what their freedom is actually worth.

It is worth exactly what they pay for it, and they pay constantly. Gorath does not garrison the north because it does not need to. The mountains wall it off, Agtakkeri's dragon-haunted waters wall off the sea approaches, and the only thing the empire wants from the north it can extract without ever stationing a legion there. The north's whole political life is the management of that extraction.

#### The price of not being conquered

The north pays Gorath a tribute, and part of the tribute is people. The headmen are handed a levy each season, a count of bodies the north must produce for the ships, and they fill it the way such things are always filled: with debtors, with the convicted, with the surplus poor, with whoever a village can least afford to defend. It is smaller than the mass extraction of Drasnian dwarves on the southern coast, and it is the more corrosive for being self-inflicted. The Slaver's Coast is robbed. The north sells.

> The levy comes due at Pelaka the week after the long tides. The reeve's clerk reads the count from a slate, and the headmen who are short stand at the back and do not meet each other's eyes. No one has ever rioted on a levy day. Everyone has done the arithmetic that says it is better the man beside you than the man in your own house.

The rest of the tribute is service. The northern harbors provision the slaver fleet without ever seeing it, because Agtakkeri keeps Gorathi ships out of northern waters. Porters carry their rope and salt fish over the passes to the ports of the Slaver's Coast. The villagers ask no questions about the cargo loaded there. This is the bargain that keeps the legions out: be useful enough to be worth more standing than razed, and poor enough that razing earns nothing.

#### The navigation-fee economy

The thing that actually runs the north is graft, and the graft has a name. The navigation fee is a payment a village makes so that the Slavewatch patrols will be elsewhere on a chosen week. It is collected on the northern end by the Harbor-Reeve of Pelaka, Kishuntar, who carries it down through the passes to the fortress and into the ledger of Helmo, Tribune Volso's broker. This is one mechanism with two ends, not two arrangements. What Slavewatch books as a comfort-fund donation is what a northern headman books as the cost of a quiet week. Beneath it sits a whole economy of smaller bribes, festival gifts to garrison sergeants, and brokered debts, kept turning by creole middlemen like Tamboxal who know everyone's accounts and settle them without anyone going to law.

The fee began as a smuggler's tool, a way to move untaxed fish and contraband past the patrols. It still does that. It also, in a fact known to almost no one, moves escaped slaves: the same patrol-blind window a village buys for its contraband will pass a column of fleeing Drasnians just as well, and the man who sets the windows has quietly made the empire's own bribe-channel the safest road off the island. The collaborator the north most despises is the reason the escape network works at all. That contradiction is not resolved anywhere; it simply sits under the coast's whole economy, paying for itself either way.

#### Not looking south

The defining habit of the Tamadrezan north is the refusal to look south. A people who provision a slave trade and fill a body-levy to stay free do not survive on it morally; they survive on it by not examining it. The creole culture of the harbors prizes the near and the small: your boat, your debts, your village's count. The larger horror across the mountains is treated as weather, a fixed condition you neither caused nor can change. Outsiders read this as cowardice or complicity, and it is both, and it is also three centuries of a people learning that the ones who looked south and acted on what they saw are not around to give advice.

#### The resistance that waits

There is resistance, and its leaders know better than to spend it. Ixchanil holds the north's scattered cells folded shut, waiting for one opening: a Gorathi succession crisis, the moment an emperor falls and the legions on Pesalolo turn inward to fight over the throne. The plan is coordinated across the mountains with Torven Vorekan, who organizes the enslaved Drasnians of the Slaver's Coast, so that when the rising comes it comes on both coasts at once. It is funded from outside. A Trømgar agent named Sigvar Dnyhak works the northern harbors under a trader's cover, moving the Warcouncil of Levke's gold into hands that will need it the day the watching stops. And the sea itself has become an asset: smuggler-captains like Achtomo carry the freed north through Agtakkeri's waters, the one stretch of coast no imperial hull dares follow them into.

None of it has moved yet. The opening has not come, the gold accumulates, the cells stay shut, and the levy comes due every season on schedule. The north is a held breath, and the question is only whether it is released on purpose or knocked loose by accident.

<!-- author-notes -->
Wave-6 W7 rewrite. entityType kept as region (per authoring-plan §1 row). Old blurb was a stale cross-ref to a nonexistent "Tamadrez (state)" entity — replaced with a real one-liner. review.aiWritten flipped true→false (now human-authored).

EDGE AUTHORED: tamadrez (3337) → polity/tributaryOf → 3178 (gorath, existing), note "slave-supply levy, paid by the nominally independent north".

§4 BACKLINK ADDED (this file): named Sigvar — the Trømgar agent moving the Warcouncil of Levke's gold — in §The resistance that waits. Originating reference is W6b's person-sigvar-dnyhak. grep "\bSigvar\b" = zero hits at author time (W6b lands it).

Coined Tamadrezan names referenced/created: Kishuntar, Tamboxal, Ixchanil, Achtomo — all PROVISIONAL, all zero-hit grep-clean. Existing towns referenced by name (not coined, not edited): Nadang (manual-mphem9k4-osaxc), Embok (manual-mphe45uj-12xw4), Pelaka (manual-mphdwy3e-jc5a0) — all within 3337.

Canon matched: pesalolo.md (north/south split, Freedom Mountains spine, Drasnian dwarves = the enslaved southern population), slavewatch.md:33 (navigation-fee mechanism, Helmo/Volso), creature-agtakkeri.md (northern sea death-zone). The Tamadrezan body-levy is authored as a SMALLER, self-inflicted stream distinct from the mass Drasnian extraction in the south — does not contradict "Drasnian dwarves are the enslaved population".

No capital pin (loose village collection — no capitalOf, consistent with prior review note).

- The levy and the navigation fee are collected at Pelaka, and the harbor villages named are Pelaka, Huka and Bakau, all painted on the northern coast. The page used to name Nadang, which is inland south of the mountains, and Embok, which is upriver.
- The north supplies the slave fleet overland, through the passes. The page used to have the fleet provisioned and repaired in the northern harbors, which the dragon closes to it.
- Tamadrez (3337) is one country covering the whole island of Pesalolo, with a free creole north and the Slaver's Coast in the south under Gorath. This is Silas's ruling, from his old notes and the painted map. On this page "the north" means the free harbor villages. The Slaver's Coast (3305) and the Freedom Mountains (3276) are inside the country, so they are `within` it and it has no `borders` edge to them. The page used to define Tamadrez as the northern half only. Do not cut it back to the northern half.
