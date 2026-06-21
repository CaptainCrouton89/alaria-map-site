---
id: "creature-oathwrack"
name: "The Oathwrack"
entityType: creature
blurb: "A spirit that manifests between shield-siblings the instant one breaks the warband oath, striking the oathbreaker at range through the bond it knows by name."
tags: ["creature", "spirit", "daemon-cult", "true-name", "artillery"]
weight: minor
atmosphere: dangerous
relations:
  - { rel: culture, kind: worships, target: "daemon-krovaxi", note: "it is K'rovaxi's oath made enforcer — the Iron Father gives a brother and a weapon in one gesture and eats the oath that binds them, and the oathwrack is what manifests when that oath is broken, striking the breaker through the violated bond by the true name spoken when it was sworn" }
role: artillery
statblocks:
  - { id: oathwrack-dnd5e, system: dnd5e, label: "Standard", cr: 2 }
review:
  aiWritten: false
  action: keep
---
An oathwrack is what a broken shield-oath becomes for as long as it takes to find the one who broke it. K'rovaxi, the Iron Father every orc warband names when the question is who do you owe, gives a brother and a weapon in the same gesture and feeds on the oath that binds the two together. That oath is sworn aloud, with the true name of the swearer in it, and the daemon keeps the name the way it keeps the debt. When a shield-sibling betrays the oath — turns on the brother, sells the warband, throws down the weapon and runs — the broken bond does not simply lapse. It manifests. A figure of cold iron-light forms in the space between the sworn, takes the true name out of the violated oath, and goes to collect from the one the name belongs to.

It strikes through the bond, not across the ground. An oathwrack does not chase and cannot be hidden from, because it is not tracking a body; it is holding a true name, and the name tells it where the oathbreaker stands on any plane and lets its strike pass through cover and armor and crowd as if none of it were there, the way the betrayal passed through everything the oath was supposed to hold. It will harm no one else. Stand between it and its target and it strikes past you; the unforsworn are nothing to it. Only the breaker, and any who knowingly shield the breaker and so take a share of the broken faith, are anything it can touch at all. It is K'rovaxi's distinction made into a weapon: not the daemon of killing, who is the rival Sainu, but the daemon of the oath, and the oathwrack kills only the failure of one.

It unravels when the account is closed — when the oathbreaker is dead, or has atoned by the warband's own terms and been taken back, or when the brother who was betrayed releases the oath aloud and frees the name. Until one of those, it persists, patient and exact, between a betrayal and its answer.

### Hooks

*The one who ran.* A man who broke a warband oath a year ago and built a quiet new life has begun to be hunted by something that walks through walls and ignores his bodyguards entirely, and he wants it stopped, and the only people who can stop it are the brothers he forsook, who would have to choose between releasing the oath that is killing him and letting it finish what their honor says it should.

*The wrong shield.* A crew has been hired to protect a client from an iron-light figure that keeps appearing in locked rooms, and the longer they stand between it and him the more it begins to strike at them too, because by guarding a known oathbreaker they have started to take on a share of his broken faith — and no one told them what their client did, or that the protection contract is slowly making them targets the thing is allowed to kill.

<!-- author-notes -->
GM answers (mysteries-must-have-answers):

WHAT IT IS / NICHE. A CR2 spirit, role: artillery — the batch's CR FLOOR (seed-assigned; the seed's spread is CR 2/4/7/10/16, so 2 is this batch's bottom, satisfying "span the assigned band" — the generic "≥1 at CR ≤1" default is overridden by the seed's explicit floor of 2). Minor/footnote weight: deliberately the shortest entry, with NO internal section headers (only the opener prose + Hooks), to break the batch's silhouette — the read-five gate wants footnote beasts to carry no header march. Concept: a true-name spirit that manifests when a K'rovaxi shield-oath is broken and strikes the oathbreaker at range through the violated bond. Artillery expression: it is a pure ranged striker (Oathstrike, 120 ft) whose strike ignores cover/armor/intervening bodies (it strikes through the bond, not across the ground) and that can ONLY damage the oathbreaker (and knowing shielders) — a hyper-targeted artillery, the opposite of an area-thrower.

REASON IT EXISTS / CANON. daemon-krovaxi.md consumed verbatim: "The Iron Father gives a brother and a weapon in the same gesture... and the oath that binds the two is what he eats"; "He is not the daemon of killing; that is Sainu... explicit rivals." The oathwrack is that eaten-oath made enforcer, and the in-body Sainu contrast is the daemon's OWN stated foil (one neighbor, once — not a litany). K'rovaxi is pan-orc and current-cohort (alive — no Golden-Age date). The true-name mechanic touches the spirit/Celestia strand (a true name spoken in the oath), consistent with world-systems-invariants (spirit + true name → Celestia, persists while named); I assert nothing new about the strand beyond "the oath carried the swearer's true name and the daemon kept it." No place-edge: cross-biome warband routes (the seed's option) — it manifests wherever a warband's oath breaks, so prose-only, no originatedIn.

EDGE (verified TYPE + existence). culture/worships → daemon-krovaxi (confirmed entityType: daemon). Correct wave-5 use; one direction; reverse computes. Single edge (the worship spine), fitting a minor-weight footnote.

DEDUP / WHAT IT IS NOT. Distinguished briefly in-body from Sainu (kills without the oath) — the daemon's canonical rival. Against the same-batch creatures: it knows ONE true name (the oath-name of one breaker), not a list of public deaths (Namelist) and not a hoard of the dead (litanarch); it is an enforcer of a living betrayal, not a grief-haunt or a name-sovereign. Distinct from a generic avenging-spirit/revenant: it is not the wronged party returning (the betrayed brother is alive and can RELEASE it), but an external enforcement of the oath itself, narrowly able to harm only the breaker and knowing shielders.

RESOLUTION BEAT = NONE. Three off-switches (the breaker dies / atones and is taken back / the betrayed brother releases the oath aloud) — a knowable resolution, none of the four banned beats. NO residue section (forbidden on minor/footnote anyway; an unraveling spirit leaves nothing). The hooks turn on the social choice (release vs let-it-finish; the unwitting shield), not on combat.

VOICE. No boldface, straight quotes, definitional opening ("what a broken shield-oath becomes for as long as it takes to find the one who broke it"). Burstiness, no rule-of-three. No "not undead" disclaimer (a manifest oath-spirit is plainly not a risen corpse; that disclaimer is spent only on the Namelist this batch). No headers in the body proper — only Hooks — the batch's deliberately minimal silhouette.

NAME. "Oathwrack" = oath + wrack (ruin/wreckage; what an oath becomes when wrecked). grep head-check: "-wrack" corpus head appears on creature-leewrack (1 prior, unrelated) and as a prefix on creature-wracksexton; -wrack is not a reserved/retired/at-2 head, so 1 prior + this is acceptable and Oathwrack is the only -wrack in this batch. Slug creature-oathwrack grep-clean. Seed-assigned name kept.

STATBLOCK. oathwrack-dnd5e CR2, PB+2. Medium aberration (oath-spirit), lawful neutral. HP 39 (7d8+7; flat 7 = CON+1 × 7). Fly 40 (hover), no walk authored (a manifest spirit; omitted walk renders nothing per README). Oathstrike: Ranged Spell Attack +5 (2+3 DEX), 120 ft, 10 (2d6+3) force; Multiattack two Oathstrikes. Bound to the Oath (can only damage the oathbreaker + knowing shielders) and Knows the Name (auto-locates the breaker on any plane; cannot be hidden from) carry the fiction. Truesight 30 (sees the bond). Perception +4 → passive 14. statlint target 0w.
