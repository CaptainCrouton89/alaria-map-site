---
id: "creature-mirkspeck"
name: "Mirkspeck"
entityType: creature
blurb: "A swarm of tiny shade-grazers fogging a hushbloom's base, cropping its false shade — the bottom of the Malstaris bloom-web, forage for everything above."
tags: ["creature", "malstaris", "prey", "swarm", "minion"]
weight: footnote
atmosphere: cursed
relations:
  - { rel: cosmology, kind: inhabits, target: "plane-malstaris", note: "the prey-base of the hushbloom ecology; grazes the bloom's false shade and feeds the wanspits and gloamharrows that gather there" }
role: minion
statblocks:
  - { id: creature-mirkspeck-dnd5e, system: dnd5e, label: "Standard", cr: 0.5 }
review:
  aiWritten: false
  action: keep
---
Mirkspecks are flecks of will-less dark no bigger than a fingernail that swarm the base of a hushbloom and crop its false shade like aphids on a stem, harmless to the bloom and food for nearly everything larger in the gray — the wanspits that perch above them, the gloamharrow packs that find them already gathered, and the gravepall that carries its own walking night and drags whole drifts of them fogging along in its lee, a moving pasture the apex takes wherever it goes. They scatter from anything that does not already carry the cold of the shade on it, which is why a swarm of them fogging a patch of dark is a fair sign a bloom is fruiting close and the things that hunt it are not far behind.

<!-- author-notes -->
GM answers: The mirkspeck is the LOW NUISANCE/PREY-BASE (batch-W10-1 slot 4): a CR0.5 minion swarm, the bottom of the hushbloom food web. Footnote weight per the seed — 2 tight sentences, no headers, no hooks, no residue section. Will-less grazers (not shades, not secret-holders) — they crop the false shade the hushbloom casts; satisfies locked shade-canon (no agenda/identity).

FOOD-WEB CROSS-REFS (all four siblings by name in-body): names what it eats (the hushbloom's false shade), what eats IT (wanspits, gloamharrows), and the gravepall whose walking night carries whole drifts of them as a moving pasture — the bottom of the web pointing up. Kept to one paragraph (footnote weight): no headers, no hooks, no residue section.

CANON SAFETY: native Malstaric swarm, edge inhabits plane-malstaris (Nydus-substance, NOT magic-dark). No strand-operation, no daemon. DEDUP: not a shade (creature-shades, will-less husk that HOLDS secrets) — a mirkspeck holds nothing and grazes; not creature-corpse-cloud / swarm-vermin of the Material plane (this is Malstaris-native shade-prey).

EDGE: cosmology/inhabits -> plane-malstaris (verified). One direction.

ROLE/STAT: minion, swarm. SRD chassis: standard swarm template (cavefly-swarm style) at CR0.5. Stat math in creature-mirkspeck-dnd5e.yaml: HP22=5d8 (no flat, CON10); Chillbite +4=dex2+PB2; AC12=10+dex2; passivePerception9=10+wis(-1); standard swarm resistances + condition-immunity set. statlint clean.

NAME. "Mirkspeck" — mirk (murk/dark) + speck (the tiniest possible thing, a swarm of flecks). Head -speck fresh (0 corpus hits). Grep-clean. Prefix mirk- distinct in the batch.
