---
id: "creature-drovetide"
name: "Drovetide"
entityType: creature
blurb: "A quarter-mile line of small grass-runners that uses noise to drive herds, and people, toward waiting predators, then feeds on what is left."
tags: ["creature", "grass", "swarm", "swarm-vermin", "controller"]
weight: standard
atmosphere: nature
relations:
  - { rel: culture, kind: originatedIn, target: "1141", note: "endemic to the Steppe of Aziirn, where the unbroken grass gives the line room to run a herd for miles" }
role: controller
statblocks:
  - { id: drovetide-dnd5e-standard, system: dnd5e, label: "Standard", cr: 4 }
review:
  aiWritten: false
  action: keep
---
A drovetide is a swarm of thousands of small grass-runners, none longer than a hand, that herds much larger animals across the steppe. The swarm moves as a single line a quarter-mile wide. A grass-runner cannot bring down anything its own size, so the drovetide lives on what other predators kill. It hisses and shakes the grass in front of a herd, and grazing animals always turn away from the noise. By choosing where to make it, the drovetide can steer a herd across miles of open grass to a place the herd cannot escape from, where something larger is waiting to feed.

### How a herd is moved

The grass-runners stay down in the grass, so a person watching a drive sees very little of them. A line of grass bends and springs back as it crosses the plain, with a dry rushing sound like wind, even when the air is still.

When the herd shies from the line, the drovetide watches which way it turns. It gets louder on the side it wants closed and stays quiet on the side it wants the herd to take. It can keep this up for hours. A herd that began the day grazing loose on the open steppe ends up packed into a draw, out on a tongue of land, or against a cut bank, with no room left to run. Then the drovetide goes quiet and leaves the killing to the predators.

### The predators that follow it

A drovetide takes a herd where predators already hunt. It may push the animals against a cut bank where steppe lions are lying up, or out onto the salt-flat where the great raptors take the stragglers. In a box draw, one big predator can hold the mouth and feed for a week. The drovetide eats last. It swarms over what the killers leave and can strip a carcass to clean bone in a night.

The large hunters of the Aziirn grass have learned that a moving drovetide is bringing them meat, and they gather when they notice one. This is what makes it so dangerous to travelers. By itself a drovetide can panic a party and scatter it. It bites anyone who stays in the middle of the line, but a party that keeps moving gets clear of it. The steering is the greater danger. By the time the drovetide goes quiet, it may have spent three hours pushing the party toward the predators it feeds.

### How to break a drive

The people of the plains do not try to fight a drovetide, because the runners are small, spread out, and hidden in the grass. They learn to recognize a drive and get out of it. The sign is a wall of hissing that keeps closing off one direction and leaving another open. The open way leads to the predators, so the right response is to charge straight into the noise. The drovetide depends on its quarry being too frightened to do this, and it cannot hold anything that runs through the line.

Caravans on the Aziirn tracks post a listener at dusk to catch the sound early. A good listener is worth more than a guard. A guard can only fight what reaches the caravan, while a listener can warn the company that it is being herded before the predators are in sight.

### Hooks

*The funnel at the dry wash.* The trade track along the Grand Tolkarsus valley, in the south of the Steppe of Aziirn, has lost two caravans in one season at the same dry wash, which opens off the valley. Both were found scattered and stripped. The survivors all describe a rushing sound at dusk that was not the wind, and a feeling of being pushed. A drovetide is driving travelers into the wash, where the predators it feeds are waiting. The track will stay closed until the caravan company that uses it learns to break through the line instead of running the way it leaves open.

*The drove that changed its master.* An Aziirn herd-clan has had an arrangement with a resident drovetide for generations. The clan lets it cull their own beasts at a set bank, and in return they get the use of the ground it cleans. This year the drovetide has begun driving toward a different bank. The clan does not know what new killer is waiting there, or whether it will stop at cattle.

*The listener went deaf.* A caravan-master's hired listener was hurt on the last crossing and can no longer trust her ears. She will pay to be guided one last time across an open stretch where she knows a drovetide runs, so that she can teach someone else to recognize a drive while she still can. The lesson requires a real drive, so her escort will have to walk into one and get her out again.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. The CR4 swarm-vermin CONTROLLER, weight standard, biome grass. A plains swarm whose whole purpose is to MOVE other animals (the seed spark: "a tide of small things that drives game (and people) by sound and motion, herding a herd toward a kill-ground it doesn't make itself"). Controller role is literal: Driving Clamor steers a target's movement (it does not bite to kill; it herds). The live GM lever: a drovetide spends hours deciding where you will be standing when it goes quiet, and it is steering you toward whatever it feeds — so the encounter is a navigation/perception problem (read the drive, break the closed side) before it is a fight.

ECOLOGY / FOOD-WEB CROSS-REFERENCE (required for a biome batch). The drovetide is the steppe's BEATER — it makes the kill-ground and the existing apex hunters make the kill, then it scavenges the leavings. It is explicitly the prey-mover that feeds the plains predators (steppe lions, great raptors, a box-draw ambusher), tying it into the food web rather than standing alone. Within batch W4-5: it is the mobile counterpart to the sessile creature-lornsward (both engineer where a victim ends up — the lornsward IS the trap and is already underfoot; the drovetide makes no trap of its own and drives you to someone else's). Both are "the plains thing that decides where you die," approached from opposite ends, so the batch's two grass standards are deliberately contrasted, not converged.

WHY HERE. originatedIn 1141 (Steppe of Aziirn) — verified wilderness entity in compiled.json; the unbroken Aziirn grass is exactly the room a quarter-mile drive needs (named in §2 of the biome matrix as a steppe wanting signature fauna). Edge kind culture/originatedIn accepts a place target (precedent: creature-pale-congregation -> 993, creature-sodkin -> 440). One edge, one direction; reverse computes. Prose names the Steppe of Aziirn for auto-link.

DEDUP / "NOT SAMEY." Distinct from existing swarms: creature-hushfluke (a fen blood-parasite swarm, minion, disease-vector — drinks, does not drive), creature-shardroach / creature-wickmoths / creature-glimmerfry (none are herders). Distinct from creature-sodkin (a savanna burrow-COLONY grazer/prey, not a herding line). No name/concept collision. The controller mechanic (steer movement by fear) is distinct from existing controllers like creature-hushgraze (a Psywinds mind-grazer that erodes intention) — the drovetide touches no mind, only the herd's own flight reflex, and §3 makes the counter explicit (charge the closed side; fear is the engine, so refusing to flee breaks the drive).

LORE-COMPLICATION (load-bearing entry earns one). Rule: a drovetide is a danger that steers you onto a killer. Inversion (grounded, named): an Aziirn herd-clan has DOMESTICATED a resident drovetide for generations, letting it cull their own beasts at a fixed bank in a quiet trade — until this year, when the line began driving toward a different bank and a killer the clan can't identify. The useful monster and the lethal one are the same animal; the tension is left unresolved (hook 2).

RESIDUE / BEAT. NO death-residue section (a killed swarm is just dead small bodies — not findable/distinct/a lever). Resolution beat: break the drive by charging the closed side / posting a listener — a real counter, NOT any of the four banned beats (no futile-clearing, no disgorge, no rescue-clock, no corpse-seeds-next). No bound-family litany, no "not undead" line (irrelevant — it is plainly a living swarm).

NAME. "Drovetide" = drove (to drive a herd; a driven herd) + -tide (a moving line/flood that comes on like a tide). Naming-head -tide: grep-clean, 0 prior slug uses (tidelung starts with tide, does not end on it), ledger-checked across both waves. Full name + slug grep-clean. Not a retired/at-2 head, not a reserved pattern.

STATBLOCK. drovetide-dnd5e-standard, CR4, PB+2. Built as a Gargantuan swarm of Tiny beasts (swarm trait + standard swarm condition-immunity set + b/p/s resistance). Driving Clamor (Recharge 4-6) = the controller signature (DC 13 Wis = 8+PB2+con3, forces full-speed movement in the swarm's chosen direction, or frighten if no open lane; a creature that charges into the swarm's space is immune until the end of its next turn, and allies that can hear it have advantage). All mods/skills(perception 3=wis1+PB2)/HP(12d10+36=102, flat36=con3*12)/passive(13) computed by hand; statlint --strict clean.

CHANGED FACTS.
- The dry wash opens off the Grand Tolkarsus valley, which `steppe-of-aziirn` calls the only practical route across the southern steppe. The hook used to put the track anywhere on the steppe.
- A drovetide bites anyone who stays in the middle of the line, as in the statblock. The page used to say it does little real harm.
