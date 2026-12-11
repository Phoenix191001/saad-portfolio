import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useReducedMotion } from './useReducedMotion';
import type { ScreenId } from './types';

type Phase = 'entering' | 'entered' | 'exiting';

interface StackEntry {
  id: ScreenId;
  key: number;
  phase: Phase;
}

interface SheetEntry {
  id: ScreenId;
  key: number;
  visible: boolean;
}

interface RouterValue {
  stack: StackEntry[];
  current: ScreenId;
  canGoBack: boolean;
  navigate: (id: ScreenId) => void;
  back: () => void;
  settleEntry: (key: number) => void;
  sheet: SheetEntry | null;
  openSheet: (id: ScreenId) => void;
  closeSheet: () => void;
}

const RouterContext = createContext<RouterValue | null>(null);

const SLIDE_MS = 240;
const SHEET_MS = 280;

export function RouterProvider({
  initial,
  children,
}: {
  initial: ScreenId;
  children: ReactNode;
}) {
  const reducedMotion = useReducedMotion();
  const nextKey = useRef(1);
  const [stack, setStack] = useState<StackEntry[]>([{ id: initial, key: 0, phase: 'entered' }]);
  const [sheet, setSheet] = useState<SheetEntry | null>(null);

  const navigate = useCallback(
    (id: ScreenId) => {
      const key = nextKey.current++;
      setStack((prev) => [...prev, { id, key, phase: reducedMotion ? 'entered' : 'entering' }]);
      if (!reducedMotion) {
        // let the browser paint the off-screen position before animating in
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setStack((prev) => prev.map((e) => (e.key === key ? { ...e, phase: 'entered' } : e)));
          });
        });
      }
    },
    [reducedMotion],
  );

  const back = useCallback(() => {
    setStack((prev) => {
      if (prev.length <= 1) return prev;
      const top = prev[prev.length - 1];
      if (reducedMotion) {
        return prev.slice(0, -1);
      }
      return prev.map((e) => (e.key === top.key ? { ...e, phase: 'exiting' } : e));
    });
  }, [reducedMotion]);

  // called when an exiting screen's transition ends, to actually unmount it
  const settleEntry = useCallback((key: number) => {
    setStack((prev) => (prev[prev.length - 1]?.key === key ? prev.slice(0, -1) : prev));
  }, []);

  const openSheet = useCallback(
    (id: ScreenId) => {
      const key = nextKey.current++;
      setSheet({ id, key, visible: reducedMotion });
      if (!reducedMotion) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setSheet((prev) => (prev && prev.key === key ? { ...prev, visible: true } : prev));
          });
        });
      }
    },
    [reducedMotion],
  );

  const closeSheet = useCallback(() => {
    setSheet((prev) => {
      if (!prev) return prev;
      if (reducedMotion) return null;
      return { ...prev, visible: false };
    });
  }, [reducedMotion]);

  const value = useMemo<RouterValue>(
    () => ({
      stack,
      current: stack[stack.length - 1].id,
      canGoBack: stack.length > 1,
      navigate,
      back,
      settleEntry,
      sheet,
      openSheet,
      closeSheet,
    }),
    [stack, navigate, back, settleEntry, sheet, openSheet, closeSheet],
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterValue {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used inside RouterProvider');
  return ctx;
}

export const MOTION_DURATIONS = { slide: SLIDE_MS, sheet: SHEET_MS };
