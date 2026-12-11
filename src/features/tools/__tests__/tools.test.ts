import { describe, expect, it } from 'vitest';
import { competencies } from '../../../data/competencies';
import { barsCases, decisionQuestions, feedbackTree, orceItems } from '../../../data/sims';
import type { FeedbackNode, OrceItem } from '../../../data/types';
import {
  DEFAULT_EXERCISES,
  MAX_COMP,
  PRESETS,
  buildCsv,
  buildMarkdown,
  buildModel,
  canExport,
  cellKey,
  cellKind,
  countStatus,
  dateStamp,
  exportFileName,
  initialMatrixState,
  isScored,
  loadStatus,
  normalizeState,
  parseYParam,
  presetCompetencyIds,
  toggleCell,
  toggleCompetency,
  type MatrixState,
} from '../matrixLogic';
import {
  AVOID_BY_OUTCOME,
  buildDecisionMarkdown,
  computeResult,
  emptyDecision,
  featuredAvoid,
  firstOpenStep,
  normalizeDecision,
  rankOutcomes,
  topReasons,
  totalScores,
} from '../decisionLogic';
import { buildOptionIds, createSession, evaluateSession, noteResult, pickSessionIds } from '../../sims/orceLogic';
import {
  centralTendency,
  classifyBias,
  createBarsSession,
  diffInfo,
  diffLabel,
  directionText,
  exactCount,
  formatDecimal,
  meanAbs,
  meanSigned,
  orderCases,
  rowsFor,
  trapsFallen,
  worstCompetencyId,
} from '../../sims/barsLogic';
import {
  OPENNESS_LABEL,
  clampOpenness,
  deltaLabel,
  opennessLevel,
  replayPath,
  rubricFor,
  treeHasCriteria,
} from '../../sims/feedbackLogic';
import { hashString, seededShuffle } from '../../sims/seed';

const stateWith = (ids: string[], extra: Partial<MatrixState> = {}): MatrixState => ({
  ...initialMatrixState(),
  competencyIds: ids,
  ...extra,
});
const presetState = (idx: 0 | 1, extra: Partial<MatrixState> = {}) => stateWith(presetCompetencyIds(PRESETS[idx]), extra);

// ===========================================================================
describe('Matris: seçim kuralları (5–7)', () => {
  it('15 yetkinlik, 12 genel + 3 HRO', () => {
    expect(competencies).toHaveLength(15);
    expect(competencies.filter((c) => c.group === 'genel')).toHaveLength(12);
    expect(competencies.filter((c) => c.group === 'hro')).toHaveLength(3);
  });

  it('hazır setler doğru yetkinlik numaralarını seçer', () => {
    const general = presetCompetencyIds(PRESETS[0]).map((id) => competencies.find((c) => c.id === id)!.no);
    const aviation = presetCompetencyIds(PRESETS[1]).map((id) => competencies.find((c) => c.id === id)!.no);
    expect(general).toEqual([1, 2, 4, 5, 6, 10]);
    expect(aviation).toEqual([1, 5, 6, 13, 14, 15]);
  });

  it('8. yetkinlik engellenir, bir tanesi kaldırılınca yeniden eklenebilir', () => {
    let ids: string[] = [];
    for (const c of competencies.slice(0, MAX_COMP)) ids = toggleCompetency(ids, c.id).ids;
    expect(ids).toHaveLength(7);
    const blocked = toggleCompetency(ids, competencies[8].id);
    expect(blocked.blocked).toBe(true);
    expect(blocked.ids).toEqual(ids);
    const removed = toggleCompetency(ids, ids[0]);
    expect(removed.ids).toHaveLength(6);
    const added = toggleCompetency(removed.ids, competencies[8].id);
    expect(added.blocked).toBe(false);
    expect(added.ids).toHaveLength(7);
  });

  it('sayaç durumu: <5 low, 5–6 ok, 7 max', () => {
    expect(countStatus(0)).toBe('low');
    expect(countStatus(4)).toBe('low');
    expect(countStatus(5)).toBe('ok');
    expect(countStatus(6)).toBe('ok');
    expect(countStatus(7)).toBe('max');
  });

  it('?y= parametresi: en çok 7, geçersiz ve tekrar eden id yok sayılır', () => {
    const ids = competencies.slice(0, 9).map((c) => c.id);
    expect(parseYParam(ids.join(','))).toEqual(ids.slice(0, 7));
    expect(parseYParam(`yok-boyle-bir-id,${ids[0]},${ids[0]}`)).toEqual([ids[0]]);
    expect(parseYParam(null)).toEqual([]);
    expect(parseYParam('')).toEqual([]);
  });

  it('normalizeState bozuk veriyi onarır', () => {
    expect(normalizeState(null)).toEqual(initialMatrixState());
    const n = normalizeState({
      competencyIds: [...competencies.map((c) => c.id), 'x'],
      exerciseIds: ['etray', 'nope'],
      off: ['a:b', 5],
    });
    expect(n.competencyIds).toHaveLength(7);
    expect(n.exerciseIds).toEqual(['etray']);
    expect(n.off).toEqual(['a:b']);
  });

  it('varsayılan egzersizler E-Tray, Grup, Rol, Vaka', () => {
    expect(initialMatrixState().exerciseIds).toEqual(['etray', 'grup', 'rol', 'vaka']);
    expect(DEFAULT_EXERCISES).toHaveLength(4);
  });
});

// ===========================================================================
describe('Matris: kapsam ve yük hesabı', () => {
  it('hücre türü competency.exercises ile birebir', () => {
    for (const c of competencies) {
      for (const e of c.exercises) expect(cellKind(c, e.exerciseId)).toBe(e.weight);
    }
    const c = competencies[0];
    const missing = (['etray', 'grup', 'rol', 'vaka', 'sunum', 'bilgi', 'mulakat'] as const).find(
      (id) => !c.exercises.some((e) => e.exerciseId === id),
    );
    if (missing) expect(cellKind(c, missing)).toBe('yok');
  });

  it('kapsam: puanlanan birincil sayısı ve durum', () => {
    const model = buildModel(presetState(0));
    for (const row of model.coverage) {
      const expected = model.exercises.filter((e) => cellKind(row.competency, e.id) === 'birincil').length;
      expect(row.count).toBe(expected);
      expect(row.status).toBe(expected >= 2 ? 'yeterli' : expected === 1 ? 'eksik' : 'yok');
    }
  });

  it('bir birincil hücre kapatılınca kapsam düşer, tekrar açılınca geri gelir', () => {
    const base = presetState(0);
    const model = buildModel(base);
    const row = model.coverage.find((r) => r.count >= 2)!;
    const exId = model.exercises.find((e) => cellKind(row.competency, e.id) === 'birincil')!.id;
    const off = toggleCell([], row.competency.id, exId);
    expect(off).toEqual([cellKey(row.competency.id, exId)]);
    const closed = buildModel({ ...base, off }).coverage.find((r) => r.competency.id === row.competency.id)!;
    expect(closed.count).toBe(row.count - 1);
    expect(toggleCell(off, row.competency.id, exId)).toEqual([]);
    expect(isScored({ off }, row.competency, exId)).toBe(false);
  });

  it('eksik kapsamda kapalı egzersizden öneri üretilir ve eklenince sayım artar', () => {
    for (const c of competencies) {
      const state = stateWith([c.id], { exerciseIds: ['etray'] });
      const row = buildModel(state).coverage[0];
      if (row.suggestion) {
        expect(cellKind(c, row.suggestion.id)).toBe('birincil');
        const after = buildModel({ ...state, exerciseIds: ['etray', row.suggestion.id] }).coverage[0];
        expect(after.count).toBe(row.count + 1);
      }
    }
  });

  it('yük durumu eşikleri: ≤3 uygun, 4 sınırda, ≥5 fazla', () => {
    expect(loadStatus(0)).toBe('uygun');
    expect(loadStatus(3)).toBe('uygun');
    expect(loadStatus(4)).toBe('sinirda');
    expect(loadStatus(5)).toBe('fazla');
    expect(loadStatus(7)).toBe('fazla');
  });

  it('egzersiz yükü = o egzersizde puanlanan birincil yetkinlik sayısı', () => {
    const model = buildModel(presetState(0));
    for (const cell of model.load) {
      const n = model.competencies.filter((c) => cellKind(c, cell.exercise.id) === 'birincil').length;
      expect(cell.count).toBe(n);
    }
  });

  it('Genel yönetici + varsayılan egzersizler: E-Tray yükü uyarı verir, hücre kapatılınca kalkar', () => {
    const state = presetState(0);
    const model = buildModel(state);
    const etray = model.load.find((l) => l.exercise.id === 'etray')!;
    expect(etray.count).toBeGreaterThanOrEqual(5);
    expect(etray.status).toBe('fazla');
    const warn = model.warnings.find((w) => w.id === 'load:etray')!;
    expect(warn.message).toContain('Fazla yük — önerilen ≤4 yetkinlik');
    expect(warn.target?.exerciseId).toBe('etray');

    const off = model.competencies
      .filter((c) => cellKind(c, 'etray') === 'birincil')
      .slice(0, etray.count - 4)
      .map((c) => cellKey(c.id, 'etray'));
    const after = buildModel({ ...state, off });
    expect(after.load.find((l) => l.exercise.id === 'etray')!.status).not.toBe('fazla');
    expect(after.warnings.find((w) => w.id === 'load:etray')).toBeUndefined();
  });

  it('egzersiz sütunu kapatılınca matris ve yük anında güncellenir', () => {
    const state = presetState(0);
    const m1 = buildModel(state);
    const m2 = buildModel({ ...state, exerciseIds: ['etray', 'grup'] });
    expect(m1.exercises).toHaveLength(4);
    expect(m2.exercises).toHaveLength(2);
    expect(m2.load).toHaveLength(2);
  });

  it('dışa aktarma koşulu: 5–7 yetkinlik ve ≥2 egzersiz', () => {
    expect(canExport(presetState(0))).toBe(true);
    expect(canExport(stateWith(competencies.slice(0, 4).map((c) => c.id)))).toBe(false);
    expect(canExport(presetState(0, { exerciseIds: ['etray'] }))).toBe(false);
    expect(canExport(initialMatrixState())).toBe(false);
  });
});

// ===========================================================================
describe('Matris: dışa aktarma çıktıları', () => {
  const state = presetState(0);
  const when = new Date(2026, 11, 12);

  it('dosya adı dm-matris-YYYY-AA-GG', () => {
    expect(dateStamp(when)).toBe('2026-12-12');
    expect(exportFileName(when, 'md')).toBe('dm-matris-2026-12-12.md');
    expect(exportFileName(when, 'csv')).toBe('dm-matris-2026-12-12.csv');
  });

  it('CSV: UTF-8 BOM, ; ayraç, başlık satırı ve son satır "Yük"', () => {
    const csv = buildCsv(state);
    expect(csv.charCodeAt(0)).toBe(0xfeff);
    const lines = csv.slice(1).trimEnd().split('\r\n');
    const model = buildModel(state);
    expect(lines).toHaveLength(model.competencies.length + 2);
    const header = lines[0].split(';');
    expect(header[0]).toBe('Yetkinlik');
    expect(header).toContain('E-Tray');
    expect(header.slice(-2)).toEqual(['Birincil gözlem', 'Durum']);
    expect(lines[lines.length - 1].startsWith('Yük;')).toBe(true);
    expect(csv).toContain('Grup Tartışması');
    for (const l of lines) expect(l.split(';')).toHaveLength(header.length);
  });

  it('CSV: BOM dosyaya UTF-8 olarak yazılınca EF BB BF ile başlar', () => {
    const bytes = new TextEncoder().encode(buildCsv(state));
    expect([...bytes.slice(0, 3)]).toEqual([0xef, 0xbb, 0xbf]);
  });

  it('Markdown: gerekli bölümler ve kaynak notu', () => {
    const md = buildMarkdown(state, when);
    for (const part of [
      '# Yetkinlik–Egzersiz Matrisi',
      'Tarih: 12 Aralık 2026',
      '## Seçili yetkinlikler',
      '## Matris',
      '## Kapsam',
      '## Egzersiz yükü',
      '## Uyarılar',
      'Kaynak: DM Atölye, Bölüm 2.4',
    ]) {
      expect(md).toContain(part);
    }
    expect(md).toContain('| Yetkinlik | E-Tray |');
    expect(md).toContain('Birincil');
    expect(md).toContain('İkincil');
    expect(md).toContain('Fazla yük — önerilen ≤4 yetkinlik');
  });

  it('Markdown: kapatılan hücre "Birincil (puanlanmıyor)" yazılır', () => {
    const model = buildModel(state);
    const c = model.competencies.find((x) => cellKind(x, 'etray') === 'birincil')!;
    const md = buildMarkdown({ ...state, off: [cellKey(c.id, 'etray')] }, when);
    expect(md).toContain('Birincil (puanlanmıyor)');
  });

  it('Markdown: uyarılar dosyaya yazılır; uyarı yoksa dengeli notu çıkar', () => {
    const all = presetState(1, { exerciseIds: ['etray', 'grup', 'rol', 'vaka', 'sunum', 'bilgi', 'mulakat'] });
    const model = buildModel(all);
    const md = buildMarkdown(all, when, model);
    if (model.warnings.length === 0) expect(md).toContain('Uyarı yok. Matrisin dengeli görünüyor.');
    else for (const w of model.warnings) expect(md).toContain(w.message);
  });
});

// ===========================================================================
describe('Karar aracı: skor hesabı', () => {
  it('6 soru, her soruda ≤4 seçenek', () => {
    expect(decisionQuestions).toHaveLength(6);
    for (const q of decisionQuestions) expect(q.options.length).toBeLessThanOrEqual(4);
  });

  it('toplam skor, seçilen seçeneklerin skorlarının toplamıdır', () => {
    const answers = decisionQuestions.map(() => 0);
    const t = totalScores(answers);
    expect(t.ac).toBe(decisionQuestions.reduce((s, q) => s + q.options[0].scores.ac, 0));
    expect(t.dc).toBe(decisionQuestions.reduce((s, q) => s + q.options[0].scores.dc, 0));
    expect(t.alt).toBe(decisionQuestions.reduce((s, q) => s + q.options[0].scores.alt, 0));
  });

  it('seçim/terfi + yüksek karmaşıklık + eğitimli kadro → AC', () => {
    const r = computeResult([0, 0, 1, 0, 0, 1]);
    expect(r.winner).toBe('ac');
  });

  it('gelişim amaçlı + sponsorluk var → DC', () => {
    expect(computeResult([1, 0, 1, 0, 0, 0]).winner).toBe('dc');
  });

  it('teknik bilgi + düşük karmaşıklık + iş analizi yok → Alternatif', () => {
    const r = computeResult([3, 2, 2, 2, 2, 1]);
    expect(r.winner).toBe('alt');
    expect(r.margin).toBeGreaterThan(2);
    expect(r.close).toBe(false);
  });

  it('fark ≤2 ise sonuç sınırda; eşitlikte tie=true', () => {
    const qs = [
      { id: 'a', prompt: 'A', options: [{ label: 'x', scores: { ac: 2, dc: 2, alt: 0 } }] },
      { id: 'b', prompt: 'B', options: [{ label: 'y', scores: { ac: 1, dc: 0, alt: 0 } }] },
    ];
    const close = computeResult([0, 0], qs);
    expect(close.margin).toBe(1);
    expect(close.close).toBe(true);
    expect(close.tie).toBe(false);
    const tie = computeResult([0], qs.slice(0, 1));
    expect(tie.tie).toBe(true);
    expect(tie.close).toBe(true);
  });

  it('eşit skorlarda sıralama deterministik (ac > dc > alt)', () => {
    expect(rankOutcomes({ ac: 3, dc: 3, alt: 3 })).toEqual(['ac', 'dc', 'alt']);
    expect(rankOutcomes({ ac: 1, dc: 5, alt: 5 })).toEqual(['dc', 'alt', 'ac']);
  });

  it('gerekçe: kazananı en çok destekleyen en fazla 3 yanıt', () => {
    const answers = [0, 0, 1, 0, 0, 1];
    const r = computeResult(answers);
    expect(r.reasons.length).toBeLessThanOrEqual(3);
    const supports = r.reasons.map((x) => x.support);
    expect([...supports].sort((a, b) => b - a)).toEqual(supports);
    expect(supports.every((s) => s > 0)).toBe(true);
    expect(topReasons(answers, 'ac', decisionQuestions, 2)).toHaveLength(2);
  });

  it('"Ne zaman kullanılmamalı" listeleri spesifikasyona uyar', () => {
    expect(AVOID_BY_OUTCOME).toEqual({ ac: [3, 4, 5], dc: [6, 3, 5], alt: [1, 2, 3] });
    expect(featuredAvoid('ac')).toHaveLength(3);
    expect(featuredAvoid('dc')[0]).toContain('Gelişim takibi');
  });

  it('durum normalleştirme ve ilk açık adım', () => {
    expect(normalizeDecision(undefined).answers).toEqual(emptyDecision().answers);
    const n = normalizeDecision({ answers: [0, 99, 'x', 1, null, 0], completedAt: '2026-01-01' });
    expect(n.answers[1]).toBeNull();
    expect(n.answers[2]).toBeNull();
    expect(n.completedAt).toBeUndefined();
    expect(firstOpenStep([0, 0, null, 1, null, 0])).toBe(2);
    expect(firstOpenStep([0, 0, 0, 0, 0, 0])).toBe(5);
  });

  it('sonuç Markdown çıktısı başlık ve sonraki adımları içerir', () => {
    const answers = [0, 0, 1, 0, 0, 1];
    const md = buildDecisionMarkdown(computeResult(answers), answers, new Date(2026, 11, 12));
    expect(md).toContain('Önerilen: Değerlendirme Merkezi');
    expect(md).toContain('## Neden bu öneri?');
    expect(md).toContain('## Sonraki adımlar');
    expect(md).toContain('## Ne zaman kullanılmamalı?');
  });
});

// ===========================================================================
describe('ORCE: oturum, seçenekler ve örüntü analizi', () => {
  const g = orceItems.filter((i) => i.kind === 'gozlem');
  const y = orceItems.filter((i) => i.kind === 'yorum');

  it('havuz: 20 not (10 gözlem + 10 yorum)', () => {
    expect(g).toHaveLength(10);
    expect(y).toHaveLength(10);
  });

  it('oturum 5 gözlem + 5 yorum, deterministik ve tohuma bağlı', () => {
    const a = pickSessionIds(orceItems, 12345)!;
    const b = pickSessionIds(orceItems, 12345)!;
    expect(a).toEqual(b);
    expect(a).toHaveLength(10);
    expect(new Set(a).size).toBe(10);
    const kinds = a.map((id) => orceItems.find((i) => i.id === id)!.kind);
    expect(kinds.filter((k) => k === 'gozlem')).toHaveLength(5);
    expect(kinds.filter((k) => k === 'yorum')).toHaveLength(5);
    const others = [1, 2, 3, 4, 5, 6].map((s) => pickSessionIds(orceItems, s)!.join());
    expect(new Set([a.join(), ...others]).size).toBeGreaterThan(1);
  });

  it('yeterli not yoksa oturum kurulamaz', () => {
    expect(pickSessionIds(orceItems.slice(0, 5), 1)).toBeNull();
    expect(createSession(g, 1)).toBeNull();
  });

  it('yanlışları tekrar oturumu verilen sırayı korur', () => {
    const s = createSession(orceItems, 7, ['orce-y02', 'orce-g01'])!;
    expect(s.order).toEqual(['orce-y02', 'orce-g01']);
  });

  it('adım 2 seçenekleri: 4 tekrarsız, doğru olan dahil, deterministik', () => {
    for (const item of g) {
      const o1 = buildOptionIds(item);
      expect(buildOptionIds(item)).toEqual(o1);
      expect(o1).toHaveLength(4);
      expect(new Set(o1).size).toBe(4);
      expect(o1).toContain(item.competencyId);
      for (const id of o1) expect(competencies.some((c) => c.id === id)).toBe(true);
    }
  });

  it('çeldiriciler önce aynı gruptan seçilir (genel yetkinlikte 3 genel çeldirici)', () => {
    const item = g.find((i) => i.competencyId === 'stratejik-dusunme')!;
    const opts = buildOptionIds(item);
    expect(opts.every((id) => competencies.find((c) => c.id === id)!.group === 'genel')).toBe(true);
  });

  it('3 kez yorumu gözlem, 1 kez gözlemi yorum sandı → yön örüntüsü öne çıkar', () => {
    const order = [y[0].id, y[1].id, y[2].id, g[0].id, g[1].id];
    const answers: Record<string, { kind: 'gozlem' | 'yorum'; comp?: string }> = {
      [y[0].id]: { kind: 'gozlem' },
      [y[1].id]: { kind: 'gozlem' },
      [y[2].id]: { kind: 'gozlem' },
      [g[0].id]: { kind: 'yorum', comp: g[0].competencyId },
      [g[1].id]: { kind: 'gozlem', comp: g[1].competencyId },
    };
    const ev = evaluateSession(order, answers);
    expect(ev.yorumAsGozlem).toBe(3);
    expect(ev.gozlemAsYorum).toBe(1);
    expect(ev.step1Correct).toBe(1);
    expect(ev.patterns[0]).toMatchObject({ type: 'direction', direction: 'yorum-gozlem', count: 3 });
    expect(ev.patterns).toHaveLength(1);
    expect(ev.wrongIds).toHaveLength(4);
    expect(ev.perfect).toBe(false);
  });

  it('aynı yetkinlik çifti ≥2 kez karıştırıldı → çift örüntüsü', () => {
    const items: OrceItem[] = [
      { id: 'a', kind: 'gozlem', competencyId: 'analitik-dusunme', text: 'x', why: 'w' },
      { id: 'b', kind: 'gozlem', competencyId: 'analitik-dusunme', text: 'y', why: 'w' },
      { id: 'c', kind: 'gozlem', competencyId: 'etkili-iletisim', text: 'z', why: 'w' },
    ];
    const ev = evaluateSession(
      ['a', 'b', 'c'],
      {
        a: { kind: 'gozlem', comp: 'stratejik-dusunme' },
        b: { kind: 'gozlem', comp: 'stratejik-dusunme' },
        c: { kind: 'gozlem', comp: 'stratejik-dusunme' },
      },
      items,
    );
    expect(ev.patterns).toEqual([
      { type: 'pair', correctId: 'analitik-dusunme', chosenId: 'stratejik-dusunme', count: 2, exampleId: 'a' },
    ]);
    expect(ev.step2Correct).toBe(0);
    expect(ev.step2Total).toBe(3);
  });

  it('hatasız oturum: örüntü yok, perfect=true, %100', () => {
    const ev = evaluateSession([g[0].id, y[0].id], {
      [g[0].id]: { kind: 'gozlem', comp: g[0].competencyId },
      [y[0].id]: { kind: 'yorum' },
    });
    expect(ev.perfect).toBe(true);
    expect(ev.patterns).toEqual([]);
    expect(ev.accuracyPct).toBe(100);
    expect(ev.step1Correct).toBe(2);
    expect(ev.step2Total).toBe(1);
  });

  it('tek hata örüntü sayılmaz (eşik ≥2)', () => {
    const ev = evaluateSession([y[0].id, y[1].id], { [y[0].id]: { kind: 'gozlem' }, [y[1].id]: { kind: 'yorum' } });
    expect(ev.patterns).toEqual([]);
    expect(ev.perfect).toBe(false);
  });

  it('not sonucu: gözlemde adım 2 eksikse bekliyor', () => {
    expect(noteResult(g[0], { kind: 'gozlem' })).toBe('bekliyor');
    expect(noteResult(g[0], { kind: 'gozlem', comp: g[0].competencyId })).toBe('dogru');
    expect(noteResult(g[0], { kind: 'gozlem', comp: 'x' })).toBe('yanlis');
    expect(noteResult(y[0], { kind: 'yorum' })).toBe('dogru');
    expect(noteResult(y[0], { kind: 'gozlem' })).toBe('yanlis');
  });

  it('tohum yardımcıları kararlı', () => {
    expect(hashString('orce-g01')).toBe(hashString('orce-g01'));
    expect(hashString('a')).not.toBe(hashString('b'));
    expect(seededShuffle([1, 2, 3, 4, 5], 9)).toEqual(seededShuffle([1, 2, 3, 4, 5], 9));
    expect([...seededShuffle([1, 2, 3, 4, 5], 9)].sort()).toEqual([1, 2, 3, 4, 5]);
  });
});

// ===========================================================================
describe('BARS: sapma, yanlılık profili', () => {
  const fullSession = (userScores: number[]) => {
    const order = barsCases.map((c) => c.id);
    return {
      order,
      scores: Object.fromEntries(order.map((id, i) => [id, userScores[i]])),
      compared: order,
      idx: 5,
    };
  };

  it('6 vaka, her birinde geçerli yetkinlik ve 1–5 uzman puanı', () => {
    expect(barsCases).toHaveLength(6);
    for (const c of barsCases) {
      expect(competencies.some((x) => x.id === c.competencyId)).toBe(true);
      expect(c.expertScore).toBeGreaterThanOrEqual(1);
      expect(c.expertScore).toBeLessThanOrEqual(5);
    }
  });

  it('fark rozeti: 0 aynı, 1 yakın, ≥2 uzak; yön cümleleri', () => {
    expect(diffInfo(4, 4)).toMatchObject({ level: 'same', abs: 0, direction: null });
    const low = diffInfo(3, 4);
    expect(low).toMatchObject({ level: 'near', abs: 1, signed: -1, direction: 'low' });
    expect(directionText(low)).toBe('Uzmandan 1 puan daha düşük verdin.');
    const high = diffInfo(5, 2);
    expect(high).toMatchObject({ level: 'far', abs: 3, direction: 'high' });
    expect(directionText(high)).toBe('Uzmandan 3 puan daha yüksek verdin.');
    expect(directionText(diffInfo(2, 2))).toBeNull();
    expect(diffLabel(0)).toBe('Uzmanla aynı puan');
    expect(diffLabel(1)).toBe('1 puan fark');
    expect(diffLabel(3)).toBe('3 puan fark');
  });

  it('sapmalar +1,+1,0,+1,+1,0 → d̄≈+0,67 → hoşgörü; "0,7" biçimi', () => {
    const user = barsCases.map((c, i) => c.expertScore + [1, 1, 0, 1, 1, 0][i]);
    const rows = rowsFor(fullSession(user), barsCases);
    const m = meanSigned(rows);
    expect(m).toBeCloseTo(0.667, 2);
    expect(classifyBias(m)).toBe('hosgoru');
    expect(formatDecimal(m)).toBe('0,7');
    expect(exactCount(rows)).toBe(2);
    expect(meanAbs(rows)).toBeCloseTo(0.667, 2);
  });

  it('eşikler: −0,5 katılık (dahil), ±0,4 dengeli, +0,5 hoşgörü', () => {
    expect(classifyBias(-0.5)).toBe('katilik');
    expect(classifyBias(-0.4)).toBe('dengeli');
    expect(classifyBias(0.4)).toBe('dengeli');
    expect(classifyBias(0.5)).toBe('hosgoru');
    expect(classifyBias(0)).toBe('dengeli');
    expect(classifyBias(-3 / 6)).toBe('katilik');
  });

  it("merkezi eğilim: 6 puanın ≥4'ü 3 ise işaret çıkar", () => {
    const mk = (scores: number[]) => rowsFor(fullSession(scores), barsCases);
    expect(centralTendency(mk([3, 3, 3, 3, 1, 5]))).toBe(true);
    expect(centralTendency(mk([3, 3, 3, 2, 1, 5]))).toBe(false);
  });

  it('tuzaklar: trapBias olan ve farkı ≥1 olan vakalar, en çok 4', () => {
    const same = barsCases.map((c) => c.expertScore);
    expect(trapsFallen(rowsFor(fullSession(same), barsCases))).toEqual([]);
    const off = barsCases.map((c) => (c.expertScore === 5 ? 4 : c.expertScore + 1));
    const traps = trapsFallen(rowsFor(fullSession(off), barsCases));
    expect(traps.length).toBeLessThanOrEqual(4);
    expect(traps.every((r) => !!r.case.trapBias)).toBe(true);
    expect(traps.length).toBe(Math.min(4, barsCases.filter((c) => c.trapBias).length));
  });

  it('en çok saptığın yetkinlik: mutlak fark toplamı en büyük', () => {
    const user = barsCases.map((c, i) => (i === 2 ? (c.expertScore >= 3 ? 1 : 5) : c.expertScore));
    expect(worstCompetencyId(rowsFor(fullSession(user), barsCases))).toBe(barsCases[2].competencyId);
    expect(worstCompetencyId(rowsFor(fullSession(barsCases.map((c) => c.expertScore)), barsCases))).toBeNull();
  });

  it('?yetkinlik= vakaları öne alır, toplam 6 değişmez', () => {
    const target = barsCases[4].competencyId;
    const order = orderCases(barsCases, target);
    expect(order).toHaveLength(6);
    expect(new Set(order).size).toBe(6);
    expect(barsCases.find((c) => c.id === order[0])!.competencyId).toBe(target);
    expect(orderCases(barsCases, null)).toEqual(barsCases.map((c) => c.id));
    expect(orderCases(barsCases, 'yok')).toEqual(barsCases.map((c) => c.id));
    expect(createBarsSession(barsCases, target).order).toEqual(order);
  });

  it('geçici profil yalnızca karşılaştırılan vakaları sayar', () => {
    const s = { ...fullSession(barsCases.map((c) => c.expertScore)), compared: [barsCases[0].id, barsCases[1].id] };
    expect(rowsFor(s, barsCases)).toHaveLength(2);
  });
});

// ===========================================================================
describe('Geri bildirim: açıklık, yol ve rubrik', () => {
  const walk = (pickBest: boolean) => {
    const path: { nodeId: string; optionIdx: number }[] = [];
    let node = feedbackTree.find((n) => n.id === 'fb-01')!;
    for (let i = 0; i < 12; i++) {
      const idx = node.options.reduce(
        (bi, o, k, arr) => ((pickBest ? o.delta > arr[bi].delta : o.delta < arr[bi].delta) ? k : bi),
        0,
      );
      path.push({ nodeId: node.id, optionIdx: idx });
      const next = node.options[idx].next;
      if (next === null) break;
      node = feedbackTree.find((n) => n.id === next)!;
    }
    return path;
  };

  it('açıklık = 50 + 10 × Σdelta, 0..100 kırpılır', () => {
    expect(clampOpenness(0)).toBe(50);
    expect(clampOpenness(3)).toBe(80);
    expect(clampOpenness(-4)).toBe(10);
    expect(clampOpenness(10)).toBe(100);
    expect(clampOpenness(-10)).toBe(0);
  });

  it('kademe sınırları 29/30 ve 69/70', () => {
    expect(opennessLevel(0)).toBe('savunmada');
    expect(opennessLevel(29)).toBe('savunmada');
    expect(opennessLevel(30)).toBe('temkinli');
    expect(opennessLevel(69)).toBe('temkinli');
    expect(opennessLevel(70)).toBe('acik');
    expect(opennessLevel(100)).toBe('acik');
    expect(OPENNESS_LABEL.savunmada).toBe('Savunmada');
    expect(OPENNESS_LABEL.acik).toBe('Açık');
  });

  it('delta etiketleri', () => {
    expect(deltaLabel(1)).toBe('Açıklık +1');
    expect(deltaLabel(-2)).toBe('Açıklık −2');
    expect(deltaLabel(0)).toBe('Açıklık ±0');
  });

  it('boş yol: başlangıç düğümü bekler, açıklık 50', () => {
    const r = replayPath([]);
    expect(r.error).toBe(false);
    expect(r.ended).toBe(false);
    expect(r.current?.id).toBe('fb-01');
    expect(r.openness).toBe(50);
  });

  it('en iyi yol bitişe ulaşır ve açıklığı yükseltir', () => {
    const r = replayPath(walk(true));
    expect(r.ended).toBe(true);
    expect(r.error).toBe(false);
    expect(r.current).toBeNull();
    expect(r.openness).toBeGreaterThanOrEqual(70);
    expect(opennessLevel(r.openness)).toBe('acik');
    expect(r.steps[r.steps.length - 1].option.next).toBeNull();
  });

  it('en kötü yol açıklığı düşürür ve 0 altına inmez', () => {
    const r = replayPath(walk(false));
    expect(r.ended).toBe(true);
    expect(r.openness).toBeLessThan(30);
    expect(r.openness).toBeGreaterThanOrEqual(0);
  });

  it('bozuk yol hata olarak işaretlenir, çökmez', () => {
    expect(replayPath([{ nodeId: 'fb-01', optionIdx: 99 }]).error).toBe(true);
    expect(replayPath([{ nodeId: 'yanlis', optionIdx: 0 }]).error).toBe(true);
    const broken: FeedbackNode[] = [
      { id: 'fb-01', speaker: 'katilimci', line: 'x', options: [{ text: 'a', next: 'yok', delta: 1, note: 'n' }] },
    ];
    expect(replayPath([{ nodeId: 'fb-01', optionIdx: 0 }], broken, 'fb-01').error).toBe(true);
    expect(replayPath([], broken, 'olmayan').error).toBe(true);
  });

  it('veri `criteria` taşımıyorsa rubrik gizlenir; varsa kural uygulanır', () => {
    expect(treeHasCriteria()).toBe(false);

    const tree = [
      {
        id: 'n1',
        speaker: 'katilimci',
        line: 'a',
        options: [
          { text: 'iyi', next: 'n2', delta: 2, note: '', criteria: ['sbi', 'empati'] },
          { text: 'kötü', next: 'n2', delta: -1, note: '', criteria: ['sbi'] },
        ],
      },
      {
        id: 'n2',
        speaker: 'katilimci',
        line: 'b',
        options: [
          { text: 'iyi', next: null, delta: 1, note: '', criteria: ['sbi'] },
          { text: 'nötr', next: null, delta: 0, note: '', criteria: ['idp'] },
        ],
      },
    ] as unknown as FeedbackNode[];
    expect(treeHasCriteria(tree)).toBe(true);

    const run = (a: number, b: number) =>
      replayPath(
        [
          { nodeId: 'n1', optionIdx: a },
          { nodeId: 'n2', optionIdx: b },
        ],
        tree,
        'n1',
      ).steps;
    expect(rubricFor(run(0, 0), 'sbi')).toBe('gosterdin');
    expect(rubricFor(run(0, 0), 'empati')).toBe('gosterdin');
    expect(rubricFor(run(0, 0), 'idp')).toBe('firsat-yok');
    expect(rubricFor(run(1, 0), 'sbi')).toBe('kismen');
    expect(rubricFor(run(1, 1), 'sbi')).toBe('gosteremedin');
    expect(rubricFor(run(1, 1), 'idp')).toBe('gosteremedin');
  });
});
