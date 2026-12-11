import { describe, expect, it } from 'vitest';
import { levels } from '../../../data';
import { accusative } from '../QuizView';
import type { QuizRecord } from '../records';
import { checkAnswer, emptyRecord, isInProgress, resolveSession, selectAnswer, withFreshSession } from '../quizStore';

const level = levels[1];

/** Tüm soruları verilen doğru/yanlış desenine göre yanıtlayıp kontrol eder. */
function play(rec: QuizRecord, correctPattern: boolean[], prevBest = 0) {
  let r = rec;
  let completed: { score: number; total: number } | undefined;
  level.quiz.slice(0, correctPattern.length).forEach((q, i) => {
    const pick = correctPattern[i] ? q.correctIndex : (q.correctIndex + 1) % 4;
    r = selectAnswer(r, q.id, pick);
    const out = checkAnswer(r, level, q.id, prevBest);
    r = out.record;
    completed = out.completedFull ?? completed;
  });
  return { rec: r, completed };
}

describe('quizStore', () => {
  it('yeni tam oturum 5 soru içerir; yarım değil', () => {
    const rec = withFreshSession(null, level, 'full')!;
    expect(rec.session!.qids).toHaveLength(5);
    expect(isInProgress(rec.session)).toBe(false);
  });

  it('LEARN-12: önceki en iyi 3/5, yeni deneme 5/5 → yeni en iyi, best=5, yanlış yok', () => {
    const start = withFreshSession({ ...emptyRecord(), attempts: 1, best: 3 }, level, 'full')!;
    const { rec, completed } = play(start, [true, true, true, true, true], 3);
    expect(completed).toEqual({ score: 5, total: 5 });
    expect(rec.session!.result).toMatchObject({ score: 5, prevBest: 3, isNewBest: true });
    expect(rec.best).toBe(5);
    expect(rec.lastWrongIds).toEqual([]);
  });

  it('LEARN-11: önceki en iyi 4/5, yeni deneme 3/5 → en iyi 4 kalır', () => {
    const start = withFreshSession({ ...emptyRecord(), attempts: 1, best: 4 }, level, 'full')!;
    const { rec } = play(start, [true, true, true, false, false], 4);
    expect(rec.session!.result).toMatchObject({ score: 3, prevBest: 4, isNewBest: false });
    expect(rec.best).toBe(4);
    expect(rec.lastWrongIds).toHaveLength(2);
    expect(rec.attempts).toBe(2);
  });

  it('ilk deneme 0/5 bile "yeni en iyi" sayılır', () => {
    const start = withFreshSession(null, level, 'full')!;
    const { rec } = play(start, [false, false, false, false, false]);
    expect(rec.session!.result?.isNewBest).toBe(true);
  });

  it('yarım oturum "devam ediyor" sayılır, saveQuizScore tetiklenmez', () => {
    const start = withFreshSession(null, level, 'full')!;
    const { rec, completed } = play(start, [true, false, true]);
    expect(isInProgress(rec.session)).toBe(true);
    expect(completed).toBeUndefined();
  });

  it('LEARN-13: yanlış tekrarı yalnızca yanlışları sorar; best/attempts değişmez; düzeltilenler çıkar', () => {
    const first = play(withFreshSession(null, level, 'full')!, [true, false, true, false, true]);
    expect(first.rec.lastWrongIds).toHaveLength(2);

    const retry = withFreshSession(first.rec, level, 'wrong')!;
    expect(retry.session!.qids).toEqual(first.rec.lastWrongIds);

    // ilkini düzelt, ikincisini yine yanlış yap
    let r = retry;
    const [a, b] = retry.session!.qids;
    const qa = level.quiz.find((q) => q.id === a)!;
    const qb = level.quiz.find((q) => q.id === b)!;
    r = checkAnswer(selectAnswer(r, a, qa.correctIndex), level, a, 3).record;
    const out = checkAnswer(selectAnswer(r, b, (qb.correctIndex + 1) % 4), level, b, 3);
    expect(out.completedFull).toBeUndefined();
    expect(out.record.session!.result).toMatchObject({ fixed: 1, isNewBest: false });
    expect(out.record.lastWrongIds).toEqual([b]);
    expect(out.record.best).toBe(first.rec.best);
    expect(out.record.attempts).toBe(first.rec.attempts);
  });

  it('yanlış kaydı yoksa yanlış tekrarı oturumu üretilmez (testten çık)', () => {
    expect(withFreshSession(emptyRecord(), level, 'wrong')).toBeNull();
    expect(resolveSession(null, 'wrong', level).kind).toBe('exit');
  });

  it('resolveSession: oturum yoksa tam oturum üretir ve kalıcılaştırır', () => {
    const r = resolveSession(null, '1', level);
    expect(r.kind).toBe('session');
    if (r.kind === 'session') {
      expect(r.persist).toBe(true);
      expect(r.session.mode).toBe('full');
    }
  });

  it('resolveSession: yarım oturum yenilemede aynen korunur', () => {
    const { rec } = play(withFreshSession(null, level, 'full')!, [true, true]);
    const r = resolveSession(rec, '1', level);
    expect(r.kind === 'session' && !r.persist && r.session.checked.length === 2).toBe(true);
  });

  it('resolveSession: biten tam oturum + ?test=1 sonucu gösterir (yeni oturum açmaz)', () => {
    const { rec } = play(withFreshSession(null, level, 'full')!, [true, true, true, true, false]);
    const r = resolveSession(rec, '1', level);
    expect(r.kind === 'session' && !r.persist && r.session.result?.score === 4).toBe(true);
  });

  it('resolveSession: yarım tam oturum varken ?test=wrong adresi oturumun moduna düzeltilir', () => {
    const { rec } = play(withFreshSession(null, level, 'full')!, [true, true]);
    const r = resolveSession(rec, 'wrong', level);
    expect(r.kind === 'session' && r.urlMode === '1').toBe(true);
  });
});

describe('accusative', () => {
  it('belirtme hâli ekleri', () => {
    expect(accusative(4)).toBe("4'ünü");
    expect(accusative(5)).toBe("5'ini");
    expect(accusative(3)).toBe("3'ünü");
    expect(accusative(2)).toBe("2'sini");
    expect(accusative(1)).toBe("1'ini");
    expect(accusative(0)).toBe("0'ı");
  });
});
