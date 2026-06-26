---
id: "creature-duskseethe"
name: "the Duskseethe"
entityType: creature
blurb: "A dusk-rising tide of carrion-vermin that boils out of the Al G'hesh dune crust and strips a downed body to clean bone within the hour."
banner: https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/creature-duskseethe/banner.webp
tags: ["creature", "the-wastes", "swarm", "vermin"]
weight: footnote
atmosphere: dangerous
relations:
  - { rel: culture, kind: originatedIn, target: "manual-mpkmfw20-zmzyd", note: "lies out the killing daylight buried under the bone-rich necropolis dune-crust; rises at dusk to feed" }
role: minion
statblocks:
  - { id: creature-duskseethe-dnd5e, system: dnd5e, label: "Standard", cr: 1 }
review:
  aiWritten: false
  action: keep
---
The Duskseethe is a tide of small carrion-vermin — pale, hard-shelled, too many legs, none of them longer than a finger-joint — that strips the dead of the Al G'hesh dunes to clean bone within the hour. It lies out the killing daylight buried a hand's depth under the dune crust, packed in over the bone-rich necropolis ground, and boils up in a spreading mat when the sand cools at dusk. Nothing dies alone out here; the seethe finds the fallen within the hour, and by the next the carcass is bone. It moves toward warmth and wet the way water moves downhill, with no more intent than that. Everything larger in the Wastes either eats the seethe or eats what the seethe leaves, which is why it is the floor the rest of that grim food web stands on. To a rising tide of them, a traveler gone down hurt on the open dunes after sundown is simply the freshest warmth in reach.

One of them is nothing, a thing you crush without noticing. The tide is the danger, and survival means outlasting or outrunning it. Full daylight drives them back under — they parch and die in the white noon glare and will not cross open sun-baked rock — and a hard, turned, close-packed surface gives them nothing to surface through. What they leave is clean bone, picked and dry, and that bone is the stock the Wastes' tornadoes pile into a Wracklimb and the kill a Bonegorge pack will muster over once the seething has moved on. A Barrowtusk that founders and dies on the Al G'hesh fringe is gone to a skeleton before its own herd has wandered out of sight.

*The dusk bell.* A tomb-gate watch on the necropolis fringe rings its bell at sundown, and outsiders take it for a curfew against grave-robbers. It is not. It is to drive the watch's own people behind a sealed door before the seethe rises, and a caravan that talks its way through the gate after the bell is a caravan the keepers have quietly stopped expecting to see again.

*Stripped to order.* A body has surfaced bone-clean on the dunes, the flesh gone but a feud and a debt very much alive, and someone needs to know whether the seethe took a man who fell or a man who was laid out for it. The Duskseethe does not care which, and a killer who has learned that the seethe asks no questions has found a patient, tireless accomplice that leaves no mark a magistrate can read.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. Footnote-weight swarm-vermin minion (role: minion, CR1) — the base of the the-wastes food web, the corpus-deficit niche the wave targets. A ground tide of small carrion-vermin that buries by day under the Al G'hesh dune crust and rises at dusk to strip carrion (or a downed traveler) to bone. No cosmology, no death-strand — pure ecology, as §3/§5 permit for a footnote prey/vermin base.

REASON IT EXISTS HERE. Anchored to the Wastes of Al G'hesh (manual-mpkmfw20-zmzyd), the necropolis dune peninsula given over to the dead (tomb-complexes, ossuary towns). Its bone-rich, sun-scoured ground is exactly the larder a dusk-rising carrion tide needs: buried cool by day, abundant carrion, and a fringe where Wastes megafauna die. The "white noon glare" detail is consistent with welldredge.md's Al G'hesh register.

FOOD-WEB LINKS (required, §8.5): the seethe is the base. It is eaten by / fought over by the Bonegorge (#2, the scavenger pack musters over the kill once the tide moves on); the clean bone it leaves is the bone-stock a Wracklimb (existing, region-the-wastes) self-assembles from; a foundered Barrowtusk (#5, the megafauna) is stripped by the seethe within the hour, feeding the chain. Cross-references the existing Wastes fauna (Wracklimb named in prose) without duplicating it — Wracklimb is a blind tremor-tracking debris-construct, NOT a vermin tide.

RESOLUTION / BEAT. Beat NONE. Its "resolution" is behavioral and environmental: it cannot be killed off, only outlasted (daylight/noon glare drives it under) or denied a surface (hard-packed/turned ground, open sun-baked rock). No death-residue section — forbidden on footnote weight (§5), and honestly it just disperses at dawn. Not the banned "clearing buys a season" beat; the lever is the dusk-window and the surface trick a party can exploit this session.

DEDUP. Not the Wracklimb (construct, not vermin); not a Scaldwhirl (a radiant grit dust-devil, not a living swarm); distinct from any insect swarm elsewhere — this one is specifically the dusk-rising necropolis carrion tide of Al G'hesh, leaving clean bone as a named chain input. No "-hound/-burr/-jack" head; head -seethe is fresh (0 prior corpus use), grep-clean.

EDGE. culture/originatedIn → manual-mpkmfw20-zmzyd (verified region). One direction; reverse computes. No daemon, no attune — a mundane vermin base needs no cosmology.

STATBLOCK. creature-duskseethe-dnd5e, CR1, PB+2. SRD swarm chassis reflavored (swarm of tiny beasts → carrion-vermin tide). Swarm trait + standard swarm condition immunities + nonmagical bludgeoning/piercing/slashing resistance; Strip the Fallen (extra damage vs prone/incapacitated — the downed-traveler horror); Sunfade (daylight/glare drives it under — its limit, mechanized); tremorsense (feels tread). All mods/HP/passive computed by hand; statlint --strict clean. Hooks' quest-givers unnamed (no scholar attribution).
