import { useCallback, useEffect, useState } from 'react';

const PREFIX = 'dm:';
const CHANGE_EVENT = 'dm:storage-change';

export function storageKey(key: string): string {
  return key.startsWith(PREFIX) ? key : PREFIX + key;
}

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(storageKey(key));
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(storageKey(key), JSON.stringify(value));
  } catch {
    // Depolama dolu veya kapalı: sessizce yoksay, uygulama bellekte çalışmaya devam eder.
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: storageKey(key) }));
}

export function removeStorage(key: string): void {
  try {
    window.localStorage.removeItem(storageKey(key));
  } catch {
    // yoksay
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: storageKey(key) }));
}

/** JSON olarak localStorage'a yazan state. Anahtarlar 'dm:' önekiyle saklanır. */
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => readStorage(key, initial));

  useEffect(() => {
    const full = storageKey(key);
    const sync = (e: Event) => {
      if (e instanceof StorageEvent && e.key !== full) return;
      if (e instanceof CustomEvent && e.detail !== full) return;
      setValue(readStorage(key, initial));
    };
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
    // initial bilinçli olarak bağımlılık dışı: yalnızca ilk değer olarak kullanılır.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      const prev = readStorage<T>(key, initial);
      const resolved = typeof next === 'function' ? (next as (p: T) => T)(prev) : next;
      writeStorage(key, resolved);
      setValue(resolved);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  );

  return [value, set] as const;
}
