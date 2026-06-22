---
id: "creature-vergepeal"
name: "Vergepeal"
entityType: creature
blurb: "A lictor-swarm that rings around a marked exile, making silence the difference between hiding and collection."
tags: ["creature", "celestia", "swarm", "sanctity", "minion"]
weight: minor
atmosphere: dangerous
role: minion
statblocks:
  - { id: vergepeal-dnd5e, system: dnd5e, label: "Standard", cr: 0.25 }
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-celestia", note: "swarms around Celestia's custodians and announces the location of branded or unsanctified targets" }
review:
  aiWritten: false
  action: keep
---
A vergepeal is a lictor-swarm of tiny bell-bodied things that gathers around custodians and rings out the location of the marked. One is a nuisance, a hard white click in the air. A swarm is a moving alarm. It does not decide who is defiled; it only hears the brand and makes hiding stop working.

The sound is not loud at first. It is accurate. A fugitive slips behind a pillar and the peal tightens there. A branded spirit crosses a silent march and the swarm circles overhead, ringing toward the place where no body should be visible. Sanctdooms follow that sound. Fetterbrands climb toward it. A verdictlash that has lost line of sight can still burn where the peal points.

There is a childish fix and it works. Deafen the swarm, smother it in magical silence, or lure it through a place where sound cannot carry, and the custodians lose the location it was feeding them. The swarm still bites. It still mills and scrapes at the skin. But for a few breaths the marked can hide like anyone else, and in Celestia's sanctity marches a few breaths can be the whole escape.

*The bell that found them.* A group of falsely branded pilgrims has made it to the edge of a reflected sanctuary, but a vergepeal swarm is circling the ruined lintel and ringing every time they move. Silence the swarm, and they can cross unseen. Fail, and the nearest sanctdoom hears the path laid out for it.

*The quiet shrine.* A spirit-speaker keeps a small silence-ward in a chapel no custodian respects because no one important was ever buried there. The ward has become a refuge for the marked, and vergepeals now crowd the roof in such numbers that the silence is beginning to crack under their bodies rather than their sound.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS. E5 of Batch E, the minor lictor-swarm/minion. Vergepeal announces the location of branded or unsanctified targets and denies hiding. The mystery in "The quiet shrine" is answered: the silence-ward is real and functional, but the swarms are physically overloading the old roof and ward-posts; repairing the structure protects the silence as much as fighting the swarm.

CANON-COHERENCE PROOF. Celestia guardrails honored. Vergepeal is simple Celestia ecology around custodians, not a daemon, not a Deoric caster, and not a final-death engine. Deoric is dead in Celestia; the swarm uses sound and brand-sense, not command-language. Daemons act only via belief-reflection; no daemon creation claim. Spirits in Celestia have no bodies and only Ezz-forged weapons directly kill them; Vergepeal harasses and reveals, never kills spirits permanently. Permanent death remains forget / un-say / Ezz-blade.

DEDUP / WHAT IT IS NOT. vs creature-lacuna: no name-eating, no memory hole, no void predation. vs creature-the-unsaying: no un-saying or permanent ending; it only broadcasts location. vs creature-the-assize: no court office or legal authority. vs Stillgavel: no custody or writ enforcement; it is an alarm swarm. vs Hollowdecree: both use sound, but Hollowdecree reads verdicts along the prayer-current while Vergepeal physically rings location nearby. vs Oathseal: no true-name sealing, no sentence, no column.

BANNED-BEAT / RESOLUTION. E5 uses the locked non-banned beat: silence/deafen to evade. This is not a rescue-clock, not disgorge-on-death, not corpse-seeding, and not sanctuary-collapse. No headers in public body, per batch anti-convergence. No death-residue section.

EDGE DECISION. One outward edge only: cosmology/inhabits -> plane-celestia. Target verified present in compiled.json. This is the truest edge because the swarm lives in Celestia's custodial marches. I did not add attunedTo or createdBy.

STATBLOCK. vergepeal-dnd5e, CR 1/4 minion. Numbers transcribed from the locked roadmap: AC 12, HP 27 = 6d8, PB +2, Tolling Bites +4, passive Perception 13.
