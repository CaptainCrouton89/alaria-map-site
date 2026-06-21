import type { MonsterRole } from '@/types/codex';

/** Short gloss surfaced as a tooltip — explains what the combat role implies. */
const ROLE_GLOSS: Record<MonsterRole, string> = {
  brute: 'Hits hard and soaks punishment.',
  skirmisher: 'Mobile striker — hits, then repositions.',
  artillery: 'Ranged attacker; fragile up close.',
  controller: 'Shapes the battlefield with zones and debuffs.',
  lurker: 'Ambusher — strikes from concealment.',
  leader: 'Buffs and directs its allies.',
  soldier: 'Disciplined frontline; locks down melee.',
  minion: 'Weak alone; dangerous in numbers.',
};

/**
 * The always-present Neutral descriptor for a monster: a small chip naming the
 * intrinsic combat role (e.g. "Skirmisher"). Rendered regardless of the reader's
 * system — it is the one mechanical hint Neutral view still shows.
 */
export function RoleChip({ role }: { role: MonsterRole }) {
  const label = role[0].toUpperCase() + role.slice(1);
  return (
    <span className="role-chip" title={ROLE_GLOSS[role]}>
      <span aria-hidden className="role-chip__dot" />
      <span className="role-chip__eyebrow">Role</span>
      <span className="role-chip__label">{label}</span>
    </span>
  );
}
