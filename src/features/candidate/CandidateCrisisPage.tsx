import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Lock,
  MessageSquare,
  RotateCcw,
  ShieldAlert,
  Users,
} from 'lucide-react';
import {
  Badge,
  Button,
  Callout,
  Card,
  PageHeader,
  ProgressBar,
  Textarea,
  type BadgeTone,
} from '../../components/ui';
import { crisisScenarios, getCompetency, getCrisisScenario } from '../../data';
import type { CrisisStepOption } from '../../data/types';
import { buildCrisisFeedbackPackage, type AiFeedbackLang } from '../../lib/aiBridge';
import { evaluateCrisisRun } from '../../lib/feedbackEngine';
import { readStorage, removeStorage, useLocalStorage } from '../../lib/useLocalStorage';
import { useStorageTick, type CandidateCrisisRecord } from '../learn/records';
import { Breadcrumb } from '../library/Breadcrumb';
import './candidateAdvanced.css';

function crisisStorageKey(id: string): string {
  return `dm:aday-kriz:${id}`;
}

function qualityTone(quality: number): BadgeTone {
  if (quality === 4) return 'success';
  if (quality === 3) return 'accent';
  if (quality === 2) return 'warning';
  return 'danger';
}

function outcomeClass(quality: number): string {
  if (quality >= 3) return 'ca-outcome-panel ca-outcome-panel--good';
  if (quality === 2) return 'ca-outcome-panel ca-outcome-panel--mid';
  return 'ca-outcome-panel ca-outcome-panel--bad';
}

function barsTone(band: '4–5' | '3' | '1–2'): BadgeTone {
  if (band === '4–5') return 'success';
  if (band === '3') return 'warning';
  return 'danger';
}

function barsPillClass(band: '4–5' | '3' | '1–2'): string {
  if (band === '4–5') return 'ca-stat-pill ca-stat-pill--success';
  if (band === '3') return 'ca-stat-pill ca-stat-pill--warning';
  return 'ca-stat-pill ca-stat-pill--danger';
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback aşağıda
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export default function CandidateCrisisPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const storageTick = useStorageTick();

  const queryId = searchParams.get('c') ?? undefined;
  const activeScenario = getCrisisScenario(queryId) ?? crisisScenarios[0];
  const scenarioId = activeScenario.id;

  const [record, setRecord] = useLocalStorage<CandidateCrisisRecord>(
    crisisStorageKey(scenarioId),
    {},
  );
  const [aiLang, setAiLang] = useState<AiFeedbackLang>('tr');
  const [copiedAi, setCopiedAi] = useState(false);
  const [copiedTemplate, setCopiedTemplate] = useState(false);
  const [showAiPreview, setShowAiPreview] = useState(false);

  // Senaryo değiştiğinde geçici kopya durumlarını sıfırla
  useEffect(() => {
    setCopiedAi(false);
    setCopiedTemplate(false);
    setShowAiPreview(false);
  }, [scenarioId]);

  const selectScenario = (id: string) => {
    setSearchParams({ c: id }, { replace: true });
  };

  // Ray üzerindeki 8 senaryonun tamamlanma durumu
  const railStatus = useMemo(() => {
    void storageTick;
    const map: Record<string, { locked: number; total: number; completed: boolean }> = {};
    for (const sc of crisisScenarios) {
      const rec = readStorage<CandidateCrisisRecord>(crisisStorageKey(sc.id), {});
      const locked = Array.isArray(rec.lockedSteps) ? rec.lockedSteps.length : 0;
      map[sc.id] = {
        locked,
        total: sc.steps.length,
        completed: Boolean(rec.completed) || locked >= sc.steps.length,
      };
    }
    return map;
  }, [storageTick]);

  const completedTotal = useMemo(
    () => Object.values(railStatus).filter((s) => s.completed).length,
    [railStatus],
  );

  const selectedOptionIds = record.selectedOptionIds ?? {};
  const rationales = record.rationales ?? {};
  const lockedSteps = Array.isArray(record.lockedSteps) ? record.lockedSteps : [];
  const lockedSet = useMemo(() => new Set(lockedSteps), [lockedSteps]);
  const allStepsLocked =
    activeScenario.steps.length > 0 &&
    activeScenario.steps.every((s) => lockedSet.has(s.stepNo));

  const selectOption = (stepNo: number, optionId: string) => {
    if (lockedSet.has(stepNo)) return;
    setRecord((prev) => ({
      ...prev,
      selectedOptionIds: {
        ...(prev.selectedOptionIds ?? {}),
        [stepNo]: optionId,
      },
      updatedAt: new Date().toISOString(),
    }));
  };

  const updateRationale = (stepNo: number, text: string) => {
    if (lockedSet.has(stepNo)) return;
    setRecord((prev) => ({
      ...prev,
      rationales: {
        ...(prev.rationales ?? {}),
        [stepNo]: text,
      },
      updatedAt: new Date().toISOString(),
    }));
  };

  const lockStep = (stepNo: number) => {
    if (lockedSet.has(stepNo)) return;
    if (!selectedOptionIds[stepNo]) return;
    setRecord((prev) => {
      const prevLocked = Array.isArray(prev.lockedSteps) ? prev.lockedSteps : [];
      const nextLocked = prevLocked.includes(stepNo)
        ? prevLocked
        : [...prevLocked, stepNo].sort((a, b) => a - b);
      const isDone = activeScenario.steps.every((s) => nextLocked.includes(s.stepNo));
      return {
        ...prev,
        lockedSteps: nextLocked,
        completed: isDone,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const resetCrisis = () => {
    removeStorage(crisisStorageKey(scenarioId));
    setCopiedAi(false);
    setCopiedTemplate(false);
    setShowAiPreview(false);
  };

  const evaluation = useMemo(() => {
    if (!allStepsLocked) return null;
    return evaluateCrisisRun(activeScenario, selectedOptionIds, rationales);
  }, [activeScenario, allStepsLocked, rationales, selectedOptionIds]);

  const aiPackage = useMemo(() => {
    if (!evaluation) return '';
    return buildCrisisFeedbackPackage(
      activeScenario,
      selectedOptionIds,
      rationales,
      evaluation,
      aiLang,
    );
  }, [activeScenario, aiLang, evaluation, rationales, selectedOptionIds]);

  const handleCopyAi = async () => {
    if (!aiPackage) return;
    const ok = await copyText(aiPackage);
    if (ok) {
      setCopiedAi(true);
      window.setTimeout(() => setCopiedAi(false), 2400);
    }
  };

  const handleCopyTemplate = async () => {
    const ok = await copyText(activeScenario.communicationTemplate);
    if (ok) {
      setCopiedTemplate(true);
      window.setTimeout(() => setCopiedTemplate(false), 2400);
    }
  };

  return (
    <div className="ca-page">
      <div>
        <Breadcrumb
          items={[
            { label: 'Aday Hazırlık', to: '/aday' },
            { label: 'Kriz Simülatörü' },
          ]}
        />
        <PageHeader
          title="Operasyonel Kriz Simülatörü"
          lead="8 istasyon ve havacılık kriz senaryosunu 4 zaman adımında (T+0 → T+90 dk) yönetin; her kararınızı kilitleyip anlık sonucunu görün, ardından 4 kriz sütunu ve BARS bandı geri bildirimini inceleyin."
          actions={
            <Badge tone={completedTotal === crisisScenarios.length ? 'success' : 'accent'}>
              {completedTotal}/{crisisScenarios.length} kriz tamamlandı
            </Badge>
          }
        />
      </div>

      <div className="ca-crisis-layout">
        {/* Sol Ray: 8 Kriz Senaryosu */}
        <aside className="ca-crisis-rail" aria-label="Kriz senaryoları listesi">
          <div className="ca-crisis-rail__head">
            <h2 className="ca-crisis-rail__title">Kriz Senaryoları ({crisisScenarios.length})</h2>
          </div>

          {crisisScenarios.map((sc, index) => {
            const st = railStatus[sc.id];
            const isActive = sc.id === scenarioId;
            return (
              <button
                key={sc.id}
                type="button"
                className="ca-crisis-nav-btn"
                aria-current={isActive ? 'true' : undefined}
                onClick={() => selectScenario(sc.id)}
              >
                <div className="ca-crisis-nav-btn__top">
                  <span className="ca-crisis-nav-btn__num">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {st?.completed ? (
                    <Badge tone="success">Tamamlandı</Badge>
                  ) : st && st.locked > 0 ? (
                    <Badge tone="accent">
                      {st.locked}/{st.total} adım
                    </Badge>
                  ) : (
                    <Badge tone="neutral">{sc.steps.length} adım</Badge>
                  )}
                </div>
                <span className="ca-crisis-nav-btn__title">{sc.title}</span>
                <span className="ca-crisis-nav-btn__cat">{sc.category}</span>
              </button>
            );
          })}
        </aside>

        {/* Sağ Çalışma Masası */}
        <div className="ca-crisis-work">
          {/* Senaryo Bağlamı ve Paydaşlar */}
          <Card as="section" className="ca-section" aria-labelledby="ca-crisis-title">
            <div className="ca-section__head">
              <div className="ca-meta-row">
                <Badge tone="accent">{activeScenario.category}</Badge>
                {allStepsLocked && <Badge tone="success">Tamamlandı</Badge>}
              </div>
              {lockedSteps.length > 0 && (
                <Button
                  variant="secondary"
                  size="sm"
                  icon={<RotateCcw size={15} aria-hidden="true" />}
                  onClick={resetCrisis}
                >
                  Krizi Sıfırla
                </Button>
              )}
            </div>

            <h2 id="ca-crisis-title" className="ca-section__title">
              <ShieldAlert size={20} aria-hidden="true" />
              <span>{activeScenario.title}</span>
            </h2>

            <p className="ca-lead">{activeScenario.context}</p>

            <div className="ca-meta-row" aria-label="Odak kavramlar">
              {activeScenario.concepts.map((concept) => (
                <Badge key={concept} tone="neutral">
                  {concept}
                </Badge>
              ))}
            </div>

            <div>
              <h3 className="ca-card-title">
                <Users size={16} aria-hidden="true" />
                <span>Paydaşlar</span>
              </h3>
              <ul className="ca-stakeholder-list">
                {activeScenario.stakeholders.map((stakeholder) => (
                  <li key={stakeholder} className="ca-stakeholder-chip">
                    {stakeholder}
                  </li>
                ))}
              </ul>
            </div>

            <Callout variant="note" title="Operasyonel Dikkat Noktaları">
              <ul className="ca-list">
                {activeScenario.operationalPoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </Callout>

            {activeScenario.linkedCompetencyIds.length > 0 && (
              <div className="ca-comp-links" aria-label="İlgili genel yetkinlikler">
                {activeScenario.linkedCompetencyIds.map((compId) => {
                  const comp = getCompetency(compId);
                  return (
                    <Link key={compId} to={`/yetkinlikler/${compId}`} className="ca-comp-link">
                      <span>{comp?.name ?? compId}</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            )}

            <ProgressBar
              label="Kriz akışı ilerlemesi"
              value={lockedSteps.length}
              max={activeScenario.steps.length}
              showLabel
            />

            <div className="ca-step-track" aria-label="Zaman adımları">
              {activeScenario.steps.map((st) => {
                const isDone = lockedSet.has(st.stepNo);
                const isCurrent =
                  !isDone && (st.stepNo === 1 || lockedSet.has(st.stepNo - 1));
                const nodeClass = isDone
                  ? 'ca-step-node ca-step-node--done'
                  : isCurrent
                    ? 'ca-step-node ca-step-node--active'
                    : 'ca-step-node';
                return (
                  <div key={st.stepNo} className={nodeClass}>
                    <span className="ca-step-node__time">
                      Adım {st.stepNo} · {st.timeLabel}
                    </span>
                    <span className="ca-step-node__state">
                      {isDone ? 'Kilitlendi' : isCurrent ? 'Aktif' : 'Bekliyor'}
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* 4 Zaman Adımı */}
          {activeScenario.steps.map((step) => {
            const isLocked = lockedSet.has(step.stepNo);
            const isActive =
              !isLocked && (step.stepNo === 1 || lockedSet.has(step.stepNo - 1));
            const selectedId = selectedOptionIds[step.stepNo];
            const selectedOpt: CrisisStepOption | undefined = selectedId
              ? step.options.find((o) => o.id === selectedId)
              : undefined;
            const bestOpt = step.options.find((o) => o.quality === 4);
            const rationaleText = rationales[step.stepNo] ?? '';

            if (!isLocked && !isActive) {
              return (
                <Card
                  key={step.stepNo}
                  as="section"
                  className="ca-step-card ca-step-card--waiting"
                  aria-label={`Adım ${step.stepNo} beklemede`}
                >
                  <div className="ca-step-head">
                    <div className="ca-meta-row">
                      <span className="ca-step-time">
                        <Clock size={13} aria-hidden="true" />
                        <span>
                          Adım {step.stepNo} · {step.timeLabel}
                        </span>
                      </span>
                      <Badge tone="neutral">Bekliyor</Badge>
                    </div>
                  </div>
                  <p className="ca-muted">
                    Bu aşama açılmadı. Önce Adım {step.stepNo - 1} kararını seçip kilitleyin.
                  </p>
                </Card>
              );
            }

            return (
              <Card
                key={step.stepNo}
                as="section"
                className="ca-step-card"
                aria-labelledby={`ca-step-${scenarioId}-${step.stepNo}`}
              >
                <div className="ca-step-head">
                  <div className="ca-meta-row">
                    <span className="ca-step-time">
                      <Clock size={13} aria-hidden="true" />
                      <span>
                        Adım {step.stepNo} · {step.timeLabel}
                      </span>
                    </span>
                    {isLocked && selectedOpt ? (
                      <Badge tone={qualityTone(selectedOpt.quality)}>
                        Karar Kalitesi {selectedOpt.quality}/4
                      </Badge>
                    ) : (
                      <Badge tone="accent">Aktif Karar Noktası</Badge>
                    )}
                  </div>
                </div>

                <h3 id={`ca-step-${scenarioId}-${step.stepNo}`} className="ca-step-question">
                  {step.question}
                </h3>

                <p className="ca-step-event">{step.event}</p>

                <div
                  className="ca-options-list"
                  role="radiogroup"
                  aria-label={`Adım ${step.stepNo} karar seçenekleri`}
                >
                  {step.options.map((opt) => {
                    const isPicked = selectedId === opt.id;
                    let optClass = 'ca-option-btn';
                    if (isLocked) {
                      if (isPicked) {
                        optClass +=
                          opt.quality >= 3
                            ? ' ca-option-btn--correct'
                            : ' ca-option-btn--wrong';
                      } else if (opt.quality === 4) {
                        optClass += ' ca-option-btn--correct';
                      }
                    } else if (isPicked) {
                      optClass += ' ca-option-btn--selected';
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={isPicked}
                        disabled={isLocked}
                        className={optClass}
                        onClick={() => selectOption(step.stepNo, opt.id)}
                      >
                        <span className="ca-option-key">{opt.id.toUpperCase()}</span>
                        <span className="ca-option-text">{opt.text}</span>
                      </button>
                    );
                  })}
                </div>

                {!isLocked ? (
                  <>
                    <Textarea
                      label="Kısa karar gerekçeniz (1–2 cümle)"
                      hint="Değerlendirici kararın arkasındaki önceliğe bakar: emniyet, yolcu bakımı, AOC/paydaş eşgüdümü ve kayıt/prosedür mantığınızı kısaca yazın."
                      placeholder="Örn: Önce emniyet ve FTL marjını teyit edip AOC ile öncelik sırasını netleştiriyorum; yolcuları kapıda şeffaf bilgilendirip bakım hazırlığını başlatıyor, tüm gecikme gerekçelerini kayıt altına alıyorum."
                      rows={3}
                      value={rationaleText}
                      onChange={(e) => updateRationale(step.stepNo, e.target.value)}
                    />
                    <div className="ca-actions-bar">
                      <span className="ca-muted">
                        {selectedId
                          ? `Seçilen karar: ${selectedId.toUpperCase()} — kilitledikten sonra anlık sonuç açılır.`
                          : 'Devam etmek için yukarıdaki 4 seçenekten birini işaretleyin.'}
                      </span>
                      <Button
                        variant="primary"
                        icon={<Lock size={15} aria-hidden="true" />}
                        disabled={!selectedId}
                        onClick={() => lockStep(step.stepNo)}
                      >
                        Kararı Kilitle ve Sonucu Gör
                      </Button>
                    </div>
                  </>
                ) : (
                  selectedOpt && (
                    <div className={outcomeClass(selectedOpt.quality)}>
                      <div className="ca-meta-row">
                        <Badge tone={qualityTone(selectedOpt.quality)}>
                          Seçiminiz: {selectedOpt.id.toUpperCase()} ({selectedOpt.quality}/4)
                        </Badge>
                        {selectedOpt.quality < 4 && bestOpt && (
                          <Badge tone="success">
                            En güçlü karar: {bestOpt.id.toUpperCase()} (4/4)
                          </Badge>
                        )}
                      </div>

                      <div className="ca-outcome-row">
                        <span className="ca-outcome-label">Anlık Operasyonel Sonuç</span>
                        <span>{selectedOpt.consequence}</span>
                      </div>

                      <div className="ca-outcome-row">
                        <span className="ca-outcome-label">Değerlendirici Açıklaması</span>
                        <span>{selectedOpt.explanation}</span>
                      </div>

                      {selectedOpt.quality < 4 && bestOpt && (
                        <div className="ca-outcome-row">
                          <span className="ca-outcome-label">
                            Neden {bestOpt.id.toUpperCase()} (4/4) Daha Güçlü?
                          </span>
                          <span>{bestOpt.explanation}</span>
                        </div>
                      )}

                      {rationaleText.trim() && (
                        <div className="ca-outcome-row">
                          <span className="ca-outcome-label">Yazdığınız Karar Gerekçesi</span>
                          <span>{rationaleText.trim()}</span>
                        </div>
                      )}
                    </div>
                  )
                )}
              </Card>
            );
          })}

          {/* 4 Adım Tamamlandığında Katman 1 + Katman 2 Değerlendirme Raporu */}
          {evaluation && (
            <>
              <Card as="section" className="ca-section" aria-labelledby="ca-crisis-report-title">
                <div className="ca-section__head">
                  <h2 id="ca-crisis-report-title" className="ca-section__title">
                    <CheckCircle2 size={20} aria-hidden="true" />
                    <span>Kriz Yönetimi Değerlendirme Raporu</span>
                  </h2>
                  <Badge tone={barsTone(evaluation.barsBand)}>
                    Tahmini BARS Bandı: {evaluation.barsBand}
                  </Badge>
                </div>

                <div className="ca-stat-strip">
                  <div className="ca-stat-pill">
                    <span className="ca-stat-pill__label">Karar Kalitesi</span>
                    <span className="ca-stat-pill__value">
                      {evaluation.decisionScore} / {evaluation.maxDecisionScore}
                    </span>
                  </div>
                  <div className="ca-stat-pill">
                    <span className="ca-stat-pill__label">Kapsanan Kriz Sütunu</span>
                    <span className="ca-stat-pill__value">
                      {evaluation.pillarScore} / {evaluation.pillars.length}
                    </span>
                  </div>
                  <div className="ca-stat-pill">
                    <span className="ca-stat-pill__label">Toplam Başarı</span>
                    <span className="ca-stat-pill__value">%{evaluation.totalPct}</span>
                  </div>
                  <div className={barsPillClass(evaluation.barsBand)}>
                    <span className="ca-stat-pill__label">Tahmini BARS Bandı</span>
                    <span className="ca-stat-pill__value">Bant {evaluation.barsBand}</span>
                  </div>
                </div>

                <div>
                  <h3 className="ca-card-title">4 Kriz Sütunu Gerekçe Kapsama Analizi</h3>
                  <p className="ca-muted">
                    Dört adımda yazdığınız gerekçe notları emniyet, yolcu/insan bakımı, AOC/paydaş
                    eşgüdümü ve kayıt/prosedür disiplini açısından taranır.
                  </p>
                </div>

                <div className="ca-pillar-grid">
                  {evaluation.pillars.map((pillar) => (
                    <div
                      key={pillar.id}
                      className={
                        pillar.covered
                          ? 'ca-pillar-box ca-pillar-box--covered'
                          : 'ca-pillar-box ca-pillar-box--missing'
                      }
                    >
                      <div className="ca-pillar-box__head">
                        <span className="ca-pillar-box__title">
                          {pillar.covered ? (
                            <CheckCircle2 size={16} aria-hidden="true" />
                          ) : (
                            <AlertCircle size={16} aria-hidden="true" />
                          )}
                          <span>{pillar.label}</span>
                        </span>
                        <Badge tone={pillar.covered ? 'success' : 'warning'}>
                          {pillar.covered ? 'Kapsandı' : 'Eksik'}
                        </Badge>
                      </div>
                      <span className="ca-muted">
                        {pillar.covered
                          ? `Yakalanan kanıt ipuçları: ${pillar.matchedKeywords.slice(0, 6).join(', ')}`
                          : 'Gerekçe metinlerinizde bu sütuna açık bir vurgu yakalanmadı.'}
                      </span>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="ca-card-title">Somut Geliştirme Tavsiyeleri</h3>
                  <ul className="ca-icon-list">
                    {evaluation.advice.map((tip) => (
                      <li key={tip} className="ca-icon-list__item">
                        <AlertCircle
                          size={16}
                          className="ca-icon-list__icon ca-icon-list__icon--accent"
                          aria-hidden="true"
                        />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <hr className="ca-divider" />

                <div className="ca-section">
                  <h3 className="ca-card-title">
                    <FileText size={17} aria-hidden="true" />
                    <span>Model Yönetici Özeti</span>
                  </h3>
                  <div className="ca-editorial-box">{activeScenario.modelResponse}</div>
                </div>

                <div className="ca-section">
                  <div className="ca-section__head">
                    <h3 className="ca-card-title">
                      <MessageSquare size={17} aria-hidden="true" />
                      <span>Örnek Kriz İletişim Şablonu</span>
                    </h3>
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={
                        copiedTemplate ? (
                          <Check size={15} aria-hidden="true" />
                        ) : (
                          <Copy size={15} aria-hidden="true" />
                        )
                      }
                      onClick={handleCopyTemplate}
                    >
                      {copiedTemplate ? 'Şablon Kopyalandı' : 'Şablonu Kopyala'}
                    </Button>
                  </div>
                  <pre className="ca-pre-box">{activeScenario.communicationTemplate}</pre>
                </div>

                <hr className="ca-divider" />

                <div className="ca-section">
                  <div className="ca-section__head">
                    <div>
                      <h3 className="ca-card-title">
                        Katman 2 — AI Kriz Geri Bildirim Paketi
                      </h3>
                      <p className="ca-muted">
                        4 adımdaki kararlarınızı, gerekçelerinizi ve Katman 1 ön tanısını yapılandırılmış
                        değerlendirici rubriğiyle kopyalayıp istediğiniz yapay zekâya yapıştırabilirsiniz.
                      </p>
                    </div>
                    <div className="ca-segmented" role="group" aria-label="AI paket dili">
                      <button
                        type="button"
                        className="ca-segmented__btn"
                        aria-pressed={aiLang === 'tr'}
                        onClick={() => setAiLang('tr')}
                      >
                        TR
                      </button>
                      <button
                        type="button"
                        className="ca-segmented__btn"
                        aria-pressed={aiLang === 'en'}
                        onClick={() => setAiLang('en')}
                      >
                        EN
                      </button>
                    </div>
                  </div>

                  <div className="ca-actions-bar">
                    <div className="ca-actions-group">
                      <Button
                        variant="primary"
                        icon={
                          copiedAi ? (
                            <Check size={16} aria-hidden="true" />
                          ) : (
                            <Copy size={16} aria-hidden="true" />
                          )
                        }
                        onClick={handleCopyAi}
                      >
                        {copiedAi
                          ? `Paket Kopyalandı (${aiLang.toUpperCase()})`
                          : `AI Kriz Geri Bildirim Paketini Kopyala (${aiLang.toUpperCase()})`}
                      </Button>
                      <Button
                        variant="secondary"
                        icon={
                          showAiPreview ? (
                            <EyeOff size={15} aria-hidden="true" />
                          ) : (
                            <Eye size={15} aria-hidden="true" />
                          )
                        }
                        onClick={() => setShowAiPreview((v) => !v)}
                      >
                        {showAiPreview ? 'Paketi Gizle' : 'Paketi Önizle'}
                      </Button>
                    </div>

                    <Button
                      variant="secondary"
                      icon={<RotateCcw size={15} aria-hidden="true" />}
                      onClick={resetCrisis}
                    >
                      Krizi Sıfırla
                    </Button>
                  </div>

                  {showAiPreview && <pre className="ca-pre-box">{aiPackage}</pre>}
                </div>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
