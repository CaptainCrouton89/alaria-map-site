---
id: "creature-riftfetch"
name: "Riftfetch"
entityType: creature
blurb: "A small servitor the Servants of Anubis make to chase an escaped shade back down a Shadowrift — a death that slipped the ledger, fetched home."
tags: ["creature", "malstaris", "skirmisher", "death-hunter"]
weight: minor
atmosphere: cursed
role: skirmisher
statblocks:
  - { id: riftfetch-dnd5e, system: dnd5e, label: "Standard", cr: 2 }
relations:
  - { rel: origin, kind: createdBy, target: "race-children-of-anubis-servants", note: "made and aimed by the Servants of Anubis (the death-hunting branch) to run down a shade that escaped to the living world and drag it back to the nearest descent into Malstaris" }
review:
  aiWritten: false
  action: keep
---
A riftfetch is a small made thing with one task: to bring back a death that got away. Now and then a shade slips its place, escapes the sorting or claws back up through a thinned Shadowrift into the living world where no dead thing belongs, and someone has to run it down. The Servants of Anubis, the marked line sworn to keep the dead in their proper place, make the riftfetch for exactly that. It is set after one quarry and sent, and it does not stop, and it does nothing else.

### The errand

A riftfetch is built lean for the chase. It is quick on the ground and quicker up a wall, it flies in short harrying bursts when it has to, and it carries the scent of its one quarry the way a hound carries a trail, set after a single named shade when it is made and knowing the way to that one and no other. When it closes, it does not try to kill. A shade cannot be killed, and a riftfetch is not made to fight. It is made to seize. It gets a grip on the slippery incorporeal thing it was sent for and it drags, hauling its catch toward the nearest way down into Malstaris, and it will keep hauling through anything short of being torn apart. It works only in the dark. A riftfetch strays up into the living world only while a Shadowrift holds the way open and the daylight is kept off it, and in real sun it goes half-blind and clumsy and will not come up at all into an open noon. None of this makes it undead, and no necromancer made it or commands it, and it is not a daemon's beast. It is a tool, made and aimed by living people, the Children of Anubis, a line marked in the titans' own tongue to hunt the dead home, and that is exactly what makes it a problem to interfere with. The riftfetch is usually in the right. A shade loose in the living world is a thing out of place, and sending it back down is the natural order doing its work. But a quarry does not always want to go, and sometimes the people who knew the dead person do not want it taken, and anyone who steps in to protect the stray or break the fetch is not fighting a monster. They are crossing the Servants of Anubis, a living lineage that does not forget being crossed, over a death those Servants are certain belongs below. Help the fetch finish its errand, or shield the one it came for and earn the marked line's enmity. That is the only real choice a riftfetch offers.

### Hooks

*The stray in the chapel.* A village has taken in a gentle haunt, the shade of a dead midwife who came up through a rift-thin night and now lingers in the chapel, harming no one, a comfort the grieving have quietly come to rely on. A riftfetch has come up after her, scent-set and patient, and means to drag her back down where the Servants say all the dead belong. The village wants the fetch stopped. Stopping it means telling a death-hunting lineage that this one death is theirs to keep, and being ready for what the Servants send when a fetch does not come home.

*The wrong name on the errand.* A riftfetch has come up hunting a shade by name, and the name is wrong. A Servant was deceived, or paid, into setting the fetch after a dead person who never escaped anything, whose shade is being dragged from a rest it was owed. The creature cannot tell. It knows only the scent it was given, and it follows it without doubt. Whoever works out that the errand itself is corrupt has to decide whether to break a tool that is only doing as it was made, and then to go up the chain to the living hand that aimed it wrong, and find out why.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / SEED. CR2 minor malstaris servitor, role skirmisher (batch-W3-4 slot 5, the wave's ONLY daemon-spawned slot — handled as a MADE servitor of a living marked line, NOT a daemon's beast). A fetch-creature the Servants of Anubis make to chase down a shade that escaped to the Material world and drag it back to the nearest descent into Malstaris. Tight and minimal by design. Built to the spark.

CANON consumed: race-children-of-anubis(-servants).md (the marked line carries Anubis's command, written in Deoric, the titans' tongue that costs life to speak — hence "understands Deoric"; Servants are the branch that hunts the dead home, eliminates undead, and guides lost souls to Malstaris). plane-malstaris.md / event-shadowrift coupling (a thinned Shadowrift is the way a shade could claw up to the living side and the way the fetch follows). world-systems-invariants death model untouched: it seizes and returns a SHADE (the released shadow-strand) — it makes no claim on soul or spirit.

EDGE: origin/createdBy → race-children-of-anubis-servants, one direction, target verified (race-children-of-anubis-servants.md exists), reverse computes. EXERCISES the daemon-spawned gotcha — the "daemon-spawned" slot is routed via the RACE (the Servants heritage as MAKER), NOT a daemon id, and NOT via Demegolas/Anubis-as-daemon. createdBy is the canon-clean kind for a crafted/made servitor (per entity-relations: origin/createdBy for crafted or daemon-spawned beasts). Prose names Anubis / Servants / Children of Anubis / Shadowrift / Deoric for readability and auto-link; no second edge. NO daemon lineage (typed Small aberration, a made tool; Malstaris entities not daemon-eligible). Demegolas named only obliquely (Malstaris as destination), never an edge.

RESIDUE — 0 sections, and none implied (minor weight; a footnote servitor leaves an ordinary nothing). The "not undead / no necromancer / not a daemon's beast" disclaimer is rotated, kept to one clause, and NOT the opener.

DISTINCTNESS — the brief what-it-is-not clause inside "The errand": not undead, not a necromancer's, not a daemon's beast — a tool of a living, marked lineage. Distinct from every Malstaris neighbor by FUNCTION: it neither herds for the powers (umbral agents), nor feeds on feeling (hollower/sallowdrift), nor concentrates the crowd (pallherd), nor holds names (Attainder/Fordreeve). It RETRIEVES one named stray. Silhouette is the tightest of the batch — 1 body section + 2 hooks, the minor-weight shape, sharply distinct from creature-fordreeve.md's five sections.

RESOLUTION BEAT — a FACTION/MORAL lever (not a clock, not self-renew, none of the banned beats): the riftfetch does a legitimate job (an escaped shade loose among the living is genuinely out of place; returning it is the natural order), so interfering is not monster-slaying — it sets the party crosswise with the Children of Anubis, a marked living lineage who hunt the dead and do not forget. Help it finish, or shield the stray and earn their enmity. No kill-cycle, no rescue clock, no corpse-seeds-the-next.

LORE-COMPLICATION (rule then grounded inversion, unresolved): RULE — the riftfetch is in the right; a stray death belongs below and the fetch restores order. INVERSION — the haunt it hunts can be harmless and loved (the chapel midwife, hook 1), and the errand itself can be corrupt, a fetch scent-set on a death that never escaped, by a Servant deceived or bought (hook 2). The tool is honest; the hand that aims it may not be.

STAT MATH (cross-check vs riftfetch-dnd5e.yaml; not restated in body): CR2 PB2. Raking Claw +6 = PB2+dex4. Snatch the Stray DC14 = 8+PB2+dex4. HP39 = 7d8 (avg 31.5→31) + 7, flat 7 = conMod1 × 7. passivePerception 14 = 10 + perception 4 (wis2+PB2). save dex6 = mod4+PB2. Skirmisher kit: Nimble Flight (Dash/Disengage bonus action), Ledger-Scent (set on one quarry), Snatch the Stray (grapple an incorporeal quarry and drag toward a descent), Sunlight Sensitivity (only strays up while the rift's dark holds). statlint ok:true/0w.

NAME: "Riftfetch" — rift (the Shadowrift it strays up through) + fetch (it is sent to fetch a stray back; and "fetch" as a folk word for a wraith-double, fittingly off). Head -fetch, distinct in the batch (-reeve/-drift/-watch/-herd); none of -hound/-burr/-jack/-back; grep-clean across content/codex/entities/creature-*.md (no -fetch in the corpus). Slug creature-riftfetch clean.
