import { describe, expect, it } from 'vitest';
import { articles, cases, levels } from '../../../data';
import type { QuizRecord } from '../../learn/records';
import {
  emptyProgressInput,
  formatRelative,
  getEntrySummaries,
  getNextStep,
  getRecommendedLevel,
  getResumeCandidate,
  hasAnyProgress,
  leftOffText,
  type ProgressInput,
} from '../resumeLogic';

const NOW = Date.parse('2026-12-11T12:00:00.000Z');
const T = '2026-12-10T09:00:00.000Z';
const iso = (msAgo: number) => new Date(NOW - msAgo).toISOString();
const HOUR = 3_600_000;
const DAY = 24 * HOUR;

const [L1, L2, L3] = levels.map((l) => l.id);
const SLUG = articles[0].slug;
const CASE_ID = cases[0].id;

const quizRec = (over: Partial<QuizRecord> = {}): QuizRecord => ({
  best: 0,
  attempts: 0,
  lastWrongIds: [],
  updatedAt: T,
  ...over,
});

const midSession = (checkedCount: number, mode: 'full' | 'wrong' = 'full') => ({
  mode,
  qids: ['q1', 'q2', 'q3', 'q4', 'q5'],
  answers: {},
  checked: ['q1', 'q2', 'q3', 'q4', 'q5'].slice(0, checkedCount),
});

function storageOf(keys: string[]) {
  return { length: keys.length, key: (i: number) => keys[i] ?? null };
}

/** Beş aday türünün hepsini aynı `updatedAt` ile kurar. */
function allCandidates(at: string): ProgressInput {
  const input = emptyProgressInput(NOW);
  input.quiz[L2] = quizRec({ attempts: 0, updatedAt: at, session: midSession(2) }); // A
  input.orce = { session: { order: ['a', 'b', 'c'], answers: { a: {} }, idx: 1 }, updatedAt: at }; // C
  input.reads[SLUG] = { read: false, pct: 40, updatedAt: at }; // B
  input.cases[CASE_ID] = { notes: 'tek egzersiz', revealed: false, found: [], updatedAt: at }; // D
  input.matrix = { competencyIds: ['analitik-dusunme'], updatedAt: at }; // E
  return input;
}

describe('hasAnyProgress', () => {
  it('hiç dm: kaydı yoksa false', () => {
    expect(hasAnyProgress(storageOf([]))).toBe(false);
    expect(hasAnyProgress(storageOf(['baska:anahtar', 'theme']))).toBe(false);
  });
  it('yalnızca gezinme/tercih kaydı ilerleme sayılmaz', () => {
    expect(hasAnyProgress(storageOf(['dm:progress:last', 'dm:pref']))).toBe(false);
  });
  it('herhangi bir dm: ilerleme kaydı varsa true', () => {
    expect(hasAnyProgress(storageOf(['dm:quiz:baslangic']))).toBe(true);
    expect(hasAnyProgress(storageOf(['x', 'dm:case:abc']))).toBe(true);
  });
});

describe('getResumeCandidate', () => {
  it('ilk kez gelen (kayıt yok) → null', () => {
    expect(getResumeCandidate(emptyProgressInput(NOW))).toBeNull();
  });

  it('en yeni updatedAt kazanır', () => {
    const input = allCandidates(iso(5 * DAY));
    input.cases[CASE_ID] = { notes: 'not', revealed: false, found: [], updatedAt: iso(1 * HOUR) };
    expect(getResumeCandidate(input)?.kind).toBe('case');
  });

  it('eşit updatedAt: A > C > B > D > E sırası uygulanır', () => {
    const order: string[] = [];
    const input = allCandidates(T);
    order.push(getResumeCandidate(input)!.kind);
    input.quiz[L2] = quizRec({ updatedAt: T });
    order.push(getResumeCandidate(input)!.kind);
    input.orce = null;
    order.push(getResumeCandidate(input)!.kind);
    input.reads[SLUG] = { read: true, pct: 100, updatedAt: T };
    order.push(getResumeCandidate(input)!.kind);
    input.cases[CASE_ID] = null;
    order.push(getResumeCandidate(input)!.kind);
    expect(order).toEqual(['quiz', 'sim', 'article', 'case', 'tool']);
  });

  it('test adayı: 3 soru işaretliyse 4. sorudan, doğru adrese', () => {
    const input = emptyProgressInput(NOW);
    input.quiz[L2] = quizRec({ session: midSession(3) });
    const c = getResumeCandidate(input)!;
    expect(c.title).toBe('Seviye 2 testi · 4. sorudan');
    expect(c.to).toBe(`/ogren/${L2}?test=1`);
  });

  it('test adayı: 0 veya tamamı işaretli oturum aday değil', () => {
    const input = emptyProgressInput(NOW);
    input.quiz[L1] = quizRec({ session: midSession(0) });
    input.quiz[L2] = quizRec({ session: midSession(5) });
    expect(getResumeCandidate(input)).toBeNull();
  });

  it('makale pct sınırı: 4 ve 96 aday değil, 5 ve 95 aday', () => {
    const at = (pct: number) => {
      const input = emptyProgressInput(NOW);
      input.reads[SLUG] = { read: false, pct, updatedAt: T };
      return getResumeCandidate(input);
    };
    expect(at(4)).toBeNull();
    expect(at(96)).toBeNull();
    expect(at(5)?.kind).toBe('article');
    expect(at(95)?.kind).toBe('article');
  });

  it('okundu işaretli makale pct 50 olsa da aday değil', () => {
    const input = emptyProgressInput(NOW);
    input.reads[SLUG] = { read: true, pct: 50, updatedAt: T };
    expect(getResumeCandidate(input)).toBeNull();
  });

  it('vaka: notlar boş veya teşhis açıksa aday değil', () => {
    const input = emptyProgressInput(NOW);
    input.cases[cases[0].id] = { notes: '   ', revealed: false, found: [], updatedAt: T };
    input.cases[cases[1].id] = { notes: 'dolu', revealed: true, found: [], updatedAt: T };
    expect(getResumeCandidate(input)).toBeNull();
  });

  it('simülasyon: bitmiş oturum aday değil, bitmemiş aday', () => {
    const input = emptyProgressInput(NOW);
    input.bars = { session: { order: ['a', 'b'], scores: { a: 3, b: 4 }, idx: 2 }, updatedAt: T };
    expect(getResumeCandidate(input)).toBeNull();
    input.bars = { session: { order: ['a', 'b'], scores: { a: 3 }, idx: 1 }, updatedAt: T };
    expect(getResumeCandidate(input)?.title).toBe('BARS Arenası · 1/2');
  });

  it('karar aracı: 1–5 yanıt aday, tamamlanmış veya 0 yanıt değil', () => {
    const input = emptyProgressInput(NOW);
    input.decision = { answers: [1, 0, null, null, null, null], updatedAt: T };
    expect(getResumeCandidate(input)?.title).toBe('DM gerekli mi? · 2/6 adım');
    input.decision = { answers: [1, 0, 1, 1, 0, 1], completedAt: T, updatedAt: T };
    expect(getResumeCandidate(input)).toBeNull();
    input.decision = { answers: [null, null, null, null, null, null], updatedAt: T };
    expect(getResumeCandidate(input)).toBeNull();
  });
});

describe('zaman metni', () => {
  it('göreli zaman', () => {
    expect(formatRelative(NOW - 30_000, NOW)).toBe('az önce');
    expect(formatRelative(NOW - 3 * HOUR, NOW)).toBe('3 saat önce');
    expect(formatRelative(NOW - 1 * DAY, NOW)).toBe('dün');
    expect(formatRelative(NOW - 5 * DAY, NOW)).toBe('5 gün önce');
  });
  it('yaş ≥ 60 gün ise "{n} ay önce"', () => {
    expect(formatRelative(NOW - 59 * DAY, NOW)).toBe('59 gün önce');
    expect(formatRelative(NOW - 60 * DAY, NOW)).toBe('2 ay önce');
    expect(leftOffText(NOW - 95 * DAY, NOW)).toBe('3 ay önce bıraktın.');
  });
  it('zaman damgası yoksa metin yok', () => {
    expect(leftOffText(0, NOW)).toBeNull();
  });
});

describe('getNextStep', () => {
  it('N1: hiç seviye denenmemişse Seviye 1', () => {
    const s = getNextStep(emptyProgressInput(NOW));
    expect(s.kind).toBe('level');
    expect(s.to).toBe(`/ogren/${L1}`);
    expect(s.label.startsWith('Seviye 1:')).toBe(true);
  });

  it('N1: Seviye 1 denenmiş, Seviye 2 denenmemiş → Seviye 2', () => {
    const input = emptyProgressInput(NOW);
    input.quiz[L1] = quizRec({ attempts: 1, best: 5 });
    input.quizScores[L1] = { best: 5 };
    const s = getNextStep(input);
    expect(s.kind).toBe('level');
    expect(s.to).toBe(`/ogren/${L2}`);
  });

  it('N2: hepsi denenmiş, Seviye 2 en iyi 3/5 → yanlışları tekrar et', () => {
    const input = emptyProgressInput(NOW);
    input.quizScores[L1] = { best: 5 };
    input.quizScores[L2] = { best: 3 };
    input.quizScores[L3] = { best: 4 };
    const s = getNextStep(input);
    expect(s.kind).toBe('review');
    expect(s.label).toBe('Seviye 2: yanlışları tekrar et');
    expect(s.to.startsWith(`/ogren/${L2}?test=`)).toBe(true);
  });

  it('N2: en düşük seviye seçilir; yanlış kaydı varsa ?test=wrong', () => {
    const input = emptyProgressInput(NOW);
    input.quizScores[L1] = { best: 3 };
    input.quizScores[L2] = { best: 2 };
    input.quizScores[L3] = { best: 5 };
    input.quiz[L1] = quizRec({ attempts: 1, best: 3, lastWrongIds: ['q1', 'q2'] });
    expect(getNextStep(input).to).toBe(`/ogren/${L1}?test=wrong`);
  });

  it('getRecommendedLevel: N1 → N2 → null', () => {
    const input = emptyProgressInput(NOW);
    expect(getRecommendedLevel(input)).toEqual({ id: L1, reason: 'new' });
    input.quizScores[L1] = { best: 2 };
    input.quizScores[L2] = { best: 5 };
    input.quizScores[L3] = { best: 5 };
    expect(getRecommendedLevel(input)).toEqual({ id: L1, reason: 'review' });
    input.quizScores[L1] = { best: 4 };
    expect(getRecommendedLevel(input)).toBeNull();
  });

  const allLevelsDone = () => {
    const input = emptyProgressInput(NOW);
    for (const l of levels) input.quizScores[l.id] = { best: 5 };
    return input;
  };

  it('N3: seviyeler tamam, ORCE denenmemiş → ORCE', () => {
    const s = getNextStep(allLevelsDone());
    expect(s.kind).toBe('sim');
    expect(s.to).toBe('/pratik/orce');
  });

  it('N3: ORCE tamam, BARS denenmemiş → BARS', () => {
    const input = allLevelsDone();
    input.simScores.orce = { at: T };
    expect(getNextStep(input).to).toBe('/pratik/bars');
  });

  it('N4: simülasyonlar tamam → okunmamış ilk makale (no sırasıyla)', () => {
    const input = allLevelsDone();
    for (const id of ['orce', 'bars', 'feedback']) input.simScores[id] = { at: T };
    input.readSlugs = [articles[0].slug];
    const s = getNextStep(input);
    expect(s.kind).toBe('article');
    expect(s.to).toBe(`/kutuphane/${articles[1].slug}`);
  });

  it('N5: her şey tamam → "done", en eski simülasyon', () => {
    const input = allLevelsDone();
    input.simScores.orce = { at: iso(2 * DAY) };
    input.simScores.bars = { at: iso(10 * DAY) };
    input.simScores.feedback = { at: iso(1 * DAY) };
    input.readSlugs = articles.map((a) => a.slug);
    const s = getNextStep(input);
    expect(s.kind).toBe('done');
    expect(s.to).toBe('/pratik/bars');
  });
});

describe('getEntrySummaries', () => {
  it('ilk kez gelende ilerleme metni yok, kısa açıklama var', () => {
    const rows = getEntrySummaries(emptyProgressInput(NOW), true);
    expect(rows.map((r) => r.name)).toEqual(['Öğren', 'Kütüphane', 'Pratik', 'Araçlar']);
    expect(rows.every((r) => r.progress === '')).toBe(true);
    expect(rows[0].about).toBe('3 seviye, her biri 5 soruluk test');
  });

  it('sözcüklü ilerleme özeti', () => {
    const input = emptyProgressInput(NOW);
    input.quizScores[L1] = { best: 5 };
    input.readSlugs = [articles[0].slug, articles[1].slug, articles[2].slug];
    input.simScores.orce = { at: T };
    input.matrix = { competencyIds: ['a'] };
    const rows = getEntrySummaries(input, false);
    expect(rows[0].progress).toBe('1/3 seviye tamamlandı');
    expect(rows[1].progress).toBe('3/8 makale okundu');
    expect(rows[2].progress).toBe('1/3 simülasyon denendi');
    expect(rows[3].progress).toBe('Matris taslağın var');
  });

  it('role-play ve rol vakası yarım işleri devam adayı olur', () => {
    const input = emptyProgressInput(NOW);
    input.roleplays = { 'rp-istasyon-emniyet-baski': { turnAnswers: { 'rp1-t1': 0 }, updatedAt: T } };
    expect(getResumeCandidate(input)?.to).toBe('/pratik/roleplay/rp-istasyon-emniyet-baski');

    const input2 = emptyProgressInput(NOW);
    input2.roleCases = { 'rc-istasyon-otp-donusum': { notes: 'Kök neden taslağı', revealed: false, updatedAt: T } };
    expect(getResumeCandidate(input2)?.to).toBe('/vakalar/rol/rc-istasyon-otp-donusum');
  });
});
