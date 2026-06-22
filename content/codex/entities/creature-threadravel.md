---
id: "creature-threadravel"
name: "Threadravel"
entityType: creature
blurb: "A psychic filament thief that steals one living memory from the soul-strand and sells the wound as silence."
tags: ["creature", "aberration", "astral", "mind-psychic", "soul-strand", "thief"]
weight: standard
atmosphere: cursed
relations:
  - { rel: cosmology, kind: attunedTo, target: "plane-life-and-death", note: "works the binding seam where living memory rides close to the Astral soul-road" }
role: controller
statblocks:
  - { id: threadravel-dnd5e-standard, system: dnd5e, label: "Standard", cr: 6 }
review:
  aiWritten: false
  action: keep
---
A Threadravel is a psychic filament thief that steals a single living memory from the soul-strand and leaves the wound quiet. It is long and nearly flat, a ribbon of translucent nerve with hooked fingers along one edge, built for slipping between the Soulchasm's ordered arcs without touching the reef. It waits for the moment a living mind crosses the seam. Then it reaches for one bright thread: a dead child's face, or the oath that kept a guard from selling the gate.

### The theft
A Threadravel cannot take a whole self. That is why people survive it, and why they keep making ruinous bargains afterward. The stolen memory leaves a clean numb channel behind it. A sailor forgets the one warning that would have kept her out of the Dreglethe cloud. A priest remembers every rite except the name of the body he came to escort, and the soul circles the Soulchasm until someone else speaks for it. The creature folds the stolen filament into its belly, where it glows for a few hours before it is digested into psychic warmth and pale scraps for the scavengers.

There is a narrow window to get the strand back. Cut the Threadravel open before digestion finishes and the memory can be drawn out whole, cold, and wet with Astral light. Wait too long and the owner gets a replacement shaped by the wound instead of the thing itself: an invented face, or an oath with its reason missing. That is the seam's cruelest market. The thief sells silence, because silence lets a person keep moving after the loss until the missing thing matters.

### How it works the outcropping
Threadravels use Dreglethe as weather. A swarm stirred into brightness hides the thief's approach and cleans up the scraps after, so the two creatures often appear together even though the scavengers will eat a wounded Threadravel just as eagerly. Lethesunders are the check on that arrangement. The hunter hears the tremor of a stolen filament passing through a Dreglethe cloud and dives for the swarm, often clipping the thief with the same pass.

The Soulchasm tolerates Threadravels at the margin because the road cannot be kept sterile. Too many thefts change that. The outcropping stills, the dead arc wider, and every living traveler feels the warning in their teeth. A Seamnull born from a slackened seam eats Threadravels first after the Dreglethe are gone, because stolen memories have edges and a Seamnull is hungry for edges.

### What it is mistaken for
A souljack clamps one dead soul into a made vessel and makes it serve. A Threadravel performs a smaller crime. It takes one memory riding on a living soul-strand and runs before the road notices. The difference matters at the table: the victim remains alive, responsible, and immediately usable, with one load-bearing absence that can be recovered if the thief is caught in time.

### Hooks
*The missing oath.* A harbor judge crossed the seam to certify a death-road dispute and returned unable to remember the oath that bars him from taking bribes. He knows the gap exists. He also knows every criminal house in port will notice within a day, and the Threadravel that took the oath is still fat with it in the Dreglethe weather.

*The priest with no body.* A death-worker arrives at the Soulchasm with a soul convoy and forgets which corpse belongs to the circling soul he came to release. The dead remain intact, delayed in white arcs. The party has until the Threadravel digests the body-memory before the road accepts a false replacement and sends the wrong grief onward.

*The buyer of silences.* Someone is feeding a Threadravel chosen memories and paying in safe passage through the outcropping. The payments have kept the creature from random theft for weeks. They have also built a private hoard of stolen guilt, and the Soulchasm is beginning to still around the hoard's weight.

<!-- author-notes -->
GM answers: the Threadravel's in-text mysteries have concrete answers. The stolen memory remains recoverable for a few hours inside the creature; after digestion, a false replacement may settle into the wound. The buyer in the third hook is using the creature to remove incriminating memories from living witnesses, then storing the silence-hoard near the seam as leverage.

Canon proof: this creature touches living memory as a surface feature riding with the soul-strand at an Astral/Life-and-Death seam. It does not touch spirit true names, Celestia persistence, shadow sorting, or Malstaris. The edge to `plane-life-and-death` marks the binding-road context; it makes no new plane claim. Soul passage remains Astral/Aurus per invariant; void appears only as collapse pressure elsewhere in the cluster.

What it is not: Souljack binds an entire dead soul into armor with Deoric work; Threadravel steals one living memory and flees. Choirabyss is a psychic court leader; Threadravel is a solitary controller thief. Gravewell is an ambush predator of Force pressure; Threadravel's control is memory absence and psychic misdirection. Void-walker erases by contact; Threadravel leaves a recoverable wound.

Food web: public body names Soulchasm, Dreglethe, Lethesunder, and Seamnull. Dreglethe hide and clean up Threadravel thefts; Lethesunders hunt through those swarms and may wound the thief; Seamnulls eat memory-edged Threadravels after collapse. Existing-fauna dedup is made through souljack (`creature-souljack`) in public prose.

Edge: `cosmology/attunedTo -> plane-life-and-death`, target verified in Wave 13 canon ids. One direction only. I chose Life-and-Death over `plane-specter` because the thief works the death-road binding seam generally; specters are possible victims, not its cosmological anchor.

Name/head: Threadravel uses head `-ravel`, grep-confirmed at 0 suffix uses before authoring. "Thread" ties to the soul-strand; "ravel" marks the theft/unworking. Slug `creature-threadravel` was absent before creation.

Beat/weight: CR6 controller, standard weight. Primary beat is rescue-clock, spent once in the batch: catch or cut open the thief before the stolen memory digests. No death-residue section, no catch-disgorge-on-death beat because the recovery is an active extraction before digestion, no corpse-seeds-next.
