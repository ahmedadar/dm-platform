import { competencies as allCompetencies } from '../../data/competencies';
import { exercises as allExercises } from '../../data/exercises';
import type { Competency, Exercise, ExerciseId } from '../../data/types';

// ---- Sabitler ---------------------------------------------------------------

export const MIN_COMP = 5;
export const MAX_COMP = 7;
export const MIN_EX = 2;
export const COVER_TARGET = 2; // her yetkinlik için ≥2 puanlanan birincil gözlem
export const LOAD_EDGE = 4; // 4: sınırda
export const LOAD_HIGH = 5; // ≥5: fazla yük

/** Sütun başlıklarında ve dosyalarda kullanılan kısa egzersiz adları. */
export const EXERCISE_SHORT: Record<ExerciseId, string> = {
  etray: 'E-Tray',
  grup: 'Grup Tartışması',
  rol: 'Rol Oyunu',
  vaka: 'Vaka Analizi',
  sunum: 'Sunum',
  bilgi: 'Bilgi Toplama',
  mulakat: 'Mülakat',
};

export const exLabel = (e: Pick<Exercise, 'id' | 'name'>): string => EXERCISE_SHORT[e.id] ?? e.name;

export const DEFAULT_EXERCISES: ExerciseId[] = ['etray', 'grup', 'rol', 'vaka'];

export interface PresetDef {
  id: 'genel' | 'havacilik';
  label: string;
  numbers: number[];
}

export const PRESETS: PresetDef[] = [
  { id: 'genel', label: 'Genel yönetici', numbers: [1, 2, 4, 5, 6, 10] },
  { id: 'havacilik', label: 'Havacılık operasyon müdürü', numbers: [1, 5, 6, 13, 14, 15] },
];

// ---- Durum ------------------------------------------------------------------

export interface MatrixState {
  competencyIds: string[];
  exerciseIds: ExerciseId[];
  /** Kapatılmış birincil hücreler: "<competencyId>:<exerciseId>" */
  off: string[];
  updatedAt?: string;
}

export const cellKey = (competencyId: string, exerciseId: string) => `${competencyId}:${exerciseId}`;

export function initialMatrixState(): MatrixState {
  return { competencyIds: [], exerciseIds: [...DEFAULT_EXERCISES], off: [] };
}

/** Depolanan (bozuk olabilecek) değeri güvenli duruma çevirir. */
export function normalizeState(
  raw: unknown,
  comps: Competency[] = allCompetencies,
  exs: Exercise[] = allExercises,
): MatrixState {
  const base = initialMatrixState();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<MatrixState>;
  const compIds = new Set(comps.map((c) => c.id));
  const exIds = new Set<string>(exs.map((e) => e.id));
  const seen = new Set<string>();
  const competencyIds = (Array.isArray(r.competencyIds) ? r.competencyIds : [])
    .filter((id): id is string => typeof id === 'string' && compIds.has(id) && !seen.has(id) && !!seen.add(id))
    .slice(0, MAX_COMP);
  const exerciseIds = Array.isArray(r.exerciseIds)
    ? (r.exerciseIds.filter((id) => typeof id === 'string' && exIds.has(id)) as ExerciseId[])
    : base.exerciseIds;
  const off = (Array.isArray(r.off) ? r.off : []).filter((k): k is string => typeof k === 'string');
  return { competencyIds, exerciseIds, off, updatedAt: typeof r.updatedAt === 'string' ? r.updatedAt : undefined };
}

// ---- Seçim kuralları ---------------------------------------------------------

/** `?y=id1,id2` değerini geçerli, tekrarsız, en çok 7 id'ye çevirir. */
export function parseYParam(value: string | null | undefined, comps: Competency[] = allCompetencies): string[] {
  if (!value) return [];
  const valid = new Set(comps.map((c) => c.id));
  const out: string[] = [];
  for (const part of value.split(',')) {
    const id = part.trim();
    if (valid.has(id) && !out.includes(id)) out.push(id);
    if (out.length >= MAX_COMP) break;
  }
  return out;
}

export interface ToggleResult {
  ids: string[];
  /** true: 8. seçim engellendi, liste değişmedi */
  blocked: boolean;
}

export function toggleCompetency(ids: string[], id: string): ToggleResult {
  if (ids.includes(id)) return { ids: ids.filter((x) => x !== id), blocked: false };
  if (ids.length >= MAX_COMP) return { ids, blocked: true };
  return { ids: [...ids, id], blocked: false };
}

export function presetCompetencyIds(preset: PresetDef, comps: Competency[] = allCompetencies): string[] {
  return preset.numbers
    .map((no) => comps.find((c) => c.no === no)?.id)
    .filter((id): id is string => typeof id === 'string');
}

export type CountStatus = 'low' | 'ok' | 'max';

export function countStatus(n: number): CountStatus {
  if (n >= MAX_COMP) return 'max';
  if (n >= MIN_COMP) return 'ok';
  return 'low';
}

// ---- Hücreler ----------------------------------------------------------------

export type CellKind = 'birincil' | 'ikincil' | 'yok';

export function cellKind(comp: Competency, exerciseId: ExerciseId): CellKind {
  const hit = comp.exercises.find((e) => e.exerciseId === exerciseId);
  return hit ? hit.weight : 'yok';
}

/** Birincil ve kapatılmamış mı? */
export function isScored(state: Pick<MatrixState, 'off'>, comp: Competency, exerciseId: ExerciseId): boolean {
  return cellKind(comp, exerciseId) === 'birincil' && !state.off.includes(cellKey(comp.id, exerciseId));
}

export function toggleCell(off: string[], competencyId: string, exerciseId: string): string[] {
  const key = cellKey(competencyId, exerciseId);
  return off.includes(key) ? off.filter((k) => k !== key) : [...off, key];
}

// ---- Model: kapsam, yük, uyarı -----------------------------------------------

export type CoverStatus = 'yeterli' | 'eksik' | 'yok';

export interface CoverageRow {
  competency: Competency;
  count: number;
  status: CoverStatus;
  /** Kapalı egzersizlerden bu yetkinlikte birincil olan ilki */
  suggestion?: Exercise;
}

export type LoadStatus = 'uygun' | 'sinirda' | 'fazla';

export interface LoadCell {
  exercise: Exercise;
  count: number;
  status: LoadStatus;
  /** ≥5 ise çözüm önerisi: bu yetkinliği başka egzersizde puanlamak için aday egzersiz */
  alternative?: Exercise;
}

export interface MatrixWarning {
  id: string;
  kind: 'coverage' | 'load';
  message: string;
  /** Odaklanacak hücre */
  target?: { competencyId: string; exerciseId: ExerciseId };
}

export interface MatrixModel {
  competencies: Competency[];
  exercises: Exercise[]; // açık sütunlar (veri sırasında)
  coverage: CoverageRow[];
  load: LoadCell[];
  warnings: MatrixWarning[];
}

export function loadStatus(count: number): LoadStatus {
  if (count >= LOAD_HIGH) return 'fazla';
  if (count >= LOAD_EDGE) return 'sinirda';
  return 'uygun';
}

export function coverStatus(count: number): CoverStatus {
  if (count >= COVER_TARGET) return 'yeterli';
  return count === 1 ? 'eksik' : 'yok';
}

export const COVER_LABEL: Record<CoverStatus, (count: number) => string> = {
  yeterli: (c) => `${Math.min(c, COVER_TARGET)}/${COVER_TARGET} Yeterli`,
  eksik: (c) => `${c}/${COVER_TARGET} Eksik`,
  yok: () => `0/${COVER_TARGET} Kapsanmıyor`,
};

export const LOAD_LABEL: Record<LoadStatus, string> = {
  uygun: 'Uygun',
  sinirda: 'Sınırda',
  fazla: 'Fazla yük — önerilen ≤4 yetkinlik',
};

export function buildModel(
  state: MatrixState,
  comps: Competency[] = allCompetencies,
  exs: Exercise[] = allExercises,
): MatrixModel {
  const selected = state.competencyIds
    .map((id) => comps.find((c) => c.id === id))
    .filter((c): c is Competency => !!c);
  const open = exs.filter((e) => state.exerciseIds.includes(e.id));
  const closed = exs.filter((e) => !state.exerciseIds.includes(e.id));

  const coverage: CoverageRow[] = selected.map((competency) => {
    const count = open.filter((e) => isScored(state, competency, e.id)).length;
    const suggestion = closed.find((e) => cellKind(competency, e.id) === 'birincil');
    return { competency, count, status: coverStatus(count), suggestion };
  });

  const load: LoadCell[] = open.map((exercise) => {
    const count = selected.filter((c) => isScored(state, c, exercise.id)).length;
    const status = loadStatus(count);
    let alternative: Exercise | undefined;
    if (status === 'fazla') {
      // Yükü azaltmak için: seçili yetkinliklerden birinin birincil olduğu, yükü daha düşük başka açık egzersiz
      alternative = [...open, ...closed].find(
        (other) =>
          other.id !== exercise.id &&
          selected.some((c) => cellKind(c, other.id) === 'birincil') &&
          selected.filter((c) => isScored(state, c, other.id)).length < LOAD_EDGE,
      );
    }
    return { exercise, count, status, alternative };
  });

  const warnings: MatrixWarning[] = [];
  for (const row of coverage) {
    if (row.status === 'yeterli') continue;
    const fix = row.suggestion ? `${exLabel(row.suggestion)} ekle.` : 'Bu yetkinlik için daha fazla egzersiz aç.';
    warnings.push({
      id: `cov:${row.competency.id}`,
      kind: 'coverage',
      message: `${row.competency.name}: ${COVER_LABEL[row.status](row.count)}. ${fix}`,
      target: open[0] ? { competencyId: row.competency.id, exerciseId: open[0].id } : undefined,
    });
  }
  for (const cell of load) {
    if (cell.status !== 'fazla') continue;
    const first = selected.find((c) => isScored(state, c, cell.exercise.id));
    const fix = cell.alternative
      ? `Bir yetkinliği başka egzersizde puanla (örn. ${exLabel(cell.alternative)}) ya da hücreyi kapat.`
      : 'Bir hücreyi kapat.';
    warnings.push({
      id: `load:${cell.exercise.id}`,
      kind: 'load',
      message: `${exLabel(cell.exercise)}: ${cell.count} yetkinlik puanlanıyor. ${LOAD_LABEL.fazla}. ${fix}`,
      target: first ? { competencyId: first.id, exerciseId: cell.exercise.id } : undefined,
    });
  }

  return { competencies: selected, exercises: open, coverage, load, warnings };
}

// ---- Dışa aktarma -------------------------------------------------------------

export function canExport(state: Pick<MatrixState, 'competencyIds' | 'exerciseIds'>): boolean {
  return (
    state.competencyIds.length >= MIN_COMP &&
    state.competencyIds.length <= MAX_COMP &&
    state.exerciseIds.length >= MIN_EX
  );
}

export function dateStamp(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];

export function dateTr(d: Date): string {
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export function exportFileName(d: Date, ext: 'md' | 'csv'): string {
  return `dm-matris-${dateStamp(d)}.${ext}`;
}

export const CELL_TEXT = {
  birincil: 'Birincil',
  birincilOff: 'Birincil (puanlanmıyor)',
  ikincil: 'İkincil',
  yok: '—',
} as const;

export function cellText(state: MatrixState, comp: Competency, exerciseId: ExerciseId): string {
  const kind = cellKind(comp, exerciseId);
  if (kind === 'birincil') return isScored(state, comp, exerciseId) ? CELL_TEXT.birincil : CELL_TEXT.birincilOff;
  return kind === 'ikincil' ? CELL_TEXT.ikincil : CELL_TEXT.yok;
}

const mdCell = (s: string) => s.replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');

export function buildMarkdown(state: MatrixState, date: Date, model: MatrixModel = buildModel(state)): string {
  const { competencies: comps, exercises: exs, coverage, load, warnings } = model;
  const lines: string[] = [];
  lines.push('# Yetkinlik–Egzersiz Matrisi', '', `Tarih: ${dateTr(date)}`, '');

  lines.push('## Seçili yetkinlikler', '');
  comps.forEach((c, i) => lines.push(`${i + 1}. ${c.name} (${c.nameEn})`));
  lines.push('');

  lines.push('## Matris', '');
  lines.push(`| Yetkinlik | ${exs.map((e) => mdCell(exLabel(e))).join(' | ')} |`);
  lines.push(`| --- | ${exs.map(() => '---').join(' | ')} |`);
  for (const c of comps) {
    lines.push(`| ${mdCell(c.name)} | ${exs.map((e) => cellText(state, c, e.id)).join(' | ')} |`);
  }
  lines.push('', '_Birincil: egzersiz yetkinliği doğrudan tetikler. İkincil: destekleyici kanıt. —: önerilmez._', '');

  lines.push('## Kapsam', '');
  lines.push('| Yetkinlik | Puanlanan birincil | Durum |', '| --- | --- | --- |');
  for (const row of coverage) {
    lines.push(`| ${mdCell(row.competency.name)} | ${row.count} | ${COVER_LABEL[row.status](row.count)} |`);
  }
  lines.push('');

  lines.push('## Egzersiz yükü', '');
  lines.push('| Egzersiz | Puanlanan birincil yetkinlik | Durum |', '| --- | --- | --- |');
  for (const cell of load) {
    lines.push(`| ${mdCell(exLabel(cell.exercise))} | ${cell.count} | ${LOAD_LABEL[cell.status]} |`);
  }
  lines.push('');

  lines.push('## Uyarılar', '');
  if (warnings.length === 0) lines.push('Uyarı yok. Matrisin dengeli görünüyor.');
  else warnings.forEach((w) => lines.push(`- ${w.message}`));
  lines.push('', 'Kaynak: DM Atölye, Bölüm 2.4', '');
  return lines.join('\n');
}

const csvCell = (s: string | number) => {
  const v = String(s);
  return /[;"\r\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
};

/** Türkçe Excel uyumlu CSV: UTF-8 BOM, `;` ayraç, CRLF. */
export function buildCsv(state: MatrixState, model: MatrixModel = buildModel(state)): string {
  const { competencies: comps, exercises: exs, coverage, load } = model;
  const rows: (string | number)[][] = [];
  rows.push(['Yetkinlik', ...exs.map((e) => exLabel(e)), 'Birincil gözlem', 'Durum']);
  coverage.forEach((row, i) => {
    rows.push([
      row.competency.name,
      ...exs.map((e) => cellText(state, comps[i], e.id)),
      row.count,
      COVER_LABEL[row.status](row.count).replace(/^\d\/\d /, ''),
    ]);
  });
  rows.push(['Yük', ...load.map((l) => l.count), '', '']);
  return '﻿' + rows.map((r) => r.map(csvCell).join(';')).join('\r\n') + '\r\n';
}
