import { barsCases } from '../../data/sims';
import { getCompetency } from '../../data';
import type { BarsCase } from '../../data/types';

export const BARS_CASE_COUNT = 6;
export const BIAS_THRESHOLD = 0.5;

export interface BarsSession {
  order: string[];
  scores: Record<string, number>;
  /** Karşılaştırılmış (kilitlenmiş) vakalar */
  compared: string[];
  idx: number;
  finished?: boolean;
  scoreSaved?: boolean;
}

export interface BarsLast {
  at: string;
  meanSigned: number;
  meanAbs: number;
  exact: number;
  n: number;
}

export interface BarsStore {
  session?: BarsSession;
  last?: BarsLast;
  /** Son etkinlik zamanı (ISO); "Kaldığın yerden devam et" sıralaması için. */
  updatedAt?: string;
}

export type DiffLevel = 'same' | 'near' | 'far';

export interface DiffInfo {
  signed: number; // sen − uzman
  abs: number;
  level: DiffLevel;
  direction: 'high' | 'low' | null;
}

export function diffInfo(user: number, expert: number): DiffInfo {
  const signed = user - expert;
  const abs = Math.abs(signed);
  return {
    signed,
    abs,
    level: abs === 0 ? 'same' : abs === 1 ? 'near' : 'far',
    direction: signed > 0 ? 'high' : signed < 0 ? 'low' : null,
  };
}

export function diffLabel(abs: number): string {
  if (abs === 0) return 'Uzmanla aynı puan';
  if (abs === 1) return '1 puan fark';
  return `${abs} puan fark`;
}

export function directionText(info: DiffInfo): string | null {
  if (info.direction === 'high') return `Uzmandan ${info.abs} puan daha yüksek verdin.`;
  if (info.direction === 'low') return `Uzmandan ${info.abs} puan daha düşük verdin.`;
  return null;
}

/** Geçerli (bilinen yetkinlikli) vakalar. */
export function validCases(cases: BarsCase[] = barsCases): BarsCase[] {
  return cases.filter((c) => !!getCompetency(c.competencyId));
}

/** `?yetkinlik=` olan vakalar öne; kalan sıra korunur (kararlı). Toplam değişmez. */
export function orderCases(cases: BarsCase[], competencyId?: string | null): string[] {
  if (!competencyId) return cases.map((c) => c.id);
  const first = cases.filter((c) => c.competencyId === competencyId);
  const rest = cases.filter((c) => c.competencyId !== competencyId);
  return [...first, ...rest].map((c) => c.id);
}

export function createBarsSession(cases: BarsCase[], competencyId?: string | null): BarsSession {
  return { order: orderCases(cases, competencyId), scores: {}, compared: [], idx: 0 };
}

export interface BarsRow {
  case: BarsCase;
  user: number;
  expert: number;
  info: DiffInfo;
}

export function rowsFor(session: Pick<BarsSession, 'order' | 'scores' | 'compared'>, cases: BarsCase[]): BarsRow[] {
  const out: BarsRow[] = [];
  for (const id of session.order) {
    if (!session.compared.includes(id)) continue;
    const c = cases.find((x) => x.id === id);
    const user = session.scores[id];
    if (!c || user === undefined) continue;
    out.push({ case: c, user, expert: c.expertScore, info: diffInfo(user, c.expertScore) });
  }
  return out;
}

const round3 = (x: number) => Math.round(x * 1000) / 1000;

export function meanSigned(rows: BarsRow[]): number {
  if (rows.length === 0) return 0;
  return round3(rows.reduce((s, r) => s + r.info.signed, 0) / rows.length);
}

export function meanAbs(rows: BarsRow[]): number {
  if (rows.length === 0) return 0;
  return round3(rows.reduce((s, r) => s + r.info.abs, 0) / rows.length);
}

export function exactCount(rows: BarsRow[]): number {
  return rows.filter((r) => r.info.abs === 0).length;
}

export type BiasClass = 'hosgoru' | 'katilik' | 'dengeli';

export function classifyBias(mean: number): BiasClass {
  const m = round3(mean);
  if (m >= BIAS_THRESHOLD) return 'hosgoru';
  if (m <= -BIAS_THRESHOLD) return 'katilik';
  return 'dengeli';
}

/** Puanların ≥4'ü "3" ise merkezi eğilim işareti (6 vakalık tam oturumda). */
export function centralTendency(rows: BarsRow[]): boolean {
  return rows.filter((r) => r.user === 3).length >= 4;
}

/** `trapBias` taşıyan ve farkı ≥1 olan vakalar (ilk `limit`). */
export function trapsFallen(rows: BarsRow[], limit = 4): BarsRow[] {
  return rows.filter((r) => !!r.case.trapBias && r.info.abs >= 1).slice(0, limit);
}

/** En çok saptığın yetkinlik: |fark| toplamı en büyük olan. */
export function worstCompetencyId(rows: BarsRow[]): string | null {
  const sums = new Map<string, number>();
  for (const r of rows) sums.set(r.case.competencyId, (sums.get(r.case.competencyId) ?? 0) + r.info.abs);
  let best: string | null = null;
  let bestVal = 0;
  for (const [id, v] of sums) {
    if (v > bestVal) {
      best = id;
      bestVal = v;
    }
  }
  return best;
}

/** 0,7 biçimi (Türkçe ondalık, 1 basamak) */
export function formatDecimal(x: number): string {
  return (Math.round(Math.abs(x) * 10) / 10).toFixed(1).replace('.', ',');
}
