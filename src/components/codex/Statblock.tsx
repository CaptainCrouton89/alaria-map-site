'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import type {
  AbilityKey,
  ResolvedStatblock,
  StatblockEntry,
  StatblockSenses,
  StatblockSpeed,
} from '@/types/codex';
import { useSystem } from './SystemProvider';
import { MarkdownContent } from './MarkdownContent';

const MINUS = '\u2212'; // U+2212 typographic minus, per the contract's +N / −N.

const SYSTEM_LABEL: Record<string, string> = { dnd5e: 'D&D 5e' };

const ABILITIES: { key: AbilityKey; short: string }[] = [
  { key: 'str', short: 'STR' },
  { key: 'dex', short: 'DEX' },
  { key: 'con', short: 'CON' },
  { key: 'int', short: 'INT' },
  { key: 'wis', short: 'WIS' },
  { key: 'cha', short: 'CHA' },
];
const ABILITY_NAME: Record<AbilityKey, string> = {
  str: 'Str', dex: 'Dex', con: 'Con', int: 'Int', wis: 'Wis', cha: 'Cha',
};

const abilityMod = (score: number) => Math.floor((score - 10) / 2);
const fmtSigned = (n: number) => (n < 0 ? `${MINUS}${Math.abs(n)}` : `+${n}`);
const fmtMod = (score: number) => fmtSigned(abilityMod(score));

function fmtCr(cr: number): string {
  if (cr === 0.125) return '1/8';
  if (cr === 0.25) return '1/4';
  if (cr === 0.5) return '1/2';
  return String(cr);
}

const titleCase = (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase());

function fmtSpeed(speed: StatblockSpeed): string {
  // Render walk only when authored (so a flyer with no `walk` doesn't read "0 ft."); an explicit
  // `walk: 0` IS defined and still shows "0 ft." (e.g. the galebound, which can't walk).
  const parts: string[] = [];
  if (speed.walk != null) parts.push(`${speed.walk} ft.`);
  if (speed.burrow != null) parts.push(`burrow ${speed.burrow} ft.`);
  if (speed.climb != null) parts.push(`climb ${speed.climb} ft.`);
  if (speed.fly != null) parts.push(`fly ${speed.fly} ft.${speed.hover ? ' (hover)' : ''}`);
  if (speed.swim != null) parts.push(`swim ${speed.swim} ft.`);
  return parts.length ? parts.join(', ') : '0 ft.';
}

function fmtSenses(
  senses: StatblockSenses | undefined,
  wisScore: number,
  perceptionSkill?: number,
): string {
  const parts: string[] = [];
  if (senses?.blindsight != null) parts.push(`blindsight ${senses.blindsight} ft.`);
  if (senses?.darkvision != null) parts.push(`darkvision ${senses.darkvision} ft.`);
  if (senses?.tremorsense != null) parts.push(`tremorsense ${senses.tremorsense} ft.`);
  if (senses?.truesight != null) parts.push(`truesight ${senses.truesight} ft.`);
  // Fallback aligned with the lint: 10 + (skills.perception ?? wisMod), so a perceptive monster
  // that omits `passivePerception` still renders the correct value (a proficient Perception, not
  // the bare WIS mod). Authoring `passivePerception` explicitly is still preferred (see README).
  const passive = senses?.passivePerception ?? 10 + (perceptionSkill ?? abilityMod(wisScore));
  parts.push(`passive Perception ${passive}`);
  return parts.join(', ');
}

// ── leaf renderers ──────────────────────────────────────────────────────────

function MetaLine({ label, children }: { label: string; children: ReactNode }) {
  return (
    <p className="statblock-meta">
      <span className="statblock-meta__label">{label}</span> {children}
    </p>
  );
}

/** One named feature. The name is prepended to the markdown as `***Name.***` so
 *  it flows inline with the body the way a printed 5e block reads. */
function Entry({ name, text }: StatblockEntry) {
  return (
    <div className="statblock-entry">
      <MarkdownContent content={`***${name}.*** ${text}`} />
    </div>
  );
}

function EntrySection({
  title,
  entries,
  intro,
}: {
  title?: string;
  entries?: StatblockEntry[];
  intro?: string;
}) {
  if (!entries || entries.length === 0) return null;
  return (
    <div className="statblock-section">
      {title && <h4 className="statblock-section__head">{title}</h4>}
      {intro && <p className="statblock-section__intro">{intro}</p>}
      {entries.map((e, i) => (
        <Entry key={`${e.name}-${i}`} name={e.name} text={e.text} />
      ))}
    </div>
  );
}

// ── the card ────────────────────────────────────────────────────────────────

function StatCard({ block, systemLabel }: { block: ResolvedStatblock; systemLabel: string }) {
  const { defense, abilities } = block;

  const saveStr = ABILITIES
    .map((a) => {
      const v = block.saves?.[a.key];
      return v == null ? null : `${ABILITY_NAME[a.key]} ${fmtSigned(v)}`;
    })
    .filter(Boolean)
    .join(', ');

  const skillStr = Object.entries(block.skills ?? {})
    .map(([k, v]) => `${titleCase(k)} ${fmtSigned(v)}`)
    .join(', ');

  // The authored Perception skill bonus (case-insensitive key match), for the passive fallback.
  const perceptionSkill = Object.entries(block.skills ?? {})
    .find(([k]) => k.toLowerCase().replace(/[^a-z0-9]/g, '') === 'perception')?.[1];

  const legendaryIntro =
    block.legendary && block.legendary.length > 0
      ? `The ${block.label} can take ${block.legendaryCount ?? 3} legendary actions, ` +
        `choosing from the options below. Only one legendary action option can be used at a ` +
        `time and only at the end of another creature's turn. The ${block.label} regains ` +
        `spent legendary actions at the start of its turn.`
      : undefined;

  return (
    <div className="statblock-card">
      <span className="statblock-system">{systemLabel}</span>

      <header className="statblock-head">
        <h3 className="statblock-name">{block.label}</h3>
        {block.subtitle && <p className="statblock-subtitle">{block.subtitle}</p>}
      </header>

      <div className="statblock-divider" role="presentation" />

      <div className="statblock-defense">
        <MetaLine label="Armor Class">
          {defense.ac}
          {defense.acSource ? ` (${defense.acSource})` : ''}
        </MetaLine>
        <MetaLine label="Hit Points">
          {defense.hp}
          {defense.hitDice ? ` (${defense.hitDice})` : ''}
        </MetaLine>
        <MetaLine label="Speed">{fmtSpeed(defense.speed)}</MetaLine>
      </div>

      <div className="statblock-divider" role="presentation" />

      <div className="statblock-abilities">
        {ABILITIES.map((a) => (
          <div key={a.key} className="statblock-ability">
            <div className="statblock-ability__name">{a.short}</div>
            <div className="statblock-ability__score">
              {abilities[a.key]}{' '}
              <span className="statblock-ability__mod">({fmtMod(abilities[a.key])})</span>
            </div>
          </div>
        ))}
      </div>

      <div className="statblock-divider" role="presentation" />

      <div className="statblock-meta-block">
        {saveStr && <MetaLine label="Saving Throws">{saveStr}</MetaLine>}
        {skillStr && <MetaLine label="Skills">{skillStr}</MetaLine>}
        {block.damageVulnerabilities?.length ? (
          <MetaLine label="Damage Vulnerabilities">{block.damageVulnerabilities.join('; ')}</MetaLine>
        ) : null}
        {block.damageResistances?.length ? (
          <MetaLine label="Damage Resistances">{block.damageResistances.join('; ')}</MetaLine>
        ) : null}
        {block.damageImmunities?.length ? (
          <MetaLine label="Damage Immunities">{block.damageImmunities.join('; ')}</MetaLine>
        ) : null}
        {block.conditionImmunities?.length ? (
          <MetaLine label="Condition Immunities">{block.conditionImmunities.join(', ')}</MetaLine>
        ) : null}
        <MetaLine label="Senses">{fmtSenses(block.senses, abilities.wis, perceptionSkill)}</MetaLine>
        {block.languages?.length ? (
          <MetaLine label="Languages">{block.languages.join(', ')}</MetaLine>
        ) : null}
        <MetaLine label="Challenge">
          {fmtCr(block.cr)}
          {block.xp != null ? ` (${block.xp.toLocaleString()} XP)` : ''}
        </MetaLine>
        {block.proficiencyBonus != null && (
          <MetaLine label="Proficiency Bonus">{fmtSigned(block.proficiencyBonus)}</MetaLine>
        )}
      </div>

      {(block.traits?.length ||
        block.actions?.length ||
        block.bonusActions?.length ||
        block.reactions?.length ||
        block.legendary?.length ||
        block.lair?.length ||
        block.regionalEffects?.length) ? (
        <div className="statblock-divider" role="presentation" />
      ) : null}

      <EntrySection entries={block.traits} />
      <EntrySection title="Actions" entries={block.actions} />
      <EntrySection title="Bonus Actions" entries={block.bonusActions} />
      <EntrySection title="Reactions" entries={block.reactions} />
      <EntrySection title="Legendary Actions" entries={block.legendary} intro={legendaryIntro} />
      <EntrySection title="Lair Actions" entries={block.lair} intro={block.lairIntro} />
      <EntrySection title="Regional Effects" entries={block.regionalEffects} />

      {block.alsoUsedBy && block.alsoUsedBy.length > 0 && (
        <p className="statblock-alsousedby">
          Also represents:{' '}
          {block.alsoUsedBy.map((e, i) => (
            <span key={e.id}>
              {i > 0 && ', '}
              <Link href={`/codex/${e.id}`}>{e.name}</Link>
            </span>
          ))}
        </p>
      )}
    </div>
  );
}

/**
 * Reader-facing monster statblock. Renders nothing in Neutral or when the active
 * system has no block. With >1 variant it shows a switcher over the variants'
 * labels (default: first). The card is built entirely from the structured
 * {@link ResolvedStatblock} data attached by the build.
 */
export function Statblock({ statblocks }: { statblocks?: Record<string, ResolvedStatblock[]> }) {
  const { system } = useSystem();

  if (system === 'neutral') return null;
  const blocks = statblocks?.[system];
  if (!blocks || blocks.length === 0) return null;
  const systemLabel = SYSTEM_LABEL[system] ?? system;

  // Key the stateful body by the variant set so client-side nav between multi-variant entities
  // (which reuses this component without a remount) resets the active-variant index instead of
  // carrying a stale one — the established "reset state via key" pattern (no setState-in-effect).
  return (
    <StatblockBody
      key={blocks.map((b) => b.id).join('|')}
      blocks={blocks}
      systemLabel={systemLabel}
    />
  );
}

function StatblockBody({ blocks, systemLabel }: { blocks: ResolvedStatblock[]; systemLabel: string }) {
  const [variant, setVariant] = useState(0);
  const idx = Math.min(variant, blocks.length - 1);
  const block = blocks[idx];

  return (
    <section className="statblock" aria-label={`${block.label} — ${systemLabel} statblock`}>
      {blocks.length > 1 && (
        <div className="statblock-variants" role="group" aria-label="Statblock variant">
          {blocks.map((b, i) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setVariant(i)}
              aria-pressed={i === idx}
              className={i === idx ? 'statblock-variant statblock-variant--on' : 'statblock-variant'}
            >
              {b.variantLabel ?? b.label}
            </button>
          ))}
        </div>
      )}
      <StatCard block={block} systemLabel={systemLabel} />
    </section>
  );
}
