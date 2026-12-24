---
id: "person-davret"
name: "Davret Olmaran"
entityType: person
blurb: "The dig's lead archaeologist, racing to be the first man alive to read Ederhi script, and the man who decides how soon the main shaft opens."
tags: ["npc"]
review:
  aiWritten: false
  action: keep
---
Davret Olmaran has spent twenty years failing to read the Towers of Ederhi, and the Jahazzi Cut is the first time the dead empire has handed him more than a sealed spire. Down the shaft is an inscription — a whole ring of it, lit by its own charge — and he means to be the first living man to read a word of it. He saw it weeks ago, through a first hole that the sand has since closed, and came away with rubbings. That ambition is the most dangerous thing in the camp, because Davret sets the pace of the digging, and the pace decides when the main shaft opens the hall. He could slow it. He will not, unless someone hands him a reason he cannot wave aside.

He calls the colossus at the centre of the ring the inscription, never the thing, and he calls the people who fund him an endowment, never a name. Both are easier to work under than the truth. He does not press hard questions about where his money comes from, because the money lets him dig; he does not ask what manner of object needs a binding-circle the size of a temple floor, because that is a question for after he can read it. A laborer is already dead, one arm and half his face turned to glass in the breach, and Davret has folded even that into the work — as evidence of how the Ederhi sealed the hall, not as a warning about what they sealed inside it.

He talks with a charcoal rubbing worried between his fingers, tracing strokes he cannot yet sound out. He is no villain — a decent, blinkered man whose single obsession has put him between the cult, the heir, and the desert covenant. The cruelty in his situation is structural. The script he is chasing is Deoric, which he does not know, and a finished Deoric text turns to ash once anyone but its author has read it through. The ring holds two such texts. The one facing the way in is the yoke, the command that keeps the demon at its work. A laborer's pick has already broken one of its strokes, but it is still charged. The day Davret reads it through it will burn, and the demon will be free before he can start on the second.

<!-- author-notes -->
NAME / REGISTER — "Davret Olmaran" coined. Registry register for him is flexible. Davret (given) + Olmaran (surname), register-matched to Kazül's heterogeneous human pool (no onomastics sheet exists per onomastics.md), kept plainer than the Romance-smooth court register to read as a working scholar rather than nobility. PROVISIONAL. `grep -rniE "\b(Davret|Olmaran)\b" content/ docs/` = zero hits before creation.

EDGE — Davret's leadership of the dig is authored as `ruledBy → person-davret` on loc-the-jahazai-cut (place → person, one direction only; surfaces Davret via the computed reverse; mirrors bestacia → ruledBy → person-oxwen-amberyskos for an administrative leader). By the one-direction rule this file therefore carries ZERO frontmatter relations.

CANON — the 20-year failure to read the Towers reuses towers-of-ederhi.md / event-the-glassing.md ("an Ederhi script no living scholar can read"). "The pick broke the stroke weeks ago" ties the design's locked premise (one stroke of the inner ring freshly broken) to the dig that did it; the half-glassed laborer mirrors the Glassing's fusion image and seeds the cult's first grim portent (design §1.2 Front A). The colossus, the cult, the heir, and the covenant are deferred to their own entities — Davret is written as the neutral engine of pressure (design §1.2 Force), not a faction.

PROSE-ONLY — Davret does not know (or will not admit) that Izeran funds him or that the "inscription" is a bound Malstaris demon; both are carried in prose, by design. Did not run the codex build.

CHANGED FACTS:
- Davret's pace decides when the main shaft opens. It no longer controls every faction, because two other routes reach the chamber (loc-the-binding-house.md).
- He saw the ring weeks ago through a hole the sand has closed. The shaft opens four days after the hiring, two days after a direct ride or one after the trip through Bhutag.
- Reading the yoke through would burn it and free the demon. The anchor is a separate command and would stay (magic-deoric.md, creature-the-prime-engine.md).
- The page no longer says nothing at the Towers glows. The Towers' glass is faintly luminescent at night (towers-of-ederhi.md).
