import { useEffect, useState } from 'react';
import { readStorage, removeStorage, writeStorage } from './useLocalStorage';

export interface QuizScore {
  score: number;
  total: number;
  /** Bu seviyedeki en yüksek puan */
  best: number;
  /** ISO zaman damgası */
  at: string;
}

export interface SimScore {
  score: number;
  best: number;
  attempts: number;
  at: string;
}

export interface LastVisit {
  path: string;
  title: string;
  at: string;
}

const KEYS = {
  read: 'progress:read',
  quiz: 'progress:quiz',
  sims: 'progress:sims',
  last: 'progress:last',
} as const;

type Listener = () => void;
const listeners = new Set<Listener>();
const notify = () => listeners.forEach((l) => l());

export function getReadArticles(): string[] {
  return readStorage<string[]>(KEYS.read, []);
}

export function markArticleRead(slug: string): void {
  const read = getReadArticles();
  if (read.includes(slug)) return;
  writeStorage(KEYS.read, [...read, slug]);
  notify();
}

export function unmarkArticleRead(slug: string): void {
  writeStorage(
    KEYS.read,
    getReadArticles().filter((s) => s !== slug),
  );
  notify();
}

export function getQuizScores(): Record<string, QuizScore> {
  return readStorage<Record<string, QuizScore>>(KEYS.quiz, {});
}

export function saveQuizScore(levelId: string, score: number, total: number): void {
  const all = getQuizScores();
  const best = Math.max(score, all[levelId]?.best ?? 0);
  writeStorage(KEYS.quiz, { ...all, [levelId]: { score, total, best, at: new Date().toISOString() } });
  notify();
}

export function getSimScores(): Record<string, SimScore> {
  return readStorage<Record<string, SimScore>>(KEYS.sims, {});
}

export function saveSimScore(simId: string, score: number): void {
  const all = getSimScores();
  const prev = all[simId];
  writeStorage(KEYS.sims, {
    ...all,
    [simId]: {
      score,
      best: Math.max(score, prev?.best ?? 0),
      attempts: (prev?.attempts ?? 0) + 1,
      at: new Date().toISOString(),
    },
  });
  notify();
}

export function getLastVisit(): LastVisit | null {
  return readStorage<LastVisit | null>(KEYS.last, null);
}

export function saveLastVisit(path: string, title: string): void {
  const prev = getLastVisit();
  if (prev && prev.path === path && prev.title === title) return;
  writeStorage(KEYS.last, { path, title, at: new Date().toISOString() });
  notify();
}

export function resetProgress(): void {
  Object.values(KEYS).forEach(removeStorage);
  notify();
}

export interface ProgressSnapshot {
  readArticles: string[];
  quizScores: Record<string, QuizScore>;
  simScores: Record<string, SimScore>;
  lastVisit: LastVisit | null;
}

export function getProgressSnapshot(): ProgressSnapshot {
  return {
    readArticles: getReadArticles(),
    quizScores: getQuizScores(),
    simScores: getSimScores(),
    lastVisit: getLastVisit(),
  };
}

/** İlerleme verisine abone olur; her değişiklikte (bu sekme veya başka sekme) güncellenir. */
export function useProgress() {
  const [snapshot, setSnapshot] = useState<ProgressSnapshot>(getProgressSnapshot);

  useEffect(() => {
    const update = () => setSnapshot(getProgressSnapshot());
    listeners.add(update);
    window.addEventListener('storage', update);
    return () => {
      listeners.delete(update);
      window.removeEventListener('storage', update);
    };
  }, []);

  return {
    ...snapshot,
    markArticleRead,
    unmarkArticleRead,
    saveQuizScore,
    saveSimScore,
    resetProgress,
  };
}
