// Wraps browser storage in try/catch; falls back to an in-memory map if
// storage is unavailable (private browsing, quota, disabled, SSR, tests).

const memory = new Map<string, string>();
let warnedFallback = false;

function useMemoryFallback(reason: unknown) {
  if (!warnedFallback) {
    warnedFallback = true;
    // eslint-disable-next-line no-console
    console.warn('lumio: localStorage unavailable, using in-memory state', reason);
  }
}

export function storageGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch (err) {
    useMemoryFallback(err);
    return memory.has(key) ? memory.get(key)! : null;
  }
}

export function storageSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch (err) {
    useMemoryFallback(err);
    memory.set(key, value);
  }
}

export function storageRemove(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch (err) {
    useMemoryFallback(err);
    memory.delete(key);
  }
}
