---
id: "creature-drovetide"
name: "Drovetide"
entityType: creature
blurb: "A quarter-mile line of grass-runners that herds bigger game by sound, driving panicked prey onto whatever waits to kill."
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
A drovetide is a swarm that drives. Thousands of small grass-runners, none longer than a hand, move across the steppe as one long line a quarter-mile wide, and the line does not hunt the way a pack hunts. It cannot bring down anything its own size. What it does is make noise and motion in front of a herd, a wall of hiss and shudder that a grazing animal will turn away from every time, and it uses that to push — to steer a herd of something far larger across miles of open grass and onto the one piece of ground where the herd has nowhere left to go.

### How a herd is moved

Watch a drovetide work and you see almost nothing, which is the point. The grass-runners stay down in the sward; what crosses the plain is a line of disturbance, grass laying over and springing back, a dry rushing sound like wind that is not blowing. A grazing beast meets that line and shies from it. The drovetide reads the shy and pours sound to the side the herd must not take, closing it off, opening the one way it wants the herd to run, and it does this for hours, patient as weather, until a herd that began grazing loose on open steppe is funneled tight down a draw or out onto a tongue of land or up against a cut bank — somewhere a thing that runs cannot keep running. Then the line falls quiet. The drovetide does not close in for a kill. It has no kill in it. It has only ever been moving the herd to a place, and the place is the weapon.

### What walks behind the drove

A drovetide makes the kill-ground; something else makes the kill. The line drives a herd onto a cut bank where the steppe lions are already lying up, or out onto the salt-flat where the great raptors take the stragglers, or into a box draw where a single big predator can hold the mouth and feed for a week. The drovetide takes its share after, working through what the killers leave, swarming a carcass down to clean bone in a night. It is the steppe's beater, and the apex hunters of the Aziirn grass have learned to read it the way a hawk reads a hound — a drovetide on the move means meat is being brought to someone, and the someones gather. This is why the line is far more dangerous than its own little bodies suggest. By itself a drovetide can panic and scatter a party but barely wound it. The trouble is that the drovetide has spent the last three hours deciding where you will be standing when it goes quiet, and it has been steering you toward whoever it feeds.

### Reading the grass before it reads you

Plainsfolk who live with the drovetide do not fight the line — there is nothing to fight, only grass and a sound. They read it. A wall of hiss that keeps closing one direction and leaving another open is not weather; it is a drive, and the open way is the trap, and the answer is to break for the closed side and take the noise rather than the funnel. A drove pushed hard the wrong way loses its grip; the line cannot hold a quarry that charges into it instead of turning from it, because the whole working depends on the herd's own fear doing the steering. Caravans on the Aziirn tracks post a listener at dusk for exactly this, and a good listener is worth more than a guard, because a guard can only fight what arrives and a listener can tell the company it is being herded before the jaws at the far end of the drive are anything they can see.

### Hooks

*The funnel at the dry wash.* A trade track across the Steppe of Aziirn has lost two caravans in a season at the same dry wash, both found scattered and stripped, and the survivors all tell the same story of a dusk wind that was not wind and a feeling of being pushed. Something has set up a kill at the wash — a drovetide and whatever it feeds — and the track will stay closed until the company that owns it learns to break the drive instead of running where it opens.

*The drove that changed its master.* An Aziirn herd-clan has used a resident drovetide for generations, letting it cull their own beasts at a set bank and taking the cleaned ground in trade, an old quiet arrangement. This year the line has begun driving toward a different bank, and the clan does not know what new killer has moved in at the far end of its own drive, or whether the drovetide is steering their cattle to a thing that will not stop at cattle.

*The listener went deaf.* A caravan-master's hired listener — the one who reads the drives — was hurt on the last crossing and can no longer trust her ears, and she will pay to be guided one last time across the open stretch where she knows a drovetide runs, so she can teach the reading to someone before she is no use to anyone. The crossing is the lesson, and the drove does not pause for lessons.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. The CR4 swarm-vermin CONTROLLER, weight standard, biome grass. A plains swarm whose whole purpose is to MOVE other animals (the seed spark: "a tide of small things that drives game (and people) by sound and motion, herding a herd toward a kill-ground it doesn't make itself"). Controller role is literal: Driving Clamor steers a target's movement (it does not bite to kill; it herds). The live GM lever: a drovetide spends hours deciding where you will be standing when it goes quiet, and it is steering you toward whatever it feeds — so the encounter is a navigation/perception problem (read the drive, break the closed side) before it is a fight.

ECOLOGY / FOOD-WEB CROSS-REFERENCE (required for a biome batch). The drovetide is the steppe's BEATER — it makes the kill-ground and the existing apex hunters make the kill, then it scavenges the leavings. It is explicitly the prey-mover that feeds the plains predators (steppe lions, great raptors, a box-draw ambusher), tying it into the food web rather than standing alone. Within batch W4-5: it is the mobile counterpart to the sessile creature-lornsward (both engineer where a victim ends up — the lornsward IS the trap and is already underfoot; the drovetide makes no trap of its own and drives you to someone else's). Both are "the plains thing that decides where you die," approached from opposite ends, so the batch's two grass standards are deliberately contrasted, not converged.

WHY HERE. originatedIn 1141 (Steppe of Aziirn) — verified wilderness entity in compiled.json; the unbroken Aziirn grass is exactly the room a quarter-mile drive needs (named in §2 of the biome matrix as a steppe wanting signature fauna). Edge kind culture/originatedIn accepts a place target (precedent: creature-pale-congregation -> 993, creature-sodkin -> 440). One edge, one direction; reverse computes. Prose names the Steppe of Aziirn for auto-link.

DEDUP / "NOT SAMEY." Distinct from existing swarms: creature-hushfluke (a fen blood-parasite swarm, minion, disease-vector — drinks, does not drive), creature-shardroach / creature-wickmoths / creature-glimmerfry (none are herders). Distinct from creature-sodkin (a savanna burrow-COLONY grazer/prey, not a herding line). No name/concept collision. The controller mechanic (steer movement by fear) is distinct from existing controllers like creature-hushgraze (a Psywinds mind-grazer that erodes intention) — the drovetide touches no mind, only the herd's own flight reflex, and §3 makes the counter explicit (charge the closed side; fear is the engine, so refusing to flee breaks the drive).

LORE-COMPLICATION (load-bearing entry earns one). Rule: a drovetide is a danger that steers you onto a killer. Inversion (grounded, named): an Aziirn herd-clan has DOMESTICATED a resident drovetide for generations, letting it cull their own beasts at a fixed bank in a quiet trade — until this year, when the line began driving toward a different bank and a killer the clan can't identify. The useful monster and the lethal one are the same animal; the tension is left unresolved (hook 2).

RESIDUE / BEAT. NO death-residue section (a killed swarm is just dead small bodies — not findable/distinct/a lever). Resolution beat: break the drive by charging the closed side / posting a listener — a real counter, NOT any of the four banned beats (no futile-clearing, no disgorge, no rescue-clock, no corpse-seeds-next). No bound-family litany, no "not undead" line (irrelevant — it is plainly a living swarm).

NAME. "Drovetide" = drove (to drive a herd; a driven herd) + -tide (a moving line/flood that comes on like a tide). Naming-head -tide: grep-clean, 0 prior slug uses (tidelung starts with tide, does not end on it), ledger-checked across both waves. Full name + slug grep-clean. Not a retired/at-2 head, not a reserved pattern.

STATBLOCK. drovetide-dnd5e-standard, CR4, PB+2. Built as a Gargantuan swarm of Tiny beasts (swarm trait + standard swarm condition-immunity set + b/p/s resistance). Driving Clamor (Recharge 4-6) = the controller signature (DC 13 Wis = 8+PB2+con3, forces full-speed movement in the swarm's chosen direction, or frighten if no open lane). All mods/skills(perception 3=wis1+PB2)/HP(12d10+36=102, flat36=con3*12)/passive(13) computed by hand; statlint --strict clean.
