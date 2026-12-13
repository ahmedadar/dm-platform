import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  RotateCcw,
  ShieldCheck,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import {
  Badge,
  Button,
  Callout,
  Card,
  PageHeader,
  ProgressBar,
  Tabs,
  type BadgeTone,
  type TabItem,
} from '../../components/ui';
import {
  consistencyDimensions,
  consistencyItems,
  PSYCHOMETRIC_ETHICS_NOTE,
  sjtScenarios,
} from '../../data';
import type { SjtOption } from '../../data/types';
import {
  evaluateConsistencyInventory,
  evaluateSjt,
  type SjtEvaluation,
} from '../../lib/feedbackEngine';
import { useLocalStorage } from '../../lib/useLocalStorage';
import type { CandidatePsychometricRecord } from '../learn/records';
import { Breadcrumb } from '../library/Breadcrumb';
import './candidateAdvanced.css';

const STORAGE_KEY = 'dm:aday-psiko';

const LIKERT_SCALE: { value: number; label: string }[] = [
  { value: 1, label: '1: Hiç katılmıyorum' },
  { value: 2, label: '2: Katılmıyorum' },
  { value: 3, label: '3: Kararsızım' },
  { value: 4, label: '4: Katılıyorum' },
  { value: 5, label: '5: Tamamen katılıyorum' },
];

function effectivenessTone(eff: 1 | 2 | 3 | 4): BadgeTone {
  if (eff === 4) return 'success';
  if (eff === 3) return 'accent';
  if (eff === 2) return 'warning';
  return 'danger';
}

function effectivenessLabel(eff: 1 | 2 | 3 | 4): string {
  if (eff === 4) return 'En Etkili (4/4)';
  if (eff === 3) return 'Kısmen Etkili (3/4)';
  if (eff === 2) return 'Sınırlı Etki (2/4)';
  return 'En Az Etkili (1/4)';
}

function consistencyPillClass(pct: number): string {
  if (pct >= 80) return 'ca-stat-pill ca-stat-pill--success';
  if (pct >= 65) return 'ca-stat-pill ca-stat-pill--warning';
  return 'ca-stat-pill ca-stat-pill--danger';
}

export default function CandidatePsychometricPage() {
  const [record, setRecord] = useLocalStorage<CandidatePsychometricRecord>(STORAGE_KEY, {});
  const [activeTab, setActiveTab] = useState('sjt');

  // İlk Likert yanıtında başlatılan zaman damgası (sn/madde yanıt hızı hesabı)
  const consistencyStartRef = useRef<number | null>(null);

  const sjtAnswers = record.sjtAnswers ?? {};
  const sjtSubmitted = Boolean(record.sjtSubmitted);

  const consistencyAnswers = record.consistencyAnswers ?? {};
  const consistencySubmitted = Boolean(record.consistencySubmitted);

  // ---- SJT Mantığı ----
  const sjtCompletedCount = useMemo(
    () =>
      sjtScenarios.filter((s) => {
        const ans = sjtAnswers[s.id];
        return Boolean(ans?.best && ans?.worst && ans.best !== ans.worst);
      }).length,
    [sjtAnswers],
  );

  const sjtAnyAnswered = useMemo(
    () =>
      sjtScenarios.some((s) => {
        const ans = sjtAnswers[s.id];
        return Boolean(ans?.best || ans?.worst);
      }),
    [sjtAnswers],
  );

  const selectSjtChoice = (
    scenarioId: string,
    role: 'best' | 'worst',
    optionId: SjtOption['id'],
  ) => {
    if (sjtSubmitted) return;
    setRecord((prev) => {
      const prevAnswers = prev.sjtAnswers ?? {};
      const cur = prevAnswers[scenarioId] ?? {};
      const next = { ...cur };

      if (role === 'best') {
        if (next.best === optionId) {
          delete next.best;
        } else {
          next.best = optionId;
          if (next.worst === optionId) delete next.worst;
        }
      } else {
        if (next.worst === optionId) {
          delete next.worst;
        } else {
          next.worst = optionId;
          if (next.best === optionId) delete next.best;
        }
      }

      return {
        ...prev,
        sjtAnswers: {
          ...prevAnswers,
          [scenarioId]: next,
        },
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const submitSjt = () => {
    setRecord((prev) => ({
      ...prev,
      sjtSubmitted: true,
      updatedAt: new Date().toISOString(),
    }));
  };

  const resetSjt = () => {
    setRecord((prev) => ({
      ...prev,
      sjtAnswers: {},
      sjtSubmitted: false,
      updatedAt: new Date().toISOString(),
    }));
  };

  const sjtEval = useMemo(() => {
    if (!sjtSubmitted) return null;
    return evaluateSjt(sjtScenarios, sjtAnswers);
  }, [sjtAnswers, sjtSubmitted]);

  const sjtScoreById = useMemo(() => {
    if (!sjtEval) return new Map<string, SjtEvaluation['perQuestion'][number]>();
    return new Map(sjtEval.perQuestion.map((q) => [q.id, q]));
  }, [sjtEval]);

  // ---- Kişilik Tutarlılık Envanteri Mantığı ----
  const consistencyAnsweredCount = useMemo(
    () =>
      consistencyItems.filter((it) => {
        const v = consistencyAnswers[it.id];
        return typeof v === 'number' && v >= 1 && v <= 5;
      }).length,
    [consistencyAnswers],
  );

  const selectLikert = (itemId: string, val: number) => {
    if (consistencySubmitted) return;
    if (consistencyStartRef.current === null) {
      consistencyStartRef.current = Date.now();
    }
    setRecord((prev) => ({
      ...prev,
      consistencyAnswers: {
        ...(prev.consistencyAnswers ?? {}),
        [itemId]: val,
      },
      updatedAt: new Date().toISOString(),
    }));
  };

  const submitConsistency = () => {
    const computedElapsed =
      consistencyStartRef.current !== null
        ? Math.max(1, Math.round((Date.now() - consistencyStartRef.current) / 1000))
        : record.consistencyElapsedSeconds;

    setRecord((prev) => ({
      ...prev,
      consistencySubmitted: true,
      consistencyElapsedSeconds: computedElapsed,
      updatedAt: new Date().toISOString(),
    }));
  };

  const resetConsistency = () => {
    consistencyStartRef.current = null;
    setRecord((prev) => ({
      ...prev,
      consistencyAnswers: {},
      consistencySubmitted: false,
      consistencyElapsedSeconds: undefined,
      updatedAt: new Date().toISOString(),
    }));
  };

  const consistencyEval = useMemo(() => {
    if (!consistencySubmitted) return null;
    return evaluateConsistencyInventory(
      consistencyDimensions,
      consistencyItems,
      consistencyAnswers,
      record.consistencyElapsedSeconds,
    );
  }, [consistencyAnswers, consistencySubmitted, record.consistencyElapsedSeconds]);

  const dimDescById = useMemo(
    () => new Map(consistencyDimensions.map((d) => [d.id, d.description])),
    [],
  );

  const tabs: TabItem[] = [
    {
      id: 'sjt',
      label: `Durumsal Yargı — SJT (${sjtCompletedCount}/${sjtScenarios.length})`,
      content: (
        <div className="ca-section">
          <Card as="section" className="ca-section" aria-label="SJT ilerleme ve kontroller">
            <div className="ca-section__head">
              <div>
                <h2 className="ca-section__title">
                  <ClipboardCheck size={20} aria-hidden="true" />
                  <span>Çift Seçimli Durumsal Yargı (SJT — 10 Senaryo)</span>
                </h2>
                <p className="ca-muted">
                  Her senaryoda 4 seçenek arasından <strong>En Etkili</strong> ve{' '}
                  <strong>En Az Etkili</strong> davranışı işaretleyin. Aynı seçenek ikisine birden
                  seçilemez.
                </p>
              </div>
              <div className="ca-actions-group">
                {sjtAnyAnswered && (
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={<RotateCcw size={15} aria-hidden="true" />}
                    onClick={resetSjt}
                  >
                    SJT&apos;yi Sıfırla
                  </Button>
                )}
              </div>
            </div>

            <ProgressBar
              label="Tamamlanan SJT senaryosu"
              value={sjtCompletedCount}
              max={sjtScenarios.length}
              showLabel
            />
          </Card>

          {/* SJT Değerlendirme Sonuç Kartı */}
          {sjtEval && (
            <Card as="section" className="ca-section" aria-labelledby="ca-sjt-report-title">
              <div className="ca-section__head">
                <h2 id="ca-sjt-report-title" className="ca-section__title">
                  <CheckCircle2 size={20} aria-hidden="true" />
                  <span>SJT Değerlendirme Özeti</span>
                </h2>
                <Badge
                  tone={
                    sjtEval.pct >= 80
                      ? 'success'
                      : sjtEval.pct >= 60
                        ? 'accent'
                        : 'warning'
                  }
                >
                  Toplam Başarı: %{sjtEval.pct}
                </Badge>
              </div>

              <div className="ca-stat-strip">
                <div className="ca-stat-pill ca-stat-pill--accent">
                  <span className="ca-stat-pill__label">Toplam SJT Skoru</span>
                  <span className="ca-stat-pill__value">
                    {sjtEval.totalScore} / {sjtEval.maxScore}
                  </span>
                </div>
                <div className="ca-stat-pill">
                  <span className="ca-stat-pill__label">Başarı Yüzdesi</span>
                  <span className="ca-stat-pill__value">%{sjtEval.pct}</span>
                </div>
                <div className="ca-stat-pill">
                  <span className="ca-stat-pill__label">Tam İsabet (En Etkili)</span>
                  <span className="ca-stat-pill__value">
                    {sjtEval.perQuestion.filter((q) => q.bestOk).length} / {sjtScenarios.length}
                  </span>
                </div>
                <div className="ca-stat-pill">
                  <span className="ca-stat-pill__label">Tam İsabet (En Az Etkili)</span>
                  <span className="ca-stat-pill__value">
                    {sjtEval.perQuestion.filter((q) => q.worstOk).length} / {sjtScenarios.length}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="ca-card-title">Yetkinlik Bazlı Dağılım</h3>
                <p className="ca-muted">
                  Aşağıdaki her senaryoda 4 seçeneğin tamamı için özel neden-sonuç açıklaması
                  açıldı.
                </p>
              </div>

              <div className="ca-comp-bars">
                {sjtEval.byCompetency.map((comp) => (
                  <ProgressBar
                    key={comp.label}
                    label={comp.label}
                    value={comp.score}
                    max={comp.max}
                    showLabel
                  />
                ))}
              </div>
            </Card>
          )}

          {/* 10 SJT Senaryosu */}
          <div className="ca-sjt-list">
            {sjtScenarios.map((scenario, idx) => {
              const ans = sjtAnswers[scenario.id] ?? {};
              const qResult = sjtScoreById.get(scenario.id);
              const isPairReady = Boolean(ans.best && ans.worst && ans.best !== ans.worst);

              return (
                <Card
                  key={scenario.id}
                  as="article"
                  className="ca-sjt-card"
                  aria-labelledby={`ca-sjt-title-${scenario.id}`}
                >
                  <div className="ca-sjt-head">
                    <div className="ca-meta-row">
                      <span className="ca-step-time">
                        SJT {String(idx + 1).padStart(2, '0')}
                      </span>
                      <Badge tone="neutral">{scenario.competencyLabel}</Badge>
                      <Link
                        to={`/yetkinlikler/${scenario.linkedCompetencyId}`}
                        className="ca-comp-link"
                      >
                        <span>Yetkinlik Rehberi</span>
                        <ExternalLink size={12} aria-hidden="true" />
                      </Link>
                    </div>
                    <div className="ca-meta-row">
                      {qResult ? (
                        <>
                          <Badge
                            tone={
                              qResult.score >= 7
                                ? 'success'
                                : qResult.score >= 5
                                  ? 'accent'
                                  : 'warning'
                            }
                          >
                            Puan: {qResult.score} / 8
                          </Badge>
                          <Badge tone={qResult.bestOk ? 'success' : 'warning'}>
                            En Etkili: {qResult.bestOk ? 'İsabet' : 'Gelişim'}
                          </Badge>
                          <Badge tone={qResult.worstOk ? 'success' : 'warning'}>
                            En Az Etkili: {qResult.worstOk ? 'İsabet' : 'Gelişim'}
                          </Badge>
                        </>
                      ) : (
                        <Badge tone={isPairReady ? 'accent' : 'neutral'}>
                          {isPairReady ? 'Çift seçim hazır' : 'En etkili + en az etkili seçin'}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <h3 id={`ca-sjt-title-${scenario.id}`} className="ca-card-title">
                    {scenario.title}
                  </h3>

                  <p className="ca-lead">{scenario.context}</p>

                  <div className="ca-sjt-options">
                    {scenario.options.map((opt) => {
                      const isBest = ans.best === opt.id;
                      const isWorst = ans.worst === opt.id;
                      const optClass = isBest
                        ? 'ca-sjt-opt ca-sjt-opt--best'
                        : isWorst
                          ? 'ca-sjt-opt ca-sjt-opt--worst'
                          : 'ca-sjt-opt';

                      return (
                        <div key={opt.id} className={optClass}>
                          <div className="ca-sjt-opt__main">
                            <div className="ca-sjt-opt__left">
                              <span className="ca-option-key">{opt.id}</span>
                              <span className="ca-sjt-opt__text">{opt.text}</span>
                            </div>
                            <div
                              className="ca-sjt-opt__controls"
                              role="group"
                              aria-label={`${scenario.title} seçenek ${opt.id} değerlendirmesi`}
                            >
                              <button
                                type="button"
                                className="ca-sjt-toggle ca-sjt-toggle--best"
                                aria-pressed={isBest}
                                disabled={sjtSubmitted}
                                onClick={() => selectSjtChoice(scenario.id, 'best', opt.id)}
                              >
                                <ThumbsUp size={13} aria-hidden="true" />
                                <span>En Etkili</span>
                              </button>
                              <button
                                type="button"
                                className="ca-sjt-toggle ca-sjt-toggle--worst"
                                aria-pressed={isWorst}
                                disabled={sjtSubmitted}
                                onClick={() => selectSjtChoice(scenario.id, 'worst', opt.id)}
                              >
                                <ThumbsDown size={13} aria-hidden="true" />
                                <span>En Az Etkili</span>
                              </button>
                            </div>
                          </div>

                          {sjtSubmitted && (
                            <div className="ca-sjt-rationale">
                              <div className="ca-meta-row">
                                <Badge tone={effectivenessTone(opt.effectiveness)}>
                                  {effectivenessLabel(opt.effectiveness)}
                                </Badge>
                                {isBest && <Badge tone="accent">Sizin “En Etkili” seçiminiz</Badge>}
                                {isWorst && (
                                  <Badge tone="warning">Sizin “En Az Etkili” seçiminiz</Badge>
                                )}
                              </div>
                              <span>{opt.rationale}</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </Card>
              );
            })}
          </div>

          <Card as="section" className="ca-section" aria-label="SJT gönderim çubuğu">
            <div className="ca-actions-bar">
              <span className="ca-muted ca-tabular">
                {sjtSubmitted
                  ? 'SJT değerlendirildi. Tüm 40 seçeneğin neden-sonuç açıklaması yukarıda açıktır.'
                  : sjtCompletedCount === sjtScenarios.length
                    ? '10/10 senaryo çift seçimi tamamlandı; sonucu değerlendirebilirsiniz.'
                    : `${sjtCompletedCount}/${sjtScenarios.length} senaryo tam dolduruldu; tüm senaryoları işaretleyip değerlendirmeniz önerilir.`}
              </span>
              <div className="ca-actions-group">
                {!sjtSubmitted && (
                  <Button
                    variant="primary"
                    icon={<CheckCircle2 size={16} aria-hidden="true" />}
                    disabled={!sjtAnyAnswered}
                    onClick={submitSjt}
                  >
                    SJT Sonucunu Değerlendir
                  </Button>
                )}
                <Button
                  variant="secondary"
                  icon={<RotateCcw size={15} aria-hidden="true" />}
                  onClick={resetSjt}
                >
                  SJT&apos;yi Sıfırla
                </Button>
              </div>
            </div>
          </Card>
        </div>
      ),
    },
    {
      id: 'consistency',
      label: `Kişilik Tutarlılık Laboratuvarı (${consistencyAnsweredCount}/${consistencyItems.length})`,
      content: (
        <div className="ca-section">
          <Card as="section" className="ca-section" aria-label="Tutarlılık envanteri ilerlemesi">
            <div className="ca-section__head">
              <div>
                <h2 className="ca-section__title">
                  <Activity size={20} aria-hidden="true" />
                  <span>Kişilik Tutarlılık ve Sosyal Beğenirlik Laboratuvarı (36 Madde)</span>
                </h2>
                <p className="ca-muted">
                  Her ifadeyi gerçek çalışma tarzınıza göre 1–5 aralığında puanlayın. İlk yanıtınızla
                  birlikte yanıt hızınız kaydedilir; analizde 6 boyut ortalaması, eşli madde
                  tutarlılığı, aşırı &quot;5&quot; (sosyal beğenirlik) ve aşırı &quot;3&quot;
                  (merkezi eğilim) oranları hesaplanır.
                </p>
              </div>
              {consistencyAnsweredCount > 0 && (
                <Button
                  variant="secondary"
                  size="sm"
                  icon={<RotateCcw size={15} aria-hidden="true" />}
                  onClick={resetConsistency}
                >
                  Envanteri Sıfırla
                </Button>
              )}
            </div>

            <ProgressBar
              label="Yanıtlanan madde"
              value={consistencyAnsweredCount}
              max={consistencyItems.length}
              showLabel
            />

            <div className="ca-likert-legend" aria-label="5'li Likert ölçek açıklaması">
              {LIKERT_SCALE.map((s) => (
                <span key={s.value}>{s.label}</span>
              ))}
            </div>
          </Card>

          {/* Tutarlılık ve Yanıt Stili Raporu */}
          {consistencyEval && (
            <Card as="section" className="ca-section" aria-labelledby="ca-cons-report-title">
              <div className="ca-section__head">
                <h2 id="ca-cons-report-title" className="ca-section__title">
                  <ShieldCheck size={20} aria-hidden="true" />
                  <span>Tutarlılık ve Yanıt Stili Analizi</span>
                </h2>
                <Badge
                  tone={
                    consistencyEval.warnings.length === 0
                      ? 'success'
                      : consistencyEval.warnings.some((w) => w.tone === 'risk')
                        ? 'danger'
                        : 'warning'
                  }
                >
                  {consistencyEval.warnings.length === 0
                    ? 'Temiz Yanıt Profili'
                    : `${consistencyEval.warnings.length} Teşhis Uyarısı`}
                </Badge>
              </div>

              <div className="ca-stat-strip">
                <div className={consistencyPillClass(consistencyEval.consistencyPct)}>
                  <span className="ca-stat-pill__label">Tutarlılık Oranı</span>
                  <span className="ca-stat-pill__value">%{consistencyEval.consistencyPct}</span>
                </div>
                <div
                  className={
                    consistencyEval.extremePct > 40
                      ? 'ca-stat-pill ca-stat-pill--danger'
                      : 'ca-stat-pill'
                  }
                >
                  <span className="ca-stat-pill__label">Sosyal Beğenirlik (&quot;5&quot; Oranı)</span>
                  <span className="ca-stat-pill__value">%{consistencyEval.extremePct}</span>
                </div>
                <div
                  className={
                    consistencyEval.neutralPct > 35
                      ? 'ca-stat-pill ca-stat-pill--warning'
                      : 'ca-stat-pill'
                  }
                >
                  <span className="ca-stat-pill__label">Merkezi Eğilim (&quot;3&quot; Oranı)</span>
                  <span className="ca-stat-pill__value">%{consistencyEval.neutralPct}</span>
                </div>
                <div className="ca-stat-pill">
                  <span className="ca-stat-pill__label">Yanıt Hızı</span>
                  <span className="ca-stat-pill__value">
                    {consistencyEval.avgSecondsPerItem !== null
                      ? `${consistencyEval.avgSecondsPerItem} sn/madde`
                      : '—'}
                  </span>
                </div>
              </div>

              {/* 6 Boyut Ortalaması */}
              <div>
                <h3 className="ca-card-title">6 Boyut Ortalaması (1.00–5.00)</h3>
                <p className="ca-muted">
                  Ters kodlu maddeler otomatik çevrilerek her boyut için 1.00–5.00 aralığında doğal
                  eğilim ortalaması hesaplanır.
                </p>
              </div>

              <div className="ca-dim-grid">
                {consistencyEval.dimensionScores.map((dim) => (
                  <div key={dim.id} className="ca-dim-item">
                    <div className="ca-dim-item__head">
                      <span className="ca-dim-item__name">{dim.name}</span>
                      <span className="ca-dim-item__score">{dim.average.toFixed(2)} / 5.00</span>
                    </div>
                    <ProgressBar
                      label={`${dim.name} ortalaması`}
                      value={Math.round(dim.average * 20)}
                      max={100}
                    />
                    <span className="ca-muted">{dimDescById.get(dim.id)}</span>
                  </div>
                ))}
              </div>

              {/* Teşhis Uyarıları */}
              <div>
                <h3 className="ca-card-title">
                  <AlertTriangle size={17} aria-hidden="true" />
                  <span>Teşhis Uyarıları</span>
                </h3>
              </div>

              {consistencyEval.warnings.length === 0 ? (
                <Callout variant="tip" title="Dengeli ve Tutarlı Yanıt Örüntüsü">
                  Aşırı sosyal beğenirlik, merkezi eğilim, hız bayrağı veya ters madde çelişkisi
                  uyarısı tetiklenmedi.
                </Callout>
              ) : (
                <div className="ca-section">
                  {consistencyEval.warnings.map((warn) => (
                    <Callout key={warn.title} variant="warning" title={warn.title}>
                      {warn.detail}
                    </Callout>
                  ))}
                </div>
              )}

              {/* Yakalanan Çelişkili Madde Çiftleri Tablosu */}
              <div>
                <h3 className="ca-card-title">Yakalanan Çelişkili Madde Çiftleri</h3>
              </div>

              {consistencyEval.conflicts.length === 0 ? (
                <Callout variant="tip" title="Tebrikler — Çelişkili Madde Çifti Yakalanmadı">
                  Aynı çalışma eğilimini düz ve ters ifadeyle ölçen eşli maddelerde 2 puan ve üzeri
                  sapma görülmedi. Gerçekçi ve tutarlı bir yanıt disiplini sergilediniz.
                </Callout>
              ) : (
                <div className="ca-table-wrap">
                  <table className="ca-table">
                    <thead>
                      <tr>
                        <th scope="col">Boyut</th>
                        <th scope="col">Düz İfade (Puanınız)</th>
                        <th scope="col">Ters İfade (Puanınız)</th>
                        <th scope="col">Sapma</th>
                      </tr>
                    </thead>
                    <tbody>
                      {consistencyEval.conflicts.map((c) => (
                        <tr key={c.pairId}>
                          <td>
                            <strong>{c.dimensionName}</strong>
                          </td>
                          <td>
                            {c.itemAText}{' '}
                            <Badge tone="accent">Puan: {c.scoreA}/5</Badge>
                          </td>
                          <td>
                            {c.itemBText}{' '}
                            <Badge tone="warning">Puan: {c.scoreB}/5</Badge>
                          </td>
                          <td className="ca-code-cell">{c.gap} puan</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Card>
          )}

          {/* 36 Madde Listesi */}
          <Card as="section" className="ca-section" aria-label="36 maddelik tutarlılık envanteri">
            <div className="ca-likert-list">
              {consistencyItems.map((item, idx) => {
                const selectedVal = consistencyAnswers[item.id];
                return (
                  <div key={item.id} className="ca-likert-row">
                    <div className="ca-likert-row__text">
                      <span className="ca-likert-row__num">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item.text}</span>
                    </div>
                    <div
                      className="ca-likert-scale"
                      role="group"
                      aria-label={`Madde ${idx + 1} puanlama (1 ile 5 arası)`}
                    >
                      {LIKERT_SCALE.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          className="ca-likert-btn"
                          title={opt.label}
                          aria-label={`Madde ${idx + 1}: ${opt.label}`}
                          aria-pressed={selectedVal === opt.value}
                          disabled={consistencySubmitted}
                          onClick={() => selectLikert(item.id, opt.value)}
                        >
                          {opt.value}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="ca-actions-bar">
              <span className="ca-muted ca-tabular">
                {consistencySubmitted
                  ? 'Tutarlılık analizi tamamlandı. Rapor yukarıda görüntülüdür.'
                  : `${consistencyAnsweredCount}/${consistencyItems.length} madde yanıtlandı.`}
              </span>
              <div className="ca-actions-group">
                {!consistencySubmitted && (
                  <Button
                    variant="primary"
                    icon={<Activity size={16} aria-hidden="true" />}
                    disabled={consistencyAnsweredCount === 0}
                    onClick={submitConsistency}
                  >
                    Tutarlılık Analizini Göster
                  </Button>
                )}
                <Button
                  variant="secondary"
                  icon={<RotateCcw size={15} aria-hidden="true" />}
                  onClick={resetConsistency}
                >
                  Envanteri Sıfırla
                </Button>
              </div>
            </div>
          </Card>
        </div>
      ),
    },
  ];

  return (
    <div className="ca-page">
      <div>
        <Breadcrumb
          items={[
            { label: 'Aday Hazırlık', to: '/aday' },
            { label: 'Psikometrik ve SJT' },
          ]}
        />
        <PageHeader
          title="Psikometrik ve Durumsal Yargı (SJT)"
          lead="Çift seçimli Durumsal Yargı Testi (En Etkili / En Az Etkili) ve 36 maddelik kişilik iç tutarlılık laboratuvarıyla değerlendirme merkezi formatını pratik edin."
        />
      </div>

      <Callout variant="note" title="Etik ve Değerlendirme İlkesi">
        {PSYCHOMETRIC_ETHICS_NOTE}
      </Callout>

      <Tabs
        ariaLabel="Psikometrik ve SJT modülleri"
        value={activeTab}
        onChange={setActiveTab}
        items={tabs}
      />
    </div>
  );
}
