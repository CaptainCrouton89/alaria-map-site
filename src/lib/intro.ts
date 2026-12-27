const INTRO_KEY = 'alaria.introShownAt';
const DAY_MS = 24 * 60 * 60 * 1000;

/** Whether the title card should play: it has not played in this browser in the last 24 hours. */
export function introDue(): boolean {
  try {
    return Date.now() - Number(localStorage.getItem(INTRO_KEY)) >= DAY_MS;
  } catch (error) {
    // Without browser storage it would play on every load, so it never plays.
    if (error instanceof DOMException) return false;
    throw error;
  }
}

export function markIntroShown(): void {
  try {
    localStorage.setItem(INTRO_KEY, String(Date.now()));
  } catch (error) {
    if (!(error instanceof DOMException)) throw error;
  }
}
