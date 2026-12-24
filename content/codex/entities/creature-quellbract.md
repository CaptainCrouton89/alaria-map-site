---
id: "creature-quellbract"
name: "Quellbract"
entityType: creature
blurb: "A leafy marsh parasite that folds shut around singing plants and feeds on their song. The banks those plants hold up then begin to collapse."
tags: ["creature", "swamp", "plant", "parasite"]
weight: standard
atmosphere: nature
role: skirmisher
statblocks:
  - { id: quellbract-dnd5e-standard, system: dnd5e, label: "Standard", cr: 3 }
relations:
  - { rel: cosmology, kind: attunedTo, target: "magic-gaeic-melodies", note: "it has no song of its own; it lives only by closing over a gaeic singer's note and feeding on the worked melody as the host pours it out" }
review:
  aiWritten: false
  action: keep
---
A quellbract is a parasitic marsh plant that feeds on song. It looks like a clutch of broad waxy leaves, the kind called bracts that a flower grows to shelter its bloom, but there is no flower inside. The leaves open toward the sound of singing and ignore the sun.

It lives on the gaeic singers, the marsh plants that work the old creation-melody into the water and soil around them. A line of needlereed is one such singer, and so are the outer growths of a root-mind, the kind of creature that spreads a single body through a whole grove or valley. The quellbract creeps through the reed-beds on a low fringe of clinging roots until it reaches one of these stands. Then it climbs the host and folds its leaves shut around the part that sings.

### The graft

Once it has closed over a singer, the quellbract drinks in the melody as the host produces it. The host keeps singing, but the leaves muffle the sound the way a hand laid flat on a struck bell does, and almost none of it gets out. The quellbract swells as it feeds and sends out runners, which seed more quellbracts along the same stand.

A heavily infested reed-line still looks green and healthy. It is nearly silent, though, and very little of its melody reaches the water or the roots.

### What the quiet costs

The gaeic singers keep a marsh passable. Their melody draws on the water table and holds the channel banks firm, so a path stays open through mud that would otherwise close over it. When quellbracts smother a stand, that work stops. The change is slow at first, and then the banks slump all at once. A reliable ford can turn to sucking mire over a season, and in some places the ground dries out instead.

People usually notice the damage long before anyone wades in and finds the leaves folded over the reeds. By then the runners have spread through the whole stand.

Cutting a quellbract off its host is dangerous work. When someone pries at it, it whips its bracts open and lashes out with its root-fringe. It then scrambles from reed to reed faster than a wader can follow, looking for another singer to close over. Fire hurts it badly, and it will not settle on a singer that has been burned.

### Hooks

*The ford that closed.* A marsh-track that has carried foot traffic for a generation became impassable in a single wet season, when its firm banks turned to bottomless mire. The people who depend on the crossing want to know why before the traders who use it settle on another route for good. The reeds that held the banks are still standing, but they have gone silent. Quellbracts have closed over them, and nobody has thought to look inside the leaves.

*The collector.* A hedge-singer who works minor gaeic tunes has discovered that a quellbract cut from its host while still swollen holds the stolen melody for a day or two. He can wring the song out and use it in his own small workings. He is breeding quellbracts on a captive line of needlereed and means to sell the trick. He has not yet realized that they will not stay on the line where he keeps them, and any that leave will go looking for other singers.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS — a botanical song-thief, role: skirmisher (mobile, hit-and-reposition, scrambles reed to reed looking for a fresh host; will not stand and trade blows). CR 3. Fills the parasite niche from a different mechanism than a blood/sap-sucker (the leechwithe) and from any siphon-style energy parasite: the quellbract is plant-BODIED and eats the WORKED MELODY a gaeic singer produces, muffling it the way a hand mutes a bell. It is defined entirely positively — no compare-section, no "unlike X" — per the spec and the voice gate.

THE MECHANISM / CANON — gaeic melodies = the lingering echo of Gaea's creation-song, worked as a craft that moves root, stone, soil, water table (world-systems-invariants + magic-gaeic-melodies.md). The quellbract does not work the song; it FEEDS on a gaeic singer's output. Canon-safe: no daemon, no Faesong conflation, no Bryn link. The marsh consequences (banks slump, ford turns to mire) follow directly from the established fact that gaeic singers do hydrological/terrain labor — silencing the labor degrades the terrain. That is the live GM lever (a closing ford with a hidden cause).

FOOD WEB — parasitizes creature-needlereed and the outer growth of root-minds (creature-heartwode, creature-the-mirethrone) in the same stands. Cross-link to the leechwithe: both ride the gaeic reed-stands, but the leechwithe takes fluid (sap/blood) and the quellbract takes the song — they can infest the same reed-line without competing, named here so the batch reads as one ecology. The blacktarn (D3) grazes quellbract-smothered stands flat, which is one of the few things that clears an infestation.

EDGE — cosmology/attunedTo → magic-gaeic-melodies. Verified green-list target. This is the truest single edge: the creature has NO life apart from a gaeic singer's worked melody, which it consumes; attunement-by-dependence. Reverse not authored. Prose names needlereed/root-mind for readability/auto-link, no second edge.

VOICE — definitional opening ("eats song by grafting onto the thing that makes it"); no boldface; straight quotes; no "not X but Y"; no triads; burstiness; italic hooks pointing to GM levers; quest-givers unnamed. NAME "quellbract" = quell (to silence) + bract (the modified leaf it resembles); grep-clean, head -bract 0-use corpus-wide.

REWRITE NOTE — the public text states the fire weakness plainly: the statblock gives fire vulnerability, and the earlier text had the creature "looking for an unburned singer" when pried loose.
