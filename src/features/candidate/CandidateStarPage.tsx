import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Check,
  CheckSquare,
  Clock,
  Copy,
  Eye,
  EyeOff,
  MessageSquare,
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
  Checkbox,
  PageHeader,
  Select,
  Textarea,
  type SelectOption,
} from '../../components/ui';
import {
  aviationCompetencies,
  buildStarAiPrompt,
  corpCompetencies,
  STAR_CHECKLIST_ITEMS,
  starQuestions,
} from '../../data';
import type { CorpDimensionId, StarQuestion } from '../../data/types';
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
        lead="12 yetkinlik bazlı soruda 2 dakikalık somut, rakam tutarlı ve kurum yetkinliğine bağlı STAR taslakları hazırla; iki dilli AI mülakatçıyla prova yap."
        actions={
          <Badge tone={draftedCount > 0 ? 'success' : 'neutral'}>
            <span className="ct-mono">
              Taslak: {draftedCount}/{starQuestions.length}
            </span>
          </Badge>
        }
      />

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
  );
}

function StarWorkbench({ question }: { question: StarQuestion }) {
  const storageKey = `dm:aday-star:${question.id}`;
  const [record, setRecord] = useLocalStorage<CandidateStarRecord>(storageKey, {});
  const [elapsedSec, setElapsedSec] = useState(0);
  const [running, setRunning] = useState(false);
  const [promptLang, setPromptLang] = useState<'tr' | 'en'>('tr');
  const [copied, setCopied] = useState(false);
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
