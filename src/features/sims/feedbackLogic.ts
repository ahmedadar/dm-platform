import { feedbackStartId, feedbackTree } from '../../data/sims';
import type { FeedbackNode, FeedbackOption } from '../../data/types';

export const OPENNESS_START = 50;
export const OPENNESS_STEP = 10;

export type OpennessLevel = 'savunmada' | 'temkinli' | 'acik';

export const OPENNESS_LABEL: Record<OpennessLevel, string> = {
  savunmada: 'Savunmada',
  temkinli: 'Temkinli',
  acik: 'Açık',
};

export function clampOpenness(sumDelta: number): number {
  return Math.min(100, Math.max(0, OPENNESS_START + OPENNESS_STEP * sumDelta));
}

/** Σdelta'dan değil, doğrudan 0–100 değerinden kademe. */
export function opennessLevel(value: number): OpennessLevel {
  if (value < 30) return 'savunmada';
  if (value < 70) return 'temkinli';
  return 'acik';
}

export type Criterion = 'sbi' | 'empati' | 'idp';
/** `criteria` henüz types.ts'te yok; varsa tip-güvenli okunur. */
export type OptionWithCriteria = FeedbackOption & { criteria?: Criterion[] };

export interface PathItem {
  nodeId: string;
  optionIdx: number;
}

export interface FeedbackStore {
  session?: { path: PathItem[]; scoreSaved?: boolean };
  last?: { at: string; openness: number; turns: number };
  /** Son etkinlik zamanı (ISO); "Kaldığın yerden devam et" sıralaması için. */
  updatedAt?: string;
}

export interface ReplayStep {
  node: FeedbackNode;
  option: FeedbackOption;
  optionIdx: number;
  /** Bu seçimden sonraki açıklık */
  openness: number;
}

export interface Replay {
  steps: ReplayStep[];
  /** Cevap bekleyen düğüm (bitişte null) */
  current: FeedbackNode | null;
  ended: boolean;
  /** Bozuk yol / eksik düğüm */
  error: boolean;
  openness: number;
}

export function replayPath(
  path: PathItem[],
  tree: FeedbackNode[] = feedbackTree,
  startId: string = feedbackStartId,
): Replay {
  const steps: ReplayStep[] = [];
  let sum = 0;
  let node: FeedbackNode | undefined = tree.find((n) => n.id === startId);
  if (!node) return { steps, current: null, ended: false, error: true, openness: OPENNESS_START };

  for (const p of path) {
    if (!node) return { steps, current: null, ended: false, error: true, openness: clampOpenness(sum) };
    const option: FeedbackOption | undefined = node.options[p.optionIdx];
    if (!option || node.id !== p.nodeId) return { steps, current: null, ended: false, error: true, openness: clampOpenness(sum) };
    sum += option.delta;
    steps.push({ node, option, optionIdx: p.optionIdx, openness: clampOpenness(sum) });
    if (option.next === null) {
      return { steps, current: null, ended: true, error: false, openness: clampOpenness(sum) };
    }
    node = tree.find((n) => n.id === option.next);
  }
  if (!node) return { steps, current: null, ended: false, error: true, openness: clampOpenness(sum) };
  return { steps, current: node, ended: false, error: false, openness: clampOpenness(sum) };
}

export type DeltaKind = 'up' | 'down' | 'flat';

export function deltaKind(delta: number): DeltaKind {
  return delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat';
}

export function deltaLabel(delta: number): string {
  if (delta > 0) return `Açıklık +${delta}`;
  if (delta < 0) return `Açıklık −${Math.abs(delta)}`;
  return 'Açıklık ±0';
}

export type RubricResult = 'gosterdin' | 'kismen' | 'gosteremedin' | 'firsat-yok';

/** Ölçüt başına: etiketli seçimlerde delta ≥+1 ve ≤−1 var mı? */
export function rubricFor(steps: ReplayStep[], criterion: Criterion): RubricResult {
  const tagged = steps.filter((s) => (s.option as OptionWithCriteria).criteria?.includes(criterion));
  if (tagged.length === 0) return 'firsat-yok';
  const pos = tagged.some((s) => s.option.delta >= 1);
  const neg = tagged.some((s) => s.option.delta <= -1);
  if (pos && neg) return 'kismen';
  if (pos) return 'gosterdin';
  return 'gosteremedin';
}

/** Ağaçta en az bir seçenek `criteria` taşıyor mu? (yoksa rubrik gizlenir) */
export function treeHasCriteria(tree: FeedbackNode[] = feedbackTree): boolean {
  return tree.some((n) => n.options.some((o) => ((o as OptionWithCriteria).criteria?.length ?? 0) > 0));
}
