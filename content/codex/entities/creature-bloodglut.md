---
id: "creature-bloodglut"
name: "Bloodglut"
entityType: creature
blurb: "A clot of blood-motes that blooms only beside the sacrificial altars, then strips the rite residue for its own feed."
tags: ["creature", "zylogmus", "parasite", "swarm", "minion"]
weight: footnote
atmosphere: cursed
relations:
  - { rel: culture, kind: originatedIn, target: "region-zylogmus-eternus", note: "it appears only where sacrificed blood is dumped at the edge of an active altar in Zylogmus" }
role: minion
statblocks:
  - { id: bloodglut-dnd5e-standard, system: dnd5e, label: "Standard", cr: 0.25 }
review:
  aiWritten: false
  action: keep
---
A bloodglut is a swarm of tiny, pale ovoids that never moves like a hunter. It is born from one bad sacrifice, blooms on the blood-scab that spills off the altar edge, then works itself inward through the pooled wetness until the ritual stain dries. What it feeds on is never the living, never the faithful, never the vow. It feeds only on the spill, and once the pool is empty it falls still until another rite makes it rise.

A fresh bloodglut forms overnight in the dead seams of a corridor when the offering basin overflows, then spreads across the stone and into the cloth that carried the victim there. It does not hunt. It follows. The only thing that slows it is distance from blood and the heat of a still-warm brazier. It can cross a corridor in a day, then collapse back into a damp, dead film the hour after it dries. It begins only after the offering has passed the lip and the floor is still warm.

Its value in the blood-economy is that it is one of the first cleaners. When a bloodglut finds a spill, the nearby spirits of pain-thick cloth and raw gore are gone by dawn. The next creatures to feed there are the goreflenses, because the bloodglut has broken the edge and made the same blood easy to skim.

### Hooks

*The spill that should have been burned.* A watch team finds that a cult has begun to miss the daily sacrifice quota without any visible attack. The blood from every altar runs wet for a heartbeat longer, then disappears into a faint gray bloom that no blade can catch. Until the corridor is scrubbed and blood-waste sealed in one place, the spill keeps feeding the bloodglut line and every skimmer follows it next.

*The season that goes dry.* A season in one grid-block runs too quickly; every altar in three districts has clean bodies but no blood left for the bloodglands that were feeding it. Kill a few of the swarms and three more appear in the next corridor because the first one never moved far enough to matter. The true fix is the route: move the sacrificial waste flow through the old stone culvert instead of the current floor so the bloodglut has nowhere to anchor.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. CR0.25 minion. A footnote-weight swarm-niche at the lowest tier of the blood-residue chain. It feeds on post-rite blood residue left on altar floors and in spill-blooms around sacrifice drains, then dies or retreats.

CANON CHECKS: `region-zylogmus-eternus.md` gives sacrificial pools, monthly altar economy, and grid-homicide risk. The swarm consumes the same residual spill that remains after a rite rather than live blood from an unburnt victim; this is a different causal slot and safe against prayer-stream canon.

DEDUP / "WHAT IT IS NOT". Explicitly distinct from `creature-tithereave.md` by economy: tithereave manipulates the live tithe in transit and affects daemon reserve, while bloodglut can only begin after the rite has been offered and only while the blood is still warm and on the floor.

EDGE CHOICE. `culture/originatedIn → region-zylogmus-eternus`. The slot is entirely location-bound. A bloodglut is a residue-fauna, not a daemon or worshipped thing, so `culture/worships` is not the truth edge here.

ECOLOGY / FOOD WEB. WHAT IT EATS: fresh altar spill and blood cloth residue. WHAT IT DOES TO PEOPLE: forces short-range cleanup, changes ritual timing, and changes which creatures can ride the same spill. WHAT PEOPLE DO BACK: isolate sacrificial runoff, scrape runoff culverts, and deny the first-line feeders.

RESIDUE. NONE (forbidden on footnote weight).

PROSE-DRIVEN RESOLUTION. Resolution beat = none. If you stop the spill, the bloodglut dies out. The living lever is social and logistical, not a monster-kill lever.

NAME: `Bloodglut` is the naming hook for a clot that eats blood. Head `-glut` is fresh within this batch; corpus check still sees existing `Slagglut`, so this is a one-off in a live branch and must be tracked as a Wave-11 naming proposal.
