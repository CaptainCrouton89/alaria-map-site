---
id: "creature-underloam"
name: "Underloam"
entityType: creature
blurb: "A mind with no head — a forest-sized fungus thinking slowly under M'Svyla, farming rot and herding the wild fungi and oozes like a patient gardener."
tags: ["creature", "fungal", "forest", "mind", "leader"]
weight: standard
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "1623", note: "the mycelial colony beneath M'Svyla, the slow neighbor the Ix'Lorett have kept the peace with for as long as the Slow Council has met" }
role: leader
statblocks:
  - { id: underloam-dnd5e, system: dnd5e, label: "Standard", cr: 4 }
review:
  aiWritten: false
  action: keep
---
The Underloam is a mind with no head. It is one fungus filling the soil beneath much of M'Svyla as a single connected web, miles of pale thread laced through the loam and the root-mat and the season's fallen leaves, and somewhere across all that wet acreage it is thinking — without hurry, the way the old forest itself might think if it could. There is no center to cut. There is no face to read. It pushes fruiting bodies up into the air when it wants hands or a voice, and the rest of the time it is simply the ground, doing the slow work of turning everything that dies in the forest back into soil.

### One mind under the floor

Pull up a fruiting node and you have taken a fingertip from something that hardly notices. The node was never the creature; the creature is the web, and the web grows another node by the next wet season. This is the first thing the Ix'Lorett teach an outsider who arrives meaning the forest harm: there is nothing here you can kill. Burn a bloom or poison a whole acre, and the Underloam regards the wound the way an old tree regards a snapped branch — as weather, not as an enemy. A thing with no head cannot be beheaded, and a thing that is mostly underground and mostly patient does not frighten and does not bleed out.

### The garden

What separates the Underloam from a merely enormous fungus is that it farms. It tends the lesser decomposers of the forest the way a herder works a flock: it steers the wild fruiting colonies toward the richest rot, walls the aggressive oozes away from the Ix'Lorett villages, and breaks down the forest's deadfall so quickly and so cleanly that M'Svyla's floor stays oddly bare of carrion and rot. Much of why the forest reads as a healthy place, the kind of place where broken people come to mend, is that something underneath is keeping the decay moving and the ground clean. The Underloam does none of this as a kindness. It does it because a well-kept garden feeds the gardener, and the Ix'Lorett simply happen to live on top of the garden and to have had the patience to notice what tends it.

### Two slow councils

The Ix'Lorett, who will give thirty years to a single sculpture and three years to settling one question, are nearly the only people in the world built to hold a conversation with a thing like this. They answer it in spore-scent and in the deliberate planting of marker-fungi, and across seasons a kind of exchange accumulates between the Slow Council above the ground and the slower mind below it. The lizardfolk do not worship the Underloam and do not command it. They keep it as a neighbor — older, slower, and never to be rushed — and the peace between them is as old as the Council itself. The oldest of the Ix'Lorett hold a harder idea: that the Underloam has been at work on something of its own beneath the Unfinished Work for as long as they have been raising that vast sculpture above, and that the two projects may, in a way no one now living will see completed, turn out to be one project. The ones who believe this do not say it often. It is not a comfortable thing to believe about the ground you sleep on.

### Not the wood that wears the dead

A traveler who has heard of the Pale Congregation in the swamps to the west sometimes arrives braced for the Underloam to be the same horror — another mind in the soil, another colony you cannot kill in the field. The shape is the same and the substance is its opposite. The Congregation wears the dead: it hollows out drowned corpses and walks them as its limbs, and it grows by adding people to itself. The Underloam wears nothing at all. It grows its own fruit and would no sooner move into a corpse than a farmer would yoke his own grandfather to the plow. It is not recruiting, and it is not hunting. It is keeping a garden, and on the rare day it raises a hand against a person, it is because that person came at the garden first.

### Hooks

*The slow negotiation.* The Ix'Lorett mean to extend the Unfinished Work into ground the Underloam has long held, and the only honest way through is to ask — a negotiation that will run a full season of planted messages and demands a go-between patient enough not to insult a thing that counts in years. The Council wants an outsider to carry the question, because the lizardfolk are too close to it to ask the part that might give offense, and an offended Underloam is not a war but a slow withdrawal of every quiet thing it does for the forest.

*The poisoned acre.* Someone has been killing the Underloam in patches — a frightened refugee, a southern alchemist after a sample, no one yet knows — and the forest floor is starting to choke with un-rotted deadfall where the web has died back. The Ix'Lorett want the poisoner found before the Underloam concludes the forest itself has turned on it and decides to stop keeping the peace, which it can do simply by going still and letting the rot rise.

*What it is asking about.* A refugee who has spent years learning to read the Underloam's spore-messages claims it has lately begun asking after things it never cared for before: the dead-dark caves under the eastern mountains, the rotting mind in the drowned wood, the other fungal powers of the world. A thing that has only ever tended its own garden has started taking an interest in the neighbors, and they want help understanding why before the Slow Council rules the question too dangerous to keep asking.

<!-- author-notes -->
WHAT IT IS — the MYCELIAL NETWORK MIND slot: a distributed colony intelligence under the forest floor that coordinates its fruiting bodies and the oozes/fungi around it. Role leader, CR 4, standard weight. The statblock ("Underloam Node") is a single fruiting/speaker node; the real organism is the unkillable-in-the-field web. Leader kit: Tend the Garden (a +2 aura to allied plant/ooze creatures), Spur the Colony (directs an ally's reaction-attack), Directed Bloom (a commanded spore-burst control AoE), Lashing Roots (grapple). High Int 16 / Wis 16 / Cha 14 is the signature — it THINKS and can be parleyed with (Slow Counsel), which is what makes it a leader and not a mindless ooze.

CANON-HYGIENE "killing a node does nothing" — stated ONCE, in section 2 ("One mind under the floor"), NOT as the opener (the opener is the definitional "a mind with no head"), and varied in wording (no bound-family litany, no "not undead" lead). Per brief.

DEDUP — the sharpest collision in the batch is vs the Pale Congregation (creature-pale-congregation.md), which is ALSO "one mycelial mind, many bodies, kill a node and nothing happens." REQUIRED "what it is NOT" stated in-prose in its own section. AXES (feeding + mind-character + bodies):
- BODIES: Congregation WEARS THE DEAD (hollowed drowned corpses as limbs); Underloam WEARS NOTHING (grows its own fruiting bodies only). This is the load-bearing distinction, hammered ("a farmer would [not] yoke his own grandfather to the plow").
- CHARACTER: Congregation is a hostile mindless-malevolent RECRUITER (a controller that adds people); Underloam is an INTELLIGENT, negotiable GARDENER/HERDER (a leader that farms fungi/oozes and parleys with the Ix'Lorett). Different role, different feeding (animating corpses vs decomposing litter + farming its garden).
- Distinct from my slot-3 thrallcrown (parasite of the LIVING, many single infections) — Underloam is neither parasite nor corpse-wearer; explicitly "not recruiting and not hunting."

NO RESIDUE SECTION, NO BANNED BEAT (per brief): it is not resolved by killing at all (canon-hygiene), and that is deliberately NOT framed as resolution-beat (i) "killing futile; clearing buys a season; deny it bodies" — there is no "buys a season," no body-denial, no self-renewal-from-the-dead arc. The resolution is that you TREAT WITH it (parley), an axis outside the four banned beats. No "what it leaves behind" section (it is not killed in the field).

LORE-COMPLICATION (set a rule, invert with a grounded named exception): RULE = the Underloam is a benign, peace-keeping neighbor. INVERSION = the OLDEST Ix'Lorett believe it has a centuries-long project of its own beneath the Unfinished Work, aim unknown, possibly convergent with theirs. Grounded (a named faction — the eldest of the Ix'Lorett), left unresolved. Hook 3 escalates it (the Underloam taking interest in the OTHER fungal minds — a deliberate thread to my cave cluster + the Pale Congregation, and to the wider fungal niche).

CANON COHERENCE — m-svyla.md (id 1623): the Ix'Lorett iguana-lizardfolk, "patient beyond human comprehension," the Slow Council near Xia Lake, the 600-year Unfinished Work, M'Svyla as "a place where broken people come to mend." I tie the forest's health/healing to the Underloam's decomposer work WITHOUT overclaiming (it is "much of why," not the sole cause; the Ix'Lorett healing is theirs, the clean floor is the fungus). I do NOT claim the Ix'Lorett built it or that it built the Unfinished Work — only a found, unproven kinship believed by the eldest. The Ix'Lorett regenerative/contemplative culture is the in-world reason a slow fungal mind can be a NEIGHBOR here and almost nowhere else (the "exists here" anchor). No daemon, no strand claim, no magic-source claim — purely biological intelligence. 28 daemon-gate flags untouched.

EDGE (one, one direction; reverse computes): culture/originatedIn → "1623" (M'Svyla). Verified target resolves (m-svyla.md, id 1623). No reverse authored. Prose names Ix'Lorett / Slow Council / Unfinished Work / Pale Congregation / Xia Lake for autolink; no second edge.

NAME — "Underloam": under (beneath the forest floor) + loam (the soil it is and works). A proper name for the singular network-mind. Grep-clean across content/codex/entities/. Not a reserved naming-head. No bold, straight quotes, definitional opening, hard burstiness, no rule-of-three triads, no scholar hedge (quest-givers/eldest unnamed individually).
