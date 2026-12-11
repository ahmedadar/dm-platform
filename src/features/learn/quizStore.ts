// Test oturumu için saf mantık (UX-SPEC §3.3). React/localStorage bilmez; LevelPage ve testler kullanır.
import type { Level } from '../../data/types';
import type { QuizRecord, QuizResult, QuizSession } from './records';

export type UrlMode = '1' | 'wrong';

export const QUIZ_SIZE = 5;
export const LETTERS = ['A', 'B', 'C', 'D'] as const;

export function emptyRecord(now = new Date()): QuizRecord {
  return { best: 0, attempts: 0, lastWrongIds: [], updatedAt: now.toISOString() };
}

export function isComplete(s: QuizSession): boolean {
  return s.qids.length > 0 && s.qids.every((q) => s.checked.includes(q));
}

/** İlk kontrol edilmemiş sorunun indeksi (tamamsa qids.length). */
export function currentIndex(s: QuizSession): number {
  const i = s.qids.findIndex((q) => !s.checked.includes(q));
  return i === -1 ? s.qids.length : i;
}

/** Oturum yarım mı? (en az 1 soru işaretli, hepsi değil) */
export function isInProgress(s: QuizSession | undefined): s is QuizSession {
  return !!s && s.checked.length > 0 && !isComplete(s);
}

function validFor(s: QuizSession, level: Level): boolean {
  const ids = new Set(level.quiz.map((q) => q.id));
  return s.qids.length > 0 && s.qids.every((q) => ids.has(q));
}

export function newFullSession(level: Level): QuizSession {
  return { mode: 'full', qids: level.quiz.map((q) => q.id), answers: {}, checked: [] };
}

export function newWrongSession(level: Level, rec: QuizRecord | null): QuizSession | null {
  const ids = new Set(level.quiz.map((q) => q.id));
  const qids = (rec?.lastWrongIds ?? []).filter((q) => ids.has(q));
  return qids.length ? { mode: 'wrong', qids, answers: {}, checked: [] } : null;
}

/** Açık bir "baştan başla / yeniden çöz / yanlışları tekrar et" eylemi için taze oturum yazar. */
export function withFreshSession(
  rec: QuizRecord | null,
  level: Level,
  mode: 'full' | 'wrong',
  now = new Date(),
): QuizRecord | null {
  const base = rec ?? emptyRecord(now);
  const session = mode === 'full' ? newFullSession(level) : newWrongSession(level, base);
  if (!session) return null;
  return { ...base, session, updatedAt: now.toISOString() };
}

export type Resolved =
  | { kind: 'session'; record: QuizRecord; session: QuizSession; persist: boolean; urlMode: UrlMode }
  | { kind: 'exit' };

const toUrl = (m: QuizSession['mode']): UrlMode => (m === 'full' ? '1' : 'wrong');

/** `?test=` değerinden gösterilecek oturumu belirler; gerekiyorsa yeni oturum üretir (persist=true). */
export function resolveSession(
  rec: QuizRecord | null,
  urlMode: UrlMode,
  level: Level,
  now = new Date(),
): Resolved {
  const existing = rec?.session && validFor(rec.session, level) ? rec.session : undefined;
  if (existing && rec) {
    const complete = isComplete(existing);
    const reuse = urlMode === '1' ? existing.mode === 'full' || !complete : existing.mode === 'wrong' || !complete;
    if (reuse) return { kind: 'session', record: rec, session: existing, persist: false, urlMode: toUrl(existing.mode) };
  }
  const mode = urlMode === '1' ? 'full' : 'wrong';
  const fresh = withFreshSession(rec, level, mode, now);
  if (!fresh || !fresh.session) return { kind: 'exit' };
  return { kind: 'session', record: fresh, session: fresh.session, persist: true, urlMode };
}

export function selectAnswer(rec: QuizRecord, qid: string, index: number, now = new Date()): QuizRecord {
  const s = rec.session;
  if (!s || s.checked.includes(qid)) return rec;
  return {
    ...rec,
    session: { ...s, answers: { ...s.answers, [qid]: index } },
    updatedAt: now.toISOString(),
  };
}

export interface CheckOutcome {
  record: QuizRecord;
  /** Tam 5 soruluk deneme bitti: saveQuizScore çağrılmalı */
  completedFull?: { score: number; total: number };
}

/** Sorunun kontrolü; oturum bittiyse sonucu ve kalıcı alanları (best/attempts/lastWrongIds) hesaplar. */
export function checkAnswer(
  rec: QuizRecord,
  level: Level,
  qid: string,
  prevBestFromScores: number,
  now = new Date(),
): CheckOutcome {
  const s = rec.session;
  if (!s || s.checked.includes(qid) || s.answers[qid] === undefined) return { record: rec };
  const checked = [...s.checked, qid];
  const session: QuizSession = { ...s, checked };
  const next: QuizRecord = { ...rec, session, updatedAt: now.toISOString() };
  if (!isComplete(session)) return { record: next };

  const correctOf = (id: string) => level.quiz.find((q) => q.id === id)?.correctIndex;
  const wrongNow = session.qids.filter((id) => session.answers[id] !== correctOf(id));
  const score = session.qids.length - wrongNow.length;

  if (session.mode === 'full' && session.qids.length === QUIZ_SIZE) {
    const prevBest = Math.max(prevBestFromScores, rec.best);
    const isNewBest = rec.attempts === 0 || score > prevBest;
    const result: QuizResult = { score, total: QUIZ_SIZE, prevBest, isNewBest };
    return {
      record: {
        ...next,
        session: { ...session, result },
        best: Math.max(prevBest, score),
        last: score,
        attempts: rec.attempts + 1,
        lastWrongIds: wrongNow,
      },
      completedFull: { score, total: QUIZ_SIZE },
    };
  }

  // Yanlış tekrarı (veya eksik kurgu): en iyi skor değişmez, düzeltilenler lastWrongIds'ten çıkar.
  const fixedIds = session.qids.filter((id) => !wrongNow.includes(id));
  const result: QuizResult = {
    score,
    total: session.qids.length,
    prevBest: Math.max(prevBestFromScores, rec.best),
    isNewBest: false,
    fixed: fixedIds.length,
  };
  return {
    record: {
      ...next,
      session: { ...session, result },
      lastWrongIds: rec.lastWrongIds.filter((id) => !fixedIds.includes(id)),
    },
  };
}
