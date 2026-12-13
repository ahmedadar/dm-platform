import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Clock,
  ExternalLink,
  Filter,
  HelpCircle,
  RotateCcw,
  Search,
  XCircle,
} from 'lucide-react';
import {
  Badge,
  Button,
  Callout,
  Card,
  EmptyState,
  Input,
  PageHeader,
  ProgressBar,
  Tabs,
  type TabItem,
} from '../../components/ui';
import {
  AVIATION_QUIZ_TOPICS,
  aviationQuizQuestions,
  DOMAIN_TRANSPARENCY_NOTE,
  getCompetency,
  standardDelayCodes,
  stationProcessCards,
} from '../../data';
import type { AviationQuizTopic } from '../../data/types';
import { removeStorage, useLocalStorage } from '../../lib/useLocalStorage';
import type { CandidateDomainQuizRecord } from '../learn/records';
import { Breadcrumb } from '../library/Breadcrumb';
import './candidateAdvanced.css';

const STORAGE_KEY = 'dm:aday-alan';
const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

type TopicFilter = 'all' | AviationQuizTopic;

function toTrLower(value: string): string {
  return value.toLocaleLowerCase('tr-TR');
}

export default function CandidateDomainPage() {
  const [record, setRecord] = useLocalStorage<CandidateDomainQuizRecord>(STORAGE_KEY, {});
  const [activeTab, setActiveTab] = useState('quiz');

  // Sekme 1 filtreleri
  const [topicFilter, setTopicFilter] = useState<TopicFilter>('all');
  const [onlyWrong, setOnlyWrong] = useState(false);

  // Sekme 2 & 3 arama girdileri
  const [delayQuery, setDelayQuery] = useState('');
  const [processQuery, setProcessQuery] = useState('');

  const answers = record.answers ?? {};
  const checkedIds = Array.isArray(record.checkedIds) ? record.checkedIds : [];
  const checkedSet = useMemo(() => new Set(checkedIds), [checkedIds]);

  const selectOption = (questionId: string, optionIndex: number) => {
    if (checkedSet.has(questionId)) return;
    setRecord((prev) => ({
      ...prev,
      answers: {
        ...(prev.answers ?? {}),
        [questionId]: optionIndex,
      },
      updatedAt: new Date().toISOString(),
    }));
  };

  const checkQuestion = (questionId: string) => {
    if (answers[questionId] === undefined) return;
    if (checkedSet.has(questionId)) return;
    setRecord((prev) => {
      const prevChecked = Array.isArray(prev.checkedIds) ? prev.checkedIds : [];
      return {
        ...prev,
        checkedIds: prevChecked.includes(questionId)
          ? prevChecked
          : [...prevChecked, questionId],
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const retryQuestion = (questionId: string) => {
    setRecord((prev) => {
      const nextAnswers = { ...(prev.answers ?? {}) };
      delete nextAnswers[questionId];
      const nextChecked = (Array.isArray(prev.checkedIds) ? prev.checkedIds : []).filter(
        (id) => id !== questionId,
      );
      return {
        ...prev,
        answers: nextAnswers,
        checkedIds: nextChecked,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const resetQuiz = () => {
    removeStorage(STORAGE_KEY);
    setOnlyWrong(false);
    setTopicFilter('all');
  };

  // Konu bazlı ve genel istatistikler
  const quizStats = useMemo(() => {
    let checkedTotal = 0;
    let correctTotal = 0;
    let wrongTotal = 0;

    const perTopic: Record<
      AviationQuizTopic,
      { total: number; checked: number; correct: number }
    > = {
      'aoc-ag': { total: 0, checked: 0, correct: 0 },
      'rampa-emniyet': { total: 0, checked: 0, correct: 0 },
      'yolcu-irrops': { total: 0, checked: 0, correct: 0 },
      'gha-paydas': { total: 0, checked: 0, correct: 0 },
      'liderlik-kriz': { total: 0, checked: 0, correct: 0 },
    };

    for (const q of aviationQuizQuestions) {
      const bucket = perTopic[q.topic];
      bucket.total += 1;
      if (checkedSet.has(q.id)) {
        checkedTotal += 1;
        bucket.checked += 1;
        if (answers[q.id] === q.correctIndex) {
          correctTotal += 1;
          bucket.correct += 1;
        } else {
          wrongTotal += 1;
        }
      }
    }

    const accuracyPct =
      checkedTotal > 0 ? Math.round((correctTotal / checkedTotal) * 100) : 0;

    return { checkedTotal, correctTotal, wrongTotal, accuracyPct, perTopic };
  }, [answers, checkedSet]);

  const filteredQuestions = useMemo(() => {
    return aviationQuizQuestions.filter((q) => {
      if (topicFilter !== 'all' && q.topic !== topicFilter) return false;
      if (onlyWrong) {
        return checkedSet.has(q.id) && answers[q.id] !== q.correctIndex;
      }
      return true;
    });
  }, [answers, checkedSet, onlyWrong, topicFilter]);

  const questionNumberById = useMemo(
    () => new Map(aviationQuizQuestions.map((q, idx) => [q.id, idx + 1])),
    [],
  );

  // Gecikme kodları araması
  const filteredDelayCodes = useMemo(() => {
    const q = toTrLower(delayQuery.trim());
    if (!q) return standardDelayCodes;
    return standardDelayCodes.filter(
      (item) =>
        toTrLower(item.code).includes(q) ||
        toTrLower(item.group).includes(q) ||
        toTrLower(item.meaning).includes(q) ||
        toTrLower(item.stationExample).includes(q),
    );
  }, [delayQuery]);

  // İstasyon süreç kartları araması
  const filteredProcessCards = useMemo(() => {
    const q = toTrLower(processQuery.trim());
    if (!q) return stationProcessCards;
    return stationProcessCards.filter(
      (card) =>
        toTrLower(card.title).includes(q) ||
        toTrLower(card.category).includes(q) ||
        toTrLower(card.summary).includes(q) ||
        card.keyCheckpoints.some((cp) => toTrLower(cp).includes(q)),
    );
  }, [processQuery]);

  const tabs: TabItem[] = [
    {
      id: 'quiz',
      label: `İstasyon & Havacılık Quizi (${quizStats.checkedTotal}/${aviationQuizQuestions.length})`,
      content: (
        <div className="ca-section">
          {/* Üst Özet ve Konu Bazlı Başarı Şeridi */}
          <Card as="section" className="ca-section" aria-label="Quiz ilerleme ve konu başarısı">
            <div className="ca-section__head">
              <div>
                <h2 className="ca-section__title">
                  <HelpCircle size={20} aria-hidden="true" />
                  <span>İstasyon &amp; Havacılık Alan Bilgisi Quizi (30 Soru)</span>
                </h2>
                <p className="ca-muted">
                  Her soruyu işaretleyip &quot;Kontrol Et&quot; düğmesiyle anlık doğrulama ve
                  öğretici açıklamayı görün; yanlışlarınızı tek tıkla filtreleyip tekrar çözün.
                </p>
              </div>
              {quizStats.checkedTotal > 0 && (
                <Button
                  variant="secondary"
                  size="sm"
                  icon={<RotateCcw size={15} aria-hidden="true" />}
                  onClick={resetQuiz}
                >
                  Quizi Sıfırla
                </Button>
              )}
            </div>

            <div className="ca-stat-strip">
              <div className="ca-stat-pill">
                <span className="ca-stat-pill__label">Kontrol Edilen</span>
                <span className="ca-stat-pill__value">
                  {quizStats.checkedTotal} / {aviationQuizQuestions.length}
                </span>
              </div>
              <div className="ca-stat-pill ca-stat-pill--success">
                <span className="ca-stat-pill__label">Doğru</span>
                <span className="ca-stat-pill__value">{quizStats.correctTotal}</span>
              </div>
              <div
                className={
                  quizStats.wrongTotal > 0
                    ? 'ca-stat-pill ca-stat-pill--danger'
                    : 'ca-stat-pill'
                }
              >
                <span className="ca-stat-pill__label">Yanlış</span>
                <span className="ca-stat-pill__value">{quizStats.wrongTotal}</span>
              </div>
              <div className="ca-stat-pill ca-stat-pill--accent">
                <span className="ca-stat-pill__label">Başarı Oranı</span>
                <span className="ca-stat-pill__value">%{quizStats.accuracyPct}</span>
              </div>
            </div>

            <ProgressBar
              label="Genel quiz ilerlemesi"
              value={quizStats.checkedTotal}
              max={aviationQuizQuestions.length}
              showLabel
            />

            <div className="ca-topic-strip" aria-label="Konu bazlı başarı dağılımı">
              {AVIATION_QUIZ_TOPICS.map((t) => {
                const st = quizStats.perTopic[t.id];
                return (
                  <div key={t.id} className="ca-topic-stat">
                    <span className="ca-topic-stat__name">{t.label}</span>
                    <span className="ca-topic-stat__val">
                      {st.correct} doğru / {st.checked} kontrol ({st.total} soru)
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Konu Filtreleri ve Yalnız Yanlışlarım */}
          <Card as="section" className="ca-section" aria-label="Quiz filtreleri">
            <div className="ca-actions-bar">
              <div className="ca-chip-group" role="group" aria-label="Konu filtresi">
                <button
                  type="button"
                  className="ca-chip"
                  aria-pressed={topicFilter === 'all'}
                  onClick={() => setTopicFilter('all')}
                >
                  <span>Tümü ({aviationQuizQuestions.length})</span>
                </button>
                {AVIATION_QUIZ_TOPICS.map((t) => {
                  const st = quizStats.perTopic[t.id];
                  return (
                    <button
                      key={t.id}
                      type="button"
                      className="ca-chip"
                      aria-pressed={topicFilter === t.id}
                      onClick={() => setTopicFilter(t.id)}
                    >
                      <span>
                        {t.label} ({st.total})
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className="ca-chip ca-chip--danger"
                aria-pressed={onlyWrong}
                onClick={() => setOnlyWrong((v) => !v)}
              >
                <Filter size={14} aria-hidden="true" />
                <span>Yalnız Yanlışlarım ({quizStats.wrongTotal})</span>
              </button>
            </div>
          </Card>

          {/* Soru Listesi */}
          {filteredQuestions.length === 0 ? (
            <EmptyState
              icon={<CheckCircle2 size={28} />}
              title={
                onlyWrong
                  ? 'Bu filtrede yanlış yanıtlanan soru yok'
                  : 'Gösterilecek soru bulunamadı'
              }
              description={
                onlyWrong
                  ? 'Harika: seçili konuda henüz yanlış kontrol edilmiş sorunuz bulunmuyor. Tüm soruları görmek için "Yalnız Yanlışlarım" filtresini kapatabilirsiniz.'
                  : 'Farklı bir konu filtresi seçin.'
              }
              action={
                onlyWrong ? (
                  <Button variant="secondary" onClick={() => setOnlyWrong(false)}>
                    Tüm Soruları Göster
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <div className="ca-quiz-list">
              {filteredQuestions.map((q) => {
                const qNum = questionNumberById.get(q.id) ?? 0;
                const picked = answers[q.id];
                const isChecked = checkedSet.has(q.id);
                const isCorrect = isChecked && picked === q.correctIndex;

                return (
                  <Card
                    key={q.id}
                    as="article"
                    className="ca-quiz-card"
                    aria-labelledby={`ca-quiz-q-${q.id}`}
                  >
                    <div className="ca-sjt-head">
                      <div className="ca-meta-row">
                        <span className="ca-step-time">
                          Soru {String(qNum).padStart(2, '0')}
                        </span>
                        <Badge tone="neutral">{q.topicLabel}</Badge>
                      </div>
                      {isChecked && (
                        <Badge tone={isCorrect ? 'success' : 'danger'}>
                          {isCorrect ? 'Doğru' : 'Yanlış'}
                        </Badge>
                      )}
                    </div>

                    <h3 id={`ca-quiz-q-${q.id}`} className="ca-step-question">
                      {q.question}
                    </h3>

                    <div
                      className="ca-options-list"
                      role="radiogroup"
                      aria-label={`Soru ${qNum} seçenekleri`}
                    >
                      {q.options.map((optText, optIdx) => {
                        const isSelected = picked === optIdx;
                        let optClass = 'ca-option-btn';
                        if (isChecked) {
                          if (optIdx === q.correctIndex) {
                            optClass += ' ca-option-btn--correct';
                          } else if (isSelected) {
                            optClass += ' ca-option-btn--wrong';
                          }
                        } else if (isSelected) {
                          optClass += ' ca-option-btn--selected';
                        }

                        return (
                          <button
                            key={OPTION_LETTERS[optIdx]}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            disabled={isChecked}
                            className={optClass}
                            onClick={() => selectOption(q.id, optIdx)}
                          >
                            <span className="ca-option-key">{OPTION_LETTERS[optIdx]}</span>
                            <span className="ca-option-text">{optText}</span>
                          </button>
                        );
                      })}
                    </div>

                    {!isChecked ? (
                      <div className="ca-actions-bar">
                        <span className="ca-muted">
                          {picked !== undefined
                            ? `Seçiminiz: ${OPTION_LETTERS[picked]}`
                            : 'Bir seçenek işaretleyin.'}
                        </span>
                        <Button
                          variant="primary"
                          size="sm"
                          disabled={picked === undefined}
                          onClick={() => checkQuestion(q.id)}
                        >
                          Kontrol Et
                        </Button>
                      </div>
                    ) : (
                      <div
                        className={
                          isCorrect
                            ? 'ca-quiz-explain ca-quiz-explain--ok'
                            : 'ca-quiz-explain ca-quiz-explain--wrong'
                        }
                      >
                        <div className="ca-actions-bar">
                          <span className="ca-card-title">
                            {isCorrect ? (
                              <CheckCircle2 size={16} aria-hidden="true" />
                            ) : (
                              <XCircle size={16} aria-hidden="true" />
                            )}
                            <span>
                              {isCorrect
                                ? `Doğru yanıt (${OPTION_LETTERS[q.correctIndex]})`
                                : `Yanlış yanıt — Doğru seçenek: ${OPTION_LETTERS[q.correctIndex]}`}
                            </span>
                          </span>
                          {!isCorrect && (
                            <Button
                              variant="secondary"
                              size="sm"
                              icon={<RotateCcw size={14} aria-hidden="true" />}
                              onClick={() => retryQuestion(q.id)}
                            >
                              Tekrar Dene
                            </Button>
                          )}
                        </div>
                        <span>{q.explanation}</span>
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      ),
    },
    {
      id: 'delay-codes',
      label: `Temel Gecikme Kodları (${standardDelayCodes.length})`,
      content: (
        <div className="ca-section">
          <Card as="section" className="ca-section" aria-labelledby="ca-delay-title">
            <div className="ca-section__head">
              <div>
                <h2 id="ca-delay-title" className="ca-section__title">
                  <Clock size={20} aria-hidden="true" />
                  <span>Temel Gecikme Kodları (20 Kod)</span>
                </h2>
                <p className="ca-muted">
                  İstasyon operasyonlarında en sık karşılaşılan standart gecikme kodu aileleri,
                  anlamları ve tipik saha örnekleri.
                </p>
              </div>
              <Badge tone="accent">
                {filteredDelayCodes.length} / {standardDelayCodes.length} kod
              </Badge>
            </div>

            <div className="ca-search-bar">
              <div className="ca-search-bar__input">
                <Input
                  label="Gecikme kodu, grup veya anahtar kelime ara"
                  placeholder="Örn: 81, hava, ekip, bagaj, teknik, slot..."
                  value={delayQuery}
                  onChange={(e) => setDelayQuery(e.target.value)}
                />
              </div>
              {delayQuery.trim() && (
                <Button variant="secondary" size="sm" onClick={() => setDelayQuery('')}>
                  Temizle
                </Button>
              )}
            </div>

            {filteredDelayCodes.length === 0 ? (
              <EmptyState
                icon={<Search size={26} />}
                title="Eşleşen gecikme kodu bulunamadı"
                description="Arama ifadenizi kısaltın veya farklı bir anahtar kelime deneyin."
                action={
                  <Button variant="secondary" onClick={() => setDelayQuery('')}>
                    Aramayı Sıfırla
                  </Button>
                }
              />
            ) : (
              <div className="ca-table-wrap">
                <table className="ca-table">
                  <thead>
                    <tr>
                      <th scope="col">Kod</th>
                      <th scope="col">Grup</th>
                      <th scope="col">Anlamı</th>
                      <th scope="col">İstasyon Örneği</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDelayCodes.map((item) => (
                      <tr key={item.code}>
                        <td className="ca-code-cell">{item.code}</td>
                        <td>
                          <Badge tone="neutral">{item.group}</Badge>
                        </td>
                        <td>
                          <strong>{item.meaning}</strong>
                        </td>
                        <td>{item.stationExample}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </div>
      ),
    },
    {
      id: 'processes',
      label: `İstasyon Süreç Kartları (${stationProcessCards.length})`,
      content: (
        <div className="ca-section">
          <Card as="section" className="ca-section" aria-labelledby="ca-proc-title">
            <div className="ca-section__head">
              <div>
                <h2 id="ca-proc-title" className="ca-section__title">
                  <ClipboardList size={20} aria-hidden="true" />
                  <span>İstasyon Süreç Kartları (12 Süreç)</span>
                </h2>
                <p className="ca-muted">
                  Turnaround kritik yolu, AOC koordinasyonu, FOD/SMS, PRM ve SLA denetimi gibi
                  temel istasyon süreçlerinin saha kontrol noktaları ve genel yetkinlik bağlantıları.
                </p>
              </div>
              <Badge tone="accent">
                {filteredProcessCards.length} / {stationProcessCards.length} süreç
              </Badge>
            </div>

            <div className="ca-search-bar">
              <div className="ca-search-bar__input">
                <Input
                  label="Süreç, kategori veya kontrol noktası ara"
                  placeholder="Örn: turnaround, FOD, PRM, boarding, SLA, bagaj..."
                  value={processQuery}
                  onChange={(e) => setProcessQuery(e.target.value)}
                />
              </div>
              {processQuery.trim() && (
                <Button variant="secondary" size="sm" onClick={() => setProcessQuery('')}>
                  Temizle
                </Button>
              )}
            </div>
          </Card>

          {filteredProcessCards.length === 0 ? (
            <EmptyState
              icon={<BookOpen size={26} />}
              title="Eşleşen süreç kartı bulunamadı"
              description="Arama filtresini temizleyerek 12 istasyon sürecinin tamamını görebilirsiniz."
              action={
                <Button variant="secondary" onClick={() => setProcessQuery('')}>
                  Aramayı Sıfırla
                </Button>
              }
            />
          ) : (
            <div className="ca-process-grid">
              {filteredProcessCards.map((card) => (
                <Card
                  key={card.id}
                  as="article"
                  className="ca-process-card"
                  aria-labelledby={`ca-proc-${card.id}`}
                >
                  <div className="ca-process-card__head">
                    <h3 id={`ca-proc-${card.id}`} className="ca-process-card__title">
                      {card.title}
                    </h3>
                    <Badge tone="accent">{card.category}</Badge>
                  </div>

                  <p className="ca-process-card__summary">{card.summary}</p>

                  <ul className="ca-icon-list" aria-label={`${card.title} kontrol noktaları`}>
                    {card.keyCheckpoints.map((cp) => (
                      <li key={cp} className="ca-icon-list__item">
                        <CheckCircle2
                          size={15}
                          className="ca-icon-list__icon ca-icon-list__icon--success"
                          aria-hidden="true"
                        />
                        <span>{cp}</span>
                      </li>
                    ))}
                  </ul>

                  {card.linkedCompetencyIds.length > 0 && (
                    <div className="ca-comp-links" aria-label="İlgili genel yetkinlikler">
                      {card.linkedCompetencyIds.map((compId) => {
                        const comp = getCompetency(compId);
                        return (
                          <Link
                            key={compId}
                            to={`/yetkinlikler/${compId}`}
                            className="ca-comp-link"
                          >
                            <span>{comp?.name ?? compId}</span>
                            <ExternalLink size={12} aria-hidden="true" />
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}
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
            { label: 'Alan Bilgisi ve Quiz' },
          ]}
        />
        <PageHeader
          title="Havacılık Alan Bilgisi ve İstasyon Quizi"
          lead="30 soruluk açıklamalı istasyon quizi, 20 standart gecikme kodu ve 12 istasyon süreç kartıyla havacılık operasyon terminolojisini pekiştirin."
        />
      </div>

      <Callout variant="note" title="Şeffaflık ve Mevzuat Notu">
        {DOMAIN_TRANSPARENCY_NOTE}
      </Callout>

      <Tabs
        ariaLabel="Alan bilgisi ve quiz sekmeleri"
        value={activeTab}
        onChange={setActiveTab}
        items={tabs}
      />
    </div>
  );
}
