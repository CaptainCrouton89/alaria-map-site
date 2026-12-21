export const DISCORD_INVITE = 'https://discord.gg/YdD9WBpC4z';
export const SESSION_VIDEOS_INVITE = 'https://discord.gg/F4j8fDZRND';

const INVITE_KEY = 'alaria.discordInvite';

type Exploration = { pins: string[]; articles: string[]; widths: number };

// Keep only this visit’s progress. Only the fact that we invited the visitor persists.
export function readyForInvite(activity?: { pin: string } | { article: string } | { widths: number }): boolean {
  try {
    if (localStorage.getItem(INVITE_KEY)) return false;
    const saved = sessionStorage.getItem(INVITE_KEY);
    if (saved === 'ready') return true;
    if (!activity) return false;

    const visit: Exploration = saved ? JSON.parse(saved) : { pins: [], articles: [], widths: 0 };
    if ('pin' in activity && !visit.pins.includes(activity.pin)) visit.pins.push(activity.pin);
    if ('article' in activity && !visit.articles.includes(activity.article)) visit.articles.push(activity.article);
    if ('widths' in activity) visit.widths += activity.widths;

    const ready = visit.pins.length >= 3 || visit.articles.length >= 3 || visit.widths >= 3;
    sessionStorage.setItem(INVITE_KEY, ready ? 'ready' : JSON.stringify(visit));
    return ready;
  } catch (error) {
    // Without browser storage the normal Discord links still work, but skip the popup.
    if (error instanceof DOMException || error instanceof SyntaxError) return false;
    throw error;
  }
}

export function markInvited(): boolean {
  try {
    if (localStorage.getItem(INVITE_KEY)) return false;
    localStorage.setItem(INVITE_KEY, 'seen');
    sessionStorage.removeItem(INVITE_KEY);
    return true;
  } catch (error) {
    if (error instanceof DOMException) return false;
    throw error;
  }
}
