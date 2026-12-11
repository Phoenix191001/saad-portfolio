// Single source of truth for seed data (SRS section 3). Built relative to
// "today" so the account always looks freshly used (SRS state rule 4).
// Full episode scripts and generated poster art are a P2 deliverable; this
// phase only seeds the shapes P2 will fill in.

import { addDays, mondayFirstIndex, toISODate } from './date';
import type { DramaSeed, LumioState } from './types';

export const CATALOG: Omit<DramaSeed, 'art' | 'script'>[] = [
  { id: 'ceo', title: "The CEO's Secret Twin", genre: 'Romance, twist', episodes: 60, freeUpTo: 8 },
  { id: 'heir', title: 'Karachi Nights: The Heir', genre: 'Family drama', episodes: 40, freeUpTo: 8 },
  { id: 'alpha', title: 'Moonlit Alpha', genre: 'Fantasy romance', episodes: 40, freeUpTo: 8 },
  { id: 'bride', title: 'Second Chance Bride', genre: 'Romance', episodes: 52, freeUpTo: 8 },
  { id: 'silk', title: 'Revenge in Red Silk', genre: 'Revenge', episodes: 48, freeUpTo: 8 },
  { id: 'dragon', title: 'Sold to the Dragon King', genre: 'Fantasy', episodes: 36, freeUpTo: 8 },
];

function range(from: number, to: number): number[] {
  const out: number[] = [];
  for (let n = from; n <= to; n++) out.push(n);
  return out;
}

/** Builds the full state object fresh, relative to `baseToday` (SRS section 7). */
export function buildSeed(baseToday: Date): LumioState {
  const today = baseToday;
  const yesterday = addDays(today, -1);
  const since = addDays(today, -63);

  const weekdayIndex = mondayFirstIndex(today); // 0 = Monday
  const week = Array.from({ length: 7 }, (_, i) => (i < weekdayIndex ? 1 : 0));

  return {
    config: {
      freeUpTo: 8,
      dailyKeys: 2,
      dailyAds: 15,
      coinPrice: 60,
      adEvery: 3,
      unlockAdSeconds: 6,
      skipAfter: 5,
      xpPerEpisode: 10,
    },
    user: {
      name: 'Saad',
      since: toISODate(since),
      level: 14,
      xp: 2140,
      streak: 63,
      freezes: 1,
      lastWatchDay: toISODate(yesterday),
      week,
      coins: 120,
      keys: 2,
      adsToday: 3,
      episodesWatched: 412,
      pass: false,
      theme: 'light',
      myList: ['ceo', 'heir', 'alpha', 'silk'],
    },
    progress: {
      ceo: { watched: 8, unlocked: [] },
      heir: { watched: 9, unlocked: [9] },
      alpha: { watched: 3, unlocked: [] },
      bride: { watched: 52, unlocked: range(9, 52) },
      silk: { watched: 0, unlocked: [] },
      dragon: { watched: 0, unlocked: [] },
    },
    today: {
      day: toISODate(today),
      watched: 0,
      noSkip: 0,
      claimed: [],
      sinceAd: 0,
    },
    catalog: CATALOG.map((drama) => ({ ...drama, art: drama.id, script: {} })),
    dayOffset: 0,
  };
}
