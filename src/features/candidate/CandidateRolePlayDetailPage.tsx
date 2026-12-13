import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Languages,
  Lightbulb,
  Lock,
  MessageSquare,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Unlock,
} from 'lucide-react';
import {
  Badge,
  Button,
  Callout,
  Card,
  Checkbox,
  EmptyState,
  LinkButton,
  PageHeader,
  Textarea,
  type BadgeTone,
} from '../../components/ui';
import { buildCandidateDebriefPrompt, getCandidateRoleplay, getCompetency } from '../../data';
import type { CandidateRpScenario, HiddenFactStatus, ReactionApproach } from '../../data/types';
import { buildRpFeedbackPackage } from '../../lib/aiBridge';
import { evaluateCandidateRp } from '../../lib/feedbackEngine';
import { useLocalStorage } from '../../lib/useLocalStorage';
import type { CandidateRpRecord } from '../learn/records';
import { Breadcrumb } from '../library/Breadcrumb';
import './candidate.css';

type PromptLang = 'tr' | 'en';
type TimerMode = 'prep' | 'run';
type CopyTarget = 'actor' | 'debrief' | 'package' | null;

const REACTION_TONES: Record<ReactionApproach, BadgeTone> = {
  empatik: 'success',
  direktif: 'danger',
  belirsiz: 'neutral',
  'fazla-soz': 'warning',
};

const HIDDEN_STATUS_OPTIONS: { value: HiddenFactStatus; label: string }[] = [
  { value: 'tam', label: 'Tam açıldı' },
  { value: 'kismen', label: 'Kısmen açıldı' },
  { value: 'acilmadi', label: 'Açılmadı' },
];

function formatSeconds(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

async function copyTextSafely(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Güvenli fallback'e düş
    }
  }
  if (typeof document === 'undefined') return false;
  const el = document.createElement('textarea');
  el.value = text;
  el.setAttribute('readonly', '');
  el.style.position = 'fixed';
  el.style.left = '-9999px';
  el.style.top = '0';
  el.style.opacity = '0';
  document.body.appendChild(el);
  try {
    el.focus();
    el.select();
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.body.removeChild(el);
  }
}

export default function CandidateRolePlayDetailPage() {
  const { id } = useParams<{ id: string }>();
  const scenario = getCandidateRoleplay(id);

  if (!scenario) {
    return (
      <div className="cand-detail">
        <Breadcrumb
          items={[
            { label: 'Aday Hazırlık', to: '/aday' },
            { label: 'Ekip Üyesi Etkileşimi', to: '/aday/ekip-etkilesimi' },
            { label: 'Bulunamadı' },
          ]}
        />
        <EmptyState
          title="Senaryo bulunamadı"
          description="Aradığın ekip üyesi etkileşimi senaryosu mevcut değil veya bağlantısı değişmiş olabilir."
          action={
            <LinkButton to="/aday/ekip-etkilesimi" variant="primary">
              Senaryo listesine dön
            </LinkButton>
          }
        />
      </div>
    );
  }

  return <CandidateRolePlayDetailContent key={scenario.id} scenario={scenario} />;
}

function CandidateRolePlayDetailContent({ scenario }: { scenario: CandidateRpScenario }) {
  const [record, setRecord] = useLocalStorage<CandidateRpRecord>(`aday-rp:${scenario.id}`, {});
  const [promptLang, setPromptLang] = useState<PromptLang>(() =>
    scenario.origin === 'turetilmis' ? 'en' : 'tr',
  );
  const [copiedTarget, setCopiedTarget] = useState<CopyTarget>(null);
  const [copyError, setCopyError] = useState<string | null>(null);
  const copyTimerRef = useRef<number | undefined>(undefined);

  // Canlı 20:00 Hazırlık / 20:00 Görüşme sayacı
  const [timerMode, setTimerMode] = useState<TimerMode>('prep');
  const [secondsLeft, setSecondsLeft] = useState<number>(() => scenario.prepMinutes * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  const unlocked = Boolean(record.unlocked);
  const notes = typeof record.notes === 'string' ? record.notes : '';
  const reflection = typeof record.reflection === 'string' ? record.reflection : '';

  const hiddenStatuses = useMemo<Record<string, HiddenFactStatus>>(() => {
    if (record.hiddenStatuses && typeof record.hiddenStatuses === 'object' && !Array.isArray(record.hiddenStatuses)) {
      return record.hiddenStatuses;
    }
    return {};
  }, [record.hiddenStatuses]);

  const checkedOutcomes = useMemo<number[]>(() => {
    if (!Array.isArray(record.checkedOutcomes)) return [];
    return record.checkedOutcomes.filter(
      (i) => typeof i === 'number' && Number.isInteger(i) && i >= 0 && i < scenario.goodOutcomes.length,
    );
  }, [record.checkedOutcomes, scenario.goodOutcomes.length]);

  const avoidedTraps = useMemo<number[]>(() => {
    if (!Array.isArray(record.avoidedTraps)) return [];
    return record.avoidedTraps.filter(
      (i) => typeof i === 'number' && Number.isInteger(i) && i >= 0 && i < scenario.traps.length,
    );
  }, [record.avoidedTraps, scenario.traps.length]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== undefined) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!timerRunning) return;
    const intervalId = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [timerRunning]);

  const switchTimerMode = (mode: TimerMode) => {
    setTimerMode(mode);
    setTimerRunning(false);
    setSecondsLeft((mode === 'prep' ? scenario.prepMinutes : scenario.runMinutes) * 60);
  };

  const resetTimer = () => {
    setTimerRunning(false);
    setSecondsLeft((timerMode === 'prep' ? scenario.prepMinutes : scenario.runMinutes) * 60);
  };

  const updateRecord = useCallback(
    (patch: Partial<CandidateRpRecord>) => {
      setRecord((prev) => ({
        ...prev,
        ...patch,
        updatedAt: new Date().toISOString(),
      }));
    },
    [setRecord],
  );

  const rpFeedback = useMemo(() => {
    if (!unlocked) return null;
    return evaluateCandidateRp(scenario, hiddenStatuses, checkedOutcomes, avoidedTraps);
  }, [avoidedTraps, checkedOutcomes, hiddenStatuses, scenario, unlocked]);

  const handleCopyPrompt = async (target: 'actor' | 'debrief' | 'package') => {
    setCopyError(null);
    let text = '';
    if (target === 'actor') {
      text = promptLang === 'tr' ? scenario.aiPromptTr : scenario.aiPromptEn;
    } else if (target === 'debrief') {
      text = buildCandidateDebriefPrompt(scenario, promptLang);
    } else {
      if (!rpFeedback) return;
      text = buildRpFeedbackPackage(scenario, record, rpFeedback, promptLang);
    }

    const ok = await copyTextSafely(text);
    if (!ok) {
      setCopyError('Pano erişimi engellendi; tarayıcı izinlerini kontrol edip tekrar dene.');
      return;
    }
    setCopiedTarget(target);
    if (copyTimerRef.current !== undefined) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedTarget(null);
    }, 2000);
  };

  const setHiddenFactStatus = (factId: string, status: HiddenFactStatus) => {
    updateRecord({
      hiddenStatuses: {
        ...hiddenStatuses,
        [factId]: status,
      },
    });
  };

  const toggleOutcome = (idx: number) => {
    const next = checkedOutcomes.includes(idx)
      ? checkedOutcomes.filter((i) => i !== idx)
      : [...checkedOutcomes, idx].sort((a, b) => a - b);
    updateRecord({ checkedOutcomes: next });
  };

  const toggleTrap = (idx: number) => {
    const next = avoidedTraps.includes(idx)
      ? avoidedTraps.filter((i) => i !== idx)
      : [...avoidedTraps, idx].sort((a, b) => a - b);
    updateRecord({ avoidedTraps: next });
  };

  const hiddenSummary = useMemo(() => {
    let full = 0;
    let partial = 0;
    let missed = 0;
    for (const fact of scenario.hiddenFacts) {
      const st = hiddenStatuses[fact.id] ?? 'acilmadi';
      if (st === 'tam') full += 1;
      else if (st === 'kismen') partial += 1;
      else missed += 1;
    }
    return {
      total: scenario.hiddenFacts.length,
      opened: full + partial,
      full,
      partial,
      missed,
    };
  }, [hiddenStatuses, scenario.hiddenFacts]);

  const { employeeProfile: emp } = scenario;

  return (
    <div className="cand-detail">
      <div className="cand-top">
        <Breadcrumb
          items={[
            { label: 'Aday Hazırlık', to: '/aday' },
            { label: 'Ekip Üyesi Etkileşimi', to: '/aday/ekip-etkilesimi' },
            { label: scenario.title },
          ]}
        />

        <PageHeader
          title={scenario.title}
          lead={scenario.titleEn}
          actions={
            <div className="cand-badges tabular-nums">
              <Badge tone={scenario.origin === 'kaynak' ? 'accent' : 'warning'}>
                {scenario.origin === 'kaynak' ? 'Kaynak Senaryo' : 'Türetilmiş Senaryo'}
              </Badge>
              <Badge tone="neutral">
                <Clock size={12} aria-hidden="true" />
                <span>{`${scenario.prepMinutes}+${scenario.runMinutes} dk`}</span>
              </Badge>
            </div>
          }
        />

        {scenario.origin === 'turetilmis' && scenario.originNote && (
          <Callout variant="note" title="Türetilmiş Senaryo Bilgisi">
            <p>{scenario.originNote}</p>
          </Callout>
        )}
      </div>

      {/* BÖLÜM 1 — ADAY BRİFİNGİ VE HAZIRLIK */}
      <section className="cand-section" aria-labelledby="cand-brief-heading">
        <div className="cand-section__head">
          <h2 id="cand-brief-heading" className="cand-section__title">
            1. Aday Brifingi ve Hazırlık
          </h2>
          <p className="cand-section__lead">
            Gerçek değerlendirme merkezinde olduğu gibi önce yalnızca aday brifingini okuyup hazırlık notunu çıkar.
          </p>
        </div>

        <dl className="cand-brief-grid">
          <div className="cand-brief-grid__item">
            <dt>Senin Rolün</dt>
            <dd>{scenario.candidateRole}</dd>
          </div>
          <div className="cand-brief-grid__item">
            <dt>Sektör ve Çatışma Türü</dt>
            <dd>{`${scenario.sector} — ${scenario.conflictType}`}</dd>
          </div>
          <div className="cand-brief-grid__item cand-brief-grid__item--full">
            <dt>Görüşeceğin Çalışan Profili</dt>
            <dd>
              <strong>{emp.name}</strong> ({emp.age} yaş · {emp.tenure} kıdem) — {emp.role}. {emp.attitude}
            </dd>
          </div>
          <div className="cand-brief-grid__item cand-brief-grid__item--full">
            <dt>Bağlam</dt>
            <dd>{scenario.context}</dd>
          </div>
        </dl>

        <Callout variant="warning" title="Yetki Sınırların">
          <ul className="cand-plain-list">
            {scenario.authorityLimits.map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
        </Callout>

        <div className="cand-opening-box" aria-label="Çalışanın açılış cümlesi">
          <span className="cand-opening-box__speaker">
            <MessageSquare size={15} aria-hidden="true" />
            <span>{`${emp.name} görüşmeye şöyle başlıyor:`}</span>
          </span>
          <blockquote className="cand-opening-box__quote">“{scenario.openingLine}”</blockquote>
        </div>

        <div className="cand-timer" role="region" aria-label="Hazırlık ve görüşme sayacı">
          <div className="cand-timer__modes" role="group" aria-label="Sayaç modu">
            <button
              type="button"
              className="cand-filter-btn"
              aria-pressed={timerMode === 'prep'}
              onClick={() => switchTimerMode('prep')}
            >
              {`Hazırlık (${String(scenario.prepMinutes).padStart(2, '0')}:00)`}
            </button>
            <button
              type="button"
              className="cand-filter-btn"
              aria-pressed={timerMode === 'run'}
              onClick={() => switchTimerMode('run')}
            >
              {`Görüşme (${String(scenario.runMinutes).padStart(2, '0')}:00)`}
            </button>
          </div>

          <div
            className={`cand-timer__display ${secondsLeft === 0 ? 'cand-timer__display--done' : ''}`}
            aria-live="off"
          >
            <Clock size={20} aria-hidden="true" />
            <span>{formatSeconds(secondsLeft)}</span>
            {secondsLeft === 0 && <Badge tone="warning">Süre doldu</Badge>}
          </div>

          <div className="cand-timer__controls">
            <Button
              variant={timerRunning ? 'secondary' : 'primary'}
              size="sm"
              icon={timerRunning ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
              onClick={() => {
                if (secondsLeft === 0) {
                  setSecondsLeft((timerMode === 'prep' ? scenario.prepMinutes : scenario.runMinutes) * 60);
                }
                setTimerRunning((r) => !r);
              }}
            >
              {timerRunning ? 'Duraklat' : 'Başlat'}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              icon={<RotateCcw size={15} aria-hidden="true" />}
              onClick={resetTimer}
            >
              Sıfırla
            </Button>
          </div>
        </div>

        <div className="cand-notes">
          <Textarea
            label="Hazırlık ve Görüşme Notların"
            hint="Açılış çerçeveni, soracağın açık uçlu keşif sorularını, yetki sınırlarını ve kapanış takip planını buraya not al."
            rows={5}
            value={notes}
            onChange={(e) => updateRecord({ notes: e.target.value })}
            placeholder="Örn. Açılış cümlem, merak ettiğim kök nedenler, yetki sınırlarım, kapanışta netleştireceğim adımlar..."
          />
          <p className={`cand-notes__status ${notes.trim() === '' ? 'cand-notes__status--muted' : ''}`}>
            {notes.trim() !== '' ? (
              <>
                <Check size={14} aria-hidden="true" />
                <span>Tarayıcıya otomatik kaydedildi</span>
              </>
            ) : (
              <span>Notların yazdıkça otomatik olarak bu cihaza kaydedilir.</span>
            )}
          </p>
        </div>
      </section>

      {/* BÖLÜM 2 — SPOILER KORUMALI İKİ DİLLİ YAPAY ZEKÂ PROVA KİTİ */}
      <section className="cand-section" aria-labelledby="cand-ai-kit-heading">
        <div className="cand-section__head">
          <h2 id="cand-ai-kit-heading" className="cand-section__title">
            2. İki Dilli Yapay Zekâ Prova Kiti
          </h2>
          <p className="cand-section__lead">
            Dilediğin yapay zekâ sohbetine rol oyuncusu promptunu yapıştırarak 20 dakikalık gerçek zamanlı prova yap; ardından değerlendirici promptuyla gizli bilgi sayacı ve 7 başlıklı geri bildirim al.
          </p>
        </div>

        <Card className="cand-ai-kit">
          <div className="cand-ai-kit__top">
            <div className="cand-badges">
              <Badge tone="accent">
                <Languages size={12} aria-hidden="true" />
                <span>{promptLang === 'tr' ? 'Seçili Dil: Türkçe' : 'Selected Language: English'}</span>
              </Badge>
              <Badge tone="neutral">
                <Lock size={12} aria-hidden="true" />
                <span>Ekrana açılmadan panoya kopyalanır</span>
              </Badge>
            </div>

            <div className="cand-filters" role="group" aria-label="AI prompt dili">
              <button
                type="button"
                className="cand-filter-btn"
                aria-pressed={promptLang === 'tr'}
                onClick={() => setPromptLang('tr')}
              >
                Türkçe Prompt
              </button>
              <button
                type="button"
                className="cand-filter-btn"
                aria-pressed={promptLang === 'en'}
                onClick={() => setPromptLang('en')}
              >
                English Prompt
              </button>
            </div>
          </div>

          <div className="cand-ai-kit__actions">
            <Button
              variant="primary"
              icon={
                copiedTarget === 'actor' ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <Copy size={16} aria-hidden="true" />
                )
              }
              onClick={() => void handleCopyPrompt('actor')}
            >
              {copiedTarget === 'actor' ? 'Kopyalandı' : '1. Rol Oyuncusu AI Promptunu Kopyala'}
            </Button>

            <Button
              variant="secondary"
              icon={
                copiedTarget === 'debrief' ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <Copy size={16} aria-hidden="true" />
                )
              }
              onClick={() => void handleCopyPrompt('debrief')}
            >
              {copiedTarget === 'debrief'
                ? 'Kopyalandı'
                : '2. Geri Bildirim & Gizli Bilgi Sayacı Promptunu Kopyala'}
            </Button>
          </div>

          {copyError && (
            <p className="ui-field__error" role="alert">
              {copyError}
            </p>
          )}
        </Card>

        {!unlocked && (
          <>
            <Callout variant="warning" title="Spoiler Koruması Etkin">
              <p>
                Gizli bilgiler, tepki kuralları ve değerlendirme ölçütleri alıştırma değerini korumak için kilitlidir.
                Prompt kopyalama düğmeleri gizli bilgileri ekrana açmadan doğrudan panoya kopyalar.
              </p>
            </Callout>

            <div className="cand-lock-cta">
              <Button
                variant="primary"
                icon={<Unlock size={16} aria-hidden="true" />}
                onClick={() => updateRecord({ unlocked: true })}
              >
                Görüşmeyi Tamamladım — Gizli Bilgileri ve Öz-Değerlendirmeyi Aç
              </Button>
            </div>
          </>
        )}
      </section>

      {/* BÖLÜM 3 — KİLİT AÇILDIKTAN SONRA (Yalnız unlocked === true iken DOM'da yer alır) */}
      {unlocked && (
        <section className="cand-section" aria-labelledby="cand-debrief-heading">
          <div className="cand-unlocked-head">
            <div>
              <h2 id="cand-debrief-heading" className="cand-section__title">
                3. Gizli Bilgi Sayacı ve Öz-Değerlendirme
              </h2>
              <p className="cand-section__lead">
                Görüşmede ortaya çıkarabildiğin gizli bilgileri işaretle, tepki kurallarını incele ve 7 başlıklı geri bildirim notunu kaydet.
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              icon={<Lock size={15} aria-hidden="true" />}
              onClick={() => updateRecord({ unlocked: false })}
            >
              Tekrar Kilitli Provaya Dön
            </Button>
          </div>

          {/* Katman 1: Otomatik Etkileşim Teşhis Özeti + Katman 2 AI Paketi */}
          {rpFeedback && (
            <Card as="div" className="cand-eval-card" aria-labelledby="cand-rp-eval-heading">
              <div className="cand-section__head">
                <h3 id="cand-rp-eval-heading" className="cand-section__title cand-section__title--icon">
                  <Activity size={18} aria-hidden="true" />
                  <span>Otomatik Etkileşim Teşhis Özeti</span>
                </h3>
                <div className="cand-badges tabular-nums">
                  <Badge
                    tone={
                      rpFeedback.authorityRisk
                        ? 'danger'
                        : rpFeedback.barsBand === '4–5'
                          ? 'success'
                          : rpFeedback.barsBand === '3'
                            ? 'accent'
                            : 'warning'
                    }
                  >
                    {`${rpFeedback.totalScore} / 100 · BARS Bandı ${rpFeedback.barsBand}`}
                  </Badge>
                </div>
              </div>

              <div className="cand-eval-stats">
                <div className="cand-eval-stat">
                  <span className="cand-eval-stat__label">Toplam Skor</span>
                  <span className="cand-eval-stat__value">{`${rpFeedback.totalScore} / 100`}</span>
                </div>
                <div className="cand-eval-stat">
                  <span className="cand-eval-stat__label">Gizli Bilgi Keşfi</span>
                  <span className="cand-eval-stat__value">{`%${rpFeedback.hiddenDiscoveryPct}`}</span>
                </div>
                <div className="cand-eval-stat">
                  <span className="cand-eval-stat__label">İyi Sonuç</span>
                  <span className="cand-eval-stat__value">{`%${rpFeedback.outcomePct}`}</span>
                </div>
                <div className="cand-eval-stat">
                  <span className="cand-eval-stat__label">Tuzaktan Kaçınma</span>
                  <span className="cand-eval-stat__value">{`%${rpFeedback.trapAvoidancePct}`}</span>
                </div>
              </div>

              {rpFeedback.authorityRisk && (
                <Callout variant="warning" title="Yetki / Fazla Söz Riski Uyarısı">
                  <p>
                    Yetki sınırını veya adalet/kural dengesini zorlayan tuzaklardan en az biri işaretlenmedi.
                    Bir sonraki provada garanti, terfi veya kural tavizi sözü vermeden süreç ve takip tarihi netleştir.
                  </p>
                </Callout>
              )}

              <div className="cand-section">
                <h4 className="cand-section__title">Sonraki Deneme İçin 3 Öncelikli Aksiyon</h4>
                <ol className="cand-eval-actions">
                  {rpFeedback.nextActions.map((action) => (
                    <li key={action}>{action}</li>
                  ))}
                </ol>
              </div>

              <div className="cand-eval-bridge">
                <div className="cand-eval-bridge__text">
                  <span className="cand-eval-bridge__title">
                    <Sparkles size={15} aria-hidden="true" />
                    <span>Katman 2 — Notlarımla AI Değerlendirme Paketi</span>
                  </span>
                  <p className="cand-section__lead">
                    Hazırlık ve öz-değerlendirme notlarını, gizli bilgi keşif tablonu ve yerel ön tanıyı seçili dilde tek pakette kopyala.
                  </p>
                </div>

                <div className="cand-eval-bridge__controls">
                  <div className="cand-filters" role="group" aria-label="AI değerlendirme paketi dili">
                    <button
                      type="button"
                      className="cand-filter-btn"
                      aria-pressed={promptLang === 'tr'}
                      onClick={() => setPromptLang('tr')}
                    >
                      TR
                    </button>
                    <button
                      type="button"
                      className="cand-filter-btn"
                      aria-pressed={promptLang === 'en'}
                      onClick={() => setPromptLang('en')}
                    >
                      EN
                    </button>
                  </div>
                  <Button
                    variant="primary"
                    size="sm"
                    icon={
                      copiedTarget === 'package' ? (
                        <Check size={15} aria-hidden="true" />
                      ) : (
                        <Copy size={15} aria-hidden="true" />
                      )
                    }
                    onClick={() => void handleCopyPrompt('package')}
                  >
                    {copiedTarget === 'package'
                      ? 'Paket Kopyalandı'
                      : 'Notlarımla AI Değerlendirme Paketi Kopyala'}
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Gizli Bilgi Sayacı */}
          <div className="cand-counter-bar" role="status" aria-live="polite">
            <span className="cand-counter-bar__main tabular-nums">
              {`${hiddenSummary.opened} / ${hiddenSummary.total} açıldı — ${hiddenSummary.full} tam, ${hiddenSummary.partial} kısmi, ${hiddenSummary.missed} açılmadı`}
            </span>
            <Badge tone={hiddenSummary.full === hiddenSummary.total ? 'success' : 'accent'}>
              Sabit Gizli Bilgi Listesi
            </Badge>
          </div>

          <ul className="cand-hidden-list" aria-label="Gizli bilgi listesi">
            {scenario.hiddenFacts.map((fact) => {
              const currentStatus: HiddenFactStatus = hiddenStatuses[fact.id] ?? 'acilmadi';
              return (
                <li key={fact.id} className="cand-hidden-item">
                  <div className="cand-hidden-item__head">
                    <span className="cand-hidden-item__title">
                      <span className="cand-hidden-item__id">{fact.id}</span>
                      <span>{fact.label}</span>
                    </span>

                    <div className="cand-status-group" role="group" aria-label={`${fact.id} açılma durumu`}>
                      {HIDDEN_STATUS_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          className={`cand-status-btn cand-status-btn--${opt.value}`}
                          aria-pressed={currentStatus === opt.value}
                          onClick={() => setHiddenFactStatus(fact.id, opt.value)}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="cand-hidden-item__detail">{fact.detail}</p>

                  {currentStatus !== 'tam' && (
                    <div className="cand-tip-box">
                      <Lightbulb className="cand-tip-box__icon" size={16} aria-hidden="true" />
                      <span>
                        <strong>Keşif İpucu:</strong> {fact.unlockQuestionTip}
                      </span>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Tepki Kuralları (4 Yaklaşım) */}
          <div className="cand-section">
            <div className="cand-section__head">
              <h3 className="cand-section__title">Tepki Kuralları (4 Yaklaşım)</h3>
            </div>
            <ul className="cand-reactions-grid" aria-label="Çalışanın yaklaşıma göre tepki kuralları">
              {scenario.reactionRules.map((rule) => (
                <li key={rule.approach} className="cand-reaction-item">
                  <div>
                    <Badge tone={REACTION_TONES[rule.approach]}>{rule.label}</Badge>
                  </div>
                  <p className="cand-reaction-item__text">{rule.employeeReaction}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* İyi Sonuç Ölçütleri */}
          <div className="cand-section">
            <div className="cand-checklist-head">
              <h3 className="cand-section__title cand-section__title--icon">
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>İyi Sonuç Ölçütleri</span>
              </h3>
              <span className="cand-checklist-count tabular-nums">
                {`${checkedOutcomes.length} / ${scenario.goodOutcomes.length} karşılandı`}
              </span>
            </div>
            <ul className="cand-checklist" aria-label="İyi sonuç ölçütleri kontrol listesi">
              {scenario.goodOutcomes.map((outcome, idx) => (
                <li key={idx}>
                  <Checkbox
                    label={outcome}
                    checked={checkedOutcomes.includes(idx)}
                    onChange={() => toggleOutcome(idx)}
                  />
                </li>
              ))}
            </ul>
          </div>

          {/* Kaçınılması Gereken Tuzaklar */}
          <div className="cand-section">
            <div className="cand-checklist-head">
              <h3 className="cand-section__title cand-section__title--icon">
                <AlertTriangle size={18} aria-hidden="true" />
                <span>Kaçınılması Gereken Tuzaklar</span>
              </h3>
              <span className="cand-checklist-count tabular-nums">
                {`${avoidedTraps.length} / ${scenario.traps.length} kaçınıldı`}
              </span>
            </div>
            <ul className="cand-checklist" aria-label="Tuzaklardan kaçınma kontrol listesi">
              {scenario.traps.map((trap, idx) => (
                <li key={idx}>
                  <Checkbox
                    label={trap}
                    description="Bu tuzağa düşmeden görüşmeyi yürüttüysen işaretle."
                    checked={avoidedTraps.includes(idx)}
                    onChange={() => toggleTrap(idx)}
                  />
                </li>
              ))}
            </ul>
          </div>

          {/* 7 Başlıklı Geri Bildirim & SWOT Notu */}
          <div className="cand-section">
            <div className="cand-notes">
              <Textarea
                label="7 Başlıklı Geri Bildirim ve SWOT Notun"
                hint="Yapay zekâ değerlendiriciden aldığın veya kendi çıkardığın özetleri (güven anları, keşif soruları, sorumluluk, takip planı, 3 somut öneri ve SWOT) buraya kaydet."
                rows={6}
                value={reflection}
                onChange={(e) => updateRecord({ reflection: e.target.value })}
                placeholder="1. Güven anları, 2. Dinleme ve keşif, 3. Sorumluluk, 4. Taahhüt ve takip, 5. İyi sonuç uyumu, 6. Tuzaklar, 7. Üç somut öneri ve SWOT..."
              />
              <p className={`cand-notes__status ${reflection.trim() === '' ? 'cand-notes__status--muted' : ''}`}>
                {reflection.trim() !== '' ? (
                  <>
                    <ShieldCheck size={14} aria-hidden="true" />
                    <span>Öz-değerlendirme notu kaydedildi</span>
                  </>
                ) : (
                  <span>Bir sonraki denemede tekrar görmek için kısa bir SWOT notu bırakabilirsin.</span>
                )}
              </p>
            </div>
          </div>

          {/* İlgili Genel Yetkinlikler */}
          {scenario.linkedCompetencyIds.length > 0 && (
            <div className="cand-section">
              <div className="cand-section__head">
                <h3 className="cand-section__title">İlgili Genel Yetkinlikler</h3>
              </div>
              <div className="cand-comp-links">
                {scenario.linkedCompetencyIds.map((compId) => {
                  const comp = getCompetency(compId);
                  return (
                    <Link key={compId} to={`/yetkinlikler/${compId}`} className="cand-comp-link">
                      <span>{comp?.name ?? compId}</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
