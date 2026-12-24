---
id: "creature-reekmuck"
name: "Reekmuck"
entityType: creature
blurb: "A long-billed flyer of the poison marshes of Nashua that dives on its prey and spits a wad of caustic muck into its eyes."
tags: ["creature", "swamp", "flyer", "monstrosity", "artillery"]
weight: standard
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "2921", note: "endemic to the toxic marshes of Nashua; it breathes the poison air no other large flyer can and hunts from above it" }
role: artillery
statblocks:
  - { id: creature-reekmuck-dnd5e, system: dnd5e, label: "Standard", cr: 3 }
review:
  aiWritten: false
  action: keep
---
The reekmuck is a long-billed flyer that hunts over the poison marshes of Nashua. It circles high above the channels until it picks out one target, then dives, spits a wad of caustic muck at it, and climbs away again.

Fumes lie over these marshes in a low haze, thickest in the channels and under the mangroves, and they foul the lungs of anything that walks through them. They ground or poison nearly everything with wings as well. The reekmuck is immune, so it has the sky here almost to itself and can take its time choosing what to attack.

### Hunting the poison air

Reekmucks are born in the fumes. The toxins that leave a Gorathi patrol coughing pass through the bird's blood without harming it, and it can perch and groom itself in a pocket of fumes that would kill a man in an hour. No other large flyer can work the low marsh, so nothing competes with it from the air.

The fumes also keep it fed. Animals and people who breathe too much of them slow down, sicken, and get stuck in the channels, where they are easy to spot from above. The reekmuck eats frogs and waterfowl, and it is just as ready to take a wounded soldier. Many of those soldiers are enemies of the Ix'Vasyla, the lizardfolk who rule Nashua. The Ix'Vasyla have learned to watch for a circling reekmuck the way a sailor watches gulls, because it usually means that something on the ground below has nearly stopped moving.

### The sling

The reekmuck swallows marsh muck and packs it into a dense wad in a gizzard low in its body. The same poisons it lives among turn the muck caustic. At the bottom of a dive the bird spits the whole wad at one creature in a hard, narrow jet of grit and acid. It hits like a slung stone, and then it burns.

The eyes suffer worst. The spray cakes them shut, and anyone left blind and alone in a Nashua channel is likely to be dead within minutes. By then the reekmuck is already climbing, out of reach before anyone can aim a shot back. It circles while it packs the gizzard again, and it will keep this up all day against a party caught on open marsh.

About half of the dangerous creatures in Nashua kill by infection, and the chokedamps of the toxic marshes hunt inside a cloud of choking gas. Precautions against either are wasted on a reekmuck, which gives off no gas and carries no disease. The useful precaution is to keep a watch on the sky.

### Hooks

*The gull that marks the dying.* An Ix'Vasyla war-band fighting a Gorathi incursion has begun using wild reekmucks as spotters. The warriors watch where the birds circle, go there to find the enemy's sick and stragglers, and kill whoever is still alive. A party crossing Nashua, whether to treat with the lizardfolk or to slip past them, will draw a circling bird as soon as one of its members falters. Everyone in the marsh who can see the bird will know where the party is.

*The roost over the only ford.* A reekmuck has nested above the one reliable crossing in the Jiji corridor, and no caravan can ford in daylight without losing an outrider to it. The merchants want the roost cleared. The Ix'Vasyla who control the ford like things as they are. To reach the nest, a party has to climb to high ground that the lizardfolk do not want outsiders holding. Flying up to fight the bird is no easier, because the fumes ground other flyers.

*Soured stock.* A Dengar alchemist will pay well for a reekmuck's gizzard-wad, intact and fresh. The alchemist claims that the bird concentrates Nashua's poisons into a slow caustic far stronger than anything the raw marsh yields, and worth more than its weight. The gizzard must not rupture when the bird falls. The party will have to kill it on the wing and then recover the body before it sinks into the marsh.

<!-- author-notes -->
GM answers:

WHAT IT IS / CANON. Fills the THIN pure-flyer ecology niche (method §3) and the batch's artillery + mid-CR slot (CR 3). Endemic to Nashua (2921), whose canon defining feature is "toxic marshland... toxic fumes rise from stagnant pools... the water is undrinkable" and the Ix'Vasyla's poison-and-attrition doctrine (nashua.md). The reekmuck's whole design is built off that one canon fact: the poison air grounds/kills other large flyers, so a poison-immune flyer owns the sky uncontested and feeds on what the fumes leave slow below — and it weaponizes the marsh's own poison as thrown ammunition (a sharp distinct mechanic over the toxic air, per the seed). Ix'Vasyla reading circling birds = a use, not a taming.

NICHE GUARDRAIL: deliberately classed FLYER, not parasite/disease-vector (those niches are taken/avoided in the fen — hushfluke, cankerwade, greywither). The reekmuck carries NO disease and emits NO gas cloud — its attack is a thrown/spat caustic wad (artillery), explicitly distinguished in-body from a gas-hunter and a plague-carrier.

DEDUP:
- creature-chokedamp (marsh-sludge that hunts INSIDE its own choking-gas cloud): the reekmuck makes no cloud — a single aimed lance from altitude. Explicit one-clause contrast in-body (named neighbor, once).
- creature-cankerwade / creature-greywither / creature-hushfluke (Nashua/fen disease + parasite vectors): the reekmuck is a clean ranged predator, not an infector — stated in-body ("carries no plague"). The "soured gizzard" hook leans on concentration of EXISTING marsh toxin, not a new disease.
- No flyer collision in corpus (Cragsurge is the batch-C ocean flyer, different region/wave; grep-clean).

RESIDUE: none authored (correct per §5) — a shot-down reekmuck is just a carcass the marsh claims (the gizzard hook is a harvest lever, handled as a Hook, not a death-residue section). No "what it leaves behind" section.

VOICE: definitional opening; burstiness; no boldface; straight quotes; no rule-of-three; the dedup is one prose clause + one short paragraph, not the bound-family litany; no "not undead" line (a living beast — omitted). Section order: opening → hunting → the weapon → dedup → hooks (distinct shape from E1/E2/E4/E5).

EDGE: culture/originatedIn → 2921 (Nashua; verified id nashua.md). One direction; originatedIn (region) rather than seed shorthand "inhabits 2921" (inhabits → plane per §7).

ROLE/STAT: artillery (Caustic Sling ranged + blind, Flyby kiting, immune to poison). Statblock creature-reekmuck-dnd5e, CR 3, built fresh on a flyer chassis. Sling DC 12 = 8 + PB(2) + CON(2).

NAME: "Reekmuck" — reek (the poison fume-stench of Nashua) + muck (the caustic wad it slings). Head -muck, palette E, 0-count, grep-clean (creature-reekmuck free). The substance-y register matches corpus neighbors (Chokedamp, Cankerwade). Locked in the ledger.

PROSE PASS: the chokedamps are placed in the toxic marshes, which fill central and western Nashua; the south is drier scrubland. The Caustic Sling's blindness now lasts until someone uses an action to clear the eyes, to match the body. The in-body contrast with chokedamp and the disease-carriers is now one short paragraph about which precautions work; the full dedup reasoning is above. The Ix'Vasyla still do not tame the birds; the body says "wild reekmucks."
