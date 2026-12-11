import { decisionOutcomes, decisionQuestions } from '../../data/sims';
import type { DecisionOutcome, DecisionQuestion } from '../../data/types';
import { dateTr } from './matrixLogic';

export type OutcomeId = 'ac' | 'dc' | 'alt';
export const OUTCOME_ORDER: OutcomeId[] = ['ac', 'dc', 'alt'];
/** Fark ≤ bu değerse sonuç "sınırda" sayılır. */
export const CLOSE_MARGIN = 2;

export interface DecisionState {
  answers: (number | null)[];
  started: boolean;
  completedAt?: string;
  updatedAt?: string;
}

export function emptyDecision(count = decisionQuestions.length): DecisionState {
  return { answers: Array.from({ length: count }, () => null), started: false };
}

export function normalizeDecision(raw: unknown, questions: DecisionQuestion[] = decisionQuestions): DecisionState {
  const base = emptyDecision(questions.length);
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<DecisionState>;
  const answers = questions.map((q, i) => {
    const v = Array.isArray(r.answers) ? r.answers[i] : null;
    return typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < q.options.length ? v : null;
  });
  const all = answers.every((a) => a !== null);
  return {
    answers,
    started: !!r.started || answers.some((a) => a !== null),
    completedAt: all && typeof r.completedAt === 'string' ? r.completedAt : undefined,
    updatedAt: typeof r.updatedAt === 'string' ? r.updatedAt : undefined,
  };
}

export const answeredCount = (answers: (number | null)[]) => answers.filter((a) => a !== null).length;

/** İlk yanıtsız adımın indeksi; hepsi doluysa son adım. */
export function firstOpenStep(answers: (number | null)[]): number {
  const i = answers.findIndex((a) => a === null);
  return i === -1 ? Math.max(0, answers.length - 1) : i;
}

export function totalScores(
  answers: (number | null)[],
  questions: DecisionQuestion[] = decisionQuestions,
): Record<OutcomeId, number> {
  const t: Record<OutcomeId, number> = { ac: 0, dc: 0, alt: 0 };
  questions.forEach((q, i) => {
    const a = answers[i];
    if (a === null || a === undefined) return;
    const s = q.options[a]?.scores;
    if (!s) return;
    t.ac += s.ac;
    t.dc += s.dc;
    t.alt += s.alt;
  });
  return t;
}

export interface Reason {
  questionId: string;
  prompt: string;
  answerLabel: string;
  support: number;
}

export interface DecisionResult {
  totals: Record<OutcomeId, number>;
  winner: OutcomeId;
  runnerUp: OutcomeId;
  margin: number;
  /** fark ≤2 (eşitlik dahil) */
  close: boolean;
  tie: boolean;
  reasons: Reason[];
}

export function rankOutcomes(totals: Record<OutcomeId, number>): OutcomeId[] {
  return [...OUTCOME_ORDER].sort((a, b) => totals[b] - totals[a] || OUTCOME_ORDER.indexOf(a) - OUTCOME_ORDER.indexOf(b));
}

export function topReasons(
  answers: (number | null)[],
  winner: OutcomeId,
  questions: DecisionQuestion[] = decisionQuestions,
  limit = 3,
): Reason[] {
  const all: Reason[] = [];
  questions.forEach((q, i) => {
    const a = answers[i];
    if (a === null || a === undefined) return;
    const opt = q.options[a];
    if (!opt) return;
    all.push({ questionId: q.id, prompt: q.prompt, answerLabel: opt.label, support: opt.scores[winner] });
  });
  // Kararlı sıralama: eşit desteklerde soru sırası korunur
  return all
    .map((r, idx) => ({ r, idx }))
    .sort((x, y) => y.r.support - x.r.support || x.idx - y.idx)
    .map(({ r }) => r)
    .filter((r) => r.support > 0)
    .slice(0, limit);
}

export function computeResult(
  answers: (number | null)[],
  questions: DecisionQuestion[] = decisionQuestions,
): DecisionResult {
  const totals = totalScores(answers, questions);
  const [winner, runnerUp] = rankOutcomes(totals);
  const margin = totals[winner] - totals[runnerUp];
  return {
    totals,
    winner,
    runnerUp,
    margin,
    close: margin <= CLOSE_MARGIN,
    tie: margin === 0,
    reasons: topReasons(answers, winner, questions),
  };
}

export const OUTCOME_HEADING: Record<OutcomeId, string> = {
  ac: 'Önerilen: Değerlendirme Merkezi (Assessment Center, AC)',
  dc: 'Önerilen: Gelişim Merkezi (Development Center, DC)',
  alt: 'Önerilen: Alternatif yöntem',
};

export const OUTCOME_SHORT: Record<OutcomeId, string> = {
  ac: 'Değerlendirme Merkezi (AC)',
  dc: 'Gelişim Merkezi (DC)',
  alt: 'Alternatif yöntem',
};

/** "Ne zaman kullanılmamalı?" — bilgi tabanı §1.2 (6 madde). */
export const AVOID_ITEMS: string[] = [
  'Salt teknik bilgi, mevzuat veya yazılım yeterliliği ölçülüyorsa: iş bilgisi testi çok daha ucuz ve geçerlidir.',
  'Düşük karmaşıklıkta, yüksek devirli giriş rollerinde: yapılandırılmış mülakat ve iş örneklemi daha verimlidir.',
  'İş analizi yapılmadıysa ya da rol tanımı belirsizse: egzersiz seçimi ve puanlama keyfileşir.',
  'Karar önceden verildiyse (göstermelik uygulama): etik ve kurumsal itibar riski doğar.',
  'Değerlendiriciler eğitimsizse ya da süre sıkıştırılmışsa: bu uygulama Değerlendirme Merkezi sayılmaz.',
  'Gelişim takibi için bütçe ya da sponsor yoksa: rapor dağıtmak hayal kırıklığı yaratır.',
];

/** Sonuca göre öne çıkan 3 madde (1 tabanlı madde no). */
export const AVOID_BY_OUTCOME: Record<OutcomeId, number[]> = {
  ac: [3, 4, 5],
  dc: [6, 3, 5],
  alt: [1, 2, 3],
};

export function featuredAvoid(id: OutcomeId): string[] {
  return AVOID_BY_OUTCOME[id].map((n) => AVOID_ITEMS[n - 1]);
}

export function getOutcome(id: OutcomeId, outcomes: DecisionOutcome[] = decisionOutcomes): DecisionOutcome | undefined {
  return outcomes.find((o) => o.id === id);
}

export function buildDecisionMarkdown(
  result: DecisionResult,
  answers: (number | null)[],
  date: Date,
  questions: DecisionQuestion[] = decisionQuestions,
  outcomes: DecisionOutcome[] = decisionOutcomes,
): string {
  const outcome = getOutcome(result.winner, outcomes);
  const lines: string[] = [];
  lines.push('# DM Gerekli mi? — Sonuç', '', `Tarih: ${dateTr(date)}`, '');
  lines.push(`## ${OUTCOME_HEADING[result.winner]}`, '');
  if (outcome) lines.push(outcome.description, '');
  if (result.close) {
    lines.push(
      result.tie
        ? `> Sonuç sınırda: ${OUTCOME_SHORT[result.winner]} ve ${OUTCOME_SHORT[result.runnerUp]} eşit puanda.`
        : `> Sonuç sınırda: ${OUTCOME_SHORT[result.runnerUp]} de uygun olabilir.`,
      '',
    );
  }
  lines.push('## Yanıtların', '');
  questions.forEach((q, i) => {
    const a = answers[i];
    lines.push(`${i + 1}. ${q.prompt} → ${a === null || a === undefined ? '—' : q.options[a]?.label ?? '—'}`);
  });
  lines.push('', '## Neden bu öneri?', '');
  result.reasons.forEach((r) => lines.push(`- ${r.prompt} → ${r.answerLabel}`));
  if (outcome) {
    lines.push('', '## Sonraki adımlar', '');
    outcome.nextSteps.forEach((s) => lines.push(`- ${s}`));
  }
  lines.push('', '## Ne zaman kullanılmamalı?', '');
  featuredAvoid(result.winner).forEach((s) => lines.push(`- ${s}`));
  lines.push('', 'Kaynak: DM Atölye, Bölüm 1.2', '');
  return lines.join('\n');
}
