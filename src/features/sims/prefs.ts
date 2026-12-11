import { useCallback } from 'react';
import { useLocalStorage } from '../../lib/useLocalStorage';

export interface Prefs {
  anchors: boolean;
  coachOpen: boolean;
}

export const DEFAULT_PREFS: Prefs = { anchors: true, coachOpen: false };

/** `dm:pref` — BARS (anchors) ve Geri Bildirim (coachOpen) tercihleri tek nesnede saklanır. */
export function usePrefs() {
  const [raw, setRaw] = useLocalStorage<Partial<Prefs>>('pref', {});
  const prefs: Prefs = {
    anchors: typeof raw?.anchors === 'boolean' ? raw.anchors : DEFAULT_PREFS.anchors,
    coachOpen: typeof raw?.coachOpen === 'boolean' ? raw.coachOpen : DEFAULT_PREFS.coachOpen,
  };
  const update = useCallback((patch: Partial<Prefs>) => setRaw((prev) => ({ ...prev, ...patch })), [setRaw]);
  return [prefs, update] as const;
}
