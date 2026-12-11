import { competencies } from '../../data/competencies';
import { orceItems } from '../../data/sims';
import type { Competency, OrceItem } from '../../data/types';
import { hashString, seededShuffle } from './seed';

export const ORCE_SESSION_SIZE = 10;
export const ORCE_PER_KIND = 5;
export const ORCE_OPTION_COUNT = 4;
/** Örüntü sayılması için en az tekrar */
export const PATTERN_MIN = 2;

export type Kind = 'gozlem' | 'yorum';
export const KIND_LABEL: Record<Kind, string> = { gozlem: 'gözlem', yorum: 'yorum' };

export interface OrceAnswer {
  kind?: Kind;
  comp?: string;
}

export interface OrceSession {
  seed: number;
  order: string[];
  answers: Record<string, OrceAnswer>;
  /** Gösterilen not (sıra indeksi) */
  idx: number;
  finished?: boolean;
  scoreSaved?: boolean;
}

export interface OrceSummary {
  at: string;
  total: number;
  step1Correct: number;
  step2Correct: number;
  step2Total: number;
  accuracyPct: number;
}

export interface OrceStore {
  session?: OrceSession;
  last?: OrceSummary;
  /** Son etkinlik zamanı (ISO); "Kaldığın yerden devam et" sıralaması için. */
  updatedAt?: string;
}

/** Havuzdan 5 gözlem + 5 yorum çeker ve karıştırır. Yeterli not yoksa null. */
export function pickSessionIds(items: OrceItem[], seed: number): string[] | null {
  const g = items.filter((i) => i.kind === 'gozlem');
  const y = items.filter((i) => i.kind === 'yorum');
  if (g.length < ORCE_PER_KIND || y.length < ORCE_PER_KIND) return null;
  const picked = [
    ...seededShuffle(g, seed).slice(0, ORCE_PER_KIND),
    ...seededShuffle(y, seed ^ 0x9e3779b9).slice(0, ORCE_PER_KIND),
  ];
  return seededShuffle(picked, seed ^ 0x85ebca6b).map((i) => i.id);
}

export function createSession(items: OrceItem[], seed: number, ids?: string[]): OrceSession | null {
  const order = ids && ids.length > 0 ? ids : pickSessionIds(items, seed);
  if (!order) return null;
  return { seed, order, answers: {}, idx: 0 };
}

/** Adım 2 seçenekleri: doğru yetkinlik + 3 çeldirici (önce aynı grup), `item.id` tohumlu. */
export function buildOptionIds(item: OrceItem, comps: Competency[] = competencies): string[] {
  if (!item.competencyId) return [];
  const correct = comps.find((c) => c.id === item.competencyId);
  if (!correct) return [];
  const seed = hashString(item.id);
  const others = comps.filter((c) => c.id !== correct.id);
  const same = seededShuffle(
    others.filter((c) => c.group === correct.group),
    seed,
  );
  const rest = seededShuffle(
    others.filter((c) => c.group !== correct.group),
    seed ^ 0xc2b2ae35,
  );
  const distractors = [...same, ...rest].slice(0, ORCE_OPTION_COUNT - 1).map((c) => c.id);
  return seededShuffle([correct.id, ...distractors], seed ^ 0x27d4eb2f);
}

export function isNoteComplete(item: OrceItem, answer: OrceAnswer | undefined): boolean {
  if (!answer?.kind) return false;
  return item.kind === 'yorum' ? true : answer.comp !== undefined;
}

export function completedCount(session: OrceSession, items: OrceItem[]): number {
  return session.order.filter((id) => {
    const item = items.find((i) => i.id === id);
    return item ? isNoteComplete(item, session.answers[id]) : false;
  }).length;
}

export type NoteResult = 'dogru' | 'yanlis' | 'bekliyor';

/** Bir notun genel sonucu: adım 1 ve (gözlemse) adım 2 doğruysa doğru. */
export function noteResult(item: OrceItem, answer: OrceAnswer | undefined): NoteResult {
  if (!isNoteComplete(item, answer)) return 'bekliyor';
  const step1 = answer?.kind === item.kind;
  const step2 = item.kind === 'gozlem' ? answer?.comp === item.competencyId : true;
  return step1 && step2 ? 'dogru' : 'yanlis';
}

export type ConfusionPattern =
  | { type: 'direction'; direction: 'yorum-gozlem' | 'gozlem-yorum'; count: number; exampleId: string }
  | { type: 'pair'; correctId: string; chosenId: string; count: number; exampleId: string };

export interface OrceEvaluation {
  total: number;
  step1Correct: number;
  step2Correct: number;
  step2Total: number;
  accuracyPct: number;
  wrongIds: string[];
  yorumAsGozlem: number;
  gozlemAsYorum: number;
  patterns: ConfusionPattern[];
  perfect: boolean;
}

export function accuracyPct(step1Correct: number, step2Correct: number, total: number, step2Total: number): number {
  const denom = total + step2Total;
  return denom === 0 ? 0 : Math.round(((step1Correct + step2Correct) / denom) * 100);
}

export function evaluateSession(
  order: string[],
  answers: Record<string, OrceAnswer>,
  items: OrceItem[] = orceItems,
): OrceEvaluation {
  let step1Correct = 0;
  let step2Correct = 0;
  let step2Total = 0;
  let yorumAsGozlem = 0;
  let gozlemAsYorum = 0;
  const wrongIds: string[] = [];
  const yorumAsGozlemIds: string[] = [];
  const gozlemAsYorumIds: string[] = [];
  const pairs = new Map<string, { correctId: string; chosenId: string; count: number; exampleId: string }>();

  for (const id of order) {
    const item = items.find((i) => i.id === id);
    if (!item) continue;
    const a = answers[id];
    let wrong = false;
    if (a?.kind === item.kind) step1Correct++;
    else {
      wrong = true;
      if (item.kind === 'yorum') {
        yorumAsGozlem++;
        yorumAsGozlemIds.push(id);
      } else {
        gozlemAsYorum++;
        gozlemAsYorumIds.push(id);
      }
    }
    if (item.kind === 'gozlem') {
      step2Total++;
      if (a?.comp === item.competencyId) step2Correct++;
      else {
        wrong = true;
        if (a?.comp && item.competencyId) {
          const key = `${item.competencyId}>${a.comp}`;
          const cur = pairs.get(key);
          if (cur) cur.count++;
          else pairs.set(key, { correctId: item.competencyId, chosenId: a.comp, count: 1, exampleId: id });
        }
      }
    }
    if (wrong) wrongIds.push(id);
  }

  const patterns: ConfusionPattern[] = [];
  const directions: ConfusionPattern[] = [];
  if (yorumAsGozlem >= PATTERN_MIN)
    directions.push({ type: 'direction', direction: 'yorum-gozlem', count: yorumAsGozlem, exampleId: yorumAsGozlemIds[0] });
  if (gozlemAsYorum >= PATTERN_MIN)
    directions.push({ type: 'direction', direction: 'gozlem-yorum', count: gozlemAsYorum, exampleId: gozlemAsYorumIds[0] });
  directions.sort((a, b) => b.count - a.count);
  patterns.push(...directions);
  const topPair = [...pairs.values()].sort((a, b) => b.count - a.count)[0];
  if (topPair && topPair.count >= PATTERN_MIN) patterns.push({ type: 'pair', ...topPair });

  return {
    total: order.length,
    step1Correct,
    step2Correct,
    step2Total,
    accuracyPct: accuracyPct(step1Correct, step2Correct, order.length, step2Total),
    wrongIds,
    yorumAsGozlem,
    gozlemAsYorum,
    patterns: patterns.slice(0, 2),
    perfect: wrongIds.length === 0,
  };
}

/** Bir notun tek satırlık alıntısı. */
export function excerpt(text: string, max = 140): string {
  const t = text.replace(/\s+/g, ' ').trim();
  return t.length <= max ? t : `${t.slice(0, max - 1).trimEnd()}…`;
}
