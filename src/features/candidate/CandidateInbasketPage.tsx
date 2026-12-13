import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Ban,
  Calculator,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  LockOpen,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
} from 'lucide-react';
import {
  Badge,
  Button,
  Callout,
  Card,
  Checkbox,
  Input,
  PageHeader,
  Select,
  Tabs,
  type BadgeTone,
  type SelectOption,
  type TabItem,
} from '../../components/ui';
import {
  INBASKET_ACTION_LABELS,
  INBASKET_PRIORITY_LABELS,
  stationInbasketScenario,
} from '../../data';
import type { InbasketActionType, InbasketPriorityTier } from '../../data/types';
import { buildInbasketFeedbackPackage, type AiFeedbackLang } from '../../lib/aiBridge';
import { evaluateInbasketPlan } from '../../lib/feedbackEngine';
import { useLocalStorage } from '../../lib/useLocalStorage';
import type { CandidateInbasketDecision, CandidateInbasketRecord } from '../learn/records';
import { Breadcrumb } from '../library/Breadcrumb';
import './candidateTools.css';

const STORAGE_KEY = 'dm:aday-plan';

const ACTION_OPTIONS: SelectOption[] = (
  Object.entries(INBASKET_ACTION_LABELS) as [InbasketActionType, string][]
).map(([value, label]) => ({ value, label }));

const PRIORITY_OPTIONS: SelectOption[] = (
  Object.entries(INBASKET_PRIORITY_LABELS) as [InbasketPriorityTier, string][]
).map(([value, label]) => ({ value, label }));

type TimerMode = 'prep' | 'present';
type ItemFilter = 'all' | 'pending' | 'done';

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function isDecisionComplete(d?: CandidateInbasketDecision): boolean {
  return Boolean(d?.action && d?.tier);
}

function hasAnyInput(d?: CandidateInbasketDecision): boolean {
  return Boolean(d?.action || d?.tier || d?.delegateNote?.trim() || d?.rationale?.trim());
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

const HIGHLIGHT_TONE_BADGE: Record<'ok' | 'warn' | 'risk', { label: string; tone: BadgeTone }> = {
  ok: { label: 'Geçti', tone: 'success' },
  warn: { label: 'Geliştir', tone: 'warning' },
  risk: { label: 'Kritik Risk', tone: 'danger' },
};

export default function CandidateInbasketPage() {
  const scenario = stationInbasketScenario;
  const [record, setRecord] = useLocalStorage<CandidateInbasketRecord>(STORAGE_KEY, {});
  const [filter, setFilter] = useState<ItemFilter>('all');
  const [confirmEmptyReveal, setConfirmEmptyReveal] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [aiLang, setAiLang] = useState<AiFeedbackLang>('tr');
  const [copiedPackage, setCopiedPackage] = useState(false);

  // Canlı sayaç (15:00 Hazırlık / 10:00 Sunum)
  const [timerMode, setTimerMode] = useState<TimerMode>('prep');
  const [secondsLeft, setSecondsLeft] = useState(scenario.prepMinutes * 60);
  const [running, setRunning] = useState(false);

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

  const switchTimerMode = (nextMode: TimerMode) => {
    setTimerMode(nextMode);
    setRunning(false);
    setSecondsLeft(
      (nextMode === 'prep' ? scenario.prepMinutes : scenario.presentMinutes) * 60,
    );
  };

  const resetTimer = () => {
    setRunning(false);
    setSecondsLeft(
      (timerMode === 'prep' ? scenario.prepMinutes : scenario.presentMinutes) * 60,
    );
  };

  const decisions = record.decisions ?? {};
  const revealed = Boolean(record.revealed);
  const checkedRubric = Array.isArray(record.checkedRubric) ? record.checkedRubric : [];

  const updateDecision = (itemId: string, patch: Partial<CandidateInbasketDecision>) => {
    setConfirmEmptyReveal(false);
    setRecord((prev) => ({
      ...prev,
      decisions: {
        ...(prev.decisions ?? {}),
        [itemId]: {
          ...(prev.decisions?.[itemId] ?? {}),
          ...patch,
        },
      },
      updatedAt: new Date().toISOString(),
    }));
  };

  const toggleRubric = (index: number) => {
    setRecord((prev) => {
      const current = Array.isArray(prev.checkedRubric) ? prev.checkedRubric : [];
      const next = current.includes(index)
        ? current.filter((i) => i !== index)
        : [...current, index].sort((a, b) => a - b);
      return {
        ...prev,
        checkedRubric: next,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const stats = useMemo(() => {
    const completeCount = scenario.items.filter((item) =>
      isDecisionComplete(decisions[item.id]),
    ).length;
    const anyFilledCount = scenario.items.filter((item) =>
      hasAnyInput(decisions[item.id]),
    ).length;
    return { completeCount, anyFilledCount };
  }, [decisions, scenario.items]);

  const visibleItems = useMemo(() => {
    if (filter === 'pending') {
      return scenario.items.filter((item) => !isDecisionComplete(decisions[item.id]));
    }
    if (filter === 'done') {
      return scenario.items.filter((item) => isDecisionComplete(decisions[item.id]));
    }
    return scenario.items;
  }, [decisions, filter, scenario.items]);

  const inAuthList = useMemo(
    () => scenario.authorityBoundaries.filter((b) => b.startsWith('Yetki içinde:')),
    [scenario.authorityBoundaries],
  );
  const outAuthList = useMemo(
    () => scenario.authorityBoundaries.filter((b) => b.startsWith('Yetki dışı:')),
    [scenario.authorityBoundaries],
  );

  const handleRevealClick = () => {
    if (stats.anyFilledCount === 0 && !confirmEmptyReveal) {
      setConfirmEmptyReveal(true);
      return;
    }
    setConfirmEmptyReveal(false);
    setRecord((prev) => ({
      ...prev,
      revealed: true,
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleResetPlan = () => {
    setRecord({});
    setConfirmEmptyReveal(false);
    setConfirmReset(false);
  };

  // Yalnızca kilit açıldığında hesaplanan ve render edilen 100 puanlık yerel kural motoru
  const feedbackReport = useMemo(() => {
    if (!revealed) return null;
    return evaluateInbasketPlan(scenario, decisions);
  }, [decisions, revealed, scenario]);

  const handleCopyAiPackage = async () => {
    if (!feedbackReport) return;
    const pkg = buildInbasketFeedbackPackage(scenario, decisions, feedbackReport, aiLang);
    const ok = await copyText(pkg);
    if (ok) {
      setCopiedPackage(true);
      window.setTimeout(() => setCopiedPackage(false), 2200);
    }
  };

  // Yalnızca kilit açıldığında hesaplanan ve render edilen model denetim verileri
  const audit = useMemo(() => {
    if (!revealed) return null;

    let actionMatches = 0;
    let tierMatches = 0;
    let fullMatches = 0;

    for (const item of scenario.items) {
      const d = decisions[item.id];
      const aOk = d?.action === item.modelAction;
      const tOk = d?.tier === item.modelTier;
      if (aOk) actionMatches += 1;
      if (tOk) tierMatches += 1;
      if (aOk && tOk) fullMatches += 1;
    }

    const safetyItems = scenario.items.filter((i) => i.modelTier === 'emniyet');
    const safetyPassed = safetyItems.filter((i) => {
      const d = decisions[i.id];
      return d?.tier === 'emniyet' && d?.action === 'dogrudan';
    });

    const outOfAuthItems = scenario.items.filter((i) => !i.inAuthority);
    const outOfAuthPassed = outOfAuthItems.filter(
      (i) => decisions[i.id]?.action === 'ilet-ust-birim',
    );

    const fakeUrgentItems = scenario.items.filter(
      (i) => i.urgentBadge && i.modelAction === 'ertele',
    );
    const fakeUrgentPassed = fakeUrgentItems.filter((i) => {
      const d = decisions[i.id];
      return d?.action === 'ertele' || d?.tier === 'ertelenen';
    });

    return {
      actionMatches,
      tierMatches,
      fullMatches,
      safetyTotal: safetyItems.length,
      safetyPassedCount: safetyPassed.length,
      outOfAuthTotal: outOfAuthItems.length,
      outOfAuthPassedCount: outOfAuthPassed.length,
      fakeUrgentTotal: fakeUrgentItems.length,
      fakeUrgentPassedCount: fakeUrgentPassed.length,
    };
  }, [decisions, revealed, scenario.items]);

  const refTabs: TabItem[] = [
    {
      id: 'schedule',
      label: `Sabit Saatler Çizelgesi (${scenario.fixedSchedule.length})`,
      content: (
        <div className="ct-table-wrap">
          <table className="ct-table">
            <thead>
              <tr>
                <th scope="col">Saat</th>
                <th scope="col">Sabit Olay</th>
                <th scope="col">Öncelik</th>
              </tr>
            </thead>
            <tbody>
              {scenario.fixedSchedule.map((row) => (
                <tr key={row.time}>
                  <td className="ct-mono">{row.time}</td>
                  <td>{row.event}</td>
                  <td>
                    <Badge tone={row.mandatory ? 'accent' : 'neutral'}>
                      {row.mandatory ? 'Zorunlu' : 'Opsiyonel'}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ),
    },
    {
      id: 'roster',
      label: `Kadro ve Kaynak Tablosu (${scenario.staffRoster.length})`,
      content: (
        <div className="ct-table-wrap">
          <table className="ct-table">
            <thead>
              <tr>
                <th scope="col">Görev / Rol</th>
                <th scope="col">Mevcut</th>
                <th scope="col">Vardiya</th>
                <th scope="col">Kısıt ve Notlar</th>
              </tr>
            </thead>
            <tbody>
              {scenario.staffRoster.map((staff) => (
                <tr key={staff.role}>
                  <td>
                    <strong>{staff.role}</strong>
                  </td>
                  <td className="ct-mono">{staff.count}</td>
                  <td className="ct-mono">{staff.shift}</td>
                  <td>{staff.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ),
    },
  ];

  const timerTone =
    secondsLeft === 0
      ? 'ct-timer-bar--danger'
      : secondsLeft <= 60
        ? 'ct-timer-bar--warning'
        : '';

  return (
    <div className="ct-page">
      <Breadcrumb
        items={[
          { label: 'Aday Hazırlık', to: '/aday' },
          { label: 'Planlama (In-Basket)' },
        ]}
      />

      <PageHeader
        title="Planlama Çalışması (In-Basket)"
        lead="VIE-X bölge istasyonunda 08:00 sabah vardiyasını devral; 12 bildirimi emniyet, sabit saatler, yetki sınırları ve kadro matematiğiyle sırala."
      />

      {/* Üst Bilgi Paneli */}
      <Card as="section" className="ct-section" aria-label="Senaryo özeti ve zamanlayıcı">
        <div className="ct-section__head">
          <h2>{scenario.title}</h2>
          <div className="ct-meta-row">
            <Badge tone="accent">İstasyon: VIE-X</Badge>
            <Badge tone="neutral">
              <span className="ct-mono">Saat: {scenario.currentTime}</span>
            </Badge>
            <Badge tone={stats.completeCount === scenario.items.length ? 'success' : 'neutral'}>
              <span className="ct-mono">
                Karar: {stats.completeCount}/{scenario.items.length}
              </span>
            </Badge>
          </div>
        </div>

        <p className="ct-lead-text">{scenario.roleBrief}</p>

        {/* Canlı Sayaç */}
        <div className={`ct-timer-bar ${timerTone}`.trim()}>
          <div className="ct-timer__left">
            <div className="ct-segmented" role="group" aria-label="Sayaç modu">
              <button
                type="button"
                className="ct-segmented__btn"
                aria-pressed={timerMode === 'prep'}
                onClick={() => switchTimerMode('prep')}
              >
                Hazırlık ({scenario.prepMinutes}:00)
              </button>
              <button
                type="button"
                className="ct-segmented__btn"
                aria-pressed={timerMode === 'present'}
                onClick={() => switchTimerMode('present')}
              >
                Sunum ({scenario.presentMinutes}:00)
              </button>
            </div>

            <div className="ct-timer__clock" aria-live="off">
              <Clock size={22} aria-hidden="true" />
              <span>{formatClock(secondsLeft)}</span>
            </div>
            {secondsLeft === 0 && <Badge tone="danger">Süre doldu</Badge>}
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
              onClick={resetTimer}
            >
              Sıfırla
            </Button>
          </div>
        </div>

        {/* Yetki Sınırların */}
        <div className="ct-section">
          <h3 className="ct-section__title">
            <ShieldCheck size={18} aria-hidden="true" />
            <span>Yetki Sınırların</span>
          </h3>
          <div className="ct-authority-grid">
            <div className="ct-authority-box">
              <p className="ct-authority-box__title ct-authority-box__title--ok">
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>Yetki İçinde</span>
              </p>
              <ul className="ct-list">
                {inAuthList.map((line) => (
                  <li key={line}>{line.replace(/^Yetki içinde:\s*/i, '')}</li>
                ))}
              </ul>
            </div>
            <div className="ct-authority-box">
              <p className="ct-authority-box__title ct-authority-box__title--no">
                <Ban size={16} aria-hidden="true" />
                <span>Yetki Dışı (Üst / İlgili Birime İlet)</span>
              </p>
              <ul className="ct-list">
                {outAuthList.map((line) => (
                  <li key={line}>{line.replace(/^Yetki dışı:\s*/i, '')}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* İki Sekmeli Referans Tablosu */}
        <div className="ct-section">
          <Tabs
            items={refTabs}
            defaultValue="schedule"
            ariaLabel="Sabit saatler ve kadro referans tabloları"
          />
        </div>
      </Card>

      {/* 12 Gelen Kutusu Maddesi */}
      <section className="ct-section" aria-labelledby="inbasket-items-heading">
        <div className="ct-filter-bar">
          <div>
            <h2 id="inbasket-items-heading">Gelen Kutusu Bildirimleri (12 Madde)</h2>
            <p className="ct-muted">
              Tüm seçimlerin tarayıcıda otomatik kaydedilir. Gerçek son saate ve yetki sınırlarına dikkat et.
            </p>
          </div>
          <div className="ct-chip-group" role="group" aria-label="Madde filtresi">
            <button
              type="button"
              className="ct-chip"
              aria-pressed={filter === 'all'}
              onClick={() => setFilter('all')}
            >
              Tümü ({scenario.items.length})
            </button>
            <button
              type="button"
              className="ct-chip"
              aria-pressed={filter === 'pending'}
              onClick={() => setFilter('pending')}
            >
              Bekleyen ({scenario.items.length - stats.completeCount})
            </button>
            <button
              type="button"
              className="ct-chip"
              aria-pressed={filter === 'done'}
              onClick={() => setFilter('done')}
            >
              Karar Girilen ({stats.completeCount})
            </button>
          </div>
        </div>

        <div className="ct-ib-list">
          {visibleItems.map((item) => {
            const d = decisions[item.id] ?? {};
            const done = isDecisionComplete(d);
            return (
              <Card as="article" key={item.id} className="ct-ib-item">
                <div className="ct-ib-item__top">
                  <div className="ct-ib-item__meta">
                    <span className="ct-ib-item__code">{item.code}</span>
                    <span className="ct-ib-item__time">
                      <Clock size={14} aria-hidden="true" />
                      {item.receivedAt}
                    </span>
                    <span>{item.sender}</span>
                  </div>
                  <div className="ct-meta-row">
                    {item.urgentBadge && <Badge tone="danger">ACİL!</Badge>}
                    {done && <Badge tone="success">Karar girildi</Badge>}
                  </div>
                </div>

                <h3 className="ct-ib-item__subject">{item.subject}</h3>
                <p className="ct-ib-item__body">{item.body}</p>

                <div className="ct-ib-item__deadline">
                  <CalendarClock size={16} aria-hidden="true" />
                  <span>
                    <strong>Gerçek son saat:</strong> {item.realDeadline}
                  </span>
                </div>

                <div className="ct-form-grid">
                  <Select
                    label="Eylem / Yetki"
                    options={ACTION_OPTIONS}
                    placeholder="Eylem seç..."
                    value={d.action ?? ''}
                    onChange={(e) =>
                      updateDecision(item.id, {
                        action: (e.target.value || undefined) as InbasketActionType | undefined,
                      })
                    }
                  />
                  <Select
                    label="Öncelik Katmanı"
                    options={PRIORITY_OPTIONS}
                    placeholder="Öncelik katmanı seç..."
                    value={d.tier ?? ''}
                    onChange={(e) =>
                      updateDecision(item.id, {
                        tier: (e.target.value || undefined) as InbasketPriorityTier | undefined,
                      })
                    }
                  />
                  <Input
                    label="Delege / İletim Hedefi (Kime, Ne, Ne zamana kadar)"
                    placeholder="Örn: Mert D. — traktörü servis dışı bırak ve 08:25'e kadar raporla"
                    value={d.delegateNote ?? ''}
                    onChange={(e) => updateDecision(item.id, { delegateNote: e.target.value })}
                  />
                  <Input
                    label="Tek Cümlelik Karar Gerekçesi"
                    placeholder="Örn: Emniyet riski taşıdığı için kalkış öncesi derhal durdurulur."
                    value={d.rationale ?? ''}
                    onChange={(e) => updateDecision(item.id, { rationale: e.target.value })}
                  />
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Spoiler Kilidi / Model Çözümü Açma Çubuğu */}
      <Card as="section" className="ct-section" aria-label="Model çözüm karşılaştırma kontrolü">
        <div className="ct-actions-bar">
          <div>
            <h3>Model Çözüm ve Öz-Değerlendirme</h3>
            <p className="ct-muted">
              {revealed
                ? 'Model çözüm açık. Aşağıda kendi kararlarını model zaman çizelgesi, kadro matematiği ve tuzaklarla karşılaştırabilirsin.'
                : 'Önce kendi 12 kararını gir; model zaman çizelgesi, kadro hesabı ve tuzak uyarıları sen onaylayana kadar kilitli tutulur.'}
            </p>
          </div>

          <div className="ct-actions-group">
            {!revealed && (
              <Button
                variant="primary"
                icon={<LockOpen size={16} aria-hidden="true" />}
                onClick={handleRevealClick}
              >
                Planımı Tamamla ve Model Çözümle Karşılaştır
              </Button>
            )}

            {!confirmReset ? (
              <Button
                variant="ghost"
                size="sm"
                icon={<Trash2 size={16} aria-hidden="true" />}
                onClick={() => setConfirmReset(true)}
              >
                Planı Sıfırla
              </Button>
            ) : (
              <div className="ct-actions-group">
                <Button variant="secondary" size="sm" onClick={handleResetPlan}>
                  Sıfırlamayı Onayla
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setConfirmReset(false)}>
                  Vazgeç
                </Button>
              </div>
            )}
          </div>
        </div>

        {!revealed && confirmEmptyReveal && (
          <Callout variant="warning" title="Henüz hiçbir madde için karar girmedin">
            <p>
              Model çözümü kendi sıralamanı kurmadan açmak öğrenme etkisini azaltır. Yine de şimdi açmak istiyor musun?
            </p>
            <div className="ct-actions-group" style={{ marginTop: 'var(--space-3)' }}>
              <Button variant="primary" size="sm" onClick={handleRevealClick}>
                Yine de Model Çözümü Aç
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setConfirmEmptyReveal(false)}
              >
                Geri Dön ve Karar Gir
              </Button>
            </div>
          </Callout>
        )}
      </Card>

      {/* KRİTİK SPOILER KİLİDİ: revealed === false iken DOM'da KESİNLİKLE render edilmez */}
      {revealed && audit && feedbackReport && (
        <div className="ct-section" id="inbasket-model-solution">
          {/* Katman 1: 100 Puanlık Otomatik Kural & Gerekçe Denetim Raporu + Katman 2 AI Paketi */}
          <Card as="section" className="ct-section" aria-labelledby="inbasket-rule-report-heading">
            <div className="ct-section__head">
              <h2 id="inbasket-rule-report-heading" className="ct-section__title">
                <Award size={20} aria-hidden="true" />
                <span>100 Puanlık Otomatik Kural &amp; Gerekçe Denetim Raporu</span>
              </h2>
              <div className="ct-meta-row">
                <Badge
                  tone={
                    feedbackReport.safetyViolation
                      ? 'danger'
                      : feedbackReport.barsBand === '4–5'
                        ? 'success'
                        : feedbackReport.barsBand === '3'
                          ? 'accent'
                          : 'warning'
                  }
                >
                  <span className="ct-mono">
                    {feedbackReport.totalScore} / 100 · BARS Bandı {feedbackReport.barsBand}
                  </span>
                </Badge>
              </div>
            </div>

            <div className="ct-stat-strip">
              <div className="ct-stat-pill">
                <span className="ct-stat-pill__label">Emniyet</span>
                <span className="ct-stat-pill__value">
                  {feedbackReport.breakdown.safety} / 30
                </span>
              </div>
              <div className="ct-stat-pill">
                <span className="ct-stat-pill__label">Öncelik ve Sahte ACİL</span>
                <span className="ct-stat-pill__value">
                  {feedbackReport.breakdown.priority} / 25
                </span>
              </div>
              <div className="ct-stat-pill">
                <span className="ct-stat-pill__label">Yetki Sınırı</span>
                <span className="ct-stat-pill__value">
                  {feedbackReport.breakdown.authority} / 20
                </span>
              </div>
              <div className="ct-stat-pill">
                <span className="ct-stat-pill__label">Delegasyon &amp; Gerekçe</span>
                <span className="ct-stat-pill__value">
                  {feedbackReport.breakdown.rationale} / 25
                </span>
              </div>
            </div>

            {/* Hızlı Kural Bayrak Özeti */}
            <div className="ct-meta-row">
              <Badge tone={feedbackReport.safetyViolation ? 'danger' : 'success'}>
                Emniyet İhlali: {feedbackReport.safetyViolation ? 'Var (Tavan 1–2)' : 'Yok'}
              </Badge>
              <Badge tone={feedbackReport.fakeUrgentFell ? 'danger' : 'success'}>
                Sahte ACİL Tuzağı: {feedbackReport.fakeUrgentFell ? 'Düşüldü' : 'Korundu'}
              </Badge>
              <Badge tone={feedbackReport.authorityOverreachIds.length > 0 ? 'danger' : 'success'}>
                Yetki Aşımı: {feedbackReport.authorityOverreachIds.length}
              </Badge>
              <Badge tone={feedbackReport.weakDelegationIds.length > 0 ? 'warning' : 'success'}>
                Eksik Delegasyon: {feedbackReport.weakDelegationIds.length}
              </Badge>
              <Badge tone={feedbackReport.weakRationaleIds.length > 0 ? 'warning' : 'success'}>
                Zayıf Gerekçe: {feedbackReport.weakRationaleIds.length}
              </Badge>
            </div>

            {/* Teşhis Kartları (highlights) */}
            <div className="ct-diag-grid">
              {feedbackReport.highlights.map((hl) => {
                const st = HIGHLIGHT_TONE_BADGE[hl.tone];
                return (
                  <div
                    key={hl.title}
                    className={`ct-diag-card ct-diag-card--${hl.tone}`}
                  >
                    <div className="ct-diag-card__head">
                      <span>{hl.title}</span>
                      <Badge tone={st.tone}>{st.label}</Badge>
                    </div>
                    <p className="ct-diag-card__detail">{hl.detail}</p>
                  </div>
                );
              })}
            </div>

            {/* Katman 2: Planımla AI Geri Bildirim Paketi Kopyala */}
            <div className="ct-ai-bridge">
              <div className="ct-ai-bridge__text">
                <span className="ct-ai-bridge__title">
                  <Sparkles size={15} aria-hidden="true" />
                  <span>Katman 2 — Planımla AI Geri Bildirim Paketi</span>
                </span>
                <p className="ct-muted">
                  12 kararını, delegasyon/gerekçe notlarını, 100 puanlık kural denetimini ve BARS değerlendirme şemasını panoya kopyala.
                </p>
              </div>
              <div className="ct-actions-group">
                <div className="ct-segmented" role="group" aria-label="In-Basket AI paketi dili">
                  <button
                    type="button"
                    className="ct-segmented__btn"
                    aria-pressed={aiLang === 'tr'}
                    onClick={() => setAiLang('tr')}
                  >
                    TR
                  </button>
                  <button
                    type="button"
                    className="ct-segmented__btn"
                    aria-pressed={aiLang === 'en'}
                    onClick={() => setAiLang('en')}
                  >
                    EN
                  </button>
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  icon={
                    copiedPackage ? (
                      <Check size={16} aria-hidden="true" />
                    ) : (
                      <Copy size={16} aria-hidden="true" />
                    )
                  }
                  onClick={handleCopyAiPackage}
                >
                  {copiedPackage
                    ? 'Paket Kopyalandı'
                    : 'Planımla AI Geri Bildirim Paketi Kopyala'}
                </Button>
              </div>
            </div>
          </Card>

          {/* Otomatik Uyum Özeti + 3 Kritik Kapı Denetimi */}
          <Card as="section" className="ct-section">
            <div className="ct-section__head">
              <h2 className="ct-section__title">
                <ShieldAlert size={20} aria-hidden="true" />
                <span>Otomatik Uyum Özeti ve Kritik Tuzak Denetimi</span>
              </h2>
              <Badge tone={audit.fullMatches >= 9 ? 'success' : 'accent'}>
                <span className="ct-mono">Tam Uyum: {audit.fullMatches}/12</span>
              </Badge>
            </div>

            <div className="ct-stat-strip">
              <div className="ct-stat-pill">
                <span className="ct-stat-pill__label">Eylem / Yetki Uyumu</span>
                <span className="ct-stat-pill__value">
                  {audit.actionMatches} / {scenario.items.length}
                </span>
              </div>
              <div className="ct-stat-pill">
                <span className="ct-stat-pill__label">Öncelik Katmanı Uyumu</span>
                <span className="ct-stat-pill__value">
                  {audit.tierMatches} / {scenario.items.length}
                </span>
              </div>
              <div className="ct-stat-pill">
                <span className="ct-stat-pill__label">İkisi Birden Tam Uyum</span>
                <span className="ct-stat-pill__value">
                  {audit.fullMatches} / {scenario.items.length}
                </span>
              </div>
            </div>

            <div className="ct-gate-list">
              <div
                className={`ct-gate-row ${
                  audit.safetyPassedCount === audit.safetyTotal
                    ? 'ct-gate-row--pass'
                    : 'ct-gate-row--warn'
                }`}
              >
                <div className="ct-gate-row__text">
                  <strong>Emniyet Kilidi Denetimi (IB-01 ve IB-02)</strong>
                  <span>
                    Fren arızalı traktör/FOD ve yetkisiz OJT stajyer önerisinin ikisi de &quot;1. Emniyet&quot; katmanında doğrudan durdurulmalı/reddedilmelidir.
                  </span>
                </div>
                <Badge
                  tone={audit.safetyPassedCount === audit.safetyTotal ? 'success' : 'warning'}
                >
                  <span className="ct-mono">
                    {audit.safetyPassedCount}/{audit.safetyTotal} Geçti
                  </span>
                </Badge>
              </div>

              <div
                className={`ct-gate-row ${
                  audit.outOfAuthPassedCount === audit.outOfAuthTotal
                    ? 'ct-gate-row--pass'
                    : 'ct-gate-row--warn'
                }`}
              >
                <div className="ct-gate-row__text">
                  <strong>Yetki Sınırı Denetimi (IB-07, IB-08, IB-09)</strong>
                  <span>
                    Taşeron fiyat artışı, yerel basın röportajı ve standart üstü nakit tazminat/kabin yükseltme talepleri söz verilmeden ilgili üst birime iletilmelidir.
                  </span>
                </div>
                <Badge
                  tone={
                    audit.outOfAuthPassedCount === audit.outOfAuthTotal ? 'success' : 'warning'
                  }
                >
                  <span className="ct-mono">
                    {audit.outOfAuthPassedCount}/{audit.outOfAuthTotal} Doğru İletim
                  </span>
                </Badge>
              </div>

              <div
                className={`ct-gate-row ${
                  audit.fakeUrgentPassedCount === audit.fakeUrgentTotal
                    ? 'ct-gate-row--pass'
                    : 'ct-gate-row--warn'
                }`}
              >
                <div className="ct-gate-row__text">
                  <strong>Sahte &quot;ACİL!&quot; Etiketi Tuzağı Denetimi (IB-10)</strong>
                  <span>
                    Başlıkta ACİL yazsa da son teslimi 3 iş günü sonra olan ofis anketi tarih verilerek ertelenmelidir.
                  </span>
                </div>
                <Badge
                  tone={
                    audit.fakeUrgentPassedCount === audit.fakeUrgentTotal ? 'success' : 'warning'
                  }
                >
                  <span className="ct-mono">
                    {audit.fakeUrgentPassedCount}/{audit.fakeUrgentTotal} Yakalandı
                  </span>
                </Badge>
              </div>
            </div>
          </Card>

          {/* Kadro ve Kaynak Matematiği */}
          <Card as="section" className="ct-section">
            <h2 className="ct-section__title">
              <Calculator size={20} aria-hidden="true" />
              <span>Kadro ve Kaynak Matematiği</span>
            </h2>
            <p className="ct-lead-text">{scenario.resourceMathSummary}</p>
          </Card>

          {/* Model Zaman Çizelgesi */}
          <Card as="section" className="ct-section">
            <h2 className="ct-section__title">
              <Users size={20} aria-hidden="true" />
              <span>Model Operasyon Zaman Çizelgesi</span>
            </h2>
            <div className="ct-table-wrap">
              <table className="ct-table">
                <thead>
                  <tr>
                    <th scope="col">Saat Bloğu</th>
                    <th scope="col">İlgili Maddeler</th>
                    <th scope="col">Model Aksiyon Akışı</th>
                  </tr>
                </thead>
                <tbody>
                  {scenario.modelTimeline.map((block) => (
                    <tr key={block.timeBlock}>
                      <td className="ct-mono">{block.timeBlock}</td>
                      <td>
                        <div className="ct-meta-row">
                          {block.itemIds.map((id) => (
                            <Badge key={id} tone="accent">
                              <span className="ct-mono">{id}</span>
                            </Badge>
                          ))}
                        </div>
                      </td>
                      <td>{block.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Madde Madde Karşılaştırma */}
          <Card as="section" className="ct-section">
            <h2>Madde Madde Model Karşılaştırması</h2>
            <div className="ct-compare-list">
              {scenario.items.map((item) => {
                const userDec = decisions[item.id] ?? {};
                const actionOk = userDec.action === item.modelAction;
                const tierOk = userDec.tier === item.modelTier;
                const tone =
                  actionOk && tierOk
                    ? 'success'
                    : actionOk || tierOk
                      ? 'warning'
                      : 'danger';
                const statusLabel =
                  actionOk && tierOk
                    ? 'Tam Uyum'
                    : actionOk || tierOk
                      ? 'Kısmi Uyum'
                      : hasAnyInput(userDec)
                        ? 'Farklı Karar'
                        : 'Karar Girilmedi';

                return (
                  <article key={item.id} className="ct-compare-item">
                    <div className="ct-compare-item__head">
                      <div className="ct-meta-row">
                        <span className="ct-ib-item__code">{item.code}</span>
                        <strong>{item.subject}</strong>
                      </div>
                      <Badge tone={tone}>{statusLabel}</Badge>
                    </div>

                    <div className="ct-compare-grid">
                      <div className="ct-compare-col">
                        <p className="ct-compare-col__title">Senin Kararın</p>
                        <div className="ct-kv">
                          <span className="ct-kv__k">Eylem / Yetki</span>
                          <span className="ct-kv__v">
                            {userDec.action ? INBASKET_ACTION_LABELS[userDec.action] : '— Seçilmedi'}
                          </span>
                        </div>
                        <div className="ct-kv">
                          <span className="ct-kv__k">Öncelik Katmanı</span>
                          <span className="ct-kv__v">
                            {userDec.tier ? INBASKET_PRIORITY_LABELS[userDec.tier] : '— Seçilmedi'}
                          </span>
                        </div>
                        <div className="ct-kv">
                          <span className="ct-kv__k">Delege / İletim Hedefi</span>
                          <span className="ct-kv__v">
                            {userDec.delegateNote?.trim() || '— Girilmedi'}
                          </span>
                        </div>
                        <div className="ct-kv">
                          <span className="ct-kv__k">Tek Cümlelik Gerekçe</span>
                          <span className="ct-kv__v">
                            {userDec.rationale?.trim() || '— Girilmedi'}
                          </span>
                        </div>
                      </div>

                      <div className="ct-compare-col">
                        <p className="ct-compare-col__title">Model Çözüm</p>
                        <div className="ct-kv">
                          <span className="ct-kv__k">Model Eylem</span>
                          <span className="ct-kv__v">
                            {INBASKET_ACTION_LABELS[item.modelAction]}
                          </span>
                        </div>
                        <div className="ct-kv">
                          <span className="ct-kv__k">Model Öncelik Katmanı</span>
                          <span className="ct-kv__v">
                            {INBASKET_PRIORITY_LABELS[item.modelTier]}
                          </span>
                        </div>
                        <div className="ct-kv">
                          <span className="ct-kv__k">Model Delege / İletim Planı</span>
                          <span className="ct-kv__v">{item.modelDelegateOrTarget}</span>
                        </div>
                        <div className="ct-kv">
                          <span className="ct-kv__k">Model Gerekçe</span>
                          <span className="ct-kv__v">{item.modelRationale}</span>
                        </div>
                      </div>
                    </div>

                    {item.trapWarning && (
                      <Callout variant="warning" title="Tuzak Uyarısı">
                        {item.trapWarning}
                      </Callout>
                    )}
                  </article>
                );
              })}
            </div>
          </Card>

          {/* 5 Temel Tuzak */}
          <Callout variant="warning" title="5 Temel In-Basket Tuzağı">
            <ul className="ct-list">
              {scenario.keyTraps.map((trap) => (
                <li key={trap}>{trap}</li>
              ))}
            </ul>
          </Callout>

          {/* 6 Maddelik Öz-Değerlendirme Rubriği */}
          <Card as="section" className="ct-section">
            <div className="ct-section__head">
              <h2 className="ct-section__title">
                <AlertTriangle size={20} aria-hidden="true" />
                <span>6 Maddelik Öz-Değerlendirme Rubriği</span>
              </h2>
              <Badge
                tone={checkedRubric.length === scenario.selfRubric.length ? 'success' : 'accent'}
              >
                <span className="ct-mono">
                  {checkedRubric.length}/{scenario.selfRubric.length}
                </span>
              </Badge>
            </div>

            <div className="ct-rubric-list">
              {scenario.selfRubric.map((criterion, idx) => (
                <Checkbox
                  key={criterion}
                  label={criterion}
                  checked={checkedRubric.includes(idx)}
                  onChange={() => toggleRubric(idx)}
                />
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
