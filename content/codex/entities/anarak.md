---
id: "426"
name: "Anarak"
entityType: region
blurb: "A basin nation ruled by the black dragon Tepheranos, squeezed between the Crags of Geth to the south and Argysis in the Kharvorn Mountains to…"
banner: https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/426/banner.webp
coordinates: [257, 130]
zoomLevel: 2
tags: ["state", "nation"]
sources: ["all_sections_formatted/Clueanda.md#L216"]
relations:
  - { rel: spatial, kind: borders, target: "918", note: "north" }
  - { rel: spatial, kind: borders, target: "591", note: "south" }
  - { rel: spatial, kind: within, target: "9000" }
  - { rel: culture, kind: inhabitedBy, target: "creature-tepheranos" }
  - { rel: polity, kind: ruledBy, target: "creature-tepheranos" }
  - { rel: history, kind: participatedIn, target: "event-the-dragon-betrayal" }
review:
  aiWritten: true
  archetype: ai-ok
  action: keep
  notes: "Verified geography vs map+near. Argysis (918) at y=115 is N of Anarak (y=130); Griselia/Crags of Geth (591) at y=142 is S — both border directions in body and Borders section correct. Black Hills described as northern basin matches label (top-left). No bogus E/W borders remain. Body geographically correct; no prose changes."
---
A basin nation ruled by the black dragon Tepheranos, squeezed between the Crags of Geth to the south and Argysis in the Kharvorn Mountains to the north. Tepheranos has ruled for two centuries. Over the last hundred years he has taught his subjects to see him as their savior rather than their tyrant.

Anarak is militaristic, isolated, and hungry for expansion—but locked in a standoff with Argysis, where Tepheranos's treacherous brother Rothogomos rules.

#### The Black Hills

A range of dark hills in the northern part of the basin, where Tepheranos makes his lair. The hills are considered the heart of Anarak's power—and its oppression.

#### Borders

- **North**: Argysis (enemy) in the Kharvorn Mountains
- **South**: The Crags of Geth (Griselia), source of goblin raids and also of a steady trade, most of it through the city-state of Bu

#### The Dragon Feud

Anarak is the kingdom Tepheranos was driven to take after his brother cheated him. The two dragons invaded dwarven Argysis together; at the moment of victory Rothogomos seized the whole hoard and forced Tepheranos south, and the full account belongs to the Dragon Betrayal. What matters for Anarak is what came after. Tepheranos took the lesser prize and made it work, building a poor basin into a military state while Rothogomos sat on dead gold in the north.

The feud never resolved into a war. Neither dragon can move on a third target while the other waits at his back, so the two kingdoms hold a frozen standoff that has outlasted everyone who remembers it beginning. Anarak is the stronger and the hungrier, but it cannot spend that strength while Argysis stands fortified behind the passes.

<!-- author-notes -->
- Added the trade with Griselia, most of it through Bu, to match `bu` and `griselia`. The page used to mention only raids.
- Tepheranos has ruled for about two centuries, since the Dragon Betrayal of about 3176 SD.
