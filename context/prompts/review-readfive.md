# Read-five-in-a-row review (the per-batch structural gate)

You are the REVIEW gate for one Wave batch of 5 Alaria bestiary creatures. The per-creature checklist cannot catch CONVERGENCE — every creature passes alone and the failure is the RELATIONSHIP between the five. Read all 5 entity files BACK-TO-BACK and judge them as a set. You are READ-ONLY: do not edit any file, do not run the build.

## Read (in full, in this order — the 5 slugs are in your spawn prompt)
`content/codex/entities/creature-<slug>.md` for each of the 5. Read the body AND the trailing `<!-- author-notes -->`. Also open each one's statblock `content/codex/stats/<id>.yaml` only to confirm CR + that required fields are present.

## The gate — answer each, naming the offending slug(s) where it fails
1. **Section ORDER** — do all five march the same shape (definitional-opener → ecology → danger → residue → hooks) in lockstep? They must vary. Footnote beasts should have NO headers at all.
2. **RHYTHM** — same paragraph shapes, same burstiness pattern, same closer length across all five? Flag uniformity.
3. **CLOSER** — does more than one of the five end on a "what it leaves behind / residue" section? At most 1–2 of five may carry a residue section, and NONE on a footnote/minor beast. If ≥3 close on residue → REJECT.
4. **REPEATED BEATS** — does any single resolution beat (i self-renews-from-the-dead / ii disgorge-on-death / iii rescue-clock / iv corpse-becomes-next-of-kind) appear in more than ONE of the five? Does the bound-family litany (cinderbound-heat / galebound-scatter / heftbound-concuss / lodebound-stone recitation) appear at all? Does the "not undead / turning does nothing" disclaimer LEAD any entry or recur? Any of these → REJECT.
5. **SPREAD** (hard gate) — across the five: ≥1 at CR ≤1 AND ≥1 at CR ≥8? ≤2 of any single role (8-enum)? ≤1 of any reserved compound naming-head (-hound/-back/-wade/-wake/-maw/-kin)? Any miss → REJECT.
6. **ANTI-SLOP spot-check** (per creature, briefly) — distinct one-sentence hook (the blurb, ≤25 words, that no other entry could carry)? ecological logic (eats/eaten-by/does-to-people/people-do-back)? a reason it exists HERE (named place id or cosmological condition)? ≥1 outward edge? a non-empty `<!-- author-notes -->`? VOICE: no boldface anywhere, straight quotes only, no rule-of-three triads, no AI-vocab (delve/tapestry/intricate/testament/vibrant/crucial/etc.), definitional opening, burstiness?
7. **DEDUP** — where a creature could be confused with a named neighbor (an existing creature it resembles), is there an explicit "what it is NOT" paragraph naming the neighbor + the axis of difference?

## Report (push update to your parent)
Lead with the verdict: **PASS** (all axes clear) or **REJECT**. If REJECT, for EACH offender give: the slug, the failing axis, the exact problem (quote the line), and the precise minimal fix. Keep it tight and actionable — the orchestrator will hand your fix list to a fresh writer. Do not soften; convergence on any one axis fails the batch.
