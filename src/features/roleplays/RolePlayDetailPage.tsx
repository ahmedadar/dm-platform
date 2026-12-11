import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  FileQuestion,
  MessageSquareQuote,
  OctagonX,
  RotateCcw,
  Target,
} from 'lucide-react';
import {
  Badge,
  Button,
  Callout,
  Checkbox,
  EmptyState,
  LinkButton,
  PageHeader,
  ProgressBar,
  Radio,
  RadioGroup,
  Tabs,
  Textarea,
} from '../../components/ui';
import { getCompetency, getRolePlayScenario, getRolePlayVersion } from '../../data';
import type { RolePlayScenario, RolePlayTurnOption } from '../../data/types';
import { useLocalStorage } from '../../lib/useLocalStorage';
import type { RolePlayRecord } from '../learn/records';
import { Breadcrumb } from '../library/Breadcrumb';
import { StatusPill } from '../tools/shared';
import './roleplays.css';

function BarsBandPill({ level }: { level: RolePlayTurnOption['level'] }) {
  if (level === 'guclu') {
    return (
      <StatusPill tone="success" icon={<CheckCircle2 size={16} aria-hidden="true" />}>
        4–5 Güçlü
      </StatusPill>
    );
  }
  if (level === 'orta') {
    return (
      <StatusPill tone="warning" icon={<AlertTriangle size={16} aria-hidden="true" />}>
        3 Rol Standardı
      </StatusPill>
    );
  }
  return (
    <StatusPill tone="danger" icon={<OctagonX size={16} aria-hidden="true" />}>
      1–2 Gelişime Açık
    </StatusPill>
  );
}

export default function RolePlayDetailPage() {
  const { id = '' } = useParams();
  const scenario = getRolePlayScenario(id);

  if (!scenario) {
    return (
      <div className="rp-detail">
        <PageHeader title="Role-Play Atölyesi" />
        <EmptyState
          icon={<FileQuestion size={32} />}
          title="Role-Play senaryosu bulunamadı."
          description="Adres değişmiş olabilir. Role-Play Atölyesi listesinden bir senaryo seçebilirsin."
          action={
            <LinkButton variant="primary" to="/pratik/roleplay">
              Role-Play Atölyesi&apos;ne dön
            </LinkButton>
          }
        />
      </div>
    );
  }

  return <RolePlayDetailView key={scenario.id} scenario={scenario} />;
}

function RolePlayDetailView({ scenario }: { scenario: RolePlayScenario }) {
  const version = getRolePlayVersion(scenario.versionId);
  const [record, setRecord] = useLocalStorage<RolePlayRecord>('rp:' + scenario.id, {});
  const [activeTab, setActiveTab] = useState('brifing');
  const [drafts, setDrafts] = useState<Record<string, number>>({});
  const [lastEvaluatedTurnId, setLastEvaluatedTurnId] = useState<string | null>(null);
  const evalRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const safeRecord: RolePlayRecord = record && typeof record === 'object' ? record : {};
  const prepNotes = typeof safeRecord.prepNotes === 'string' ? safeRecord.prepNotes : '';
  const checklistLen = scenario.modelAnswer.assessorChecklist.length;

  const validTurnMap = useMemo(
    () => new Map(scenario.practiceTurns.map((t) => [t.id, t])),
    [scenario.practiceTurns],
  );

  const turnAnswers = useMemo(() => {
    const raw = safeRecord.turnAnswers;
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
    const clean: Record<string, number> = {};
    for (const [tid, idx] of Object.entries(raw)) {
      const turn = validTurnMap.get(tid);
      if (turn && typeof idx === 'number' && Number.isInteger(idx) && idx >= 0 && idx < turn.options.length) {
        clean[tid] = idx;
      }
    }
    return clean;
  }, [safeRecord.turnAnswers, validTurnMap]);

  const checkedChecklist = useMemo(() => {
    if (!Array.isArray(safeRecord.checkedChecklist)) return [];
    return [...new Set(safeRecord.checkedChecklist)]
      .filter((i) => typeof i === 'number' && Number.isInteger(i) && i >= 0 && i < checklistLen)
      .sort((a, b) => a - b);
  }, [safeRecord.checkedChecklist, checklistLen]);

  const persistPatch = useCallback(
    (updater: (prev: RolePlayRecord) => RolePlayRecord) => {
      setRecord((prev) => {
        const base = prev && typeof prev === 'object' ? prev : {};
        return {
          ...updater(base),
          updatedAt: new Date().toISOString(),
        };
      });
    },
    [setRecord],
  );

  useEffect(() => {
    if (!lastEvaluatedTurnId) return;
    evalRefs.current[lastEvaluatedTurnId]?.focus();
    setLastEvaluatedTurnId(null);
  }, [lastEvaluatedTurnId]);

  const handleNotesChange = (nextNotes: string) => {
    persistPatch((prev) => ({
      ...prev,
      prepNotes: nextNotes,
    }));
  };

  const handleDraftSelect = (turnId: string, optionIdx: number) => {
    setDrafts((prev) => ({ ...prev, [turnId]: optionIdx }));
  };

  const handleEvaluateTurn = (turnId: string) => {
    const chosen = drafts[turnId];
    if (chosen === undefined) return;
    persistPatch((prev) => {
      const existing =
        prev.turnAnswers && typeof prev.turnAnswers === 'object' && !Array.isArray(prev.turnAnswers)
          ? prev.turnAnswers
          : {};
      return {
        ...prev,
        turnAnswers: {
          ...existing,
          [turnId]: chosen,
        },
      };
    });
    setLastEvaluatedTurnId(turnId);
  };

  const handleResetPractice = () => {
    setDrafts({});
    persistPatch((prev) => ({
      ...prev,
      turnAnswers: {},
    }));
  };

  const handleToggleChecklist = (index: number) => {
    persistPatch((prev) => {
      const prevList = Array.isArray(prev.checkedChecklist) ? prev.checkedChecklist : [];
      const exists = prevList.includes(index);
      const nextList = exists
        ? prevList.filter((item) => item !== index)
        : [...prevList, index].sort((a, b) => a - b);
      return {
        ...prev,
        checkedChecklist: nextList,
      };
    });
  };

  const totalTurns = scenario.practiceTurns.length;
  const answeredCount = scenario.practiceTurns.filter((t) => turnAnswers[t.id] !== undefined).length;
  const strongCount = scenario.practiceTurns.filter((t) => {
    const idx = turnAnswers[t.id];
    return idx !== undefined && t.options[idx]?.level === 'guclu';
  }).length;
  const midCount = scenario.practiceTurns.filter((t) => {
    const idx = turnAnswers[t.id];
    return idx !== undefined && t.options[idx]?.level === 'orta';
  }).length;
  const weakCount = answeredCount - strongCount - midCount;

  const tabItems = [
    {
      id: 'brifing',
      label: 'Aday Brifingi',
      content: (
        <div className="rp-panel">
          <section className="rp-block" aria-labelledby="rp-brief-meta-title">
            <h2 id="rp-brief-meta-title" className="rp-block__title">
              Senaryo Çerçevesi
            </h2>
            <dl className="rp-brief-grid">
              <div className="rp-brief-grid__item">
                <dt>Senin Rolün</dt>
                <dd>{scenario.candidateBrief.yourRole}</dd>
              </div>
              <div className="rp-brief-grid__item">
                <dt>Muhatabın</dt>
                <dd>{scenario.candidateBrief.counterpart}</dd>
              </div>
              <div className="rp-brief-grid__item rp-brief-grid__item--full">
                <dt>Durum Bağlamı</dt>
                <dd>{scenario.candidateBrief.context}</dd>
              </div>
            </dl>
          </section>

          <section className="rp-block" aria-labelledby="rp-facts-title">
            <h2 id="rp-facts-title" className="rp-block__title">
              Bilinen Veriler ve Gerçekler
            </h2>
            <ul className="rp-plain-list">
              {scenario.candidateBrief.facts.map((fact, idx) => (
                <li key={idx}>{fact}</li>
              ))}
            </ul>
          </section>

          <section className="rp-block" aria-labelledby="rp-tasks-title">
            <h2 id="rp-tasks-title" className="rp-block__title">
              Görüşmedeki Görevlerin
            </h2>
            <ol className="rp-plain-list">
              {scenario.candidateBrief.tasks.map((task, idx) => (
                <li key={idx}>{task}</li>
              ))}
            </ol>
          </section>

          <section className="rp-block" aria-labelledby="rp-prep-title">
            <h2 id="rp-prep-title" className="rp-block__title">
              Hazırlık Alanı
            </h2>
            <div className="rp-notes">
              <Textarea
                id={`rp-prep-${scenario.id}`}
                label="Hazırlık Notların"
                hint="Açılış cümleni, soracağın keşif sorularını ve koyacağın sınırı buraya not et."
                placeholder="Örn. Açılışta karşı tarafın kaygısını doğrula; gizli bilgiyi açacak açık uçlu soruyu sor..."
                rows={5}
                value={prepNotes}
                onChange={(e) => handleNotesChange(e.target.value)}
              />
              <p
                className={
                  prepNotes.trim() !== '' ? 'rp-notes__status' : 'rp-notes__status rp-notes__status--muted'
                }
                aria-live="polite"
              >
                {prepNotes.trim() !== '' ? (
                  <>
                    <Check size={16} aria-hidden="true" />
                    <span>Kaydedildi</span>
                  </>
                ) : (
                  <span>Notların tarayıcıda otomatik kaydedilir.</span>
                )}
              </p>
            </div>
            <div className="rp-panel__cta">
              <Button
                variant="primary"
                icon={<ArrowRight size={16} aria-hidden="true" />}
                onClick={() => setActiveTab('pratik')}
              >
                İnteraktif pratiğe geç
              </Button>
            </div>
          </section>
        </div>
      ),
    },
    {
      id: 'pratik',
      label: `İnteraktif Pratik (${totalTurns} Tur)`,
      content: (
        <div className="rp-panel">
          <div className="rp-practice-head">
            <div className="rp-practice-head__row">
              <h2 className="rp-practice-head__title">Üç Turlu Görüşme Simülasyonu</h2>
              <span className="rp-practice-head__count tabular-nums" role="status">
                {`${answeredCount}/${totalTurns} tur yanıtlandı`}
              </span>
            </div>
            <ProgressBar value={answeredCount} max={totalTurns} label="Pratik tur ilerlemesi" />
          </div>

          <div className="rp-turns">
            {scenario.practiceTurns.map((turn, idx) => {
              const lockedIdx = turnAnswers[turn.id];
              const isEvaluated = lockedIdx !== undefined;
              const selectedIdx = isEvaluated ? lockedIdx : drafts[turn.id];
              const lockedOption = isEvaluated ? turn.options[lockedIdx] : undefined;

              return (
                <article key={turn.id} className="rp-turn" aria-labelledby={`${turn.id}-title`}>
                  <div className="rp-turn__head">
                    <h3 id={`${turn.id}-title`} className="rp-turn__title">
                      {`Tur ${idx + 1}`}
                    </h3>
                    <span className="rp-turn__minute tabular-nums">
                      <Clock size={14} aria-hidden="true" />
                      <span>{turn.minute}</span>
                    </span>
                  </div>

                  <div className="rp-turn__quote">
                    <span className="rp-turn__speaker">Muhatap</span>
                    <p className="rp-turn__line">{turn.counterpartLine}</p>
                  </div>

                  <RadioGroup legend="Senin yanıtın">
                    {turn.options.map((opt, optIdx) => (
                      <Radio
                        key={optIdx}
                        name={`rp-turn-${scenario.id}-${turn.id}`}
                        label={opt.label}
                        checked={selectedIdx === optIdx}
                        disabled={isEvaluated}
                        onChange={() => handleDraftSelect(turn.id, optIdx)}
                      />
                    ))}
                  </RadioGroup>

                  {!isEvaluated && (
                    <div className="rp-turn__actions">
                      <Button
                        variant="primary"
                        disabled={selectedIdx === undefined}
                        onClick={() => handleEvaluateTurn(turn.id)}
                      >
                        Yanıtı değerlendir
                      </Button>
                      {selectedIdx === undefined && (
                        <span className="rp-turn__hint">Değerlendirmek için bir seçenek seç.</span>
                      )}
                    </div>
                  )}

                  {isEvaluated && lockedOption && (
                    <div
                      ref={(el) => {
                        evalRefs.current[turn.id] = el;
                      }}
                      tabIndex={-1}
                      className="rp-turn__eval"
                      role="region"
                      aria-label={`Tur ${idx + 1} değerlendirmesi`}
                    >
                      <div className="rp-turn__eval-head">
                        <BarsBandPill level={lockedOption.level} />
                      </div>
                      <p className="rp-turn__fb">{lockedOption.feedback}</p>
                      <div className="rp-model-reply">
                        <p className="rp-model-reply__title">
                          <MessageSquareQuote size={16} aria-hidden="true" />
                          <span>Örnek ideal replik (BARS 4–5)</span>
                        </p>
                        <p className="rp-model-reply__text">{turn.modelReply}</p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {answeredCount === totalTurns && (
            <section className="rp-summary" aria-labelledby="rp-summary-title">
              <h3 id="rp-summary-title">Oturum Özeti</h3>
              <p className="rp-summary__score tabular-nums">
                {`${strongCount}/${totalTurns} güçlü yanıt`}
                <span className="rp-summary__breakdown">
                  {` · ${midCount} rol standardı · ${weakCount} gelişime açık`}
                </span>
              </p>
              <p className="rp-summary__note">
                {strongCount === totalTurns
                  ? 'Tüm turlarda hem ilke sınırını hem de yapıcı işbirliğini korudun. Model Cevaplar & Rubrik sekmesinden değerlendirici kontrol listesini inceleyebilirsin.'
                  : 'Her turun değerlendirici açıklamasını ve örnek ideal repliğini inceledikten sonra Model Cevaplar & Rubrik sekmesine geçebilir veya pratiği yeniden deneyebilirsin.'}
              </p>
              <div className="rp-summary__actions">
                <Button
                  variant="secondary"
                  icon={<RotateCcw size={16} aria-hidden="true" />}
                  onClick={handleResetPractice}
                >
                  Pratiği sıfırla ve tekrar dene
                </Button>
                <Button
                  variant="primary"
                  icon={<ArrowRight size={16} aria-hidden="true" />}
                  onClick={() => setActiveTab('model')}
                >
                  Model cevaplar ve rubriği incele
                </Button>
              </div>
            </section>
          )}
        </div>
      ),
    },
    {
      id: 'model',
      label: 'Model Cevaplar & Rubrik',
      content: (
        <div className="rp-panel">
          <section className="rp-block" aria-labelledby="rp-flow-title">
            <h2 id="rp-flow-title" className="rp-block__title">
              Güçlü Model Akışı (BARS 4–5)
            </h2>
            <ol className="rp-flow">
              {scenario.modelAnswer.strongFlow.map((step, idx) => (
                <li key={idx} className="rp-flow__item">
                  <h3 className="rp-flow__stage">{step.stage}</h3>
                  <p className="rp-flow__quote">{`“${step.sampleLine}”`}</p>
                  <p className="rp-flow__why">{step.whyItWorks}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="rp-block" aria-label="Kaçınılması gereken zayıf cevaplar">
            <Callout variant="warning" title="Kaçınılması Gereken Zayıf Cevaplar (BARS 1–2)">
              <ul className="rp-weak-list">
                {scenario.modelAnswer.weakExamples.map((ex, idx) => (
                  <li key={idx} className="rp-weak-list__item">
                    <span className="rp-weak-list__trap">{ex.trap}</span>
                    <p className="rp-weak-list__quote">{`“${ex.badLine}”`}</p>
                    <p className="rp-weak-list__why">{ex.whyLowScore}</p>
                  </li>
                ))}
              </ul>
            </Callout>
          </section>

          <section className="rp-block" aria-labelledby="rp-checklist-title">
            <div className="rp-checklist__head">
              <h2 id="rp-checklist-title" className="rp-block__title">
                Değerlendirici BARS Kontrol Listesi
              </h2>
              <span className="rp-checklist__count tabular-nums" role="status">
                {`${checkedChecklist.length}/${checklistLen} ölçüt`}
              </span>
            </div>
            <ul className="rp-checklist">
              {scenario.modelAnswer.assessorChecklist.map((item, idx) => (
                <li key={idx}>
                  <Checkbox
                    label={item}
                    checked={checkedChecklist.includes(idx)}
                    onChange={() => handleToggleChecklist(idx)}
                  />
                </li>
              ))}
            </ul>
          </section>
        </div>
      ),
    },
    {
      id: 'rol-oyuncusu',
      label: 'Rol Oyuncusu Rehberi',
      content: (
        <div className="rp-panel">
          <Callout variant="note" title="Rol Oyuncusu ve Değerlendirici Notu">
            Değerlendirici ve rol oyuncusu içindir; gerçek uygulamada adayla paylaşılmaz.
          </Callout>

          <section className="rp-block" aria-labelledby="rp-tone-title">
            <h2 id="rp-tone-title" className="rp-block__title">
              Açılış Tonu ve Tavır
            </h2>
            <p className="rp-guide-text">{scenario.rolePlayerGuide.openingTone}</p>
          </section>

          <section className="rp-block" aria-labelledby="rp-hidden-title">
            <h2 id="rp-hidden-title" className="rp-block__title">
              Gizli Bilgi
            </h2>
            <div className="rp-hidden-box">
              <p className="rp-guide-sub">Yalnızca aday doğru keşif sorusu sorarsa açılır.</p>
              <p className="rp-guide-text">{scenario.rolePlayerGuide.hiddenInfo}</p>
            </div>
          </section>

          <section className="rp-block" aria-labelledby="rp-objections-title">
            <h2 id="rp-objections-title" className="rp-block__title">
              Zamanlı İtirazlar
            </h2>
            <ul className="rp-objections">
              {scenario.rolePlayerGuide.objections.map((obj, idx) => (
                <li key={idx} className="rp-objections__item">
                  <span className="rp-turn__minute tabular-nums">{obj.minute}</span>
                  <p className="rp-guide-text">{obj.line}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="rp-block" aria-labelledby="rp-rules-title">
            <h2 id="rp-rules-title" className="rp-block__title">
              Koşullu Tepki Kuralları
            </h2>
            <ul className="rp-plain-list">
              {scenario.rolePlayerGuide.conditionalRules.map((rule, idx) => (
                <li key={idx}>{rule}</li>
              ))}
            </ul>
          </section>
        </div>
      ),
    },
  ];

  return (
    <div className="rp-detail">
      <div className="rp-detail__top">
        <Breadcrumb
          items={[
            { label: 'Pratik', to: '/pratik/roleplay' },
            { label: 'Role-Play Atölyesi', to: '/pratik/roleplay' },
            { label: scenario.title },
          ]}
        />
        <PageHeader
          title={scenario.title}
          lead={`${scenario.roleLabel} · ${version?.name ?? scenario.versionId} · ${scenario.duration}`}
          actions={
            <Badge tone={scenario.difficulty === 'Zor' ? 'warning' : 'neutral'}>
              {`Zorluk: ${scenario.difficulty}`}
            </Badge>
          }
        />
        <nav className="rp-comps" aria-label="Ölçülen yetkinlikler">
          <span className="rp-comps__label">
            <Target size={15} aria-hidden="true" />
            <span>Ölçülen yetkinlikler</span>
          </span>
          {scenario.competencyIds.map((cid) => (
            <Link key={cid} to={`/yetkinlikler/${cid}`} className="rp-comp-link">
              {getCompetency(cid)?.name ?? cid}
            </Link>
          ))}
        </nav>
      </div>

      <Tabs
        ariaLabel="Role-Play senaryo bölümleri"
        value={activeTab}
        onChange={setActiveTab}
        items={tabItems}
      />
    </div>
  );
}
