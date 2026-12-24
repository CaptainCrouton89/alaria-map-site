---
id: "creature-the-indelible"
name: "The Indelible"
entityType: creature
blurb: "A vast spirit in Zylogmus Eternus that forces the living to remember the true names of the dead, keeping their spirits awake in Celestia."
tags: ["creature", "zylogmus", "celestia", "true-name", "death-strand", "leader"]
weight: legendary
atmosphere: cursed
relations:
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "the archive's one promise — that nothing is ever lost — grown into a living spirit in the deepest stacks of the labyrinth; this is its anchor and where its pinned records physically sit" }
  - { rel: cosmology, kind: attunedTo, target: "plane-celestia", note: "its working is bound to Celestia's one fragile rule — a spirit persists there only while its name is remembered; the Indelible forces the remembrance, so the spirits it pins are held aloft in Celestia against their will" }
  - { rel: cosmology, kind: attunedTo, target: "magic-languages", note: "it works names and records as the instruments of forced remembrance, graving them into stone and ritual and living memory at the scale of a whole quarter of the maze" }
role: leader
statblocks:
  - { id: the-indelible-dnd5e, system: dnd5e, label: "Standard", cr: 16 }
review:
  aiWritten: false
  action: keep
---
The Indelible is an enormous, patient spirit that lives in the deepest stacks of Zylogmus Eternus and keeps the dead from being forgotten. The people of the labyrinth comfort themselves with the idea that every name is kept somewhere in its archive and nothing is ever lost. Through most of the maze that is a lie told by clerks. In the deep stacks it is true, because the Indelible makes it true, and the spirits it keeps have no say in the matter.

### The cruelty of being kept

When a person dies, they divide into three strands. The spirit is the strand that carries the self and the true name. It crosses to Celestia and lasts there for as long as someone living remembers that name. A spirit whose name is forgotten ceases to exist forever. There is no further life or punishment. Most spirits come to rest this way as their mourners die and people stop saying their names.

The Indelible prevents this. It carves a dead person's name and story into stone, works them into ritual, and forces them into the memory and speech of everyone within its reach. As long as that record stands, the name cannot be forgotten and the spirit cannot fade. It stays in Celestia for century after century, whole and awake.

A newly dead spirit might welcome that, since many of them dread being forgotten. The Indelible's victims have been dead for a very long time. They have come to want an end, and they can't have one.

### Whom it chooses

The Indelible ignores spirits with plenty of living mourners, who will last without its help. It looks for the ones about to fade: a spirit whose name is known to one last living person, or an ancestor whose dwindling family has almost stopped praying. Many of these spirits are grateful to be going. The Indelible waits until a spirit has begun to let go, then forces people to remember its name. The spirit is wide awake again and cannot sleep.

Lesser creatures of the maze gather where it works, because so much forced remembering leaves plenty for them to feed on. Hazes of [[creature-driftglyph|driftglyph]] drift through its halls, and there may be a [[creature-bedlam|bedlam]] or two grown fat on what the pinned spirits leave behind. The Indelible tolerates them.

### What killing it cannot fix

A strong enough party can defeat the Indelible in a fight, but it will come back. Its existence depends on the names it has carved into its lair, on the inscriptions, monuments and ritual rolls that make the world keep remembering. If the body is destroyed and those records survive, the names stay fixed and the spirits stay trapped in Celestia. Within ten days at most the Indelible forms again and goes back to work.

To end it for good, someone has to destroy its body, then find the names in its lair and erase every one before it forms again. While the Indelible has a body, no tool can mark the stone. Striking out a name releases the living from the compulsion to remember it. A spirit that has waited centuries for rest can finally fade when the last person forgets its name.

Some of those names belong to spirits that people still want kept. The records include founders whose descendants pray to them, a grandmother whose family would commit murder to keep her, and a dead king whose memory holds a whole quarter of the maze together. If people still remember a name on their own, the spirit lasts. If the inscription alone kept the name in memory, the spirit ends for good, however much the family wants it to stay. The party has to stand in the lair with a chisel and go through the records name by name, knowing that any name they spare will let the Indelible return.

### Hooks

*The ancestor who begs to be let go.* A medium at a labyrinth shrine keeps receiving the same plea from the founding ancestor her community has prayed to for generations: let me go, stop saying my name, I am so tired. Nobody at the shrine can make sense of it, because forgetting the founder is unthinkable to them. The Indelible has pinned the old spirit and will not release it. The founder can only be freed by destroying the Indelible's body and erasing the name before it forms again. The shrine considers that desecration, and the community will fight to keep its ancestor.

*The over-remembered quarter.* The people of one district of the maze have lost the ability to forget. They can't sleep, every old slight and grief feels as fresh as the day it happened, and they are slowly going mad. They live within reach of the Indelible, and the power it uses on the dead has begun to affect the living. Someone has to descend through halls inscribed with the names of the dead and confront a spirit that is certain it is doing the district a kindness.

*The king they cannot bury.* Two factions are at war over a stretch of the labyrinth. Both pray to the same long-dead king and cite him to support their claims, and his name is carved throughout the territory each side holds. The Indelible has fixed his spirit in Celestia. One faction has learned that the king is worn out and wants to end, and it means to free him by erasing his record, which cannot be done until the Indelible's body is destroyed. The other will burn the maze to keep him. If the party helps free him, the two sides may go on fighting without him.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / ROLE. B5-5 of Wave 9 Batch 5, the capstone: CR 16 leader, legendary weight, legendary statblock with lair + regional effects (the-indelible-dnd5e). Rung 5 of the spectrum — the terminus of losing-memory → trapped-in-memory. A vast spirit embodying the terror of NEVER being forgotten: it fixes a being in permanent recall so its spirit can never fade, never reach the spirit-death that is its only release. The cruel INVERSE of The Unsaying. Combat expression: Aura of Total Recall (the maddening-permanence debuff), Fix in Recall (the signature — drives a name so deep it cannot fade; the Fixed condition denies unconsciousness/respite and burns the victim with held-open memory), legendary actions to chip at names across the field, lair actions that hold memory open + restrain in a loop of recall, regional effects that stop the living forgetting and the dead fading.

CANON COHERENCE (the load-bearing guardrail — it touches the true-name/spirit-strand model, so routed carefully through invariants + scout §4):
- Three-strand death consumed verbatim (world-systems-invariants Death row; systems/first-death.md): soul→Astral, shadow→Malstaris, spirit→Celestia "lasts only while the true name is remembered; forgotten means it ends permanently." The Indelible invents NO fourth strand and NO new way to end a spirit. It works ENTIRELY within the locked rule: a spirit persists while remembered → the Indelible FORCES remembrance → the spirit is trapped in endless persistence. The only "release" it denies is the canonical oblivion-by-forgetting (the spirit's sole exit; no cycle, no road on — stated in §"The cruelty of being kept"). This is the brief's required framing ("forces remembrance, trapping spirits against their will; the cruel inverse of the unsaying") and the scout's hard constraint ("works WITHIN the remembered-name persistence rule, does not invent a fourth strand").
- It is the structural twin of The Unsaying (which ERASES names from living memory to end persisting spirits). Same machinery (the remembered-name rule), opposite verb. The Unsaying author-notes already establish the rule and the void-end; I assert nothing new about the rule, only the opposite operation on it.
- Mechanism of forcing remembrance = graving the name into the living record (stone/ritual/living memory) at scale, via magic-languages (the element of tongues; drovenomen precedent for census-scale name-work attuned to magic-languages). It does NOT use a fourth strand, Deoric leash-puppetry (that is drovenomen), or void-negation (that is the Unsaying/lacuna). No daemon invented (scout/brief hard constraint) — no daemon of records exists and the lineage mechanic is deferred; the Indelible anchors to region + planes + magic only.
- Dating/God-War untouched; no "N years since" figure asserted.

DEDUP / "WHAT IT IS NOT" (required, in-body §"The two it is not", BOTH targets the brief names):
- vs creature-the-unsaying (CR14 leader, Celestia): the EXACT INVERSE. Unsaying erases a name → forces the spirit's ending; Indelible fixes a name → forbids the ending. "Mercy worn as a horror / horror worn as a mercy." Explicit GM warning that mistaking which you face means fighting in the wrong direction.
- vs creature-graywrit (CR9 controller, Zylogmus): both hold names, neither lets the dead rest, BUT graywrit HOARDS/HIDES (locks the grid-dead's true names away, out of reach, un-raiseable — a jailer with a drawer); the Indelible BROADCASTS/INSCRIBES (forces the name into all living memory so the world is the cage). Opposite method (hide vs broadcast) toward a superficially similar "dead can't rest."
- Distinct from the rest of the collision-13 by ecology: not lacuna (eats the DYING at the threshold before they persist), not drovenomen (puppets the LIVING via filed name), not namequench (social identity loops). The Indelible acts on the ALREADY-PERSISTING in Celestia, forcing continuation. NOT undead — deliberately not raised as a disclaimer (it is overtly a spirit; the necromancy/turning register doesn't apply and the disclaimer is rotated onto grafttome/elsewhere).

RESOLUTION BEAT = (i) — the ONE allowed banned beat for the batch (brief explicitly permits the leader to carry beat i), spent here and NOWHERE ELSE in the five (driftglyph/strayrune/grafttome/bedlam each resolve off-beat: permanent-minor-loss / suppression-returns / social-evidentiary-cure / fades-on-distance). Beat: killing the spirit is futile while the records it pinned endure (it reforms over 1d10 days — encoded in the "The Record Outlasts the Body" trait + the §"What killing it cannot fix"); the real end is to ERASE THE PINNED RECORDS, not the spirit. This doubles as the batch's ONE earned RESIDUE/LEVER section (brief: only the leader may carry one) — and it is a genuine two-sided GM decision, not a templated "what it leaves behind": erasure can cost even a beloved spirit its last remembrance (the chisel-in-the-lair choice). An earlier version made erasure end every spirit at once. The inscriptions in Zylogmus force the living to remember. Once that compulsion ends, a spirit in Celestia still lasts until the last person forgets its true name (plane-life-and-death, What happens after death; plane-celestia, Spirits in Celestia). As in The Record Outlasts the Body, even one surviving record in the lair lets the Indelible return. Earns its place per method §5 (legendary weight, mechanically distinct, a live table decision).

CROSS-LINK (spectrum rung 5 / food-web): §"Whom it chooses" names driftglyph + bedlam gathering in the overflow of its forced remembering (the lesser memory-things scavenge the apex's work) — completes the required memory-mote → … → permanence-leader chain and ties the batch into one ecology. References the-unsaying + graywrit (collision-13) only to DIFFERENTIATE, per brief.

EDGES (three, one direction each; reverses compute; all targets verified present):
- culture/originatedIn → region-zylogmus-eternus — its anchor/home is the archive (the embodiment of "nothing is ever lost"); this is the DISTINGUISHING choice vs The Unsaying (which inhabits Celestia). It physically sits in the deep stacks where its pinned records are, and where the party fights/erases them.
- cosmology/attunedTo → plane-celestia — the brief's required Celestia edge. Chosen kind = attunedTo (NOT inhabits): its working is BOUND TO Celestia's persistence-rule (the spirits it pins are held aloft there), but it does not DWELL there — keeping it distinct from The Unsaying's inhabits→plane-celestia. attunedTo legitimately targets "a magic source / plane" (entity-relations), and the lacuna precedent attunes a creature to the principle its hunger embodies.
- cosmology/attunedTo → magic-languages — the brief's required edge; the name/record medium of forced remembrance (drovenomen precedent).
Three edges justified for a legendary: home (Zylogmus), the persistence-plane it exploits (Celestia), and the name-medium it works (languages) are all load-bearing and non-redundant. Daemon-origin deliberately NOT used (none fits; constraint honored).

NAME. "The Indelible" — definite-article singleton name, NO compound head (brief: "The X" for the leader; precedent The Unsaying / The Effulgence). "Indelible" = a mark that cannot be erased or removed — exactly what it makes of a name and a spirit. Distinct in form and meaning from The Unsaying (its inverse) and from sibling Wave-9 "The X" names (The Indenture, The Distraint, The Foxing, The Reprieve, The Quorum). Grep-0 corpus-wide; slug + stat id grep-clean. Logged in both ledgers under W9 Batch 5.

VOICE/STRUCTURE. Definitional opener (NOT "A spirit that…"). Section order: the broken rule → who it fixes → two-way dedup → the records lever → hooks — distinct from the other four entries' orders (footnote header-less / hunt-cure-dedup / hunt-dedup-cure / throws-hunts-fades), so the five do not march in lockstep. Straight quotes, no boldface, burstiness, no rule-of-three (checked the name/record lists — broke parallels), hooks as italic titles, quest-givers + factions unnamed. STATBLOCK the-indelible-dnd5e CR16 (PB +5): CHA 24 → +7; Fix/Aura/lair save DC = 8+5+7 = 20; Graven Touch attack +12 (PB5+7). hp 250 = 20d12+120 (avg 250; flat 120 = conMod6·20). passivePerception 20 = 10 + perception 10 (WIS5+PB5). saves con+11/int+10/wis+10/cha+12; skills history 10 / insight 10 / intimidation 12 / perception 10. legendaryCount 3 set. lairIntro + 3 lair (no timing prefix in entries) + 3 regionalEffects (fade-over-1d10-days folded into the last). Statlint clean.

FACT CHANGED. The names in the lair can be erased only between the destruction of the body and its return, 1d10 days later. The statblock used to forbid erasing them at all while the Indelible lasted.
