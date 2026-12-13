import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Pause,
  Play,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  Badge,
  Button,
  Callout,
  Card,
  LinkButton,
  PageHeader,
  ProgressBar,
  Textarea,
  type BadgeTone,
} from '../../components/ui';
import { DM_DAY_TOTAL_MINUTES, dmDayStages } from '../../data';
import type { DmDayStageKind } from '../../data/types';
import { useLocalStorage } from '../../lib/useLocalStorage';
import type { CandidateDayRecord } from '../learn/records';
import { Breadcrumb } from '../library/Breadcrumb';
import './candidateTools.css';

const STORAGE_KEY = 'dm:aday-prova';

const KIND_LABELS: Record<DmDayStageKind, { label: string; tone: BadgeTone }> = {
  intro: { label: 'Açılış', tone: 'neutral' },
  mulakat: { label: 'Mülakat', tone: 'accent' },
  break: { label: 'Ara', tone: 'neutral' },
  'roleplay-brief': { label: 'Rol Açıklama', tone: 'accent' },
  'roleplay-prep': { label: 'Rol Hazırlık', tone: 'accent' },
  'roleplay-run': { label: 'Rol Uygulama', tone: 'accent' },
  'plan-brief': { label: 'Planlama Açıklama', tone: 'accent' },
  'plan-prep': { label: 'Planlama Hazırlık', tone: 'accent' },
  'plan-present': { label: 'Planlama Sunum', tone: 'accent' },
  close: { label: 'Kapanış', tone: 'neutral' },
};

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function CandidateDayRehearsalPage() {
  const [record, setRecord] = useLocalStorage<CandidateDayRecord>(STORAGE_KEY, {
    currentStep: 1,
    completedSteps: [],
    stageNotes: {},
  });

  const currentStep = useMemo(() => {
    const raw = record.currentStep ?? 1;
    const exists = dmDayStages.some((s) => s.step === raw);
    return exists ? raw : 1;
  }, [record.currentStep]);

  const activeStage = useMemo(
    () => dmDayStages.find((s) => s.step === currentStep) ?? dmDayStages[0],
    [currentStep],
  );

  const completedSteps = useMemo(
    () =>
      Array.isArray(record.completedSteps)
        ? record.completedSteps.filter((n) => dmDayStages.some((s) => s.step === n))
        : [],
    [record.completedSteps],
  );

  const stageNotes = record.stageNotes ?? {};

  const [secondsLeft, setSecondsLeft] = useState(activeStage.durationMinutes * 60);
  const [running, setRunning] = useState(false);
  const [confirmResetAll, setConfirmResetAll] = useState(false);

  // Aktif adım değiştiğinde sayacı yeni adımın süresine kur ve duraklat
  useEffect(() => {
    setRunning(false);
    setSecondsLeft(activeStage.durationMinutes * 60);
  }, [activeStage.durationMinutes, activeStage.step]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const completedMinutes = useMemo(
    () =>
      dmDayStages
        .filter((s) => completedSteps.includes(s.step))
        .reduce((sum, s) => sum + s.durationMinutes, 0),
    [completedSteps],
  );

  const isCurrentDone = completedSteps.includes(activeStage.step);

  const goToStep = (step: number) => {
    const clamped = Math.min(dmDayStages.length, Math.max(1, step));
    setRecord((prev) => ({
      ...prev,
      currentStep: clamped,
      updatedAt: new Date().toISOString(),
    }));
  };

  const toggleStepCompleted = (step: number) => {
    setRecord((prev) => {
      const curr = Array.isArray(prev.completedSteps) ? prev.completedSteps : [];
      const next = curr.includes(step)
        ? curr.filter((n) => n !== step)
        : [...curr, step].sort((a, b) => a - b);
      return {
        ...prev,
        completedSteps: next,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const updateNote = (step: number, text: string) => {
    setRecord((prev) => ({
      ...prev,
      stageNotes: {
        ...(prev.stageNotes ?? {}),
        [step]: text,
      },
      updatedAt: new Date().toISOString(),
    }));
  };

  const resetAllRehearsal = () => {
    setRunning(false);
    setRecord({
      currentStep: 1,
      completedSteps: [],
      stageNotes: {},
      updatedAt: new Date().toISOString(),
    });
    setSecondsLeft(dmDayStages[0].durationMinutes * 60);
    setConfirmResetAll(false);
  };

  const timerTone =
    secondsLeft === 0
      ? 'ct-timer-bar--danger'
      : secondsLeft <= 60
        ? 'ct-timer-bar--warning'
        : '';

  const kindInfo = KIND_LABELS[activeStage.kind];

  return (
    <div className="ct-page">
      <Breadcrumb
        items={[
          { label: 'Aday Hazırlık', to: '/aday' },
          { label: 'DM Günü Provası' },
        ]}
      />

      <PageHeader
        title="DM Günü Provası (150 Dakika)"
        lead="Tanıtımdan kapanışa kadar 11 adımlık gerçek Değerlendirme Merkezi zaman akışını geri sayım, gözlenen davranışlar ve adım notlarıyla eksiksiz prova et."
        actions={
          <Badge tone={completedSteps.length === dmDayStages.length ? 'success' : 'accent'}>
            <span className="ct-mono">
              {completedSteps.length}/{dmDayStages.length} adım · {completedMinutes}/
              {DM_DAY_TOTAL_MINUTES} dk
            </span>
          </Badge>
        }
      />

      {/* Üst Kontrol Paneli */}
      <Card as="section" className="ct-section" aria-label="Prova ilerleme ve zamanlayıcı kontrolleri">
        <ProgressBar
          value={completedMinutes}
          max={DM_DAY_TOTAL_MINUTES}
          label="Kümülatif DM Günü İlerlemesi (dakika)"
          showLabel
        />

        <div className={`ct-timer-bar ${timerTone}`.trim()}>
          <div className="ct-timer__left">
            <div className="ct-timer__clock" aria-live="off">
              <Clock size={22} aria-hidden="true" />
              <span>{formatClock(secondsLeft)}</span>
              <span className="ct-timer__sub">/ {activeStage.durationMinutes}:00</span>
            </div>
            <Badge tone="accent">
              <span className="ct-mono">
                Adım {activeStage.step}/{dmDayStages.length}
              </span>
            </Badge>
            {secondsLeft === 0 && <Badge tone="danger">Adım süresi doldu</Badge>}
          </div>

          <div className="ct-timer__controls">
            <Button
              variant={running ? 'secondary' : 'primary'}
              size="sm"
              icon={running ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
              onClick={() => setRunning((r) => !r)}
            >
              {running ? 'Duraklat' : 'Başlat'}
            </Button>
            <Button
              variant="secondary"
              size="sm"
              icon={<RotateCcw size={16} aria-hidden="true" />}
              onClick={() => {
                setRunning(false);
                setSecondsLeft(activeStage.durationMinutes * 60);
              }}
            >
              Adımı Sıfırla
            </Button>
            <Button
              variant={isCurrentDone ? 'secondary' : 'primary'}
              size="sm"
              icon={<CheckCircle2 size={16} aria-hidden="true" />}
              onClick={() => toggleStepCompleted(activeStage.step)}
            >
              {isCurrentDone ? 'Tamamlandı (Geri Al)' : 'Adımı Tamamlandı İşaretle'}
            </Button>
          </div>
        </div>

        <div className="ct-actions-bar">
          <div className="ct-actions-group">
            <Button
              variant="secondary"
              size="sm"
              disabled={activeStage.step <= 1}
              icon={<ChevronLeft size={16} aria-hidden="true" />}
              onClick={() => goToStep(activeStage.step - 1)}
            >
              Önceki Adım
            </Button>
            <Button
              variant="secondary"
              size="sm"
              disabled={activeStage.step >= dmDayStages.length}
              icon={<ChevronRight size={16} aria-hidden="true" />}
              onClick={() => goToStep(activeStage.step + 1)}
            >
              Sonraki Adım
            </Button>
          </div>

          <div className="ct-actions-group">
            {!confirmResetAll ? (
              <Button
                variant="ghost"
                size="sm"
                icon={<Trash2 size={15} aria-hidden="true" />}
                onClick={() => setConfirmResetAll(true)}
              >
                Tüm Provayı Sıfırla
              </Button>
            ) : (
              <>
                <Button variant="secondary" size="sm" onClick={resetAllRehearsal}>
                  Sıfırlamayı Onayla
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setConfirmResetAll(false)}>
                  Vazgeç
                </Button>
              </>
            )}
          </div>
        </div>
      </Card>

      {/* Aktif Adım Çalışma Kartı */}
      <Card as="section" className="ct-section" aria-label="Aktif prova adımı">
        <div className="ct-section__head">
          <div className="ct-meta-row">
            <Badge tone="accent">
              <span className="ct-mono">Adım {activeStage.step} / 11</span>
            </Badge>
            <Badge tone={kindInfo.tone}>{kindInfo.label}</Badge>
            <Badge tone="neutral">
              <span className="ct-mono">{activeStage.durationMinutes} dk</span>
            </Badge>
            <Badge tone="neutral">
              <span className="ct-mono">
                {activeStage.cumulativeStart}–{activeStage.cumulativeEnd} dk
              </span>
            </Badge>
            {isCurrentDone && <Badge tone="success">Tamamlandı</Badge>}
          </div>

          {activeStage.linkedRoute && activeStage.linkedLabel && (
            <LinkButton
              to={activeStage.linkedRoute}
              variant="primary"
              size="sm"
              icon={<ArrowUpRight size={16} aria-hidden="true" />}
            >
              {activeStage.linkedLabel}
            </LinkButton>
          )}
        </div>

        <h2>{activeStage.title}</h2>

        <div className="ct-day-grid">
          <div className="ct-day-box">
            <h3>Bu Adımda Gözlenen Kritik Davranışlar</h3>
            <ul className="ct-icon-list">
              {activeStage.guidance.map((g) => (
                <li key={g} className="ct-icon-list__item">
                  <CheckCircle2
                    size={16}
                    className="ct-icon-list__icon ct-icon-list__icon--success"
                    aria-hidden="true"
                  />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </div>

          <Callout variant="warning" title="Kaçınılacak Tuzaklar">
            <ul className="ct-list">
              {activeStage.avoidTraps.map((trap) => (
                <li key={trap}>{trap}</li>
              ))}
            </ul>
          </Callout>
        </div>

        <Textarea
          label={`Adım ${activeStage.step} Hızlı Notların`}
          hint="Bu adımdaki geçiş cümlelerin, zamanlama gözlemlerin veya bir sonraki prova için hatırlatmaların tarayıcıda otomatik saklanır."
          rows={3}
          placeholder="Örn: Açılışta 30 sn içinde çerçeve çizdim; son 3 dakikada kapanış özetine geçmem gerekiyor..."
          value={stageNotes[activeStage.step] ?? ''}
          onChange={(e) => updateNote(activeStage.step, e.target.value)}
        />
      </Card>

      {/* 11 Adımlı Kümülatif Zaman Çizelgesi */}
      <Card as="section" className="ct-section" aria-labelledby="day-timeline-heading">
        <div className="ct-section__head">
          <div>
            <h2 id="day-timeline-heading">11 Adımlı Kümülatif Zaman Çizelgesi</h2>
            <p className="ct-muted">
              İstediğin adıma tıklayarak doğrudan o aşamaya atlayabilirsin.
            </p>
          </div>
          <Badge tone="neutral">
            <span className="ct-mono">Toplam: {DM_DAY_TOTAL_MINUTES} dk</span>
          </Badge>
        </div>

        <ol className="ct-timeline-list">
          {dmDayStages.map((stage) => {
            const isActive = stage.step === activeStage.step;
            const isDone = completedSteps.includes(stage.step);
            const hasNote = Boolean(stageNotes[stage.step]?.trim());

            const rowClass = [
              'ct-timeline-row',
              isActive && 'ct-timeline-row--active',
              isDone && 'ct-timeline-row--done',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <li key={stage.step}>
                <button
                  type="button"
                  className={rowClass}
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => goToStep(stage.step)}
                >
                  <span className="ct-timeline__step" aria-hidden="true">
                    {isDone ? <Check size={14} /> : String(stage.step).padStart(2, '0')}
                  </span>

                  <span className="ct-timeline__main">
                    <span className="ct-timeline__title">{stage.title}</span>
                    <span className="ct-timeline__meta">
                      <span>{KIND_LABELS[stage.kind].label}</span>
                      {hasNote && (
                        <span className="ct-meta-row">
                          <FileText size={12} aria-hidden="true" />
                          <span>Not kayıtlı</span>
                        </span>
                      )}
                      {isDone && <span>Tamamlandı</span>}
                    </span>
                  </span>

                  <span className="ct-timeline__dur">{stage.durationMinutes} dk</span>
                  <span className="ct-timeline__time">
                    {stage.cumulativeStart}–{stage.cumulativeEnd} dk
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </Card>
    </div>
  );
}
