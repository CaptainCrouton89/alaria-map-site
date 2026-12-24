---
id: "faction-first-brotherhood"
name: "First Brotherhood"
entityType: faction
blurb: "Ancient dwarven coalition, now a dues-collecting union. Only three city-states may lead it, though its two patron gods live mostly on other dwarves' prayers."
tags: ["faction", "dwarves", "union"]
sources:
  - "nations_and_powers/factions/First Brotherhood.md"
review:
  aiWritten: false
  action: keep
relations:
  - { rel: culture, kind: worships, target: "daemon-krondeum" }
  - { rel: culture, kind: worships, target: "daemon-gromnuul" }
---
The First Brotherhood began as an oath the first dwarves swore to one another, and it grew into the institution that still carries the name. It is older than the two gods it now worships. The world was far more dangerous then, and a dwarf who could count only on his own clan was unlikely to survive. Dwarves who left a clan-hall to found their own settlement stayed sworn to the Brotherhood. They owed their help to dwarves everywhere, and they were expected to keep the dwarven way of life. The bond lasted through the Long Winter and the slow recovery afterward, when the clan-halls came back together one by one. It is the reason there is a single word that means all dwarves at once.

Today the Brotherhood works more like a world union of dwarves. It speaks in favor of dwarves in general and collects membership dues from clan-halls across Alaria, and it sometimes spends those dues on its own interests at the members' expense. The oath is still recited, but fewer and fewer of the dwarves who recite it would accept a real cost to keep it.

Only citizens of Üod, Blvnird, and Melaia may hold a leading seat in the Brotherhood's councils. These three sister-cities are dwarven city-states in the Eronia Range. Dwarves from anywhere else on Alaria can pay into the union, but they can never lead it.

### The two patrons

The Brotherhood has two patron gods, both of them daemons. Krondeum is the patron of finished work. When a smith completes a piece, he carries it to the clan-hall fire and names aloud the next person who will hold it. Speaking that name is the prayer. Grømnuul is the patron of ancestry. His fire burns at the long table in the center of the hall, where the clan recites the roll of its dead on the night the year turns.

Daemons live on prayer, so two gods who want the same prayers become rivals. Krondeum and Grømnuul get along because one is prayed to over a dwarf's work and the other over a dwarf's family line. A smith who keeps both rites feeds them both.

The same arrangement leaves room for a clan to keep a patron of its own. The Uline, who live and mine underground, pray to their patron Krunites when a pick first strikes a new vein. When the iron from that vein has been hammered into a bar, they pray to Krondeum. Each god has his own moment in the work, and neither loses worship to the other.

A daemon who is no longer prayed to is forgotten, and a forgotten daemon dies. Krondeum and Grømnuul are kept alive by every clan-hall on Alaria that still presents its finished work and recites its dead. Most of those halls belong to the diaspora, the clans scattered across the world, who outnumber the people of the three cities many times over. The Drasnian are the largest of them. The Brotherhood's gods therefore depend mostly on dwarves who are barred from leading it.

### The dues and the prayers

The diaspora clans have resented the leadership rule for a long time, and until recently they only complained. Now they are discussing what they could withhold.

The three cities answer that someone has to keep the institution running. The dues pay for rites, embassies, and records that no single scattered clan could maintain alone. If the leadership were opened to everyone, they argue, a hundred clans would pull in a hundred directions and the Brotherhood would fall apart. They have governed it for a very long time and do not believe it would survive the change.

The clans could stop paying, which would cost the cities money. They could also stop holding the Brotherhood's rites and pray at home, each hall to its own clan-patron. The Uline already have Krunites to turn to. No law forbids this, but every clan that did it would take its prayers away from Krondeum and Grømnuul. If enough clans left, both gods would die.

The cities would lose more than their gods. They claim to speak for all dwarves because all dwarves worship these two patrons, and that claim would die with them. If the cities open the leadership, they give up the monopoly that is their only real power. If they keep it, they may cause the deaths of their own patrons. They will not admit this problem aloud.

Nobody has forced the choice yet. Most of the dues are still paid, and most halls still recite their rolls. But the diaspora clans have worked out how much the cities need their prayers, and the cities know it.

<!-- author-notes -->
- Rebuilt from an 18-line stub; typos fixed ("Brotherood"→"Brotherhood", "everone"→"everyone" — the latter rephrased out). All stub facts kept: first dwarves' sworn coalition; world once far more dangerous; even breakaway settlements stayed sworn; now nominal / "world union"; dues; not always in members' interest; only Üod/Blvnird/Melaia citizens may lead.
- GRØMNUUL vs KRUNITES RECONCILIATION (the flagged continuity item): the prior file authored worships → Krondeum + Grømnuul, while overview-deities.md pairs the First Brotherhood with Krondeum + KRUNITES. Resolved by reading the canonical daemon files: daemon-krondeum.md and daemon-gromnuul.md BOTH self-describe as "pan-dwarf ... patron of the First Brotherhood" — these are the institution's two patrons. daemon-krunites.md self-describes as the "Uline patron of the first ore from a new vein" — a single-CLAN patron, not pan-dwarf. The overview-deities Krondeum+Krunites line is the smith's-craft cartel EXAMPLE (first ore → finished thing, sequential non-overlap), not a claim that Krunites is the Brotherhood's institutional patron. OUTCOME: keep both worships edges (Krondeum + Grømnuul) as the Brotherhood's patrons; Krunites is referenced in prose as the Uline clan-patron and the first-ore half of the Krondeum/Krunites cartel — honoring overview-deities without making Krunites a pan-dwarf patron or authoring a (canon-wrong) faction-level worships → Krunites edge.
- LIVE LEVER (faction-rule unresolved question, staged section "The dues and the prayers"): three city-states monopolize leadership; the diaspora (Drasnian-heavy) supplies most of the prayer that keeps Krondeum and Grømnuul alive. Diaspora threat = a worship-schism (let the pan-dwarf rites lapse, retreat to clan-patrons as the Uline keep Krunites), which starves the two gods toward the remembrance-floor. Cities' bind: open leadership (dilute the monopoly) or hold it (risk their own patrons' death). Specific Alarian mechanic = daemon-economics (prayer = life-tithe; a forgotten daemon ends — world-systems-invariants Daemons row; daemon-economics.md). Reserve/HP figures kept out of player-facing prose per the "render as texture" instruction. Unresolved by design.
- Canon leaned on: daemon-krondeum.md, daemon-gromnuul.md, daemon-krunites.md (domains, cohorts, the cartel/non-overlap, the Uline two-rite sequence), u-od-4561.md (the three leadership city-states; tension with dwarves who "pay membership fees to a union they can never truly lead"; Eronia Range; Drasnian-inhabited), blvnird.md + melaia.md (the two sister-cities; ids 2649/2743), race-dwarf-drasnian.md (eldest/most-populous/dispersed diaspora). The three cities all sit within Westrim (id 2620; id 2455 is the Tarkhon Empire) — geography kept to a brief orienting clause per the non-geographic faction rule.
- EDGES: kept culture/worships → daemon-krondeum + daemon-gromnuul. No new polity edge authored — the diaspora is not an authored faction (no target), and Üod's tributary tie to Tarkhon is the city's relationship, not the whole Brotherhood's, so not asserted here. No mechanics block (faction rule).
