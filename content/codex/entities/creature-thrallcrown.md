---
id: "creature-thrallcrown"
name: "Thrallcrown"
entityType: creature
blurb: "A cordyceps that drives a living person while they are still trapped inside — in an infected caravan, some are early and savable, some already gone."
tags: ["creature", "fungal", "forest", "parasite", "controller"]
weight: standard
atmosphere: cursed
relations:
  - { rel: culture, kind: originatedIn, target: "1195", note: "endemic to the Wildwood, spreading along the caravan-roads and war-trails that move people through the forest in numbers" }
role: controller
statblocks:
  - { id: thrallcrown-dnd5e, system: dnd5e, label: "Standard", cr: 5 }
review:
  aiWritten: false
  action: keep
---
A thrallcrown is a fungus that infects a living body and drives it while the person is still inside. It begins as a single spore drawn into the blood through a cut or a breath, and for the first days it does nothing a victim would notice — a low fever, a taste of wet earth at the back of the throat, a small new habit of bedding down a little higher and a little farther from the fire each night. By the time its threads have laced the spine and crowded the skull, the fungus has the wheel. The person is not dead. That is the whole horror of the thing: they are still in there, behind their own eyes, for a long while after they have stopped being the one who decides where the body walks.

### The long takeover

The takeover is slow on purpose. A fungus that killed its host outright would have a corpse and no way to spread from it, so the thrallcrown keeps its host eating, sleeping, and answering to its name — passing for well — for as long as it can, because a host that passes for well stays with the caravan, shares the night-tent, and drinks from the common skin. Early, the steering is gentle and easy to miss: a preference for the high ground, a reluctance to turn back, a thirst for damp places. Later it steers hard, and the people who have known the host for years begin to notice that the thing behind the familiar face is doing the looking now, and that it has gotten worse than bad at pretending it is still their friend.

### Who is already lost

This is the question a thrallcrown leaves on the table, and it is harder than any fight. In a caravan or a war-band where the thing has been spreading quietly, some of the company are still wholly themselves, some are early enough to be saved, and some are already the fungus wearing a face and biding its time — and across a low fire, you cannot always tell which is which. It is not undeath and no necromancer's reading touches it; the host's soul and shadow are still in the body the whole time, which is precisely why pulling the fungus out in time can give the person back. But the test is days wide and no one can mark exactly where it falls for a given victim. A healer who can read the early signs can sort the savable from the lost on a good day. On a bad one the late hosts lie well, because the fungus has had weeks to study the voice it is using.

### When the crown comes

A thrallcrown ends its host on its own schedule. When the body has carried it high enough and far enough, the fungus stops feeding it, drives it to one last exposed perch, and fruits: a crown of pale stalks splits the skull and opens, and the spores go out on the wind. The corpse is the seed-bed. Spores settle into the ground where it falls and into any fresh body left near it, and a season on, a new host rises from whatever the crown reached — the war-dead of the same company, an animal that bedded down too close, the scavenger that came to feed. To bury a thrallcrown's dead unburned is to plant the next one.

### Mistaken for the drowned wood

Travelers confuse the thrallcrown, at a distance, with the Pale Congregation of the drowned wood downriver, and the confusion gets people killed, because the two are opposite things wearing a similar shape. The Congregation is one mind wearing the dead, and there is no one left inside a communicant to grieve or to save. A thrallcrown is many separate infections, each riding one living person who is still in there to lose. The Congregation recruits the drowned; the thrallcrown rides the living. And where the Congregation cannot be put down in the field at all, because the mind you are fighting is the floor of the whole grove, a single thrallcrown host can be killed like any sick animal — the cruelty is only that the sick animal is a person who has not finished dying.

### Cutting it out

An early infection can be cut out, and the orc river-holds of the Wildwood know the recipe, because they live where the thing spreads and have buried enough to learn. Inside the first days, before the threads reach the spine, a hard purge of fire-root and a fever sweated to the edge of killing burns the fungus to nothing and leaves the person hollow, shaking, and themselves. Once the crown-buds show as soft ridges under the scalp it is finished; the person is gone and only the body still walks, and the only kindness left is to put it down somewhere it cannot fruit and to burn what is left. The whole tragedy of the thrallcrown sits in the gap between those two states, days wide and impossible to measure from the outside, which is why a river-hold will quarantine a suspect caravan on open ground and wait rather than treat it on faith.

### Hooks

*The caravan that won't turn back.* A pilgrim train bound up the Tolkarsus for the healing waters is days overdue, and the outriders who found it report it still moving, but uphill, away from the river, and it will not answer a hail. Some in the company are early and savable and some are already crowned and waiting, and whoever rides out has to decide at speed who to carry and who to burn, and be right the first time, because a wrong call rides home in the wagon with everyone else.

*The clean village.* A forest village has gone a generation without a thrallcrown because it burns every body, no exceptions and no graves, and a grieving family has just refused to give their dead child to the fire. The headman will pay to have the corpse taken and burned over the family's objection — or to be proven wrong before the argument splits the village and someone decides to settle it with a spade at night.

*The seeded field.* A captured Shazuihn raider swears the boar-riders have started salting thrallcrown spores into the war-dead they leave on the eastern forest edge, turning the ground the Hedroscobbi must cross into a crop that rises behind them. If it is true, every corpse on that frontier is a planted host and the next muster marches into a field that fights back. Someone who answers to the river-holds wants it confirmed or put to rest before the season's fighting opens.

<!-- author-notes -->
WHAT IT IS — the SPORE-PUPPETEER slot: a cordyceps-analogue that infects and STEERS a LIVING host, then kills it and fruits the next generation from the corpse. Role controller, CR 5, standard weight. This is the WAVE'S ONE use of resolution-beat (iv) "the corpse fruits / becomes the next of its kind" (Fruiting Death trait); per the wave steer, no other slot uses beat (iv), and beat (i) is not used anywhere in my five.

THE LIVE LEVER — an infected caravan/war-band and the question "who is already lost." The horror is that the host is ALIVE inside for a long time (early = savable, late = gone), and you cannot reliably tell from outside. The statblock encounter ("Thrallcrown Host") is a late-stage driven host; "Ridden Host" trait states the canon-hygiene (alive, not undead, every wound lands on the person inside) so the GM lever is mechanical, not just flavor.

DEDUP — REQUIRED "what it is NOT" vs the existing fungal neighbor, the Pale Congregation (creature-pale-congregation.md), stated in-prose in its own section. AXES OF DIFFERENCE (feeding + mind-model + residue):
- FEEDING: pale-congregation animates the DROWNED DEAD (vacated corpses the Plenjorn healing-water preserves); thrallcrown parasitizes the LIVING (the person is still inside, being driven).
- MIND: pale-congregation is ONE distributed hive-mind whose communicants are its fingers; thrallcrown is MANY independent single-host infections.
- KILLABILITY/RESIDUE: pale-congregation cannot be killed in the field (the mind is the floor); a thrallcrown host can be put down individually, and its residue is a fruiting crown on a skull (beat iv), not a walking communicant. Both are Wildwood-region fungal puppeteers (Plenjorn is within the Wildwood, id 1195) so the explicit contrast is mandatory — done. WAVE-1 REWORK: the near-verbatim "hollows out drowned corpses ... walks them" description was repeated in BOTH this entry and creature-underloam; thrallcrown now COMPRESSES the Congregation to "one mind wearing the dead" (keeping its unique living-vs-dead / many-vs-one / individually-killable axes), and the FULL "wears the dead" description is carried only by creature-underloam (whose mind-in-soil contrast is sharpest). Header retitled "Mistaken for the drowned wood" to break the 3× "Not the …" header pattern across the fungal batch.
- Also distinct from creature-glasswake (desert ooze) and my other slots by niche.

THE CURE / "LAYING TO REST" (mysteries-must-have-answers; in body + here): an EARLY infection (first days, before threads reach the spine) is curable by the orc river-holds' purge — "fire-root and a fever sweated to the edge of killing" burns the fungus out and returns the person (hollowed, weak, themselves). Once crown-buds show under the scalp it is too late: the person is gone, and the only act left is to destroy the body where it cannot fruit and burn the remains. The window is days wide and unmeasurable from outside — hence quarantine over treatment-on-faith. This gives a real rescue path WITHOUT being resolution-beat (iii) "rescue-clock to recover the victim" as the creature's defining beat — the defining beat is (iv) fruiting; the cure is the standard method/"laying to rest" answer, a different axis.

LORE-COMPLICATION (set a rule, invert with a grounded named exception): RULE = the thrallcrown is a mindless ecological parasite. INVERSION = the Shazuihn boar-riders (a real Wildwood faction, wildwood.md "raiders who attack everything") deliberately weaponize it, seeding war-dead to crop a frontier. Named, grounded, left unresolved (hook 3).

CANON COHERENCE — wildwood.md (id 1195): six orc states, endless war, the Grand Tolkarsus and Plenjorn healing waters (pilgrims/caravans = the spread vector), Hedroscobb vs Shazuihn "Eternal Raid" (the seeded-field hook). The healing-water pilgrim train and the orc river-holds' folk-medicine are consistent with the region. NOT undead, NO necromancy, NO daemon, NO daemon-lineage — purely biological; the three-strand death model is referenced only to make the not-undead point (soul + shadow still in the living host), not rewritten. The 28 daemon-gate defer flags untouched.

EDGE (one, one direction; reverse computes): culture/originatedIn → "1195" (Wildwood). Verified target resolves (wildwood.md, id 1195). No reverse authored. Prose names Tolkarsus / Hedroscobb / Shazuihn / Pale Congregation / Plenjorn for autolink + readability; no second edge.

NAME — "Thrallcrown": thrall (the enslaved LIVING host — foregrounds the steering, the dedup axis vs the dead-wearing Congregation) + crown (the fruiting body that erupts from the skull — the residue/beat). Grep-clean across content/codex/entities/. "crown" is not a reserved naming-head (hound/back/wade/wake/maw/kin). No bold, straight quotes, definitional opening, hard burstiness, no rule-of-three triads, the not-undead disclaimer stated once mid-body (not as opener) and varied, no scholar hedge (quest-givers unnamed).
