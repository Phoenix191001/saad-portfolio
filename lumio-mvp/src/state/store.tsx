import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import type { ReactNode } from 'react';
import { realToday, virtualToday as computeVirtualToday } from './date';
import { buildSeed } from './seed';
import { storageGet, storageSet } from './storage';
import type { LumioState, ThemeName } from './types';

export const STORAGE_KEY = 'lumio-mvp-v1';

type Action =
  | { type: 'RESET' }
  | { type: 'NEXT_DAY' }
  | { type: 'SET_DAY_OFFSET'; offset: number }
  | { type: 'SET_THEME'; theme: ThemeName };

function isLumioState(value: unknown): value is LumioState {
  if (!value || typeof value !== 'object') return false;
  const v = value as Partial<LumioState>;
  return Boolean(v.config && v.user && v.progress && v.today && Array.isArray(v.catalog));
}

export function loadInitialState(): LumioState {
  const raw = storageGet(STORAGE_KEY);
  if (raw) {
    try {
      const parsed: unknown = JSON.parse(raw);
      if (isLumioState(parsed)) return parsed;
    } catch {
      // fall through to a fresh seed
    }
  }
  return buildSeed(realToday());
}

function reducer(state: LumioState, action: Action): LumioState {
  switch (action.type) {
    case 'RESET':
      return buildSeed(realToday());
    case 'NEXT_DAY':
      return { ...state, dayOffset: state.dayOffset + 1 };
    case 'SET_DAY_OFFSET':
      return { ...state, dayOffset: action.offset };
    case 'SET_THEME':
      return { ...state, user: { ...state.user, theme: action.theme } };
    default:
      return state;
  }
}

interface LumioStore {
  state: LumioState;
  today: Date;
  resetToSeed: () => void;
  nextDay: () => void;
  setTheme: (theme: ThemeName) => void;
}

const LumioStateContext = createContext<LumioStore | null>(null);

export function LumioStateProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadInitialState);

  useEffect(() => {
    storageSet(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const today = useMemo(() => computeVirtualToday(state.dayOffset), [state.dayOffset]);

  const value = useMemo<LumioStore>(
    () => ({
      state,
      today,
      resetToSeed: () => dispatch({ type: 'RESET' }),
      nextDay: () => dispatch({ type: 'NEXT_DAY' }),
      setTheme: (theme: ThemeName) => dispatch({ type: 'SET_THEME', theme }),
    }),
    [state, today],
  );

  return <LumioStateContext.Provider value={value}>{children}</LumioStateContext.Provider>;
}

export function useLumioState(): LumioStore {
  const ctx = useContext(LumioStateContext);
  if (!ctx) throw new Error('useLumioState must be used inside LumioStateProvider');
  return ctx;
}
