import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Activity,
  Check,
  CheckSquare,
  Clock,
  Copy,
  Eye,
  EyeOff,
  HelpCircle,
  MessageSquare,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  Badge,
  Button,
  Callout,
  Card,
  Checkbox,
  EmptyState,
  Input,
  PageHeader,
  Select,
  Tabs,
  Textarea,
  type BadgeTone,
  type SelectOption,
  type TabItem,
} from '../../components/ui';
import {
  aviationCompetencies,
  buildStarAiPrompt,
  corpCompetencies,
  STAR_CHECKLIST_ITEMS,
  starImprovementQuestions,
  starProbePatterns,
  starQuestions,
} from '../../data';
import type { CorpDimensionId, StarQuestion } from '../../data/types';
import { buildStarFeedbackPackage, type AiFeedbackLang } from '../../lib/aiBridge';
import { analyzeStarDraft, type StarDiagnostic, type StarDraftInput } from '../../lib/feedbackEngine';
import { readStorage, removeStorage, useLocalStorage } from '../../lib/useLocalStorage';
import { useStorageTick, type CandidateStarRecord } from '../learn/records';
import { Breadcrumb } from '../library/Breadcrumb';
import './candidateTools.css';

type DimensionFilter = 'all' | CorpDimensionId | 'havacilik';

const DIMENSION_FILTERS: { id: DimensionFilter; label: string }[] = [
  { id: 'all', label: 'Tümü' },
  { id: 'hizmette', label: 'Hizmette' },
  { id: 'isime', label: 'İşime' },
  { id: 'iliskilerime', label: 'İlişkilerime' },
  { id: 'kendime', label: 'Kendime' },
  { id: 'havacilik', label: 'Havacılık' },
];

const COMPETENCY_OPTIONS: SelectOption[] = [
  ...corpCompetencies.map((c) => ({
    value: `corp:${c.id}`,
    label: `Kurum Yetkinliği — ${c.name}`,
  })),
  ...aviationCompetencies.map((a) => ({
    value: `av:${a.id}`,
    label: `Havacılık Yetkinliği — ${a.no}. ${a.name}`,
  })),
];

const TARGET_SPEAK_SECONDS = 120;
const WORDS_PER_MINUTE = 130;

function formatElapsed(seconds: number): string {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function hasDraftText(rec: CandidateStarRecord | null): boolean {
  if (!rec) return false;
  return Boolean(
    rec.situation?.trim() ||
      rec.task?.trim() ||
      rec.action?.trim() ||
      rec.result?.trim(),
  );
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

const DIAG_STATUS_BADGE: Record<StarDiagnostic['status'], { label: string; tone: BadgeTone }> = {
  ok: { label: 'Güçlü', tone: 'success' },
  warn: { label: 'Geliştir', tone: 'warning' },
  risk: { label: 'Risk', tone: 'danger' },
};

function barsBandTone(band: '4–5' | '3' | '1–2', hasWords: boolean): BadgeTone {
  if (!hasWords) return 'neutral';
  if (band === '4–5') return 'success';
  if (band === '3') return 'accent';
  return 'warning';
}

export default function CandidateStarPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const storageTick = useStorageTick();

  const queryId = searchParams.get('q');
  const initialQuestion =
    starQuestions.find((q) => q.id === queryId) ?? starQuestions[0];

  const [dimension, setDimension] = useState<DimensionFilter>('all');
  const [selectedId, setSelectedId] = useState<string>(initialQuestion.id);

  // Global arama veya harici bağlantıdan ?q=<id> değiştiğinde ilgili soruyu aç
  useEffect(() => {
    if (!queryId) return;
    const found = starQuestions.find((q) => q.id === queryId);
    if (found && found.id !== selectedId) {
      setSelectedId(found.id);
      if (dimension !== 'all' && found.dimensionId !== dimension) {
        setDimension('all');
      }
    }
  }, [dimension, queryId, selectedId]);

  const draftStatusMap = useMemo(() => {
    void storageTick;
    const map: Record<string, boolean> = {};
    for (const q of starQuestions) {
      const rec = readStorage<CandidateStarRecord | null>(`dm:aday-star:${q.id}`, null);
      map[q.id] = hasDraftText(rec);
    }
    return map;
  }, [storageTick]);

  const draftedCount = useMemo(
    () => Object.values(draftStatusMap).filter(Boolean).length,
    [draftStatusMap],
  );

  const filteredQuestions = useMemo(() => {
    if (dimension === 'all') return starQuestions;
    return starQuestions.filter((q) => q.dimensionId === dimension);
  }, [dimension]);

  const activeQuestion =
    starQuestions.find((q) => q.id === selectedId) ?? starQuestions[0];

  const selectQuestion = (id: string) => {
    setSelectedId(id);
    setSearchParams({ q: id }, { replace: true });
  };

  const countByDimension = (dim: DimensionFilter) =>
    dim === 'all'
      ? starQuestions.length
      : starQuestions.filter((q) => q.dimensionId === dim).length;

  const pageTabs: TabItem[] = [
    {
      id: 'taslak',
      label: 'STAR Taslak ve Canlı Denetleyici',
      content: (
        <div className="ct-section">
          {/* Boyut Filtresi */}
          <div className="ct-chip-group" role="group" aria-label="Yetkinlik boyutu filtresi">
            {DIMENSION_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className="ct-chip"
                aria-pressed={dimension === f.id}
                onClick={() => setDimension(f.id)}
              >
                {f.label} ({countByDimension(f.id)})
              </button>
            ))}
          </div>

          <div className="ct-star-layout">
            {/* 12 Soru Seçici Listesi */}
            <nav className="ct-star-nav" aria-label="STAR mülakat soruları">
              {filteredQuestions.map((q) => {
                const globalIndex = starQuestions.findIndex((item) => item.id === q.id) + 1;
                const isSelected = q.id === activeQuestion.id;
                const hasDraft = draftStatusMap[q.id];
                return (
                  <button
                    key={q.id}
                    type="button"
                    className="ct-star-nav__btn"
                    aria-current={isSelected ? 'true' : undefined}
                    onClick={() => selectQuestion(q.id)}
                  >
                    <div className="ct-star-nav__top">
                      <span className="ct-star-nav__num">
                        Soru {String(globalIndex).padStart(2, '0')}
                      </span>
                      {hasDraft && <Badge tone="success">Taslak</Badge>}
                    </div>
                    <span className="ct-star-nav__comp">{q.competencyName}</span>
                    <span className="ct-star-nav__dim">{q.dimensionLabel}</span>
                  </button>
                );
              })}
            </nav>

            {/* Seçili Soru Çalışma Masası — key ile temiz reset */}
            <StarWorkbench key={activeQuestion.id} question={activeQuestion} />
          </div>
        </div>
      ),
    },
    {
      id: 'banka',
      label: 'Sıkıştırma (16 Probe) ve "Neyi Geliştirdin?" (16 Soru)',
      content: <StarProbeAndImprovementBank />,
    },
  ];

  return (
    <div className="ct-page">
      <Breadcrumb
        items={[
          { label: 'Aday Hazırlık', to: '/aday' },
          { label: 'STAR Mülakat Atölyesi' },
        ]}
      />

      <PageHeader
        title="STAR Mülakat Atölyesi"
        lead="12 yetkinlik bazlı soruda 2 dakikalık somut, rakam tutarlı ve kurum yetkinliğine bağlı STAR taslakları hazırla; canlı denetleyici, 16 sıkıştırma kalıbı ve iki dilli AI koçla prova yap."
        actions={
          <Badge tone={draftedCount > 0 ? 'success' : 'neutral'}>
            <span className="ct-mono">
              Taslak: {draftedCount}/{starQuestions.length}
            </span>
          </Badge>
        }
      />

      <Tabs
        items={pageTabs}
        defaultValue="taslak"
        ariaLabel="STAR mülakat atölyesi sekmeleri"
      />
    </div>
  );
}

function StarWorkbench({ question }: { question: StarQuestion }) {
  const storageKey = `dm:aday-star:${question.id}`;
  const [record, setRecord] = useLocalStorage<CandidateStarRecord>(storageKey, {});
  const [elapsedSec, setElapsedSec] = useState(0);
  const [running, setRunning] = useState(false);
  const [promptLang, setPromptLang] = useState<'tr' | 'en'>('tr');
  const [copied, setCopied] = useState(false);
  const [aiLang, setAiLang] = useState<AiFeedbackLang>('tr');
  const [copiedPackage, setCopiedPackage] = useState(false);
  const [showExample, setShowExample] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const updateField = (patch: Partial<CandidateStarRecord>) => {
    setRecord((prev) => ({
      ...prev,
      ...patch,
      updatedAt: new Date().toISOString(),
    }));
  };

  const checkedCriteria = Array.isArray(record.checkedCriteria)
    ? record.checkedCriteria
    : [];

  const toggleCriteria = (idx: number) => {
    const next = checkedCriteria.includes(idx)
      ? checkedCriteria.filter((i) => i !== idx)
      : [...checkedCriteria, idx].sort((a, b) => a - b);
    updateField({ checkedCriteria: next });
  };

  const totalWords = useMemo(() => {
    const combined = [
      record.situation ?? '',
      record.task ?? '',
      record.action ?? '',
      record.result ?? '',
    ].join(' ');
    return countWords(combined);
  }, [record.action, record.result, record.situation, record.task]);

  const estSeconds = Math.round((totalWords / WORDS_PER_MINUTE) * 60);
  const isOvertime = elapsedSec > TARGET_SPEAK_SECONDS;
  const isNearLimit = !isOvertime && elapsedSec >= TARGET_SPEAK_SECONDS - 15;
  const timerBarClass = isOvertime
    ? 'ct-timer-bar--danger'
    : isNearLimit
      ? 'ct-timer-bar--warning'
      : '';

  const selectedCompLabel = useMemo(() => {
    if (!record.competency) return '';
    return (
      COMPETENCY_OPTIONS.find((opt) => opt.value === record.competency)?.label ??
      record.competency
    );
  }, [record.competency]);

  const draftInput = useMemo<StarDraftInput>(
    () => ({
      situation: record.situation ?? '',
      task: record.task ?? '',
      action: record.action ?? '',
      result: record.result ?? '',
      competency: selectedCompLabel,
    }),
    [record.action, record.result, record.situation, record.task, selectedCompLabel],
  );

  const analysis = useMemo(() => analyzeStarDraft(draftInput), [draftInput]);

  const aiPrompt = useMemo(
    () => buildStarAiPrompt(question, promptLang),
    [promptLang, question],
  );

  const handleCopyPrompt = async () => {
    const ok = await copyText(aiPrompt);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleCopyFeedbackPackage = async () => {
    const pkg = buildStarFeedbackPackage(question, draftInput, analysis, aiLang);
    const ok = await copyText(pkg);
    if (ok) {
      setCopiedPackage(true);
      window.setTimeout(() => setCopiedPackage(false), 2200);
    }
  };

  const handleClearDraft = () => {
    removeStorage(storageKey);
    setConfirmClear(false);
  };

  const paceBadge =
    totalWords === 0
      ? { tone: 'neutral' as const, text: 'Taslak boş' }
      : totalWords > 290
        ? { tone: 'warning' as const, text: '2 dk sınırını aşabilir' }
        : totalWords >= 170
          ? { tone: 'success' as const, text: 'İdeal 2 dk aralığı' }
          : { tone: 'accent' as const, text: 'Kısa — somut detay ekle' };

  return (
    <div className="ct-star-work">
      {/* Soru Kartı */}
      <Card as="section" className="ct-section">
        <div className="ct-meta-row">
          <Badge tone="accent">{question.dimensionLabel}</Badge>
          <Badge tone="neutral">{question.competencyName}</Badge>
        </div>

        <h2>{question.question}</h2>
        <p className="ct-star-en" lang="en">
          {question.questionEn}
        </p>

        <div className="ct-info-block">
          <p className="ct-info-block__title">Neden sorulur?</p>
          <p>{question.whyAsked}</p>
        </div>

        <Callout variant="tip" title="Operasyon deneyimi yoksa ipucu">
          {question.nonOpsTip}
        </Callout>

        {/* 02:00 (120 sn) Konuşma Sayacı */}
        <div className={`ct-timer-bar ${timerBarClass}`.trim()}>
          <div className="ct-timer__left">
            <div className="ct-timer__clock" aria-live="off">
              <Clock size={22} aria-hidden="true" />
              <span>{formatElapsed(elapsedSec)}</span>
              <span className="ct-timer__sub">/ 02:00</span>
            </div>
            {isOvertime ? (
              <Badge tone="danger">
                <span className="ct-mono">
                  Süre aşıldı (+{formatElapsed(elapsedSec - TARGET_SPEAK_SECONDS)})
                </span>
              </Badge>
            ) : isNearLimit ? (
              <Badge tone="warning">Son 15 saniye</Badge>
            ) : (
              <Badge tone="neutral">Hedef: 120 sn</Badge>
            )}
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
                setElapsedSec(0);
              }}
            >
              Sıfırla
            </Button>
          </div>
        </div>
      </Card>

      {/* Yapılandırılmış S-T-A-R Taslak Alanı */}
      <Card as="section" className="ct-section">
        <div className="ct-section__head">
          <h3>S-T-A-R Yanıt Taslağın</h3>
          <div className="ct-actions-group">
            {!confirmClear ? (
              <Button
                variant="ghost"
                size="sm"
                icon={<Trash2 size={15} aria-hidden="true" />}
                onClick={() => setConfirmClear(true)}
              >
                Taslağı Temizle
              </Button>
            ) : (
              <>
                <Button variant="secondary" size="sm" onClick={handleClearDraft}>
                  Silmeyi Onayla
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setConfirmClear(false)}>
                  Vazgeç
                </Button>
              </>
            )}
          </div>
        </div>

        <div className="ct-star-fields">
          <Textarea
            label="S — Durum (Situation)"
            rows={3}
            placeholder="Doğrudan somut bir olayla başla: ne zaman, nerede, ekip/kapsam ve başlangıç rakamları..."
            value={record.situation ?? ''}
            onChange={(e) => updateField({ situation: e.target.value })}
          />
          <Textarea
            label="T — Görev (Task)"
            rows={2}
            placeholder="Bu olaydaki kişisel sorumluluğun, hedefin ve yetki/zaman kısıtın neydi?"
            value={record.task ?? ''}
            onChange={(e) => updateField({ task: e.target.value })}
          />
          <Textarea
            label="A — Eylem (Ben ne yaptım?)"
            rows={4}
            placeholder='"Biz yaptık" yerine "Ben ne yaptım?" diliyle attığın somut adımları ve karar gerekçeni yaz...'
            value={record.action ?? ''}
            onChange={(e) => updateField({ action: e.target.value })}
          />
          <Textarea
            label="R — Sonuç (Rakamlar ve öğrenilen ders)"
            rows={3}
            placeholder="Ölçülebilir sonucu başta verdiğin rakamlarla tutarlı biçimde yaz; çıkarılan dersi somut uygulamaya bağla."
            value={record.result ?? ''}
            onChange={(e) => updateField({ result: e.target.value })}
          />
          <Select
            label="Bağlanan Kurum / Havacılık Yetkinliği"
            options={COMPETENCY_OPTIONS}
            placeholder="Cevabın sonunda bağlayacağın yetkinliği seç..."
            value={record.competency ?? ''}
            onChange={(e) => updateField({ competency: e.target.value || undefined })}
          />
        </div>

        <div className="ct-star-wordstat">
          <div className="ct-star-wordstat__metrics">
            <span>
              <strong>{totalWords}</strong> kelime
            </span>
            <span>
              Tahmini konuşma (~130 kelime/dk): <strong>{formatElapsed(estSeconds)}</strong>
            </span>
          </div>
          <Badge tone={paceBadge.tone}>{paceBadge.text}</Badge>
        </div>
      </Card>

      {/* Katman 1: Canlı STAR+I Geri Bildirim Paneli & Katman 2 AI Koç Köprüsü */}
      <Card as="section" className="ct-section" aria-labelledby="star-live-audit-heading">
        <div className="ct-section__head">
          <h3 id="star-live-audit-heading" className="ct-section__title">
            <Activity size={18} aria-hidden="true" />
            <span>Canlı STAR+I Geri Bildirim Paneli</span>
          </h3>
          <div className="ct-meta-row">
            <Badge tone={barsBandTone(analysis.barsBand, analysis.wordCount > 0)}>
              <span className="ct-mono">Tahmini BARS Bandı: {analysis.barsBand}</span>
            </Badge>
          </div>
        </div>

        <div className="ct-stat-strip">
          <div className="ct-stat-pill">
            <span className="ct-stat-pill__label">Hazırlık Skoru</span>
            <span className="ct-stat-pill__value">{analysis.score} / 100</span>
          </div>
          <div className="ct-stat-pill">
            <span className="ct-stat-pill__label">Tahmini BARS Bandı</span>
            <span className="ct-stat-pill__value">{analysis.barsBand}</span>
          </div>
          <div className="ct-stat-pill">
            <span className="ct-stat-pill__label">&quot;Ben&quot; vs &quot;Biz&quot; (Eylem)</span>
            <span className="ct-stat-pill__value">
              {analysis.iCount} Ben / {analysis.weCount} Biz
            </span>
          </div>
          <div className="ct-stat-pill">
            <span className="ct-stat-pill__label">Sayısal Kanıt (R)</span>
            <span className="ct-stat-pill__value">
              {analysis.hasQuantResult ? 'Var' : 'Eksik'}
            </span>
          </div>
        </div>

        <div className="ct-diag-grid">
          {analysis.diagnostics.map((diag) => {
            const st = DIAG_STATUS_BADGE[diag.status];
            return (
              <div
                key={diag.id}
                className={`ct-diag-card ct-diag-card--${diag.status}`}
              >
                <div className="ct-diag-card__head">
                  <span>{diag.label}</span>
                  <Badge tone={st.tone}>{st.label}</Badge>
                </div>
                <p className="ct-diag-card__detail">{diag.detail}</p>
              </div>
            );
          })}
        </div>

        <div className="ct-probe-box">
          <p className="ct-probe-box__title">
            <HelpCircle size={16} aria-hidden="true" />
            <span>Taslağına Göre Otomatik Seçilen Hedefli Sıkıştırma Soruları</span>
          </p>
          <ol className="ct-list">
            {analysis.targetedProbes.map((probe) => (
              <li key={probe}>{probe}</li>
            ))}
          </ol>
        </div>

        <div className="ct-ai-bridge">
          <div className="ct-ai-bridge__text">
            <span className="ct-ai-bridge__title">
              <Sparkles size={15} aria-hidden="true" />
              <span>Katman 2 — Yanıtımla AI Koç Geri Bildirim Paketi</span>
            </span>
            <p className="ct-muted">
              Mevcut STAR taslağını, yerel ön tanıyı ve 5 başlıklı BARS rubriğini tek pakette kopyalayıp tercih ettiğin yapay zekâya yapıştır.
            </p>
          </div>
          <div className="ct-actions-group">
            <div className="ct-segmented" role="group" aria-label="AI geri bildirim paketi dili">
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
              onClick={handleCopyFeedbackPackage}
            >
              {copiedPackage
                ? 'Paket Kopyalandı'
                : 'Yanıtımla AI Koç Geri Bildirim Paketi Kopyala'}
            </Button>
          </div>
        </div>
      </Card>

      {/* 7 Maddelik Davranış Kontrol Listesi */}
      <Card as="section" className="ct-section">
        <div className="ct-section__head">
          <h3 className="ct-section__title">
            <CheckSquare size={18} aria-hidden="true" />
            <span>7 Maddelik Davranış Kontrol Listesi</span>
          </h3>
          <Badge
            tone={checkedCriteria.length === STAR_CHECKLIST_ITEMS.length ? 'success' : 'accent'}
          >
            <span className="ct-mono">
              {checkedCriteria.length}/{STAR_CHECKLIST_ITEMS.length}
            </span>
          </Badge>
        </div>

        <div className="ct-rubric-list">
          {STAR_CHECKLIST_ITEMS.map((item, idx) => (
            <Checkbox
              key={item}
              label={item}
              checked={checkedCriteria.includes(idx)}
              onChange={() => toggleCriteria(idx)}
            />
          ))}
        </div>
      </Card>

      {/* İki Dilli AI Mülakatçı Prompt Kopyalama */}
      <Card as="section" className="ct-section">
        <div className="ct-section__head">
          <h3 className="ct-section__title">
            <MessageSquare size={18} aria-hidden="true" />
            <span>AI Mülakatçı Provası (TR / EN)</span>
          </h3>
          <div className="ct-actions-group">
            <div className="ct-segmented" role="group" aria-label="Prompt dili">
              <button
                type="button"
                className="ct-segmented__btn"
                aria-pressed={promptLang === 'tr'}
                onClick={() => setPromptLang('tr')}
              >
                TR
              </button>
              <button
                type="button"
                className="ct-segmented__btn"
                aria-pressed={promptLang === 'en'}
                onClick={() => setPromptLang('en')}
              >
                EN
              </button>
            </div>
            <Button
              variant="primary"
              size="sm"
              icon={copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              onClick={handleCopyPrompt}
            >
              {copied ? 'Kopyalandı' : 'Promptu Kopyala'}
            </Button>
          </div>
        </div>

        <p className="ct-muted">
          Bu istemi herhangi bir sohbet tabanlı yapay zekâya yapıştırarak 2 takip sorulu, 6 ölçütlü sıkı bir STAR mülakat provası yapabilirsin.
        </p>

        <pre className="ct-prompt-pre">{aiPrompt}</pre>
      </Card>

      {/* Güçlü STAR Örneği vs. Zayıf Tuzak (Varsayılan Kapalı — DOM'da render edilmez) */}
      <Card as="section" className="ct-section">
        <div className="ct-section__head">
          <div>
            <h3>Güçlü STAR Örneği ve Zayıf Tuzak</h3>
            <p className="ct-muted">
              Önce kendi hikâyeni yukarıda kur; ardından örnek yapıyla karşılaştırmak için aç.
            </p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            aria-expanded={showExample}
            icon={showExample ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
            onClick={() => setShowExample((s) => !s)}
          >
            {showExample ? 'Örnek STAR Yanıtını Gizle' : 'Örnek STAR Yanıtını Göster'}
          </Button>
        </div>

        {showExample && (
          <div className="ct-section">
            <div className="ct-star-example">
              <dl className="ct-star-dl">
                <div className="ct-star-dl__row">
                  <dt>S — Durum</dt>
                  <dd>{question.strongExample.situation}</dd>
                </div>
                <div className="ct-star-dl__row">
                  <dt>T — Görev</dt>
                  <dd>{question.strongExample.task}</dd>
                </div>
                <div className="ct-star-dl__row">
                  <dt>A — Eylem</dt>
                  <dd>{question.strongExample.action}</dd>
                </div>
                <div className="ct-star-dl__row">
                  <dt>R — Sonuç</dt>
                  <dd>{question.strongExample.result}</dd>
                </div>
                <div className="ct-star-dl__row">
                  <dt>Yetkinlik Bağlantısı</dt>
                  <dd>{question.strongExample.competencyTie}</dd>
                </div>
              </dl>
            </div>

            <Callout variant="warning" title="Zayıf Yanıt Tuzağı">
              {question.weakTrap}
            </Callout>
          </div>
        )}
      </Card>
    </div>
  );
}

type BankFilter = 'all' | 'probes' | 'improvement';

function StarProbeAndImprovementBank() {
  const [bankFilter, setBankFilter] = useState<BankFilter>('all');
  const [query, setQuery] = useState('');

  const normalized = query.trim().toLocaleLowerCase('tr-TR');

  const filteredProbes = useMemo(() => {
    if (bankFilter === 'improvement') return [];
    if (!normalized) return starProbePatterns;
    return starProbePatterns.filter((p) =>
      `${p.id} ${p.pattern} ${p.purpose} ${p.candidateTip}`
        .toLocaleLowerCase('tr-TR')
        .includes(normalized),
    );
  }, [bankFilter, normalized]);

  const filteredImprovement = useMemo(() => {
    if (bankFilter === 'probes') return [];
    if (!normalized) return starImprovementQuestions;
    return starImprovementQuestions.filter((q) =>
      `${q.id} ${q.question} ${q.probes.join(' ')} ${q.lookFor}`
        .toLocaleLowerCase('tr-TR')
        .includes(normalized),
    );
  }, [bankFilter, normalized]);

  const totalMatches = filteredProbes.length + filteredImprovement.length;

  return (
    <div className="ct-section">
      <Card as="section" className="ct-section">
        <div className="ct-bank-controls">
          <div className="ct-bank-search">
            <Input
              label="Soru ve Sıkıştırma Kalıbı Ara"
              placeholder="Örn: rakam, direnç, yetki, kök neden, maliyet, emniyet..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="ct-chip-group" role="group" aria-label="Soru bankası filtresi">
            <button
              type="button"
              className="ct-chip"
              aria-pressed={bankFilter === 'all'}
              onClick={() => setBankFilter('all')}
            >
              Tümü ({starProbePatterns.length + starImprovementQuestions.length})
            </button>
            <button
              type="button"
              className="ct-chip"
              aria-pressed={bankFilter === 'probes'}
              onClick={() => setBankFilter('probes')}
            >
              Sıkıştırma Kalıpları ({starProbePatterns.length})
            </button>
            <button
              type="button"
              className="ct-chip"
              aria-pressed={bankFilter === 'improvement'}
              onClick={() => setBankFilter('improvement')}
            >
              &quot;Neyi Geliştirdin?&quot; ({starImprovementQuestions.length})
            </button>
          </div>
        </div>
      </Card>

      {totalMatches === 0 && (
        <EmptyState
          title="Eşleşen kalıp veya soru bulunamadı"
          description="Arama ifadesini kısaltarak veya filtreyi Tümü olarak seçerek 32 kaydın tamamını görüntüleyebilirsin."
          action={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setQuery('');
                setBankFilter('all');
              }}
            >
              Filtreyi Temizle
            </Button>
          }
        />
      )}

      {filteredProbes.length > 0 && (
        <section className="ct-section" aria-labelledby="star-probes-heading">
          <div className="ct-section__head">
            <h2 id="star-probes-heading" className="ct-section__title">
              16 Değerlendirici Sıkıştırma (Probe) Kalıbı
            </h2>
            <Badge tone="accent">
              <span className="ct-mono">{filteredProbes.length} kalıp</span>
            </Badge>
          </div>

          <div className="ct-bank-grid">
            {filteredProbes.map((item) => (
              <article key={item.id} className="ct-bank-card">
                <div className="ct-meta-row">
                  <span className="ct-ib-item__code">{item.id}</span>
                  <Badge tone="neutral">Sıkıştırma Sorusu</Badge>
                </div>
                <h3 className="ct-bank-card__title">“{item.pattern}”</h3>
                <div className="ct-bank-card__block">
                  <span className="ct-bank-card__label">Değerlendiricinin Amacı</span>
                  <span>{item.purpose}</span>
                </div>
                <div className="ct-bank-card__block">
                  <span className="ct-bank-card__label">Aday Yanıt Stratejisi</span>
                  <span>{item.candidateTip}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {filteredImprovement.length > 0 && (
        <section className="ct-section" aria-labelledby="star-improvement-heading">
          <div className="ct-section__head">
            <h2 id="star-improvement-heading" className="ct-section__title">
              16 &quot;Neyi Geliştirdin?&quot; Süreç İyileştirme Sorusu
            </h2>
            <Badge tone="accent">
              <span className="ct-mono">{filteredImprovement.length} soru</span>
            </Badge>
          </div>

          <div className="ct-bank-grid">
            {filteredImprovement.map((item) => (
              <article key={item.id} className="ct-bank-card">
                <div className="ct-meta-row">
                  <span className="ct-ib-item__code">{item.id}</span>
                  <Badge tone="success">Süreç İyileştirme</Badge>
                </div>
                <h3 className="ct-bank-card__title">{item.question}</h3>
                <div className="ct-bank-card__block">
                  <span className="ct-bank-card__label">Olası 2 Takip Sorusu</span>
                  <ul className="ct-list">
                    {item.probes.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
                <div className="ct-bank-card__block">
                  <span className="ct-bank-card__label">Değerlendiricinin Aradığı Kanıt</span>
                  <span>{item.lookFor}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
