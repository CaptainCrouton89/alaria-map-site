---
id: "creature-fetterbrand"
name: "Fetterbrand"
entityType: creature
blurb: "A Deoric parasite that burns one fixed fetter-glyph into the unsanctified and frees them only when killed."
tags: ["creature", "celestia", "deoric", "parasite", "controller"]
weight: standard
atmosphere: cursed
role: controller
statblocks:
  - { id: fetterbrand-dnd5e, system: dnd5e, label: "Standard", cr: 5 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-deoric", note: "executes one fixed Deoric fetter-glyph as a template-level binding, below the grammar gate" }
review:
  aiWritten: false
  action: keep
---
A fetterbrand is a feral Deoric parasite that latches onto the unsanctified at Material-side thin places and burns one fixed glyph of restraint into the body it has found. It does not judge. It does not pronounce. It grips, brands, and holds until something stronger makes it stop.

### The fixed glyph

The glyph is the whole creature. A fetterbrand carries a single Deoric template, less a sentence than a trap that has learned to crawl. It cannot compose a new command, narrow a clause, or understand why the target was marked. The grammar-gate is far above it. What it has is one imperative: bind the unsanctified thing within reach.

That narrowness is why sanctity orders use it anyway. A living custodian can hesitate. A courtly instrument can get entangled in procedure. A fetterbrand never asks who made the mark or whether the mark belongs. It feels the unsanctified signature, clamps down, and writes the fetter. In a clean precinct that makes it efficient. In any real precinct it makes it dangerous.

### The wrong body

The parasite misfires wherever sanctity has been made political. A rival brands a witness. A terrified priest calls someone unsanctified because admitting error would break the chapel's standing. A verdictlash stigma rebounds through glass and the fetterbrand reads the rebounded light as law. It does not matter. The parasite is already on the body, its little hooked legs buried under skin and tendon, the fixed glyph burning colder as the victim strains.

Killing it frees the bound. That is the mercy and the trap. The restraint is held in the parasite's living grip, so when the fetterbrand dies the body it held spills loose at once, often into the arms of the people who came for them. The brand remains. The body can run; the sanctuary still calls it unsanctified. Anyone who treats the kill as the end of the matter has only freed a marked fugitive into a precinct that will keep hunting.

### Hooks

*The brand picked the wrong heir.* A fetterbrand has latched onto the heir of an oath-lit sanctuary after a contested succession rite, and the order insists the parasite proves the heir was never sanctified. The truth is smaller and worse: the old keeper altered the rite to exclude the heir's mother's line. Kill the parasite and the heir can move again, but the brand will still bar the doors unless the rite itself is re-sanctified.

*The thing under the robe.* A custodian carries a fetterbrand hidden against his ribs and releases it whenever argument turns against him. The parasite has bound three innocent petitioners in a week, each one marked wrong and then cited as proof the custodian was right. The next hearing is public, and the only way to expose the fraud is to let the creature latch where witnesses can see it choose on command.

*Cut it loose now.* A falsely branded pilgrim has been dragged along a Material-side Kunus light-seam by a fetterbrand, and the thing is seconds from delivering its catch to a reflected-sanctity precinct. Kill it and the pilgrim can run. Fail to cleanse the brand afterward, and every vergepeal along the seam will ring the fugitive's path for the next patrol.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. E4 of Batch E, the controller/parasite and the batch's one disgorge-on-death beat. Fetterbrand is a crawling fixed Deoric fetter-glyph. It binds a target marked unsanctified, often wrongly, and killing it releases the physical restraint while leaving the brand problem intact. Mystery answers: the heir hook is a rigged rite by the old keeper; the hidden-robed custodian is intentionally weaponizing the parasite; the fleeing pilgrim still needs cleansing after release.

CANON-COHERENCE PROOF. Deoric and Celestia guardrails honored. magic-deoric and world-systems-invariants: generative Deoric grammar is categorical and held by qualified practitioners/daemons; template-level execution is below that gate. Fetterbrand carries one fixed Deoric template and cannot compose novel commands. Deoric is dead in Celestia, so this is not a Celestian caster; it is a fixed charged template acting as a creature and strongest at Material-side thin places/reflected sanctity precincts. Daemons act only via belief-reflection and worshippers; no daemon maker is claimed. Spirits in Celestia have no bodies and Deoric does not function there; the parasite restrains and brands living or anchored bodies at boundary precincts, and it does not kill. Permanent death remains forget / un-say / Ezz-blade.

DEDUP / WHAT IT IS NOT. vs creature-lacuna: no name or spirit-strand consumption; it restrains a marked target. vs creature-the-unsaying: no memory-erasure and no final death; the mark can be removed by cleansing. vs creature-the-assize: no lawful office, court, or jurisdiction; it is a feral template parasite. vs Stillgavel: both bind, but Stillgavel is a sentence-enforcer acting on a writ, while Fetterbrand is a low-discretion parasite responding to sanctity-marking. vs Hollowdecree: no verdict at range; it acts by physical latch and fixed glyph. vs Oathseal: no true-name sentence or En'tashri column; it burns an unsanctified brand and temporary restraint.

BANNED-BEAT / RESOLUTION. This is the batch's one (ii) disgorge-on-death: kill the parasite and the bound is freed. I kept the release to the restraint only; the brand persists, so the aftermath remains gameable. No rescue-clock, no corpse-seeds-next, no sanctuary-collapse beat, no residue section.

EDGE DECISION. One outward edge only: cosmology/attunedTo -> magic-deoric. Target verified present in compiled.json. This is the truest edge because the creature is literally a Deoric fetter-glyph at template level. I did not add createdBy or inhabits, to preserve the locked single edge.

STATBLOCK. fetterbrand-dnd5e, CR 5 controller. Numbers transcribed from the locked roadmap: AC 14, HP 84 = 13d6 + 39, PB +3, Latch +6, DC 14, passive Perception 16.
