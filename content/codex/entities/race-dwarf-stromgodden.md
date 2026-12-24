---
id: "race-dwarf-stromgodden"
name: "Strømgodden"
entityType: race
entityCategory: culture
blurb: "Dwarves of Trømgar who offer combat to their gods. Making the spiked armor that turns their bodies into weapons is a rite of passage."
aliases: ["Battle Dwarves"]
tags: ["playable"]
relations:
  - { rel: culture, kind: subraceOf, target: "race-dwarf" }
  - { rel: culture, kind: worships, target: "daemon-krondeum" }
  - { rel: culture, kind: worships, target: "daemon-gromnuul" }
  - { rel: culture, kind: worships, target: "daemon-tromgodd" }
sources:
  - "races/Dwarf.md"
review:
  aiWritten: false
  action: keep
---
The Strømgodden are dwarves of the same stock as their kin, set apart by their traditions. Their culture is built on sacrifice, fury, and glorious combat, and they are known for armor covered in spikes and blades. A Strømgodden warrior fights by charging and slamming into the enemy, using the whole body as a weapon. The spikes wound the wearer as well as the target. The Strømgodden accept this because they believe a warrior earns true honor only by risking everything in battle.

The armor is made with ancient techniques handed down through the generations. Each suit is custom-fitted to its wearer, who treats it as a sacred extension of their own fighting spirit. Making one is a rite of passage, and young Strømgodden spend years learning the specialized smithing it requires.

Every battle is a sacred offering to the gods of war. One of them is [[daemon-tromgodd|Trømgodd]], who counts the wounds a warrior takes from their own armor. The most celebrated Strømgodden are those who die the most glorious deaths in battle, whether or not the battle is won. Their settlements in [[2974|Trømgar]] are built as fortresses and kept ready for the next battle. They have been at war with the lizardfolk of [[2921|Nashua]] for generations. Neither side has surrendered, and the Strømgodden refuse to make peace because ending the war would mean renouncing their gods.

#### Aspects
- Glory through sacrifice
- My armor is my weapon

<!-- author-notes -->
Prose pass: the blurb called combat itself the rite of passage. The body and `race-dwarf` both say the rite is making the armor, so the blurb now says that. The spikes that wound the wearer come from `tr-mgar` and `daemon-tromgodd`, the charge from the Spiked Charge ability on `race-dwarf`, and the reason for refusing peace from `nashua` and `daemon-tromgodd`.
- The most celebrated Strømgodden used to be those with the most spectacular victories. daemon-tromgodd, levke and tr-mgar all measure a life by its death in battle.
