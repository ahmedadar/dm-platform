import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  CircleDot,
  CircleOff,
  Circle,
  Copy,
  Download,
  FileSpreadsheet,
  Info,
  Minus,
  Plus,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import { Button, Checkbox, EmptyState, PageHeader, Tabs } from '../../components/ui';
import { competencies } from '../../data/competencies';
import { exercises } from '../../data/exercises';
import type { Competency, Exercise, ExerciseId } from '../../data/types';
import { copyToClipboard, downloadText } from '../../lib/download';
import { useLocalStorage } from '../../lib/useLocalStorage';
import {
  COVER_LABEL,
  LOAD_LABEL,
  MAX_COMP,
  MIN_COMP,
  MIN_EX,
  PRESETS,
  buildCsv,
  buildMarkdown,
  buildModel,
  canExport,
  cellKey,
  cellKind,
  countStatus,
  exLabel,
  exportFileName,
  initialMatrixState,
  isScored,
  normalizeState,
  parseYParam,
  presetCompetencyIds,
  toggleCell,
  toggleCompetency,
  type CoverageRow,
  type LoadCell,
  type MatrixState,
  type PresetDef,
} from './matrixLogic';
import { Notice, StatusPill, Toast, useMediaQuery, useToast } from './shared';
import './MatrixPage.css';

const SHOW_FIRST_WARNINGS = 4;

function CoverBadge({ row }: { row: CoverageRow }) {
  const label = COVER_LABEL[row.status](row.count);
  if (row.status === 'yeterli') return <StatusPill tone="success" icon={<CheckCircle2 size={16} />}>{label}</StatusPill>;
  if (row.status === 'eksik') return <StatusPill tone="warning" icon={<AlertTriangle size={16} />}>{label}</StatusPill>;
  return <StatusPill tone="danger" icon={<XCircle size={16} />}>{label}</StatusPill>;
}

/** `short`: dar tablo hücresi için kısaltılmış etiket (tam metin Uyarılar listesinde). */
function LoadBadge({ cell, short = false }: { cell: LoadCell; short?: boolean }) {
  const label = short && cell.status === 'fazla' ? 'Fazla yük (≤4)' : LOAD_LABEL[cell.status];
  if (cell.status === 'uygun') return <StatusPill tone="success" icon={<CheckCircle2 size={16} />}>{label}</StatusPill>;
  if (cell.status === 'sinirda') return <StatusPill tone="info" icon={<Info size={16} />}>{label}</StatusPill>;
  return <StatusPill tone="warning" icon={<AlertTriangle size={16} />}>{label}</StatusPill>;
}

function cellLabel(comp: Competency, ex: Exercise, kind: ReturnType<typeof cellKind>, scored: boolean) {
  const base = `${comp.name} × ${exLabel(ex)}`;
  if (kind === 'birincil') return `${base}: birincil, ${scored ? 'puanlanıyor' : 'puanlanmıyor'}`;
  if (kind === 'ikincil') return `${base}: ikincil`;
  return `${base}: önerilmez`;
}

function CellMark({ kind, scored }: { kind: ReturnType<typeof cellKind>; scored: boolean }) {
  if (kind === 'birincil') {
    return (
      <span className={`mx-mark${scored ? '' : ' mx-mark--off'}`}>
        {scored ? <CircleDot size={18} aria-hidden="true" /> : <CircleOff size={18} aria-hidden="true" />}
        <span aria-hidden="true">B</span>
        {!scored && <span className="mx-mark__off">kapalı</span>}
      </span>
    );
  }
  if (kind === 'ikincil') {
    return (
      <span className="mx-mark mx-mark--sec">
        <Circle size={18} aria-hidden="true" />
        <span aria-hidden="true">İ</span>
      </span>
    );
  }
  return (
    <span className="mx-mark mx-mark--none">
      <Minus size={18} aria-hidden="true" />
      <span aria-hidden="true">—</span>
    </span>
  );
}

export default function MatrixPage() {
  const [raw, setRaw] = useLocalStorage<MatrixState>('matrix', initialMatrixState());
  const state = useMemo(() => normalizeState(raw), [raw]);
  const model = useMemo(() => buildModel(state), [state]);
  const [params, setParams] = useSearchParams();
  const isMobile = useMediaQuery('(max-width: 767px)');
  const { toast, show, dismiss } = useToast();

  const [tab, setTab] = useState('pick');
  const [maxMsg, setMaxMsg] = useState(false);
  const [showAllWarnings, setShowAllWarnings] = useState(false);
  const [active, setActive] = useState({ r: 0, c: 0 });
  const maxTimer = useRef<number | undefined>(undefined);
  const cellRefs = useRef<Record<string, HTMLElement | null>>({});

  const update = useCallback(
    (fn: (s: MatrixState) => MatrixState) => {
      setRaw((prev) => ({ ...fn(normalizeState(prev)), updatedAt: new Date().toISOString() }));
    },
    [setRaw],
  );

  // ?y=id1,id2 ön seçimi (en çok 7); uygulandıktan sonra adresten kaldırılır.
  useEffect(() => {
    const y = params.get('y');
    if (y === null) return;
    const ids = parseYParam(y);
    if (ids.length > 0) update((s) => ({ ...s, competencyIds: ids, off: [] }));
    setParams({}, { replace: true });
    // yalnızca açılışta
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => () => window.clearTimeout(maxTimer.current), []);

  const n = state.competencyIds.length;
  const status = countStatus(n);
  const exportOk = canExport(state);
  const atMax = n >= MAX_COMP;

  const flashMax = () => {
    setMaxMsg(true);
    window.clearTimeout(maxTimer.current);
    maxTimer.current = window.setTimeout(() => setMaxMsg(false), 5000);
  };

  const onToggleComp = (id: string) => {
    const res = toggleCompetency(state.competencyIds, id);
    if (res.blocked) {
      flashMax();
      return;
    }
    update((s) => ({
      ...s,
      competencyIds: res.ids,
      off: res.ids.includes(id) ? s.off : s.off.filter((k) => !k.startsWith(`${id}:`)),
    }));
  };

  const applyPreset = (preset: PresetDef) => {
    const prev = state;
    const ids = presetCompetencyIds(preset);
    update((s) => ({ ...s, competencyIds: ids, off: [] }));
    if (prev.competencyIds.length > 0) {
      show('Mevcut seçimin değişecek.', () => setRaw(prev));
    }
  };

  const clearMatrix = () => {
    const prev = state;
    setRaw({ ...initialMatrixState(), updatedAt: new Date().toISOString() });
    show('Matris temizlendi.', () => setRaw(prev));
  };

  const onToggleExercise = (id: ExerciseId) => {
    update((s) => ({
      ...s,
      exerciseIds: s.exerciseIds.includes(id) ? s.exerciseIds.filter((x) => x !== id) : [...s.exerciseIds, id],
    }));
  };

  const addExercise = (id: ExerciseId) => {
    update((s) => (s.exerciseIds.includes(id) ? s : { ...s, exerciseIds: [...s.exerciseIds, id] }));
  };

  const onToggleCell = (competencyId: string, exerciseId: ExerciseId) => {
    update((s) => ({ ...s, off: toggleCell(s.off, competencyId, exerciseId) }));
  };

  const focusCell = (competencyId: string, exerciseId: string) => {
    const el = cellRefs.current[cellKey(competencyId, exerciseId)];
    el?.focus();
    el?.scrollIntoView({ block: 'nearest' });
  };

  const doExport = (kind: 'md' | 'csv') => {
    if (!exportOk) return;
    const now = new Date();
    if (kind === 'md') downloadText(exportFileName(now, 'md'), buildMarkdown(state, now, model), 'text/markdown');
    else downloadText(exportFileName(now, 'csv'), buildCsv(state, model), 'text/csv');
    show('Matris indirildi.');
  };

  const doCopy = async () => {
    if (!exportOk) return;
    const ok = await copyToClipboard(buildMarkdown(state, new Date(), model));
    show(ok ? 'Kopyalandı.' : 'Kopyalanamadı. Bunun yerine Markdown indir.');
  };

  // ---- Izgara klavye gezinmesi ---------------------------------------------
  const onGridKeyDown = (e: KeyboardEvent<HTMLTableElement>) => {
    const cell = (e.target as HTMLElement).closest<HTMLElement>('[data-r]');
    if (!cell) return;
    const rows = model.competencies.length;
    const cols = model.exercises.length;
    let r = Number(cell.dataset.r);
    let c = Number(cell.dataset.c);
    switch (e.key) {
      case 'ArrowRight': c = Math.min(cols - 1, c + 1); break;
      case 'ArrowLeft': c = Math.max(0, c - 1); break;
      case 'ArrowDown': r = Math.min(rows - 1, r + 1); break;
      case 'ArrowUp': r = Math.max(0, r - 1); break;
      case 'Home': c = 0; break;
      case 'End': c = cols - 1; break;
      default: return;
    }
    e.preventDefault();
    const comp = model.competencies[r];
    const ex = model.exercises[c];
    if (comp && ex) {
      setActive({ r, c });
      focusCell(comp.id, ex.id);
    }
  };

  const onGridFocus = (e: React.FocusEvent<HTMLTableElement>) => {
    const cell = (e.target as HTMLElement).closest<HTMLElement>('[data-r]');
    if (cell) setActive({ r: Number(cell.dataset.r), c: Number(cell.dataset.c) });
  };

  const setRef = (key: string) => (el: HTMLElement | null) => {
    cellRefs.current[key] = el;
  };

  // ---- Bölümler -------------------------------------------------------------
  const countIcon =
    status === 'low' ? <Info size={18} aria-hidden="true" /> : status === 'ok' ? <CheckCircle2 size={18} aria-hidden="true" /> : <AlertTriangle size={18} aria-hidden="true" />;
  const countText =
    status === 'low' ? `${MIN_COMP - n} yetkinlik daha seç.` : status === 'ok' ? 'Uygun aralık.' : 'Üst sınıra ulaştın.';

  const renderPickList = (group: 'genel' | 'hro') => (
    <ul className="mx-picklist">
      {competencies
        .filter((c) => c.group === group)
        .map((c) => {
          const checked = state.competencyIds.includes(c.id);
          const blocked = !checked && atMax;
          return (
            <li key={c.id}>
              <Checkbox
                label={c.name}
                checked={checked}
                onChange={() => onToggleComp(c.id)}
                aria-disabled={blocked ? 'true' : undefined}
                aria-describedby={blocked ? 'mx-max-row' : undefined}
                className={blocked ? 'mx-choice--blocked' : undefined}
              />
            </li>
          );
        })}
    </ul>
  );

  const generalCount = competencies.filter((c) => c.group === 'genel').length;
  const hroCount = competencies.filter((c) => c.group === 'hro').length;

  const pickPanel = (
    <div className="mx-panel">
      <section aria-labelledby="mx-pick-h" className="mx-section">
        <h2 id="mx-pick-h" className="mx-h">Yetkinlikler</h2>
        <p className="mx-count tabular-nums">{n} yetkinlik seçildi · hedef 5–7</p>
        <p className={`mx-count-status mx-count-status--${status}`}>
          {countIcon}
          <span>{countText}</span>
        </p>
        <div role="status" className="mx-max-live">
          {maxMsg && (
            <Notice tone="warning" icon={<AlertTriangle size={18} />}>
              <p>En fazla 7 yetkinlik seçebilirsin. Önce birini kaldır.</p>
            </Notice>
          )}
        </div>
        <p id="mx-max-row" className="sr-only">Üst sınıra ulaştın. Seçmek için önce birini kaldır.</p>
        <details className="mx-why">
          <summary>Neden 7?</summary>
          <p>5–7 yetkinlik, değerlendirici yükünü ve ölçüm geçerliğini korur (Taskforce, 2015).</p>
        </details>

        {n > 0 && (
          <ul className="mx-chiplist" aria-label="Seçili yetkinlikler">
            {model.competencies.map((c) => (
              <li key={c.id} className="mx-selchip">
                <span>{c.name}</span>
                <button type="button" onClick={() => onToggleComp(c.id)} aria-label={`${c.name} yetkinliğini kaldır`}>
                  <X size={16} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="mx-presets">
          {PRESETS.map((p) => (
            <Button key={p.id} size="sm" onClick={() => applyPreset(p)}>
              {`Hazır set: ${p.label} (${p.numbers.length})`}
            </Button>
          ))}
        </div>

        <Tabs
          ariaLabel="Yetkinlik grupları"
          items={[
            { id: 'genel', label: `Genel (${generalCount})`, content: renderPickList('genel') },
            { id: 'hro', label: `Havacılık/HRO (${hroCount})`, content: renderPickList('hro') },
          ]}
        />
      </section>

      <section aria-labelledby="mx-ex-h" className="mx-section">
        <h2 id="mx-ex-h" className="mx-h">Egzersiz sütunları</h2>
        <ul className="mx-exlist">
          {exercises.map((e) => (
            <li key={e.id}>
              <Checkbox
                label={exLabel(e)}
                checked={state.exerciseIds.includes(e.id)}
                onChange={() => onToggleExercise(e.id)}
              />
            </li>
          ))}
        </ul>
        {state.exerciseIds.length < MIN_EX && (
          <Notice tone="warning" icon={<AlertTriangle size={18} />}>
            <p>En az 2 egzersiz aç; her yetkinlik ≥2 birincil gözlem ister.</p>
          </Notice>
        )}
      </section>
    </div>
  );

  const legend = (
    <ul className="mx-legend" aria-label="Lejant">
      <li><CircleDot size={16} aria-hidden="true" /> <strong>B</strong> Birincil (egzersiz bu yetkinliği doğrudan tetikler)</li>
      <li><Circle size={16} aria-hidden="true" /> <strong>İ</strong> İkincil (destekleyici kanıt)</li>
      <li><Minus size={16} aria-hidden="true" /> <strong>—</strong> Önerilmez</li>
    </ul>
  );

  const fixButton = (row: CoverageRow) =>
    row.status === 'yeterli' ? null : row.suggestion ? (
      <Button size="sm" variant="ghost" icon={<Plus size={16} aria-hidden="true" />} onClick={() => addExercise(row.suggestion!.id)}>
        {`${exLabel(row.suggestion)} ekle`}
      </Button>
    ) : (
      <span className="mx-fixnone">Bu yetkinlik için daha fazla egzersiz aç.</span>
    );

  const gridView = (
    <div className="table-wrap mx-gridwrap">
      <table
        className="mx-grid"
        role="grid"
        aria-label="Yetkinlik–egzersiz matrisi. Ok tuşlarıyla hücreler arasında gez, Boşluk ile puanlamayı aç ya da kapa."
        onKeyDown={onGridKeyDown}
        onFocus={onGridFocus}
      >
        <thead>
          <tr>
            <th scope="col" className="mx-grid__corner">Yetkinlik</th>
            {model.exercises.map((e) => (
              <th scope="col" key={e.id} className="mx-grid__ex">{exLabel(e)}</th>
            ))}
            <th scope="col" className="mx-grid__status">Birincil kapsam</th>
          </tr>
        </thead>
        <tbody>
          {model.coverage.map((row, r) => (
            <tr key={row.competency.id}>
              <th scope="row" className="mx-grid__name">{row.competency.name}</th>
              {model.exercises.map((e, c) => {
                const kind = cellKind(row.competency, e.id);
                const scored = isScored(state, row.competency, e.id);
                const label = cellLabel(row.competency, e, kind, scored);
                const key = cellKey(row.competency.id, e.id);
                const isActive = active.r === r && active.c === c;
                if (kind === 'birincil') {
                  return (
                    <td key={e.id} role="gridcell" className="mx-cell">
                      <button
                        type="button"
                        ref={setRef(key)}
                        data-r={r}
                        data-c={c}
                        className="mx-cellbtn"
                        aria-pressed={scored}
                        aria-label={label}
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => onToggleCell(row.competency.id, e.id)}
                      >
                        <CellMark kind={kind} scored={scored} />
                      </button>
                    </td>
                  );
                }
                return (
                  <td
                    key={e.id}
                    role="gridcell"
                    ref={setRef(key)}
                    data-r={r}
                    data-c={c}
                    className="mx-cell mx-cell--static"
                    aria-label={label}
                    tabIndex={isActive ? 0 : -1}
                  >
                    <CellMark kind={kind} scored={false} />
                  </td>
                );
              })}
              <td role="gridcell" className="mx-grid__status">
                <div className="mx-status">
                  <CoverBadge row={row} />
                  {fixButton(row)}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" className="mx-grid__name">Egzersiz yükü</th>
            {model.load.map((cell) => (
              <td key={cell.exercise.id} className="mx-load">
                <span className="tabular-nums mx-load__n">{cell.count}</span>
                <LoadBadge cell={cell} short />
              </td>
            ))}
            <td />
          </tr>
        </tfoot>
      </table>
    </div>
  );

  const listView = (
    <>
      <ul className="mx-list">
        {model.coverage.map((row) => (
          <li key={row.competency.id} className="mx-list__item">
            <div className="mx-list__head">
              <strong>{row.competency.name}</strong>
              <CoverBadge row={row} />
            </div>
            <ul className="mx-chips">
              {model.exercises.map((e) => {
                const kind = cellKind(row.competency, e.id);
                const scored = isScored(state, row.competency, e.id);
                const mark = kind === 'birincil' ? 'B' : kind === 'ikincil' ? 'İ' : '—';
                const key = cellKey(row.competency.id, e.id);
                return (
                  <li key={e.id}>
                    {kind === 'birincil' ? (
                      <button
                        type="button"
                        ref={setRef(key)}
                        className={`mx-chip mx-chip--btn${scored ? '' : ' mx-chip--off'}`}
                        aria-pressed={scored}
                        aria-label={cellLabel(row.competency, e, kind, scored)}
                        onClick={() => onToggleCell(row.competency.id, e.id)}
                      >
                        {scored ? <CircleDot size={16} aria-hidden="true" /> : <CircleOff size={16} aria-hidden="true" />}
                        <span aria-hidden="true">{exLabel(e)} · {mark}{scored ? '' : ' · kapalı'}</span>
                      </button>
                    ) : (
                      <span
                        ref={setRef(key)}
                        tabIndex={-1}
                        className="mx-chip"
                        aria-label={cellLabel(row.competency, e, kind, false)}
                      >
                        {kind === 'ikincil' ? <Circle size={16} aria-hidden="true" /> : <Minus size={16} aria-hidden="true" />}
                        <span aria-hidden="true">{exLabel(e)} · {mark}</span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
            {fixButton(row)}
          </li>
        ))}
      </ul>
      <h3 className="mx-subh">Egzersiz yükü</h3>
      <ul className="mx-loadlist">
        {model.load.map((cell) => (
          <li key={cell.exercise.id}>
            <span className="mx-loadlist__name">{exLabel(cell.exercise)}</span>
            <span className="tabular-nums mx-load__n">{cell.count}</span>
            <LoadBadge cell={cell} />
          </li>
        ))}
      </ul>
    </>
  );

  const warnings = model.warnings;
  const shownWarnings = showAllWarnings ? warnings : warnings.slice(0, SHOW_FIRST_WARNINGS);

  const warningsBlock = (
    <section aria-labelledby="mx-warn-h" className="mx-section">
      <h3 id="mx-warn-h" className="mx-subh">{`Uyarılar (${warnings.length})`}</h3>
      {warnings.length === 0 ? (
        <p className="mx-ok"><CheckCircle2 size={18} aria-hidden="true" /> Uyarı yok. Matrisin dengeli görünüyor.</p>
      ) : (
        <>
          <ul className="mx-warnlist">
            {shownWarnings.map((w) => (
              <li key={w.id}>
                <AlertTriangle size={18} aria-hidden="true" />
                <span className="mx-warnlist__msg">{w.message}</span>
                {w.target && (
                  <button
                    type="button"
                    className="f3-link-btn"
                    onClick={() => {
                      if (isMobile) setTab('matrix');
                      focusCell(w.target!.competencyId, w.target!.exerciseId);
                    }}
                  >
                    Hücreye git
                  </button>
                )}
              </li>
            ))}
          </ul>
          {warnings.length > SHOW_FIRST_WARNINGS && (
            <button
              type="button"
              className="f3-link-btn"
              aria-expanded={showAllWarnings}
              onClick={() => setShowAllWarnings((v) => !v)}
            >
              {showAllWarnings ? 'Daha az göster' : `Tümü (${warnings.length})`}
            </button>
          )}
        </>
      )}
    </section>
  );

  const exportBlock = (
    <section aria-labelledby="mx-exp-h" className="mx-section">
      <h3 id="mx-exp-h" className="mx-subh">Dışa aktar</h3>
      <div className="f3-row">
        <Button
          variant="primary"
          icon={<Download size={18} aria-hidden="true" />}
          aria-disabled={!exportOk}
          aria-describedby="mx-export-note"
          onClick={() => doExport('md')}
        >
          Markdown indir
        </Button>
        <Button
          icon={<FileSpreadsheet size={18} aria-hidden="true" />}
          aria-disabled={!exportOk}
          aria-describedby="mx-export-note"
          onClick={() => doExport('csv')}
        >
          CSV indir
        </Button>
        <button type="button" className="f3-link-btn" aria-disabled={!exportOk} onClick={doCopy}>
          <Copy size={16} aria-hidden="true" /> Panoya kopyala (Markdown)
        </button>
      </div>
      <p id="mx-export-note" className="mx-note">
        {!exportOk
          ? 'İndirmek için 5–7 yetkinlik seç ve en az 2 egzersiz aç.'
          : warnings.length > 0
            ? 'Uyarıların dosyaya yazılacak. CSV, Türkçe Excel ile uyumludur (noktalı virgül ayraçlı, UTF-8).'
            : 'CSV, Türkçe Excel ile uyumludur (noktalı virgül ayraçlı, UTF-8).'}
      </p>
    </section>
  );

  const matrixPanel = (
    <div className="mx-panel">
      {n === 0 ? (
        <>
          <EmptyState
            icon={<Info size={28} />}
            title="Matris için yetkinlik seç"
            description="Soldan 5–7 yetkinlik işaretle ya da hazır setlerden birini kullan."
            action={
              <div className="mx-presets mx-presets--center">
                {PRESETS.map((p) => (
                  <Button key={p.id} onClick={() => applyPreset(p)}>
                    {`Hazır set: ${p.label} (${p.numbers.length})`}
                  </Button>
                ))}
              </div>
            }
          />
          {exportBlock}
        </>
      ) : (
        <>
          <section aria-labelledby="mx-m-h" className="mx-section">
            <div className="mx-matrixhead">
              <h2 id="mx-m-h" className="mx-h">Matris</h2>
              <Button variant="ghost" size="sm" icon={<Trash2 size={16} aria-hidden="true" />} onClick={clearMatrix}>
                Matrisi temizle
              </Button>
            </div>
            {n < MIN_COMP && (
              <Notice tone="info" icon={<Info size={18} />}>
                <p>{`${MIN_COMP - n} yetkinlik daha seç.`}</p>
              </Notice>
            )}
            {legend}
            {model.exercises.length === 0 ? (
              <Notice tone="warning" icon={<AlertTriangle size={18} />}>
                <p>En az 2 egzersiz aç; her yetkinlik ≥2 birincil gözlem ister.</p>
              </Notice>
            ) : isMobile ? (
              listView
            ) : (
              gridView
            )}
          </section>
          {warningsBlock}
          {exportBlock}
        </>
      )}
    </div>
  );

  const summary = `${n} yetkinlik · ${model.exercises.length} egzersiz · ${warnings.length} uyarı`;

  return (
    <>
      <PageHeader title="Matris Oluşturucu" lead="5–7 yetkinlik seç; her biri en az 2 birincil gözlemle kapsansın." />
      {isMobile ? (
        <>
          <p className="mx-summary tabular-nums" aria-label={`Özet: ${summary}`}>
            {warnings.length > 0 ? <AlertTriangle size={16} aria-hidden="true" /> : <CheckCircle2 size={16} aria-hidden="true" />}
            <span>{summary}</span>
          </p>
          <Tabs
            ariaLabel="Matris bölümleri"
            value={tab}
            onChange={setTab}
            items={[
              { id: 'pick', label: 'Seç', content: pickPanel },
              { id: 'matrix', label: 'Matris', content: matrixPanel },
            ]}
          />
        </>
      ) : (
        <div className="mx-layout">
          <div className="mx-layout__pick">{pickPanel}</div>
          <div className="mx-layout__matrix">{matrixPanel}</div>
        </div>
      )}
      <Toast toast={toast} onDismiss={dismiss} />
    </>
  );
}
