---
id: "creature-galecreed"
name: "Galecreed"
entityType: creature
blurb: "A living desert wind formed from caravan prayers. It hurls the prayers it has stored at travelers it judges to have wronged the desert."
tags: ["creature", "psywinds", "daemon-spawned", "artillery"]
weight: standard
atmosphere: dangerous
role: artillery
statblocks:
  - { id: galecreed-dnd5e-standard, system: dnd5e, label: "Standard", cr: 6 }
relations:
  - { rel: culture, kind: worships, target: "daemon-zarn-ik", note: "devotion-fauna of the desert-watch daemon: it gathers the caravan-prayers raised to Zarn'ik along the dune-routes, carries them as its own, and looses them on travellers it judges to have failed the desert's keeping" }
review:
  aiWritten: false
  action: keep
---
A Galecreed is a wind creature formed from the prayers said along a desert caravan route. On the deep crossings, caravan-folk pray constantly to Zarn'ik, the desert-watch daemon, asking for the wind to favor them and the dust to close behind them. Prayers travel on the Psywinds, the currents that carry thought across Alaria. When thousands of people make the same request in the same words over many years, the current above the route thickens until a creature forms in it. The Galecreed looks like a long gust of wind that moves with a will of its own. It gathers up the prayers still hanging over the route and hunts the road where they were spoken.

### The stored prayers

A Galecreed carries about a caravan-season's worth of prayers and uses them as ammunition. It packs some of them into a bolt and flings it as far as 160 yards across open dune. The bolt is fast and hits as hard as a thrown beam, but it is less accurate beyond about 40 yards. When travelers bunch together, the creature can spend a larger share of its store in one burst that knocks the whole group flat.

Fresh devotion refills the store as fast as the Galecreed empties it. Any prayer said or spell cast close to the creature adds to its supply, so a caravan that starts praying when the attack begins is giving it more to throw.

### How it chooses targets

Zarn'ik's followers teach that the desert watches the people who cross it. Travelers who return as much water as they take, and who tell the truth in the watch-circle where his prayers are spoken, will find the wind at their backs. For those who behave badly, the dust shows their path to whatever is hungry. The Galecreed is one of those hungry things. It believes, as far as it can believe anything, that the road belongs to people who have kept faith with the desert, and it attacks the ones it decides have not.

It reads a traveler's worth from the Psywinds, and it cannot be argued with because it does not reason. Caravans that know a Galecreed works their route are scrupulous about water and honest in their prayers, and they hope it will let them pass. Even that may fail, because the creature's judgment is only as good as the prayers that formed it. If the pilgrims on a route have grown faithless or false, their Galecreed attacks nearly everyone.

When a Galecreed is killed, it comes apart in one hard blast of air and releases all its stored prayers. They scatter up the wind in a brief, strange storm that harms no one and is gone by morning.

### Hooks

*The clean caravan.* A caravan-master is hiring guards for a crossing he says is safe only for the honest. He means it literally, but he will not explain until the party has committed to the job. A Galecreed hunts the route and attacks anyone it reads as having cheated the desert. He is sure of his own people. He knows nothing about the guards, and the Galecreed will judge them too.

*The reservoir someone is feeding.* A Galecreed on a minor route has grown much stronger than its few pilgrims could make it, and it now fires on caravans that have done nothing wrong. Someone is staging rites along the route on purpose to feed it. They may mean to turn it loose on a rival's caravan, or they may not understand what they are building. The party has to find out who is behind the rites and which it is.

<!-- author-notes -->
GM answer / what it is: D4 of the petition-pipeline. A CR 6 artillery, daemon-spawned (devotion-fauna of Zarn'ik) — a wind-thing condensed from a dune-route's hoarded prayers that hurls stored petitions as ordnance and judges travellers by the desert's "kept faith" doctrine. Its function is WEAPONIZING / FIRING stored prayer — distinct from skimming or misrouting it. Hidden answers: its judgment is real but mechanical (only as good as the prayers that raised it); the over-strong Galecreed in hook 2 is being fed deliberately by staged rites.

CANON COHERENCE: anchored hard to daemon-zarn-ik.md, used verbatim — Zarn'ik is the LIVING ("cohort: current") desert-watch daemon worshipped in the desert by Nuun caravans, dune-criers and salt-cutters; doctrine = "the desert sees its walkers back," the wind favors the faithful and "the dust shows their path to whatever else is hungry" for the false. The Galecreed is literally one of those hungry things, raised from the caravan-prayers raised TO Zarn'ik on the dune-routes. Built on plane-psywinds.md (prayer thickens on the current; devotion pools). It is daemon-SPAWNED/devotion-fauna, NOT a daemon and NOT downstream of the deferred daemon-lineage mechanic — worships is authored on the creature toward Zarn'ik (a living daemon, valid worships target), exactly as daemon-zarn-ik.md notes ("the worships edge is authored downstream on the worshipper"). No createdBy (that's for makers; this arose from worship, not manufacture). Faesong NOT invoked — caravan prayer to Zarn'ik travels the Psywinds, not Melera's harmony, per the canon constraint.

DEDUP: vs creature-tithereave (W4) — Tithereave skims the tithe invisibly and leaves; Galecreed gathers prayer openly and FIRES it, a loud artillery threat, not a hidden parasite. vs Falsethurible (misroutes the tithe) — Galecreed neither skims nor reroutes the tithe-economy; it consumes the surface prayer as ammunition. vs creature-hailcourser — Hailcourser hunts loud minds to wreck them; Galecreed is itself the loud thing, raised from prayer, judging by worth. vs creature-welldredge / desert daemon-residue creatures — those are Asha-residue (dead daemon, relic); this is LIVING-Zarn'ik devotion-fauna. vs brinegrub (tithe-leech, daemon-spawned, CR1) — brinegrub drains an altar's offering; Galecreed hoards a route's prayer and weaponizes it. Logged, not in public prose.

FOOD-WEB CROSS-LINKS (in prose): raised from the same dune-route prayer-traffic the Mistorison/Wendglide/Reaplitany work; The Psalter (D5) uses Galecreeds as its artillery/enforcers (stated in D5). Upper-tier of the pipeline.

RESOLUTION BEAT: (ii) disgorge-on-death — killed, it looses its whole stored hoard back into the current at once. Used here once in the batch (D1 uses (i); D2/D3/D5 none) — within the ≤1-per-beat rule. The disgorge is harmless/strange flavor, not a damage trap, so it doesn't read as the standard "bursts and harms you" cliché.

EDGE (one, one direction; reverse computes): culture/worships → daemon-zarn-ik (verified on disk; living daemon, valid worships target). No second edge. Prose names Zarn'ik, caravan-folk, watch-circle doctrine for readability + auto-link.

NAME: "Galecreed" = gale (the dune-wind it rides) + -creed (a creed = a fixed prayer-formula, exactly what it hoards and fires). Head -creed: exclusive Batch-D pool, used once, grep-verified 0 prior creature-name uses, 0 in corpus-names.txt. Slug fresh.

VOICE: definitional opening ("what a dune-route's prayers become when too many gather"); no boldface; straight quotes; burstiness; no rule-of-three; no "not X but Y"; standard-weight (two sections + hooks); structure leads on origin/ammunition, distinct from siblings. Statblock galecreed-dnd5e-standard lints --strict clean (PB+3; Hurled Petition +7 = 3+dex4, 2d10+4; Creed-Burst DC 15 = 8+3+dex4, 6d8; Devotion-Fed self-heal; dex save +7, con +6; perception +5 = wis2+3, acrobatics +7; passive 15 = 10+5; hp 82 vs 11d8+33, flat 33 = con3×11).
- The bolt carries 160 yards and is most accurate within 40, matching the range of 120/480 ft. in the statblock. The page used to say half a mile, with no loss of accuracy.
