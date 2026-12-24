---
id: "faction-the-canyon-covenant"
name: "The Canyon Covenant"
entityType: faction
blurb: "The Gozi death-keepers of Zintacas, who remember how to send a bound demon home and mean to banish the one buried in Kazül."
weight: standard
atmosphere: sacred
tags: ["faction", "covenant", "death-keepers", "gozi", "goshwen", "zintacas"]
relations:
  - { rel: culture, kind: originatedIn, target: "race-gnome-goshwen", note: "the death-keepers of the Gozi, the Goshwen of canyon-country Zintacas; revere the death-order, never the demon" }
review:
  aiWritten: false
  action: keep
---
The Canyon Covenant is the death-keeping order of the Gozi, the Goshwen gnomes who hold the red-rock gorges of Zintacas. Its keepers memorize the sending, the spoken knowledge of how to return a bound shadow-native, or demon, to Malstaris, the plane where the shadows of the dead belong. Most Gozi live and die without anyone needing it. The keepers learn it anyway and pass it on.

A Kazüli dig in the deep Jahazai Desert is cutting down toward an Ederhi binding-circle. The dig lies a full day's flight by raptor into Kazül from the Dzobi frontier, where Gozi country begins. The covenant has watched over that circle since before Kazül had kings, because the thing chained inside it is a demon. Riders are already moving to the Dzobi frontier. They will give the diggers one warning before they strike, and they do not expect anyone to listen.

### The creed and the death-order

The Gozi honor death, and their sacred law is a duty to keep it in order. When a creature dies its strands part, and its shadow sinks to Malstaris, the bottom plane, where shadow-stuff comes from and returns. The covenant's charge is to see that nothing interferes with that passage. The Gozi give their dead to the raptors and the open sky. They believe that shutting the body in a tomb risks keeping the strands from the planes where they belong. The raptors carry the dead out of the world, which is why the Gozi hold them sacred and treat them as partners. Every tribe takes harm to a raptor as an act of war.

By that law the Ederhi committed the first and worst sacrilege. They took a shadow-native of Malstaris, named it, and chained it in the living world to haul stone and turn screws for them. Then came the Glassing, when the Ederhi casters' own magic turned on them and their green coast became desert and glass. The keepers teach that this was the price of the crime. They also hold that the crime is still going on, because the demon has been kept from Malstaris ever since. The demon is known as the Prime Engine, after the work it did for the Ederhi. Sending it home is the most sacred act a keeper can perform.

The keepers revere the order of death and guard it more closely than outsiders realize. They abhor the demon because its presence here breaks that order. The Unbinding, a cult among the dig's laborers, prays to the demon as a chained god. The keepers know it can be bound or killed and can never become a god. They borrow a saying from the worship of Tixpi, the gear-daemon of the wider Goshwen: the gem holds the hour, the gear releases it. The Gozi take it to mean that anything held must one day be released to its home, and that a binding meant to last forever is a sin.

### The sending

An Ederhi binding-circle contains two clauses in Deoric, the language of the titans. Each is a true statement, finished and charged as a command of its own. The first, called the anchor, says what the demon is, and it holds the demon in the living world. The second, called the yoke, says what work the demon must do.

Breaking the yoke ends the demon's labor and leaves the anchor in place, so a furious demon walks out across the sand in its glass shell. This is the easiest cut to make and the worst. A digger who strikes in a panic can break the yoke with a chisel. A collapse or any violent blow to the circle will do the same. Breaking the anchor sends the demon back to Malstaris, because nothing is left to hold it here. The sending is the knowledge of which strokes belong to the anchor. Those strokes lie right beside the ones that would set the demon loose, so a keeper has to be exact.

A skilled reader of Deoric could work out the anchor strokes from an uncharged copy, but almost nobody alive can read the language that well, and reading either clause of the finished circle through would turn that clause to ash. Only the keepers have memorized which strokes to cut. The covenant cannot replace the sending if it is lost, and it does the keepers no good until one of them is standing at the circle. They are also the only faction at the dig that wants the demon gone. The cult means to free it. Prince Izeran of Kazül has hired the binder Vessarin to rewrite the yoke so the demon obeys the prince.

### The covenant-breaker

The covenant's rule is to keep the sending and use it to send the demon home. Vohlex Dzorrik has broken with that rule. He rode the Dzobi border longer than anyone else in the covenant, and he spent those years watching Kazül creep onto ground the tribes once held. He saw its tolls and tariffs arrive, and its laborers trapped for life in the caste they were born into. Vohlex believes the demon is the one weapon that could make Kazül answer for the border, and that the sending only teaches the Gozi how to throw it away. He wants to command the demon himself. If he cannot, he will free it and let it loose on Kazül.

The covenant has not stopped Vohlex. He can strike from anywhere on his raptor, and no single canyon tribe commands him. Other Gozi may listen to him because Kazül really has taken their land. He is also right that the keepers would rather lose the weapon than keep it. What the keepers will not discuss is how one of their own came to want a demon bound to his service.

Four parties may meet at the circle. Nyka Vyntheryx, the keeper the covenant has sent, comes to banish the demon. The cult comes to free it, and Izeran's binder comes to give it a new master. Vohlex is the fourth. He could help the cult break the yoke or try to seize the binder's work for himself, and nobody at the circle can be sure which he will choose.

<!-- author-notes -->
- New faction for "The Engine in Chains" (Front C — the Covenant; banish-it-home pole). Additive on an empty slate: grounding (`zintacas-gozi.md`) confirmed zero existing Gozi religion beyond broad-race Tixpi-worship and zero canon linking Gozi/Zintacas to the Ederhi/demons/death. Nothing here overwrites canon; it fits the locked demon-binding cosmology exactly (`lore/demon-binding-cosmology.md` §5–§6). Framing A (death-keepers / the sacrilege) as spine, Framing C (Tixpi "the held thing must be released") as the one-line doctrinal gloss, per the grounding's recommendation.
- HARD FENCE respected: the Gozi revere the death-ORDER / the boundary, NEVER the demon (worship cannot make a demon divine even though the Unbinding prays to one — `world-systems-invariants` Daemon-substrate-gate; `demon-binding-cosmology` §1). No `worships` edge authored. Tixpi cited as a doctrinal gloss only (muse, never staged), not as the covenant's object of reverence.
- Edge (one direction, from this faction): `culture/originatedIn → race-gnome-goshwen` — precedent: `faction-last-lamp.md` (`originatedIn → race-dwarf-aureum`). Faction is non-geographic (no coordinates, no `spatial/within`) per `.pi/rules/faction.md`; seated at the Dzobi frontier `900` / Zintacas `895` in PROSE. No edge to Kazül (652): the covenant abhors the sacrilege, not the state — Vohlex's grievance is against Kazül, not the keepers'. No edges to the sibling-created Engine/binding-house/Cut (referenced descriptively only, to avoid cross-file races).
- Lore-complication inversion (canon-required): rule = the covenant keeps the sending and sends the demon home; inversion = Vohlex Dzorrik, a named Dzobi-frontier covenant-breaker with a true grievance (Kazül's caste-kingdom creeping onto the old border, canon: `kazu-l.md` "rigid caste system… laborers trapped"; `dzobi-lands.md` "the most remote part of Zintacas, bordering Kazül") who would wield/free the Engine instead. Schism carried in prose here; he reciprocates with a `polity/rivalOf → faction-the-canyon-covenant` edge on his own file. Left unresolved.
- Raptors-as-psychopomps EXTENDS canon ("sacred, partner not mount, harming one = war" — `zintacas.md`), does not overwrite it. Excarnation/sky-burial framing keeps each death-strand to its plane (soul→Astral, shadow→Malstaris, spirit→Celestia — `world-systems-invariants` Death row); the covenant's particular charge is the shadow-strand → Malstaris, of which the buried demon is the inverse.
- PROVISIONAL names pending sign-off; derivations in the two person files' author-notes.
- Did NOT run `alaria-codex build` (serialized to the consolidation pass).
- PROSE PASS, facts changed: (1) the page said no binder could send the demon home; `magic-demon-binding.md` and `creature-the-prime-engine.md` both allow a Deoric-literate hand to sever the anchor, so the keepers are now the only people who know the anchor strokes by heart. (2) The page called Vohlex "a fourth hand" without naming the third party; Izeran and his binder are now named from `person-izeran.md`. (3) Cut the claim that the keepers are the only faction that knows the buried thing is a demon; Vessarin, Izeran's binder, also knows (the adventure's Vessarin scene). Tixpi, the Unbinding and Nyka, previously alluded to, are also named. The saying comes from Tixpi's worshippers (daemon-tixpi.md), the Goshwen are gnomes (race-gnome-goshwen.md), and the strands, not pieces of the body, pass to other planes. The original comparison for Vohlex's time on the border is to the covenant. The sending requires recognizing the anchor strokes, not reading the charged circle (magic-deoric.md; The Engine in Chains, The Drowned Hall).
- CHANGED FACT: the two clauses are separately finished, charged commands. The page used to call them a single statement, which would have burned whole when read.
