// Data model per SRS section 7. P0 only establishes the shape and the
// load/save/reset/today plumbing — the rule engine (FR-01..FR-20) is P4.

export type ThemeName = 'light' | 'dark';

export interface LumioConfig {
  freeUpTo: number;
  dailyKeys: number;
  dailyAds: number;
  coinPrice: number;
  adEvery: number;
  unlockAdSeconds: number;
  skipAfter: number;
  xpPerEpisode: number;
}

export interface LumioUser {
  name: string;
  since: string; // ISO date
  level: number;
  xp: number;
  streak: number;
  freezes: number;
  lastWatchDay: string; // ISO date
  week: number[]; // 7 entries, Monday-first
  coins: number;
  keys: number;
  adsToday: number;
  episodesWatched: number;
  pass: boolean;
  theme: ThemeName;
  myList: string[];
}

export interface DramaProgress {
  watched: number;
  unlocked: number[];
}

export type Progress = Record<string, DramaProgress>;

export interface TodayState {
  day: string; // ISO date, the virtual "today" this progress belongs to
  watched: number;
  noSkip: number;
  claimed: string[];
  sinceAd: number;
}

export interface DramaSeed {
  id: string;
  title: string;
  genre: string;
  episodes: number;
  freeUpTo: number;
  art: string;
  script: Record<string, string[]>;
}

export interface LumioState {
  config: LumioConfig;
  user: LumioUser;
  progress: Progress;
  today: TodayState;
  catalog: DramaSeed[];
  /** Days added to the real-world date, moved by the "Next day" demo control (P5/FR-18). */
  dayOffset: number;
}
